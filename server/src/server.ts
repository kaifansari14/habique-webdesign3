import { createApp } from './app.js';
import { connectDatabase } from './config/database.js';
import { ENV } from './config/env.js';
import { seedDatabaseIfEmpty } from './seed/index.js';

const startServer = async () => {
  try {
    console.log('🏛️  Starting Habique Architecture Platform Server...');
    
    // Connect to Database
    await connectDatabase();

    // Auto-seed initial demo content and admin if database is pristine
    await seedDatabaseIfEmpty();

    const app = createApp();

    const server = app.listen(ENV.PORT, () => {
      console.log(`✨ Habique Server running on port ${ENV.PORT} [${ENV.NODE_ENV}]`);
      console.log(`🔗 API Base URL: http://localhost:${ENV.PORT}/api`);
      console.log(`🌐 Allowed Client: ${ENV.CLIENT_URL}`);
    });

    // Graceful Shutdown
    const shutdown = () => {
      console.log('🛑 Gracefully shutting down Habique Server...');
      server.close(() => {
        console.log('Process terminated.');
        process.exit(0);
      });
    };

    process.on('SIGTERM', shutdown);
    process.on('SIGINT', shutdown);
  } catch (error) {
    console.error('Fatal error during server startup:', error);
    process.exit(1);
  }
};

startServer();
