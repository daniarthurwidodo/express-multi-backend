# Quick Start Guide

## Prerequisites

- Bun installed
- PostgreSQL running
- Node.js 18+ (for compatibility)

## Setup

1. **Install dependencies**
```bash
bun install
```

2. **Configure environment**
```bash
cp .env.example .env
# Edit .env with your database credentials
```

3. **Setup database**
```bash
# Generate migrations
bun run db:generate

# Apply migrations
bun run db:push

# Or use Drizzle Studio to manage your database
bun run db:studio
```

4. **Start development server**
```bash
bun run dev
```

## Available Scripts

```bash
bun run dev          # Start development server with hot reload
bun run start        # Start production server
bun run build        # Build for production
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

Response:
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

## Docker Support

Start all services with Docker Compose:

```bash
docker-compose up -d
```

This starts:
- PostgreSQL on port 5432
- Your app on port 3000

## Troubleshooting

### Port already in use
```bash
# Find process using port 3000
lsof -i :3000

# Kill the process
kill -9 <PID>
```

### Database connection failed
- Check PostgreSQL is running
- Verify credentials in `.env`
- Ensure database exists

### Environment validation errors
- Check all required variables are set
- Verify variable names match `.env.example`
- Check for typos in variable names

## Next Steps

1. Read `ARCHITECTURE.md` for detailed architecture documentation
2. Check `MIGRATION_GUIDE.md` if upgrading from old version
3. Add your custom routes in `src/routes/`
4. Implement business logic in `src/services/`
5. Define database schema in `src/db/schema.ts`

## Testing

```bash
# Run tests (when implemented)
bun test

# Type checking
bunx tsc --noEmit
```

## Production Deployment

1. Set `NODE_ENV=production`
2. Build the application: `bun run build`
3. Start with: `bun run start`
4. Use a process manager (PM2, systemd)
5. Set up reverse proxy (nginx, Caddy)
6. Enable HTTPS
7. Configure proper database backups

## Support

- Check the documentation files in the root directory
- Review the code comments
- Open an issue for bugs or questions
