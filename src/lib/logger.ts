import pino, { Logger } from 'pino';

// Base logger configuration
const baseLogger = pino({
  transport: {
    target: 'pino-pretty',
    options: {
      colorize: true,
      translateTime: 'SYS:standard',
      ignore: 'pid,hostname',
    },
  },
});

/**
 * Creates a service-specific logger with contextual information
 * @param serviceName - Name of the service using the logger
 * @param additionalContext - Optional additional context to include in all logs
 */
export function createServiceLogger(
  serviceName: string,
  additionalContext?: Record<string, unknown>
): Logger {
  return baseLogger.child({
    service: serviceName,
    ...additionalContext,
  });
}

/**
 * Default application logger
 */
export const logger = baseLogger;

/**
 * Logger utility methods for common patterns
 */
export const loggerUtils = {
  /**
   * Log an HTTP request with timing
   */
  logRequest: (logger: Logger, method: string, path: string, statusCode: number, duration: number) => {
    logger.info({
      method,
      path,
      statusCode,
      duration: `${duration}ms`,
    }, 'HTTP Request');
  },

  /**
   * Log a database operation
   */
  logDbOperation: (logger: Logger, operation: string, table: string, duration?: number) => {
    logger.debug({
      operation,
      table,
      ...(duration && { duration: `${duration}ms` }),
    }, 'Database Operation');
  },

  /**
   * Log an external API call
   */
  logExternalCall: (logger: Logger, service: string, endpoint: string, statusCode?: number, duration?: number) => {
    logger.info({
      service,
      endpoint,
      ...(statusCode && { statusCode }),
      ...(duration && { duration: `${duration}ms` }),
    }, 'External API Call');
  },

  /**
   * Log an error with context
   */
  logError: (logger: Logger, error: Error, context?: Record<string, unknown>) => {
    logger.error({
      error: {
        message: error.message,
        stack: error.stack,
        name: error.name,
      },
      ...context,
    }, 'Error occurred');
  },
};

export default logger;
