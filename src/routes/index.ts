import { Router } from 'express';
import { createAuthRouter } from './auth.route';
import { AuthController } from '../controllers/auth.controller';

export function createRouter(authController: AuthController): Router {
  const router = Router();

  // Mount auth routes
  router.use('/api/auth', createAuthRouter(authController));

  // Add other routes here
  // router.use('/api/users', createUserRouter(userController));

  return router;
}
