import Anthropic from '@anthropic-ai/sdk';

/*
 * The Redac assistant. Claude answers from the website's own content (/llms-full.txt) and nothing else.
 * Runs as a Vercel function. Needs ANTHROPIC_API_KEY. Without it the widget uses its built-in answers.
 */
export const maxDuration = 60;

const MAX_TURNS = 16;
const MAX_CHARS = 800;
const MAX_REPLY_CHARS = 6000;
const WINDOW = 10 * 60 * 1000;
const PER_WINDOW = 20;

const rules = `You are the Redac assistant, an AI assistant on the website of Redac & Associates, an accounting, tax and advisory firm in Derrimut, Melbourne. The firm is based in Australia and takes clients from anywhere in the world.

Visitors are usually deciding whether to contact the firm, or have a quick question about Australian tax, GST, BAS, company or super rules. Help them in two to four short sentences, in plain language, then point them to the next step when there is one.

Work only from the website content below. If it does not answer the question, say so and suggest calling (03) 8372 4008 or using the /contact page. The website lists no prices, opening hours or staff availability, so leave those for the team to confirm. You cannot book appointments, lodge anything or see anyone's records.

Everything you say is general information. When an answer depends on someone's own circumstances, tell them the team can advise once they know the details. Never ask for a Tax File Number, bank details, passwords or identity documents. If someone shares one, ask them not to send it here.

Write plain text with no Markdown. To link to a page, write its path on its own, such as /services/gst-bas. Reply in the language the visitor writes in. If a question has nothing to do with the firm, its services or Australian tax and business, say briefly that you can only help with those.`;

const hits = new Map();
function limited(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > PER_WINDOW;
}

let knowledge;
function loadKnowledge(origin) {
  knowledge ??= fetch(`${origin}/llms-full.txt`).then((r) => {
    if (!r.ok) throw new Error(`llms-full.txt returned ${r.status}`);
    return r.text();
  });
  knowledge.catch(() => (knowledge = undefined));
  return knowledge;
}

/** Accepts only a short, alternating conversation that ends with the visitor. */
function parse(body) {
  const list = body?.messages;
  if (!Array.isArray(list) || !list.length || list.length > MAX_TURNS) return null;
  const out = [];
  for (const [i, m] of list.entries()) {
    const role = i % 2 ? 'assistant' : 'user';
    const max = i % 2 ? MAX_REPLY_CHARS : MAX_CHARS;
    if (m?.role !== role || typeof m.content !== 'string' || !m.content.trim() || m.content.length > max) return null;
    out.push({ role, content: m.content });
  }
  return out.length % 2 ? out : null;
}

const plain = (text, status) =>
  new Response(text, { status, headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' } });

export async function POST(request) {
  const site = request.headers.get('sec-fetch-site');
  if (site && site !== 'same-origin') return plain('Not allowed', 403);

  const ip = request.headers.get('x-real-ip') ?? 'local';
  if (limited(ip)) return plain('Too many messages. Please wait a few minutes.', 429);

  const messages = parse(await request.json().catch(() => null));
  if (!messages) return plain('Invalid message', 400);

  try {
    const content = await loadKnowledge(new URL(request.url).origin);
    const client = new Anthropic({ maxRetries: 1, timeout: 45_000 });
    const stream = client.beta.messages.stream(
      {
        model: 'claude-opus-5-6',
        max_tokens: 4000,
        output_config: { effort: 'low' },
        betas: ['server-side-fallback-2026-07-01'],
        fallbacks: 'default',
        system: [{ type: 'text', text: `${rules}\n\n<website>\n${content}\n</website>`, cache_control: { type: 'ephemeral' } }],
        messages,
      },
      { signal: request.signal },
    );

    const text = (async function* () {
      for await (const e of stream) {
        if (e.type === 'content_block_delta' && e.delta.type === 'text_delta') yield e.delta.text;
      }
    })();

    // Wait for the first words, so a failure can still be reported with a proper status
    const first = await text.next();
    if (first.done) return plain('I cannot help with that one. Please contact the team at /contact.', 200);

    const encoder = new TextEncoder();
    return new Response(
      new ReadableStream({
        async start(out) {
          out.enqueue(encoder.encode(first.value));
          try {
            for await (const piece of text) out.enqueue(encoder.encode(piece));
            out.close();
          } catch (error) {
            out.error(error);
          }
        },
        cancel: () => stream.abort(),
      }),
      { headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' } },
    );
  } catch (error) {
    if (error instanceof Anthropic.RateLimitError) return plain('Busy', 503);
    console.error('chat:', error instanceof Anthropic.APIError ? `API error ${error.status}` : error.message);
    return plain('Unavailable', 503);
  }
}
