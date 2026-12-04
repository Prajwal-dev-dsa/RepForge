import app from './app.js';
import env, { validateRequiredEnv } from './config/env.js';
import { connectDatabase, disconnectDatabase } from './config/db.js';

let serverInstance = null;

async function startServer() {
  try {
    validateRequiredEnv({ requireDb: true });
    await connectDatabase();

    serverInstance = app.listen(env.port, () => {
      console.log(`[server] RepForge API running on ${env.serverUrl} (${env.nodeEnv})`);
    });
  } catch (error) {
    console.error('[server] Startup aborted:', error.message);
    process.exit(1);
  }
}

async function shutdown(signal) {
  console.log(`[server] Received ${signal}. Shutting down gracefully...`);
  if (serverInstance) {
    await new Promise((resolve) => serverInstance.close(resolve));
  }
  await disconnectDatabase();
  process.exit(0);
}

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));

startServer();
