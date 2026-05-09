# Vercel Deployment Guide

## Database Setup Required

The application now uses PostgreSQL instead of SQLite for Vercel compatibility. You need to set up a PostgreSQL database:

### Option 1: Vercel Postgres (Recommended)
1. In your Vercel dashboard, go to Storage
2. Create a new Postgres database
3. Copy the connection string

### Option 2: Neon Database
1. Go to [neon.tech](https://neon.tech)
2. Create a free account
3. Create a new project
4. Copy the connection string

### Option 3: Railway
1. Go to [railway.app](https://railway.app)
2. Create a new PostgreSQL service
3. Copy the connection string

## Environment Variables

Add these to your Vercel project settings:

```env
# Database (Required)
DATABASE_URL="postgresql://username:password@host:port/database"

# Cloudinary (For image uploads)
CLOUDINARY_CLOUD_NAME="your-cloudinary-cloud-name"
CLOUDINARY_API_KEY="your-cloudinary-api-key"
CLOUDINARY_API_SECRET="your-cloudinary-api-secret"

# Admin Authentication
ADMIN_USERNAME="admin"
ADMIN_PASSWORD="your-secure-password"
JWT_SECRET="your-jwt-secret-key"
```

## Deployment Steps

1. Push your code to GitHub
2. Connect your Vercel project to the GitHub repository
3. Add environment variables in Vercel dashboard
4. Deploy

## Database Migration

After deployment, you'll need to run the database migration:

```bash
npx prisma migrate deploy
```

Or set up automatic migrations in your Vercel deployment.

## Why PostgreSQL?

- SQLite doesn't work on Vercel's serverless environment
- PostgreSQL is cloud-native and works with serverless functions
- Better for production scalability
- Persistent storage across deployments
