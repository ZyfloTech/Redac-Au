interface Turn {
  role: 'user' | 'assistant';
  content: string;
}
interface Answer {
  q: string;
  a: string;
  href: string;
  k?: string;
}

const KEY = 'redac-chat';
const root = document.querySelector<HTMLElement>('#chat')!;
const panel = root.querySelector<HTMLElement>('.chat-panel')!;
const opener = root.querySelector<HTMLButtonElement>('.chat-open')!;
const log = root.querySelector<HTMLElement>('.chat-log')!;
const starters = root.querySelector<HTMLElement>('.chat-starters')!;
const form = root.querySelector<HTMLFormElement>('form')!;
const input = form.querySelector<HTMLInputElement>('input')!;
const send = form.querySelector<HTMLButtonElement>('button')!;

let turns: Turn[] = [];
let live = true;
let busy = false;

/* ---------- Showing messages ---------- */
const linkable = /(\/(?:services|insights|contact|about|who-we-help)(?:\/[a-z0-9-]+)?\b|[\w.]+@[\w-]+(?:\.[a-z]+)+|\(03\) 8372 4008|\+61 3 8372 4008)/g;

// Text is only ever added as text, never as HTML
function write(el: HTMLElement, text: string) {
  el.replaceChildren(
    ...text.split(linkable).map((part, i) => {
      if (i % 2 === 0) return part;
      const a = document.createElement('a');
      a.href = part.startsWith('/') ? part : part.includes('@') ? `mailto:${part}` : 'tel:+61383724008';
      a.textContent = part;
      return a;
    }),
  );
}

function bubble(who: 'user' | 'bot', text = '') {
  const p = document.createElement('p');
  p.className = `chat-msg ${who}`;
  write(p, text);
  log.append(p);
  log.scrollTop = log.scrollHeight;
  return p;
}

/* ---------- Ready answers, used when the AI service is not connected ---------- */
const common = new Set('a an and are as at be by can do does for from have how i if in is it me my need of on or our please should that the there this to us we what when where which who why will with you your about tell know want get much many some any'.split(' '));
const words = (s: string) => (s.toLowerCase().match(/[a-z0-9]+/g) ?? []).filter((w) => !common.has(w)).map((w) => w.replace(/(ing|ed|ies|s)$/, '').slice(0, 7));
let answers: Promise<Answer[]> | undefined;

async function lookUp(question: string) {
  answers ??= fetch('/assistant.json').then((r) => r.json());
  const list = await answers;
  const sets = list.map((x) => ({ q: new Set(words(`${x.q} ${x.k ?? ''}`)), a: new Set(words(x.a)) }));
  const rare = (w: string) => Math.log(1 + list.length / (1 + sets.filter((s) => s.q.has(w) || s.a.has(w)).length));
  const asked = [...new Set(words(question))];
  // The share of the question that an entry covers. Rare words count for more, and words we have never used count against it.
  const total = asked.reduce((n, w) => n + rare(w), 0);
  const scores = sets.map((s) => asked.reduce((n, w) => n + (s.q.has(w) ? 1 : s.a.has(w) ? 0.4 : 0) * rare(w), 0) / total - s.q.size * 0.004);
  const best = scores.indexOf(Math.max(...scores));
  if (!asked.length || scores[best] < 0.5) return 'I do not have a ready answer for that. Our team can help: call (03) 8372 4008 or write to us at /contact.';
  return `${list[best].q}\n${list[best].a}\n\nMore at ${list[best].href}`;
}

/* ---------- Asking ---------- */
async function ask(question: string) {
  if (busy) return;
  busy = send.disabled = true;
  starters.hidden = true;
  bubble('user', question);
  // Keep the most recent exchanges, always starting with a visitor's message
  turns = [...turns.slice(-14), { role: 'user', content: question }];
  const out = bubble('bot');
  out.classList.add('wait');
  log.setAttribute('aria-busy', 'true');
  let reply = '';

  if (live) {
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: turns }),
      });
      if (res.status === 429) reply = 'You have sent a lot of messages. Please wait a few minutes, or call (03) 8372 4008.';
      else if (!res.ok || !res.body || !res.headers.get('content-type')?.startsWith('text/plain')) live = false;
      else {
        const reader = res.body.pipeThrough(new TextDecoderStream()).getReader();
        for (let part = await reader.read(); !part.done; part = await reader.read()) {
          reply += part.value;
          out.classList.remove('wait');
          write(out, reply);
          log.scrollTop = log.scrollHeight;
        }
      }
    } catch {
      if (reply) reply += '… The connection dropped. Please ask again, or contact us at /contact.';
      else live = false;
    }
  }

  reply ||= await lookUp(question).catch(() => 'I cannot answer right now. Please call (03) 8372 4008 or write to us at /contact.');
  out.classList.remove('wait');
  write(out, reply);
  log.scrollTop = log.scrollHeight;
  log.removeAttribute('aria-busy');
  turns.push({ role: 'assistant', content: reply });
  try {
    sessionStorage.setItem(KEY, JSON.stringify(turns));
  } catch {}
  busy = send.disabled = false;
}

/* ---------- Opening and closing ---------- */
function toggle(open: boolean) {
  panel.hidden = !open;
  root.classList.toggle('on', open);
  opener.setAttribute('aria-expanded', String(open));
  if (open) {
    input.focus();
    log.scrollTop = log.scrollHeight;
  } else opener.focus();
}

opener.addEventListener('click', () => toggle(panel.hidden));
root.querySelector('.chat-x')!.addEventListener('click', () => toggle(false));
panel.addEventListener('keydown', (e) => e.key === 'Escape' && toggle(false));
starters.addEventListener('click', (e) => {
  const b = (e.target as HTMLElement).closest('button');
  if (b) {
    input.focus();
    ask(b.textContent!);
  }
});
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const q = input.value.trim();
  if (!q || busy) return;
  input.value = '';
  ask(q);
});

// The conversation follows the visitor from page to page, and is gone when the tab closes
try {
  turns = JSON.parse(sessionStorage.getItem(KEY) ?? '[]');
  turns.forEach((t) => bubble(t.role === 'user' ? 'user' : 'bot', t.content));
  starters.hidden = turns.length > 0;
} catch {
  turns = [];
}
