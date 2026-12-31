const http = require('node:http');
const { createReadStream } = require('node:fs');
const { join } = require('node:path');

const port = Number(process.env.PORT || 4174);
const page = join(__dirname, 'index.html');

http.createServer((request, response) => {
  const pathname = new URL(request.url, 'http://localhost').pathname;
  if ((request.method !== 'GET' && request.method !== 'HEAD') || (pathname !== '/' && pathname !== '/index.html')) {
    response.writeHead(404);
    response.end();
    return;
  }

  response.writeHead(200, {
    'content-type': 'text/html; charset=utf-8',
    'cache-control': 'no-store',
  });
  if (request.method === 'HEAD') response.end();
  else createReadStream(page).pipe(response);
}).listen(port, '0.0.0.0', () => {
  console.log(`Lantern Run preview listening on port ${port}`);
});
