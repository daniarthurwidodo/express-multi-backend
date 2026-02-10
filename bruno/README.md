# Express Multi-Backend API - Bruno Collection

This Bruno collection provides complete API documentation and testing capabilities for the Express Multi-Backend API.

## Getting Started

### Prerequisites

1. Install Bruno from [https://www.usebruno.com/](https://www.usebruno.com/)
2. Make sure your API server is running on `http://localhost:3000`

### Opening the Collection

1. Open Bruno
2. Click "Open Collection"
3. Navigate to the `bruno` folder in this project
4. Select the folder to load the collection

## Environment Variables

The collection uses the **Local** environment by default with these variables:

- `baseUrl`: http://localhost:3000
- `apiUrl`: {{baseUrl}}/api
- `authToken`: (automatically set after sign in)

You can modify these in Bruno's environment settings or create additional environments for staging/production.

## API Endpoints

### General

- **Root** - Get API information and available endpoints
- **Health Check** - Check the health status of the API and database

### Authentication

All authentication endpoints are powered by Better Auth:

1. **Sign Up** - Create a new user account
   - POST `/api/auth/sign-up/email`
   - Body: `{ email, password, name }`

2. **Sign In** - Authenticate with email and password
   - POST `/api/auth/sign-in/email`
   - Body: `{ email, password }`
   - Automatically saves the auth token

3. **Get Session** - Get current session information
   - GET `/api/auth/session`
   - Requires authentication

4. **Sign Out** - Sign out and invalidate session
   - POST `/api/auth/sign-out`
   - Requires authentication
   - Automatically clears the auth token

## Testing Workflow

### 1. Create an Account

Run the **Sign Up** request with your desired credentials:

```json
{
  "email": "test@example.com",
  "password": "SecurePassword123!",
  "name": "Test User"
}
```

### 2. Sign In

Run the **Sign In** request with the same credentials. The auth token will be automatically saved to the environment.

### 3. Access Protected Endpoints

Now you can run **Get Session** and other authenticated endpoints. The `authToken` variable is automatically included in the Bearer token authentication.

### 4. Sign Out

When done, run the **Sign Out** request to invalidate your session.

## Scripts

The collection includes post-response scripts that:

- Automatically save the auth token after sign in
- Clear the auth token after sign out

These scripts make testing the authentication flow seamless.

## Customization

### Adding New Requests

1. Right-click on a folder in Bruno
2. Select "New Request"
3. Configure the request details
4. Use environment variables like `{{apiUrl}}` for the base URL

### Creating New Environments

1. Click on "Environments" in Bruno
2. Create a new environment (e.g., "Production")
3. Set the appropriate `baseUrl` for that environment

## Tips

- Use the **Health Check** endpoint to verify the API is running
- Check the **Root** endpoint to see all available API endpoints
- The auth token is stored in the environment and persists between requests
- You can view and manually edit the `authToken` in the environment variables

## Troubleshooting

### "Connection refused" errors

- Make sure the API server is running: `npm run dev`
- Verify the server is on port 3000 (check your `.env` file)

### Authentication errors

- Ensure you've signed in first before accessing protected endpoints
- Check that the `authToken` environment variable is set
- Try signing out and signing in again

### Database errors

- Make sure PostgreSQL is running (check `docker-compose.yml`)
- Run database migrations: `npm run db:migrate`

## Learn More

- [Bruno Documentation](https://docs.usebruno.com/)
- [Better Auth Documentation](https://www.better-auth.com/)
- Project Architecture: See `ARCHITECTURE.md` in the project root
