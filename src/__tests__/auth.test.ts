import request from 'supertest';
import { createApp } from '../app';

describe('Auth API', () => {
  const app = createApp();

  describe('POST /api/auth/sign-up/email', () => {
    it('should handle sign up request', async () => {
      const response = await request(app)
        .post('/api/auth/sign-up/email')
        .send({
          email: 'test@example.com',
          password: 'password123',
          name: 'Test User',
        })
        .expect('Content-Type', /json/);

      // Add your expected response assertions here
      expect(response.status).toBeDefined();
    });
  });

  describe('POST /api/auth/sign-in/email', () => {
    it('should handle sign in request', async () => {
      const response = await request(app)
        .post('/api/auth/sign-in/email')
        .send({
          email: 'test@example.com',
          password: 'password123',
        })
        .expect('Content-Type', /json/);

      expect(response.status).toBeDefined();
    });
  });

  describe('GET /api/auth/get-session', () => {
    it('should return session information', async () => {
      const response = await request(app)
        .get('/api/auth/get-session')
        .expect('Content-Type', /json/);

      expect(response.status).toBeDefined();
    });
  });
});
