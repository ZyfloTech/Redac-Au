import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

/* Runs api/chat.js during `npm run dev`, as Vercel does in production */
const chatInDev = {
  name: 'chat-in-dev',
  configureServer(server) {
    server.middlewares.use('/api/chat', async (req, res) => {
      const chunks = [];
      for await (const c of req) chunks.push(c);
      const { POST } = await server.ssrLoadModule('/api/chat.js');
      const reply = await POST(
        new Request(`http://${req.headers.host}/api/chat`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: Buffer.concat(chunks) }),
      );
      res.writeHead(reply.status, Object.fromEntries(reply.headers));
      for await (const part of reply.body) res.write(part);
      res.end();
    });
  },
};

export default defineConfig({
  site: 'https://www.redacassociates.com.au',
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: [sitemap()],
  devToolbar: { enabled: false },
  vite: { plugins: [chatInDev] },
});
