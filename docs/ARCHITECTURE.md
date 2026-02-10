# Architecture Documentation

## Overview

This application follows a modern, layered architecture with dependency injection, centralized configuration, and clear separation of concerns.

## Architecture Layers

```
┌─────────────────────────────────────────┐
│           Entry Point (index.ts)        │
│  - Server lifecycle management          │
│  - Graceful shutdown                    │
└─────────────────┬───────────────────────┘
                  │
┌─────────────────▼───────────────────────┐
│         Application (app.ts)            │
│  - Express app creation                 │
│  - Middleware setup                     │
│  - Dependency injection                 │
└─────────────────┬───────────────────────┘
                  │
┌─────────────────▼───────────────────────┐
│            Routes Layer                 │
│  - Route definitions                    │
│  - Request routing                      │
└─────────────────┬───────────────────────┘
                  │
┌─────────────────▼───────────────────────┐
│         Controllers Layer               │
│  - Request/Response handling            │
│  - Input validation                     │
└─────────────────┬───────────────────────┘
                  │
┌─────────────────▼───────────────────────┐
│          Services Layer                 │
│  - Business logic                       │
│  - Data transformation                  │
└─────────────────┬───────────────────────┘
                  │
┌─────────────────▼───────────────────────┐
│       Database/External Services        │
│  - Data persistence                     │
│  - Third-party integrations             │
└─────────────────────────────────────────┘
```

## Key Improvements

### 1. Dependency Injection
- Controllers receive services via constructor
- Services receive dependencies via constructor
- Easy to test and mock
- Clear dependency graph

### 2. Centralized Configuration
- `src/config/env.ts` - Single source of truth for environment variables
- Zod validation ensures type safety and runtime validation
- Fails fast on startup if configuration is invalid

### 3. Singleton Pattern for Shared Resources
- Database connection managed by singleton class
- Prevents multiple connection pools
- Centralized lifecycle management

### 4. Separation of Concerns
- **index.ts**: Server lifecycle only
- **app.ts**: Application setup and dependency wiring
- **routes/**: Route definitions
- **controllers/**: HTTP layer
- **services/**: Business logic
- **lib/**: Shared utilities

### 5. Error Handling
- Centralized error middleware
- Custom AppError class for operational errors
- Async error handling wrapper
- 404 handler for undefined routes

## Directory Structure

```
src/
├── config/
│   └── env.ts              # Environment configuration with validation
├── controllers/
│   └── auth.controller.ts  # HTTP request handlers
├── db/
│   └── schema.ts           # Database schema definitions
├── lib/
│   ├── auth.ts             # Better Auth configuration
│   ├── db.ts               # Database connection management
│   ├── logger.ts           # Logging utilities
│   └── middleware/
│       └── errorHandler.ts # Error handling middleware
├── routes/
│   ├── index.ts            # Main router
│   └── auth.route.ts       # Auth routes
├── services/
│   └── auth.service.ts     # Auth business logic
├── app.ts                  # Express app factory
└── index.ts                # Entry point
```

## Configuration Management

Environment variables are validated on startup using Zod:

```typescript
// src/config/env.ts
const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'production', 'test']),
  PORT: z.string().transform(Number),
  POSTGRES_HOST: z.string(),
  // ... more fields
});
```

Usage:
```typescript
import { getConfig } from './config/env';

const config = getConfig();
console.log(config.PORT); // Type-safe!
```

## Database Management

The Database class provides:
- Connection pooling
- Health checks
- Graceful shutdown
- Drizzle ORM integration

```typescript
import { database } from './lib/db';

// Initialize
await database.initialize();

// Use
const db = database.getDb();
const users = await db.select().from(schema.user);

// Health check
const health = await database.checkHealth();

// Cleanup
await database.close();
```

## Adding New Features

### 1. Add a new route

```typescript
// src/routes/user.route.ts
import { Router } from 'express';
import { UserController } from '../controllers/user.controller';

export function createUserRouter(userController: UserController): Router {
  const router = Router();
  
  router.get('/', userController.getUsers);
  router.post('/', userController.createUser);
  
  return router;
}
```

### 2. Create controller

```typescript
// src/controllers/user.controller.ts
import { Request, Response } from 'express';
import { UserService } from '../services/user.service';

export class UserController {
  constructor(private userService: UserService) {}

  getUsers = async (req: Request, res: Response) => {
    const users = await this.userService.getAllUsers();
    res.json(users);
  };
}
```

### 3. Create service

```typescript
// src/services/user.service.ts
import { database } from '../lib/db';
import * as schema from '../db/schema';

export class UserService {
  async getAllUsers() {
    const db = database.getDb();
    return db.select().from(schema.user);
  }
}
```

### 4. Wire dependencies in app.ts

```typescript
// src/app.ts
const userService = new UserService();
const userController = new UserController(userService);

app.use('/api/users', createUserRouter(userController));
```

## Testing Strategy

The architecture supports easy testing:

```typescript
// Mock dependencies
const mockAuthService = {
  getHandler: jest.fn(),
};

// Inject mocks
const controller = new AuthController(mockAuthService);

// Test
await controller.handleAuth(mockReq, mockRes);
expect(mockAuthService.getHandler).toHaveBeenCalled();
```

## Best Practices

1. **Keep controllers thin** - Only handle HTTP concerns
2. **Business logic in services** - Reusable across different interfaces
3. **Validate early** - Use Zod schemas for input validation
4. **Use dependency injection** - Makes testing easier
5. **Handle errors properly** - Use AppError for operational errors
6. **Log appropriately** - Use structured logging with context
7. **Type everything** - Leverage TypeScript's type system

## Migration from Old Architecture

### Before
```typescript
// Tightly coupled, hard to test
export const auth = betterAuth({ ... });
export const authService = new AuthService();
```

### After
```typescript
// Dependency injection, easy to test
const auth = createAuth();
const authService = new AuthService(auth);
const authController = new AuthController(authService);
```

## Environment Variables

Required:
- `POSTGRES_PASSWORD` - Database password
- `POSTGRES_DB` - Database name

Optional (with defaults):
- `NODE_ENV` - Environment (default: development)
- `PORT` - Server port (default: 3000)
- `POSTGRES_HOST` - Database host (default: localhost)
- `POSTGRES_PORT` - Database port (default: 5432)
- `POSTGRES_USER` - Database user (default: postgres)
- `GITHUB_CLIENT_ID` - GitHub OAuth client ID
- `GITHUB_CLIENT_SECRET` - GitHub OAuth client secret
- `GOOGLE_CLIENT_ID` - Google OAuth client ID
- `GOOGLE_CLIENT_SECRET` - Google OAuth client secret
