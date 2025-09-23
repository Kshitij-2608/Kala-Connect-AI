# Vercel Deployment Guide

This guide will help you deploy the KalaConnect AI application to Vercel using GitHub integration.

## Prerequisites

1. **GitHub Repository**: Your code should be in a GitHub repository
2. **Vercel Account**: Sign up at [vercel.com](https://vercel.com)
3. **Node.js**: v18 or higher

## Deployment Steps

### 1. Prepare Your Repository

Make sure your repository includes all the necessary files:
- ✅ All source code in `/src`
- ✅ `package.json` with correct dependencies
- ✅ `vercel.json` configuration
- ✅ `.env.example` for environment variables
- ✅ Database schema in `/prisma`

### 2. Set Up Vercel

1. **Connect to GitHub**:
   - Log in to your Vercel dashboard
   - Click "New Project"
   - Import your GitHub repository
   - Select the KalaConnect AI repository

2. **Configure Environment Variables**:
   In your Vercel project settings, add these environment variables:

   ```bash
   # Database
   DATABASE_URL="file:./data/dev.db"
   
   # Authentication
   NEXTAUTH_SECRET="generate-a-secure-random-string-here"
   NEXTAUTH_URL="https://your-app.vercel.app"
   
   # AI SDK (optional)
   ZAI_API_KEY="your-zai-api-key-here"
   
   # Deployment
   VERCEL="1"
   ```

   **Important**: The `NEXTAUTH_SECRET` should be a random string. Generate one with:
   ```bash
   openssl rand -base64 32
   ```

### 3. Configure Build Settings

Vercel will automatically detect that this is a Next.js project. Make sure these settings are correct:

- **Framework Preset**: Next.js
- **Build Command**: `npm run vercel-build`
- **Output Directory**: `.next`
- **Install Command**: `npm install`

### 4. Database Setup

Since we're using SQLite, the database will be created automatically in the `data` directory. However, note that:

- **Vercel Serverless File System**: Files are ephemeral and may be reset between deployments
- **For Production**: Consider using a managed database service like:
  - PlanetScale (MySQL compatible)
  - Supabase (PostgreSQL)
  - Neon (PostgreSQL)

### 5. Deploy

1. **Trigger Deployment**:
   - Push changes to your GitHub repository
   - Or click "Deploy" in the Vercel dashboard

2. **Monitor Build**:
   - Watch the build logs in Vercel
   - Check for any errors during the build process

### 6. Post-Deployment Setup

After deployment, you'll need to:

1. **Update Database Schema**:
   - The first deployment will create the database structure
   - You might need to trigger a rebuild to ensure Prisma migrations run

2. **Test the Application**:
   - Visit your deployed URL
   - Test user registration and login
   - Verify all features work correctly

## Known Limitations

### Socket.IO / Real-time Features
- **Issue**: Socket.IO requires a persistent server connection
- **Solution**: Real-time features are disabled in Vercel serverless environment
- **Alternatives**: Consider using:
  - Pusher (pusher.com)
  - Ably (ably.com)
  - Supabase Realtime

### Database Persistence
- **Issue**: SQLite files may be reset between deployments
- **Solution**: For production, use a managed database service
- **Recommended**: PlanetScale, Supabase, or Neon

### File Uploads
- **Issue**: Serverless environments have temporary file systems
- **Solution**: Use cloud storage services like:
  - AWS S3
  - Cloudinary
  - Vercel Blob Storage

## Local Development

To run the project locally (with full Socket.IO support):

```bash
# Install dependencies
npm install

# Generate Prisma client
npm run db:generate

# Push database schema
npm run db:push

# Start development server
npm run dev
```

## Production Considerations

### For Production Deployment:

1. **Database Migration**:
   ```bash
   # Switch to a production database
   # Update DATABASE_URL in Vercel environment variables
   ```

2. **Environment Variables**:
   - Use strong, randomly generated secrets
   - Don't commit `.env` files to GitHub
   - Use Vercel's environment variable management

3. **Monitoring**:
   - Set up Vercel Analytics
   - Configure error monitoring (Sentry, etc.)
   - Set up uptime monitoring

4. **Security**:
   - Enable HTTPS (automatic on Vercel)
   - Set up proper CORS headers
   - Implement rate limiting

## Troubleshooting

### Common Issues:

1. **Build Fails**:
   - Check build logs in Vercel dashboard
   - Ensure all dependencies are in `package.json`
   - Verify TypeScript configuration

2. **Database Connection Issues**:
   - Verify `DATABASE_URL` environment variable
   - Check if database directory exists
   - Ensure Prisma client is generated

3. **Authentication Issues**:
   - Verify `NEXTAUTH_SECRET` and `NEXTAUTH_URL`
   - Check cookie settings
   - Ensure environment variables are correctly set

4. **Socket.IO Not Working**:
   - Expected behavior in serverless environment
   - Real-time features are disabled
   - Use alternative solutions for production

## Support

If you encounter issues during deployment:

1. Check Vercel's deployment logs
2. Review this guide for common solutions
3. Consult Vercel's documentation
4. Check Next.js deployment guides

---

**Note**: This deployment configuration prioritizes compatibility with Vercel's serverless architecture. Some features (like Socket.IO) are limited in this environment. For a production application with real-time features, consider a dedicated hosting provider or use alternative real-time solutions.