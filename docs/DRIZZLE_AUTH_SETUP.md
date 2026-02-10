# Drizzle ORM & Better Auth Setup

## Installation Complete ✓

The following packages have been installed:
- `drizzle-orm` - TypeScript ORM for SQL databases
- `drizzle-kit` - CLI tool for migrations and schema management
- `better-auth` - Modern authentication library

## Configuration Files

### 1. Drizzle Config (`drizzle.config.ts`)
Configures Drizzle Kit for migrations and schema management.

### 2. Database Schema (`src/db/schema.ts`)
Defines Better Auth tables:
- `user` - User accounts
- `session` - User sessions
- `account` - OAuth provider accounts
- `verification` - Email verification tokens

### 3. Auth Configuration (`src/lib/auth.ts`)
Better Auth setup with Drizzle adapter and email/password authentication.

### 4. Auth Routes (`src/routes/auth.ts`)
Express router for Better Auth endpoints.

## Getting Started

### 1. Update Environment Variables
Copy `.env.example` to `.env` and update:
```bash
DATABASE_URL=postgresql://postgres:password@localhost:5432/mydb
BETTER_AUTH_SECRET=your_secret_key_min_32_characters
BETTER_AUTH_URL=http://localhost:3000
```

### 2. Generate and Run Migrations
```bash
# Generate migration files from schema
npm run db:generate

# Apply migrations to database
npm run db:migrate

# Or push schema directly (for development)
npm run db:push
```

### 3. Integrate Auth Routes
Add to your Express app (`src/index.ts`):
```typescript
import authRoutes from './routes/auth';
app.use(authRoutes);
```

### 4. Use Drizzle ORM
```typescript
import { getDb } from './utils/db';
import { user } from './db/schema';
import { eq } from 'drizzle-orm';

const db = getDb();

// Query users
const users = await db.select().from(user);

// Find user by email
const foundUser = await db.select().from(user).where(eq(user.email, 'test@example.com'));

// Insert user
await db.insert(user).values({
  name: 'John Doe',
  email: 'john@example.com',
});
```

## Available Scripts

- `npm run db:generate` - Generate migration files
- `npm run db:migrate` - Run migrations
- `npm run db:push` - Push schema changes directly
- `npm run db:studio` - Open Drizzle Studio (database GUI)

## Better Auth Endpoints

Once integrated, Better Auth provides these endpoints:
- `POST /api/auth/sign-up` - Register new user
- `POST /api/auth/sign-in` - Login
- `POST /api/auth/sign-out` - Logout
- `GET /api/auth/session` - Get current session
- And more...

## Next Steps

1. Run migrations to create database tables
2. Add auth routes to your Express app
3. Optionally configure OAuth providers in `src/lib/auth.ts`
4. Start building your authenticated endpoints!

## Documentation

- [Drizzle ORM Docs](https://orm.drizzle.team)
- [Better Auth Docs](https://better-auth.com)
