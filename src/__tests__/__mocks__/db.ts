// Mock database for testing
export const database = {
  initialize: jest.fn().mockResolvedValue(undefined),
  close: jest.fn().mockResolvedValue(undefined),
  getDb: jest.fn().mockReturnValue({}),
  getPool: jest.fn().mockReturnValue({
    query: jest.fn().mockResolvedValue({ rows: [] }),
    connect: jest.fn().mockResolvedValue({
      query: jest.fn().mockResolvedValue({ rows: [] }),
      release: jest.fn(),
    }),
  }),
  getClient: jest.fn().mockResolvedValue({
    query: jest.fn().mockResolvedValue({ rows: [] }),
    release: jest.fn(),
  }),
  checkHealth: jest.fn().mockResolvedValue({
    status: 'healthy',
    message: 'Database is responsive',
    details: {
      responseTime: '10ms',
      totalConnections: 1,
      idleConnections: 1,
      waitingRequests: 0,
    },
  }),
};
