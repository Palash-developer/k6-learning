// server.js
const http = require('http');
const { URL } = require('url');

const server = http.createServer((req, res) => {
  const requestUrl = new URL(req.url, `http://${req.headers.host}`);

  // Only handle /test route
  if (requestUrl.pathname === '/test') {
    // delay is optional: /test          -> fast (200)
    //                  /test?delay=2000 -> slow (201)
    const delayParam = requestUrl.searchParams.get('delay');
    let delay = parseInt(delayParam, 10);

    if (isNaN(delay)) delay = 0;              // default 0 ms
    const safeDelay = Math.min(Math.max(delay, 0), 10000); // clamp 0–10000 ms

    const isSlow = safeDelay > 0;
    const statusCode = isSlow ? 201 : 200;    // 201 when delayed, 200 when fast

    setTimeout(() => {
      res.writeHead(statusCode, { 'Content-Type': 'application/json' });
      res.end(
        JSON.stringify({
          message: isSlow ? 'slow response created' : 'fast response ok',
          delay_ms: safeDelay,
          http_status: statusCode,
        })
      );
    }, safeDelay);
  } else {
    // Any other route = 404
    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'Not Found' }));
  }
});

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
