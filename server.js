const http = require('http');
const fs = require('fs');
const html = fs.readFileSync('index.html');
http.createServer((_, res) => { res.writeHead(200, {'Content-Type':'text/html; charset=utf-8'}); res.end(html); })
  .listen(process.env.PORT || 3000, () => console.log('Running'));
