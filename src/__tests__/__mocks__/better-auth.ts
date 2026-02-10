// Mock for better-auth
export const betterAuth = jest.fn(() => ({
  handler: jest.fn((req: any, res: any) => {
    res.json({ message: 'Mocked auth handler' });
  }),
}));

export const drizzleAdapter = jest.fn();
