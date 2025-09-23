# KalaConnect AI - Setup Guide

## Prerequisites

- Node.js (v18 or higher)
- npm or yarn

## Installation Steps

### 1. Install Dependencies
```bash
npm install
```

### 2. Set Up Environment Variables
Create a `.env` file in the root directory:
```env
DATABASE_URL="file:./dev.db"
```

### 3. Set Up Database
```bash
# Generate Prisma client
npm run db:generate

# Push schema to database
npm run db:push
```

### 4. Start Development Server
```bash
# Option 1: Using custom server (with Socket.IO)
npm run dev

# Option 2: Using standard Next.js
npm run dev:next
```

The application will be available at `http://localhost:3000`

## Troubleshooting

### Prisma Client Not Initialized Error

If you see this error:
```
@prisma/client did not initialize yet. Please run "prisma generate" and try to import it again.
```

**Solution:**
```bash
npm run db:generate
```

### Database Connection Issues

If you have database connection issues:

1. Check your `.env` file has the correct `DATABASE_URL`
2. Run `npm run db:push` to ensure the schema is up to date
3. Run `npm run db:generate` to regenerate the Prisma client

### Port Already in Use

If port 3000 is already in use:

```bash
# Option 1: Kill the process using port 3000
# On Windows:
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# On Mac/Linux:
lsof -ti:3000 | xargs kill -9

# Option 2: Use a different port
PORT=3001 npm run dev:next
```

### Health Check

To verify everything is working:

1. Visit `http://localhost:3000/api/health` in your browser
2. You should see:
```json
{
  "message": "Good!",
  "database": "connected",
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

## Testing Authentication

### 1. Create an Account
1. Go to `http://localhost:3000`
2. Click "Get Started Free"
3. Fill in the signup form:
   - Name: Test User
   - Email: test@example.com
   - Phone: 1234567890
   - Password: password123
4. Click "Create Account"

### 2. Login
1. Click "Sign In"
2. Use the credentials you just created
3. You should be redirected to the dashboard

### 3. Test Dashboard
1. You should see your name in the header
2. Click "Logout" to return to the home page

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Create new user account
- `POST /api/auth/login` - User login

### Artisan Profile
- `GET /api/artisan/profile?userId=<id>` - Get artisan profile
- `PUT /api/artisan/profile` - Update artisan profile

### Products
- `GET /api/products?artisanId=<id>` - Get artisan's products
- `POST /api/products` - Create new product

### AI Tools
- `POST /api/ai/product-description` - Generate product description
- `POST /api/ai/artisan-story` - Generate artisan story
- `POST /api/ai/photoshoot` - Generate lifestyle images
- `POST /api/ai/trends` - Get trend analysis

### Messaging
- `GET /api/messages?userId=<id>` - Get user messages
- `POST /api/messages` - Send message

### Shipping
- `POST /api/shipping` - Calculate shipping costs

### Health Check
- `GET /api/health` - Check application health

## Project Structure

```
src/
├── app/
│   ├── api/              # API endpoints
│   ├── page.tsx          # Landing page
│   ├── dashboard/        # Artisan dashboard
│   ├── gallery/          # Public marketplace
│   ├── analytics/        # Analytics dashboard
│   └── messages/         # Messaging interface
├── components/
│   ├── ui/               # Shadcn UI components
│   └── navigation.tsx    # Navigation component
├── contexts/
│   └── auth-context.tsx  # Authentication context
└── lib/
    ├── db.ts            # Database connection
    ├── utils.ts         # Utility functions
    └── socket.ts        # WebSocket setup
```

## Features

### Phase 1: Foundation & Authentication ✅
- User authentication system
- Artisan profile management
- Database schema with Prisma ORM

### Phase 2: AI Content Generation ✅
- Product Description Prodigy
- Artisan Story Weaver

### Phase 3: Visual AI & Trend Analysis ✅
- Visual Virtuoso (AI Photoshoot)
- Trend Fusion Engine

### Phase 4: Artisan Dashboard ✅
- Complete dashboard with all AI tools
- Product management
- Analytics overview

### Phase 5: Commerce & Communication ✅
- Public Gallery
- Messaging System
- Shipping Calculator

### Phase 6: Optimization ✅
- Responsive design
- Performance optimization
- Clean code structure

## Deployment

### Build for Production
```bash
npm run build
```

### Start Production Server
```bash
npm start
```

## Support

If you encounter any issues:
1. Check the troubleshooting section above
2. Verify all steps were followed correctly
3. Check browser console for errors
4. Ensure all dependencies are installed

The platform is now ready for use and deployment!