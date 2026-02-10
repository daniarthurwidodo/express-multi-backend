import { Pool, PoolClient } from 'pg';
import { drizzle, NodePgDatabase } from 'drizzle-orm/node-postgres';
import { createServiceLogger } from './logger';
import * as schema from '../db/schema';
import { getConfig } from '../config/env';

const logger = createServiceLogger('database');

export class Database {
  private pool: Pool | null = null;
  private db: NodePgDatabase<typeof schema> | null = null;

  async initialize(): Promise<void> {
    try {
      logger.info('Initializing database connection...');

      const config = getConfig();
      
      this.pool = new Pool({
        host: config.POSTGRES_HOST,
        port: config.POSTGRES_PORT,
        user: config.POSTGRES_USER,
        password: config.POSTGRES_PASSWORD,
        database: config.POSTGRES_DB,
        max: 20,
        idleTimeoutMillis: 30000,
        connectionTimeoutMillis: 2000,
      });

      this.db = drizzle(this.pool, { schema });

      // Test connection
      const client = await this.pool.connect();
      await client.query('SELECT NOW()');
      client.release();

      logger.info({
        host: config.POSTGRES_HOST,
        port: config.POSTGRES_PORT,
        database: config.POSTGRES_DB,
      }, 'Database connected successfully');

      this.pool.on('error', (err) => {
        logger.error(err, 'Unexpected database pool error');
      });

    } catch (error) {
      logger.error(error, 'Failed to initialize database');
      throw error;
    }
  }

  async close(): Promise<void> {
    if (this.pool) {
      try {
        logger.info('Closing database connections...');
        await this.pool.end();
        this.pool = null;
        this.db = null;
        logger.info('Database connections closed successfully');
      } catch (error) {
        logger.error(error, 'Error closing database connections');
        throw error;
      }
    }
  }

  getDb(): NodePgDatabase<typeof schema> {
    if (!this.db) {
      throw new Error('Database not initialized. Call initialize() first.');
    }
    return this.db;
  }

  getPool(): Pool {
    if (!this.pool) {
      throw new Error('Database not initialized. Call initialize() first.');
    }
    return this.pool;
  }

  async getClient(): Promise<PoolClient> {
    return await this.getPool().connect();
  }

  async checkHealth(): Promise<{
    status: 'healthy' | 'unhealthy';
    message: string;
    details?: Record<string, unknown>;
  }> {
    try {
      if (!this.pool) {
        return {
          status: 'unhealthy',
          message: 'Database not initialized',
        };
      }

      const start = Date.now();
      await this.pool.query('SELECT 1 as health_check');
      const duration = Date.now() - start;

      return {
        status: 'healthy',
        message: 'Database is responsive',
        details: {
          responseTime: `${duration}ms`,
          totalConnections: this.pool.totalCount,
          idleConnections: this.pool.idleCount,
          waitingRequests: this.pool.waitingCount,
        },
      };
    } catch (error) {
      logger.error(error, 'Database health check failed');
      return {
        status: 'unhealthy',
        message: error instanceof Error ? error.message : 'Unknown error',
      };
    }
  }
}

// Singleton instance
export const database = new Database();
