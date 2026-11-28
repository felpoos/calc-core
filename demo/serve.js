import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { evaluate } from '../src/index.js';

const here = dirname(fileURLToPath(import.meta.url));
const ui = join(here, 'demo.html');
const port = Number(process.env.PORT ?? 4173);

// The browser UI owns keystrokes and display state; this handler owns only
// the arithmetic, exactly the boundary the library is built around.
createServer(async (req, res) => {
  const url = new URL(req.url, `http://localhost:${port}`);

  if (url.pathname === '/api/evaluate') {
    const expression = url.searchParams.get('q') ?? '';
    try {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ result: evaluate(expression) }));
    } catch (err) {
      res.writeHead(400, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: err.name, message: err.message }));
    }
    return;
  }

  try {
    const html = await readFile(ui, 'utf8');
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(html);
  } catch {
    res.writeHead(500);
    res.end('demo.html not found');
  }
}).listen(port, () => {
  console.log(`calc-core demo on http://localhost:${port}`);
});
