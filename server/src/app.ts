import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import { createBlogRouter } from './modules/blogs/blog.routes.ts';
import { createBlogService } from './modules/blogs/blog.service.ts';
import { errorHandler } from './middleware/errorHandler.ts';

interface AppOptions {
  contentDir: string;
  clientOrigins?: string[];
  databaseEnabled?: boolean;
}

export function createApp({ contentDir, clientOrigins = [], databaseEnabled = false }: AppOptions) {
  const app = express();
  app.disable('x-powered-by');
  app.use(cors({ origin: clientOrigins }));
  app.get('/api/health', (_request, response) => {
    const connected = mongoose.connection.readyState === 1;
    response.status(databaseEnabled && !connected ? 503 : 200).json({
      status: databaseEnabled && !connected ? 'degraded' : 'ok',
      service: 'stacknotes-api',
      database: databaseEnabled ? connected ? 'connected' : 'disconnected' : 'disabled',
    });
  });
  app.use('/api', createBlogRouter(createBlogService(contentDir)));
  app.use((_request, response) => {
    response.status(404).json({ error: { message: 'API route not found' } });
  });
  app.use(errorHandler);
  return app;
}
