import { createProxyMiddleware } from 'http-proxy-middleware';
import { Request, Response } from 'express';

export const AuthProxy = createProxyMiddleware({
  target: 'http://localhost:3001',
  changeOrigin: true,
  pathRewrite: (path) => `/auth${path}`,
  on: {
    error: (err: Error, req: Request, res: Response) => {
      console.error(err);
      res.status(500).send('For ${req.url} Something went wrong');
    },
    proxyReq: (proxyReq, req: Request) => {
      proxyReq.setHeader('x-gateway', 'api-gateway');
      console.log('[API-GATEWAY]->[AUTH]', req.url);
    },
  },
});
