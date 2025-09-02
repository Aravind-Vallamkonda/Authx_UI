/*
import express from 'express';
import { createProxyMiddleware } from 'http-proxy-middleware';

const app = express();

// Log ALL requests to the UI server
app.use((req, _res, next) => { console.log(`[ui] ${req.method} ${req.url}`); next(); });

// Proxy FIRST, then static
app.use('/api', createProxyMiddleware({
  target: 'http://localhost:8080',
  changeOrigin: true,
  xfwd: true,
  logLevel: 'debug',
  pathRewrite: (path) => '/api' + path,
  onProxyReq(proxyReq) { proxyReq.removeHeader('origin'); },
  onProxyRes(proxyRes, req) { console.log(`→ ${req.method} ${req.url} :: ${proxyRes.statusCode}`); }
}));

app.use(express.static('public'));

app.listen(5173, () => console.log('AUthx UI on http://localhost:5173'));

*/

// server.js
import express from 'express';
import { createProxyMiddleware } from 'http-proxy-middleware';

const app = express();

app.use((req, _res, next) => { console.log(`[ui] ${req.method} ${req.url}`); next(); });

app.use('/api', createProxyMiddleware({
  target: 'http://localhost:8080',
  changeOrigin: true,
  xfwd: true,
  logLevel: 'debug',

  // IMPORTANT: you don't need to rewrite; let the mount path "/api" pass through unchanged
  // Remove pathRewrite, or if you keep it, make it a no-op:
  pathRewrite: (path) => '/api' + path,
  onProxyReq(proxyReq) {
    // optional: removing Origin avoids some CORS complications in dev
    proxyReq.removeHeader('origin');
  },
  onProxyRes(proxyRes, req) {
    console.log(`→ ${req.method} ${req.url} :: ${proxyRes.statusCode}`);
  },

  // These are usually not needed when backend doesn't set a Domain, but harmless in dev:
  // cookieDomainRewrite: 'localhost', // or '' to accept backend domain as UI's origin
  // cookiePathRewrite: '/api/auth=/api/auth' // keep the same path if you ever change mounts
}));

app.use(express.static('public'));

//app.listen(5173, () => console.log('Authx UI on http://localhost:5173'));
app.listen(5173,'0.0.0.0', () => console.log('Authx UI on http://localhost:5173'));

