import { Request } from 'express';
import { AuthService } from '../services/auth.service';

export class AuthController {
  constructor(private authService: AuthService) {}

  handleAuth = async (req: Request) => {
    const handler = this.authService.getHandler();
    // Better Auth handler expects a Web Request, not Express Request
    // It handles the response internally
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return handler(req as any);
  };
}
