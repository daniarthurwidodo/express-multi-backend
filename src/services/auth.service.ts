import { Auth } from '../lib/auth';

export class AuthService {
  constructor(private auth: Auth) {}

  getHandler() {
    return this.auth.handler;
  }

  async getSession(token: string) {
    // Add custom session logic here if needed
    return this.auth.api.getSession({ headers: { authorization: `Bearer ${token}` } });
  }
}
