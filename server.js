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
