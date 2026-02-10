# Migration Guide: Old to New Architecture

## Overview of Changes

This refactor modernizes the codebase with:
- ✅ Dependency injection for better testability
- ✅ Centralized configuration with validation
- ✅ Singleton pattern for database management
- ✅ Proper separation of concerns
- ✅ Type-safe environment variables
- ✅ Better error handling

## Breaking Changes

### 1. Environment Variables

**Before:**
```env
DATABASE_URL=postgresql://...
BETTER_AUTH_SECRET=...
BETTER_AUTH_URL=...
```

**After:**
```env
NODE_ENV=development
PORT=3000
POSTGRES_HOST=localhost
POSTGRES_PORT=5432
POSTGRES_USER=postgres
POSTGRES_PASSWORD=your_password
POSTGRES_DB=mydb
```

**Action Required:**
- Update your `.env` file to match `.env.example`
- Remove `DATABASE_URL`, `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`
- Add individual PostgreSQL connection parameters

### 2. Database Access

**Before:**
```typescript
import { getDb, getPool } from './lib/db';

const db = getDb();
const pool = getPool();
```

**After:**
```typescript
import { database } from './lib/db';

const db = database.getDb();
const pool = database.getPool();
```

**Action Required:**
- Update all imports from `./lib/db`
- Change function calls to method calls on `database` singleton

### 3. Auth Instance

**Before:**
```typescript
import { auth } from './lib/auth';

// Direct usage
auth.handler(req, res);
```

**After:**
```typescript
import { createAuth } from './lib/auth';

// Create instance
const auth = createAuth();
auth.handler(req);
```

**Action Required:**
- Auth is now created via factory function
- Better Auth handler only takes one argument (Web Request)

### 4. Application Structure

**Before:**
```typescript
// index.ts had everything
const app = express();
app.use(cors());
// ... all setup in one file
```

**After:**
```typescript
// index.ts - Server lifecycle only
import { createApp } from './app';
const app = createApp();

// app.ts - Application setup
export function createApp() {
  const app = express();
  // ... setup
  return app;
}
```

**Action Required:**
- No changes needed if you're just running the server
- If you have custom middleware, add it in `app.ts`

## New Features

### 1. Configuration Validation

Environment variables are now validated on startup:

```typescript
import { getConfig } from './config/env';

const config = getConfig();
// TypeScript knows all available config keys!
console.log(config.PORT); // number
console.log(config.POSTGRES_HOST); // string
```

If required variables are missing, the app will fail fast with clear error messages.

### 2. Health Check Improvements

The health check now includes more database metrics:

```json
{
  "status": "ok",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "services": {
    "database": {
      "status": "healthy",
      "message": "Database is responsive",
      "details": {
        "responseTime": "5ms",
        "totalConnections": 2,
        "idleConnections": 1,
        "waitingRequests": 0
      }
    }
  }
}
```

### 3. Dependency Injection

Services and controllers now use constructor injection:

```typescript
// Easy to test!
const mockService = { getHandler: jest.fn() };
const controller = new AuthController(mockService);
```

### 4. Centralized Routing

All routes are now mounted through a central router:

```typescript
// src/routes/index.ts
export function createRouter(authController: AuthController) {
  const router = Router();
  router.use('/api/auth', createAuthRouter(authController));
  // Add more routes here
  return router;
}
```

## Step-by-Step Migration

### Step 1: Update Dependencies
```bash
bun add zod
```

### Step 2: Update Environment Variables
1. Copy `.env.example` to `.env`
2. Fill in your actual values
3. Remove old variables (`DATABASE_URL`, `BETTER_AUTH_*`)

### Step 3: Test the Application
```bash
# Start the server
bun run dev

# Check health endpoint
curl http://localhost:3000/health

# Test auth endpoints
curl http://localhost:3000/api/auth/sign-up
```

### Step 4: Update Custom Code (if any)

If you have custom routes or services:

```typescript
// Old way
import { getDb } from './lib/db';
const db = getDb();

// New way
import { database } from './lib/db';
const db = database.getDb();
```

## Rollback Plan

If you need to rollback:

1. Restore old files from git:
```bash
git checkout HEAD~1 src/
```

2. Restore old `.env` format

3. Remove zod dependency:
```bash
bun remove zod
```

## Testing Checklist

- [ ] Server starts without errors
- [ ] Health check returns 200
- [ ] Database connection works
- [ ] Auth endpoints respond
- [ ] Environment validation catches missing variables
- [ ] Graceful shutdown works (Ctrl+C)

## Common Issues

### Issue: "Config not loaded"
**Solution:** Make sure `loadConfig()` is called before `getConfig()`

### Issue: "Database not initialized"
**Solution:** Ensure `database.initialize()` is called before accessing the database

### Issue: "Invalid environment variables"
**Solution:** Check the error message for which variables are missing or invalid

### Issue: Auth handler type error
**Solution:** Better Auth expects Web Request, not Express Request. Use `as any` cast in controller.

## Questions?

Check `ARCHITECTURE.md` for detailed documentation on the new structure.
