import { betterAuth } from 'better-auth';
import { drizzleAdapter } from 'better-auth/adapters/drizzle';
import { database } from './db';
import * as schema from '../db/schema';
import { getConfig } from '../config/env';

export function createAuth() {
  const config = getConfig();
  
  return betterAuth({
    database: drizzleAdapter(database.getPool(), {
      provider: 'pg',
      schema,
    }),
    emailAndPassword: {
      enabled: true,
    },
    socialProviders: {
      ...(config.GITHUB_CLIENT_ID && config.GITHUB_CLIENT_SECRET && {
        github: {
          clientId: config.GITHUB_CLIENT_ID,
          clientSecret: config.GITHUB_CLIENT_SECRET,
        },
      }),
      ...(config.GOOGLE_CLIENT_ID && config.GOOGLE_CLIENT_SECRET && {
        google: {
          clientId: config.GOOGLE_CLIENT_ID,
          clientSecret: config.GOOGLE_CLIENT_SECRET,
        },
      }),
    },
  });
}

export type Auth = ReturnType<typeof createAuth>;
export type Session = ReturnType<typeof createAuth>['$Infer']['Session'];
