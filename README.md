# Express Multi-Backend

A modern Express.js backend application with TypeScript, Better Auth, PostgreSQL, and Drizzle ORM. Built with clean architecture principles, dependency injection, and comprehensive type safety.

## Features

- 🔐 **Authentication** - Better Auth with email/password and OAuth (GitHub, Google)
- 🗄️ **Database** - PostgreSQL with Drizzle ORM
- 🏗️ **Architecture** - Clean layered architecture with dependency injection
- 📝 **Type Safety** - Full TypeScript with Zod validation
- 🚀 **Fast Runtime** - Powered by Bun
- 📊 **Logging** - Structured logging with Pino
- 🐳 **Docker** - Docker Compose for easy setup
- ✅ **Health Checks** - Built-in health monitoring

## Quick Start

### Prerequisites

- [Bun](https://bun.sh) installed
- PostgreSQL running (or use Docker Compose)
- Node.js 18+ (for compatibility)

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd express-multi-backend

# Install dependencies
bun install

# Configure environment
cp .env.example .env
# Edit .env with your database credentials

# Setup database
bun run db:push

# Start development server
bun run dev
```

The server will start at `http://localhost:3000`

## Docker Setup

Start all services with Docker Compose:

```bash
docker-compose up -d
```

This starts:
- PostgreSQL on port 5432
- Your app on port 3000

## Available Scripts

```bash
bun run dev          # Start development server with hot reload
bun run start        # Start production server
bun run build        # Build for production
bun run lint         # Run ESLint
bun run lint:fix     # Fix ESLint errors
bun run db:generate  # Generate database migrations
bun run db:migrate   # Run migrations
bun run db:push      # Push schema changes to database
bun run db:studio    # Open Drizzle Studio
```

## API Endpoints

### Health Check
```bash
GET /health
```

### Authentication

Better Auth provides these endpoints automatically:

```bash
POST /api/auth/sign-up          # Create account
POST /api/auth/sign-in          # Login
POST /api/auth/sign-out         # Logout
GET  /api/auth/session          # Get current session
POST /api/auth/forgot-password  # Request password reset
POST /api/auth/reset-password   # Reset password
```

Example sign-up:
```bash
curl -X POST http://localhost:3000/api/auth/sign-up \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "securepassword123",
    "name": "John Doe"
  }'
```

## Project Structure

```
src/
├── app.ts                      # Express app factory
├── index.ts                    # Entry point
├── config/
│   └── env.ts                  # Environment configuration
├── controllers/
│   └── auth.controller.ts      # Auth HTTP handlers
├── db/
│   └── schema.ts               # Database schema
├── lib/
│   ├── auth.ts                 # Better Auth setup
│   ├── db.ts                   # Database connection
│   ├── logger.ts               # Logging utilities
│   └── middleware/
│       └── errorHandler.ts     # Error handling
├── routes/
│   ├── index.ts                # Main router
│   └── auth.route.ts           # Auth routes
├── services/
│   └── auth.service.ts         # Auth business logic
└── types/
    └── index.ts                # TypeScript types
```

## Environment Variables

### Required
- `POSTGRES_PASSWORD` - Your PostgreSQL password
- `POSTGRES_DB` - Database name

### Optional (with defaults)
- `NODE_ENV` - Environment (default: development)
- `PORT` - Server port (default: 3000)
- `POSTGRES_HOST` - Database host (default: localhost)
- `POSTGRES_PORT` - Database port (default: 5432)
- `POSTGRES_USER` - Database user (default: postgres)

### OAuth (Optional)
- `GITHUB_CLIENT_ID` - GitHub OAuth client ID
- `GITHUB_CLIENT_SECRET` - GitHub OAuth client secret
- `GOOGLE_CLIENT_ID` - Google OAuth client ID
- `GOOGLE_CLIENT_SECRET` - Google OAuth client secret

See `.env.example` for a complete list.

## Architecture

This application follows a modern, layered architecture:

```
Entry Point → Application → Routes → Controllers → Services → Database
```

Key principles:
- **Dependency Injection** - Easy testing and flexibility
- **Separation of Concerns** - Each layer has a single responsibility
- **Type Safety** - Full TypeScript with runtime validation
- **Centralized Configuration** - Single source of truth for env vars
- **Error Handling** - Centralized error middleware

For detailed architecture documentation, see [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)

## Documentation

- [Quick Start Guide](docs/QUICK_START.md) - Getting started
- [Architecture](docs/ARCHITECTURE.md) - Detailed architecture documentation
- [Migration Guide](docs/MIGRATION_GUIDE.md) - Upgrading from old version
- [Refactor Summary](docs/REFACTOR_SUMMARY.md) - Recent changes
- [Drizzle Auth Setup](docs/DRIZZLE_AUTH_SETUP.md) - Auth configuration

## Testing with Bruno

API tests are available in the `bruno/` directory. Install [Bruno](https://www.usebruno.com/) to run them.

```bash
# Open Bruno and load the collection
bruno open bruno/
```

Available test collections:
- Auth (Sign Up, Sign In, Sign Out, Get Session)
- Health Check

## Tech Stack

- **Runtime** - [Bun](https://bun.sh)
- **Framework** - [Express.js](https://expressjs.com)
- **Language** - [TypeScript](https://www.typescriptlang.org)
- **Database** - [PostgreSQL](https://www.postgresql.org)
- **ORM** - [Drizzle ORM](https://orm.drizzle.team)
- **Authentication** - [Better Auth](https://www.better-auth.com)
- **Validation** - [Zod](https://zod.dev)
- **Logging** - [Pino](https://getpino.io)

## Adding New Features

### 1. Define database schema
```typescript
// src/db/schema.ts
export const posts = pgTable('posts', {
  id: serial('id').primaryKey(),
  title: text('title').notNull(),
});
```

### 2. Create service
```typescript
// src/services/post.service.ts
export class PostService {
  async getAllPosts() {
    const db = database.getDb();
    return db.select().from(schema.posts);
  }
}
```

### 3. Create controller
```typescript
// src/controllers/post.controller.ts
export class PostController {
  constructor(private postService: PostService) {}
  
  getPosts = async (req: Request, res: Response) => {
    const posts = await this.postService.getAllPosts();
    res.json(posts);
  };
}
```

### 4. Create routes
```typescript
// src/routes/post.route.ts
export function createPostRouter(controller: PostController) {
  const router = Router();
  router.get('/', controller.getPosts);
  return router;
}
```

### 5. Wire dependencies
```typescript
// src/app.ts
const postService = new PostService();
const postController = new PostController(postService);
app.use('/api/posts', createPostRouter(postController));
```

## Production Deployment

1. Set `NODE_ENV=production` in your environment
2. Build the application: `bun run build`
3. Start with: `bun run start`
4. Use a process manager (PM2, systemd)
5. Set up reverse proxy (nginx, Caddy)
6. Enable HTTPS
7. Configure proper database backups

## Troubleshooting

### Port already in use
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### Database connection failed
- Check PostgreSQL is running
- Verify credentials in `.env`
- Ensure database exists

### Environment validation errors
- Check all required variables are set
- Verify variable names match `.env.example`

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run linting: `bun run lint:fix`
5. Submit a pull request

## License

ISC

## Support

For questions or issues:
- Check the documentation in the `docs/` directory
- Review the code comments
- Open an issue on GitHub
