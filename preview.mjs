// Read-only local preview. Never accepts identity headers from the browser.
import { createServer } from 'node:http';
import './build.mjs';
import { access } from 'node:fs/promises';
await access('dist/server/index.js');
const { default: app } = await import('./dist/server/index.js');
const port = 4173, host = '127.0.0.1', origin = 'http://' + host + ':' + port;
const server = createServer(async (incoming, outgoing) => {
  if (incoming.headers.host !== host + ':' + port || !['GET','HEAD'].includes(incoming.method)) {
    outgoing.writeHead(403).end('Preview only.');
    return;
  }
  const url = new URL(incoming.url, origin);
  if (url.origin !== origin) { outgoing.writeHead(400).end(); return; }
  const response = await app.fetch(new Request(url, { method:'GET' }), {});
  outgoing.writeHead(response.status, Object.fromEntries(response.headers));
  outgoing.end(incoming.method === 'HEAD' ? undefined : Buffer.from(await response.arrayBuffer()));
});
server.listen(port, host, () => console.log('Portfolio preview: ' + origin));
