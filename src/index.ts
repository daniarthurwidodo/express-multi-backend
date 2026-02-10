import { logger } from './lib/logger';
import { database } from './lib/db';
import { loadConfig, getConfig } from './config/env';
import { createApp } from './app';

let server: ReturnType<ReturnType<typeof createApp>['listen']> | null = null;

async function startServer() {
  try {
    logger.info('Starting server...');
    
    // Load and validate environment configuration
    loadConfig();
    const config = getConfig();
    
    // Initialize database connection
    await database.initialize();
    
    // Create Express app
    const app = createApp();
    
    // Start server
    server = app.listen(config.PORT, () => {
      logger.info(`Server is running on port ${config.PORT}`);
      logger.info(`Environment: ${config.NODE_ENV}`);
      logger.info(`Health check available at http://localhost:${config.PORT}/health`);
    });

    server.on('error', (error: NodeJS.ErrnoException) => {
      if (error.code === 'EADDRINUSE') {
        logger.error(`Port ${config.PORT} is already in use`);
      } else {
        logger.error(error, 'Server error');
      }
      process.exit(1);
    });

  } catch (error) {
    logger.error(error, 'Failed to start server');
    process.exit(1);
  }
}

async function shutdownServer(signal: string) {
  logger.info(`${signal} received, starting graceful shutdown...`);

  try {
    await database.close();
  } catch (error) {
    logger.error(error, 'Error closing database during shutdown');
  }

  if (server) {
    server.close((err: Error | undefined) => {
      if (err) {
        logger.error(err, 'Error during server shutdown');
        process.exit(1);
      }
      
      logger.info('Server closed successfully');
      process.exit(0);
    });

    setTimeout(() => {
      logger.error('Forced shutdown after timeout');
      process.exit(1);
    }, 10000);
  } else {
    process.exit(0);
  }
}

// Handle shutdown signals
process.on('SIGTERM', () => shutdownServer('SIGTERM'));
process.on('SIGINT', () => shutdownServer('SIGINT'));

process.on('uncaughtException', (error: Error) => {
  logger.error(error, 'Uncaught exception');
  shutdownServer('uncaughtException');
});

process.on('unhandledRejection', (reason: unknown) => {
  logger.error({ reason }, 'Unhandled rejection');
  shutdownServer('unhandledRejection');
});

// Start the server
startServer();
