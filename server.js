const http = require('node:http');
const os = require('node:os');

const port = Number(process.env.PORT || 3000);
const startedAt = new Date();

const server = http.createServer((req, res) => {
  if (req.url === '/health') {
    res.writeHead(200, { 'content-type': 'application/json' });
    res.end(JSON.stringify({
      status: 'ok',
      app: 'lil-beats-fastploy-demo',
      hostname: os.hostname(),
      startedAt: startedAt.toISOString(),
      uptimeSeconds: Math.floor(process.uptime())
    }));
    return;
  }

  res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
  res.end(`<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Lil Beats Fastploy Demo</title>
  <style>
    body { font-family: Inter, ui-sans-serif, system-ui, sans-serif; margin: 0; min-height: 100vh; display: grid; place-items: center; background: #10140f; color: #f4f1e8; }
    main { width: min(680px, calc(100% - 40px)); padding: 40px; border: 1px solid #394233; border-radius: 24px; background: #171d15; }
    .eyebrow { color: #b7c99a; letter-spacing: .14em; text-transform: uppercase; font-size: 12px; font-weight: 700; }
    h1 { font-size: clamp(36px, 7vw, 64px); line-height: .95; margin: 14px 0; }
    p { color: #d8d2c2; font-size: 18px; line-height: 1.6; }
    code { background: #0c100b; padding: 3px 7px; border-radius: 7px; }
  </style>
</head>
<body>
  <main>
    <div class="eyebrow">Fastploy deployment test</div>
    <h1>Lil Beats demo is live.</h1>
    <p>This tiny Node application was created to test connecting GitHub, building, deploying, routing, and health checks on Fastploy.</p>
    <p>Health endpoint: <code>/health</code></p>
  </main>
</body>
</html>`);
});

server.listen(port, '0.0.0.0', () => {
  console.log(`lil-beats-fastploy-demo listening on ${port}`);
});
