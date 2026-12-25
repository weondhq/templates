import { createServer } from 'node:http';
import { docsPage } from './docs.js';

const port = Number(process.env.PORT ?? 3000);
if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error('PORT must be an integer between 1 and 65535');
}

const server = createServer((request, response) => {
  response.setHeader('Content-Type', 'application/json; charset=utf-8');
  response.setHeader('X-Content-Type-Options', 'nosniff');
  response.setHeader('Cache-Control', 'no-store');
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.writeHead(405, { Allow: 'GET, HEAD' });
    return response.end(JSON.stringify({ error: 'Method not allowed' }));
  }

  const path = request.url.split('?')[0];
  if (path === '/healthz') return response.end(JSON.stringify({ ok: true }));
  if (path === '/') {
    response.setHeader('Vary', 'Accept');
    if (request.headers.accept?.includes('text/html')) {
      response.setHeader('Content-Type', 'text/html; charset=utf-8');
      return response.end(docsPage);
    }
    return response.end(JSON.stringify({ message: 'Hello from Weond' }));
  }
  response.writeHead(404);
  response.end(JSON.stringify({ error: 'Not found' }));
});

server.listen(port, '0.0.0.0');
process.once('SIGTERM', () => server.close());
