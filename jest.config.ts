import type { Config } from 'jest';

const config: Config = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  roots: ['<rootDir>/src'],
  testMatch: ['**/__tests__/**/*.test.ts'],
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1',
    '^better-auth$': '<rootDir>/src/__tests__/__mocks__/better-auth.ts',
    '^better-auth/adapters/drizzle$': '<rootDir>/src/__tests__/__mocks__/better-auth.ts',
    '^@/lib/db$': '<rootDir>/src/__tests__/__mocks__/db.ts',
  },
  collectCoverageFrom: [
    'src/**/*.ts',
    '!src/**/*.d.ts',
    '!src/**/__tests__/**',
  ],
  coverageDirectory: 'coverage',
  verbose: true,
  setupFilesAfterEnv: ['<rootDir>/src/__tests__/setup.ts'],
};

export default config;
