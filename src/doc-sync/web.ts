// Process entry point for `npm run web`. Like bin.ts it has intentional top-level side effects:
// it reads env, opens a socket and wires real I/O. It binds to loopback only.
import { createServer } from 'node:http';
import process from 'node:process';
import { readConfig } from './config.js';
import { handleWebRequest } from './web-handler.js';

const DEFAULT_PORT = 3000;
const HOST = '127.0.0.1';
const MAX_BODY_BYTES = 1024;

const port = Number(process.env['PORT'] ?? DEFAULT_PORT);
const { token } = readConfig(process.env);

const server = createServer((req, res) => {
  const chunks: Buffer[] = [];
  let size = 0;
  req.on('data', (chunk: Buffer) => {
    size += chunk.length;
    // Stop buffering oversized bodies; the handler answers 413 for what was kept.
    if (size <= MAX_BODY_BYTES + 1) chunks.push(chunk);
  });
  req.on('end', () => {
    const path = new URL(req.url ?? '/', `http://${HOST}`).pathname;
    handleWebRequest(
      req.method ?? 'GET',
      path,
      Buffer.concat(chunks).toString('utf8'),
      {
        fetch: (input, init) => fetch(input, init),
        now: () => new Date(),
        token,
      },
    ).then(
      (response) => {
        res.writeHead(response.status, {
          'Content-Type': response.contentType,
          'Content-Security-Policy':
            "default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; connect-src 'self'",
          'X-Content-Type-Options': 'nosniff',
        });
        res.end(response.body);
      },
      () => {
        res.writeHead(500);
        res.end();
      },
    );
  });
});

server.listen(port, HOST, () => {
  process.stdout.write(`doc-sync web UI: http://${HOST}:${port}\n`);
});
