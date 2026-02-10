import express, { Request, Response } from 'express';
import cors from 'cors';
import pinoHttp from 'pino-http';
import { logger } from './lib/logger';
import { database } from './lib/db';
import { createRouter } from './routes';
import { errorHandler, notFoundHandler } from './lib/middleware/errorHandler';
import { AuthController } from './controllers/auth.controller';
import { AuthService } from './services/auth.service';
import { createAuth } from './lib/auth';
import { HealthCheckResponse } from './types';

export function createApp() {
  const app = express();

  // Middleware
  app.use(cors());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));
  app.use(pinoHttp({ logger }));

  // Health check endpoint
  app.get('/health', async (_req: Request, res: Response<HealthCheckResponse>) => {
    const dbHealth = await database.checkHealth();
    
    const health: HealthCheckResponse = {
      status: dbHealth.status === 'healthy' ? 'ok' : 'degraded',
      timestamp: new Date().toISOString(),
      services: {
        database: dbHealth,
      },
    };

    const statusCode = dbHealth.status === 'healthy' ? 200 : 503;
    res.status(statusCode).json(health);
  });

  // Root endpoint
  app.get('/', (_req: Request, res: Response) => {
    res.json({ 
      message: 'Express Multi-Backend API',
      version: '2.0.0',
      endpoints: {
        health: '/health',
        auth: '/api/auth/*',
      },
    });
  });

  // Initialize dependencies
  const auth = createAuth();
  const authService = new AuthService(auth);
  const authController = new AuthController(authService);

  // Mount routes
  app.use(createRouter(authController));

  // Error handling (must be last)
  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
