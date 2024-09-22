const express = require('express');
const next = require('next');
const path = require('path');
const { createServer } = require('http');
const { parse } = require('url');

const dev = process.env.NODE_ENV !== 'production';
const app = next({ dev });
const handle = app.getRequestHandler();

app.prepare().then(() => {
 const server = express();

 // Serve static files from the "public" directory
 server.use('/public', express.static(path.join(__dirname, 'public')));

 // Handle all requests with Next.js
 server.all('*', (req, res) => {
  const parsedUrl = parse(req.url, true);
  handle(req, res, parsedUrl);
 });

 const port = process.env.PORT || 3000;
 createServer(server).listen(port, (err) => {
  if (err) throw err;
  console.log(`> Ready on http://localhost:${port}`);
 });
});
