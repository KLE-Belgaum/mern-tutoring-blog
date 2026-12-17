import { resolve } from 'node:path';
import { existsSync } from 'node:fs';
import { z } from 'zod';

const environmentSchema = z.object({
  PORT: z.coerce.number().int().min(1).max(65535).default(4000),
  CLIENT_ORIGIN: z.string().default('http://localhost:5173,http://127.0.0.1:5173'),
  MONGODB_URI: z.string().min(1).optional(),
  BLOG_CONTENT_DIR: z.string().min(1).optional(),
});

export function readConfig() {
  const env = environmentSchema.parse(process.env);
  const packagedContent = resolve(import.meta.dirname, '..', 'content');
  const localContent = resolve(process.cwd(), '..', 'client', 'src', 'features', 'blogs', 'content');
  return {
    port: env.PORT,
    clientOrigins: env.CLIENT_ORIGIN.split(',').map((origin) => z.url().parse(origin.trim())),
    mongoUri: env.MONGODB_URI,
    contentDir: env.BLOG_CONTENT_DIR
      ? resolve(env.BLOG_CONTENT_DIR)
      : existsSync(packagedContent) ? packagedContent : localContent,
  };
}
