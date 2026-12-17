import { createApp } from './app.ts';
import { readConfig } from './config/env.ts';
import { connectDatabase, disconnectDatabase } from './config/database.ts';
import { readCatalog } from './modules/blogs/blog.service.ts';

try {
  const config = readConfig();
  const blogs = await readCatalog(config.contentDir);
  await connectDatabase(config.mongoUri);
  const app = createApp({
    contentDir: config.contentDir,
    clientOrigins: config.clientOrigins,
    databaseEnabled: !!config.mongoUri,
  });
  const server = app.listen(config.port, '127.0.0.1', () => {
    console.info(`Stacknotes API listening at http://127.0.0.1:${config.port}`);
    console.info(`Discovered ${blogs.length} tutorial(s) from ${config.contentDir}`);
  });
  server.on('error', (error) => {
    console.error('API listener failed:', error);
    void disconnectDatabase().finally(() => process.exit(1));
  });
  let stopping = false;
  function shutdown() {
    if (stopping) return;
    stopping = true;
    const timeout = setTimeout(() => {
      console.error('Graceful shutdown timed out');
      process.exit(1);
    }, 10000).unref();
    server.close((error) => {
      void disconnectDatabase().then(() => {
        clearTimeout(timeout);
        if (error) console.error('API shutdown failed:', error);
        process.exit(error ? 1 : 0);
      }).catch((failure: unknown) => {
        console.error('Database shutdown failed:', failure);
        process.exit(1);
      });
    });
  }
  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
} catch (error) {
  console.error('API startup failed:', error);
  process.exitCode = 1;
}
