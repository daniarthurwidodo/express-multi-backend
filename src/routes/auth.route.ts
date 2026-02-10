import { Router } from 'express';
import { AuthController } from '../controllers/auth.controller';

export function createAuthRouter(authController: AuthController): Router {
  const router = Router();

  // Better Auth handles all auth routes automatically
  // Forward all requests to Better Auth handler
  router.use(authController.handleAuth);

  return router;
}
