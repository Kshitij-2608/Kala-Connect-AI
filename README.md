# KalaConnect AI - Empowering Indian Artisans

A comprehensive AI-driven platform designed to empower local Indian artisans by simplifying digital marketing, storytelling, and sales through cutting-edge artificial intelligence technologies.

## 🚀 Project Overview

KalaConnect AI is a social impact platform that leverages artificial intelligence to help Indian artisans overcome digital marketing challenges and reach global audiences. The platform provides AI-powered tools for content generation, visual enhancement, trend analysis, and seamless communication.

## 🎯 Core Mission

To create a functional, AI-driven platform that empowers local Indian artisans by simplifying digital marketing, storytelling, and sales. The primary focus is on delivering a working, user-friendly, and scalable solution that demonstrates clear impact.

## ✨ Key Features

### Phase 1: Foundation & Authentication
- **Secure User Management**: Artisan sign-up/login via phone number/email
- **Profile Management**: Comprehensive artisan profile data structure
- **Role-based Access**: Artisan, Buyer, and Admin roles

### Phase 2: The Storyteller's Studio
- **Product Description Prodigy**: AI generates SEO-friendly product descriptions from images and tags
- **Artisan Story Weaver**: Transforms artisan stories into compelling "About Me" content

### Phase 3: The Market Oracle
- **Visual Virtuoso (AI Photoshoot)**: Generates professional lifestyle images from plain product photos
- **Trend Fusion Engine**: Provides insights on trending colors, styles, and materials

### Phase 4: Artisan Dashboard
- **Comprehensive Dashboard**: Secure access to all AI tools and product management
- **Product Management**: Create, view, and edit product listings
- **AI Tools Integration**: Centralized access to all AI-generated content

### Phase 5: Commerce & Communication Hub
- **Public Gallery**: Browse and discover artisan products
- **Smart Messaging**: Real-time communication with automated translation
- **Shipping Integration**: Calculate shipping costs and logistics

### Phase 6: Analytics & Optimization
- **Performance Analytics**: Track business metrics and customer insights
- **Geographic Analysis**: Understand customer distribution
- **Revenue Tracking**: Monitor sales and growth patterns

## 🛠️ Technology Stack

### Frontend
- **Next.js 15** with App Router
- **TypeScript 5** for type safety
- **Tailwind CSS 4** for responsive styling
- **shadcn/ui** component library
- **Lucide React** icons

### Backend
- **Next.js API Routes** for serverless functions
- **Prisma ORM** with SQLite database
- **ZAI Web Dev SDK** for AI integration
- **Socket.io** for real-time communication

### AI Technologies
- **ZAI Chat Completions** for content generation
- **ZAI Image Generation** for visual enhancement
- **Custom AI prompts** for specialized tasks

## 🗂️ Project Structure

```
src/
├── app/
│   ├── api/
│   │   ├── auth/
│   │   │   ├── login/route.ts
│   │   │   └── signup/route.ts
│   │   ├── artisan/
│   │   │   └── profile/route.ts
│   │   ├── ai/
│   │   │   ├── product-description/route.ts
│   │   │   ├── artisan-story/route.ts
│   │   │   ├── photoshoot/route.ts
│   │   │   └── trends/route.ts
│   │   ├── products/route.ts
│   │   ├── messages/route.ts
│   │   └── shipping/route.ts
│   ├── dashboard/
│   │   └── page.tsx
│   ├── gallery/
│   │   └── page.tsx
│   ├── analytics/
│   │   └── page.tsx
│   ├── messages/
│   │   └── page.tsx
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── ui/ (shadcn/ui components)
│   └── navigation.tsx
├── hooks/
│   ├── use-mobile.ts
│   └── use-toast.ts
└── lib/
    ├── db.ts (Prisma client)
    ├── utils.ts
    └── socket.ts
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn
- SQLite (included with Prisma)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd kalaconnect-ai
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up the database**
   ```bash
   npm run db:push
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to `http://localhost:3000`

## 🎨 UI/UX Design

### Design Principles
- **Mobile-First**: Responsive design that works seamlessly on all devices
- **Accessibility**: WCAG compliant with proper ARIA labels and keyboard navigation
- **Visual Hierarchy**: Clear typography and consistent spacing
- **Cultural Sensitivity**: Design that respects and celebrates Indian craftsmanship

### Color Scheme
- **Primary**: Orange (#EA580C) - Symbolizing creativity and energy
- **Secondary**: Pink (#EC4899) - Representing craftsmanship and artistry
- **Neutral**: Gray tones for professional appearance
- **Background**: White and light gray for clean, modern look

### Key UI Components
- **Cards**: Consistent padding and alignment
- **Forms**: User-friendly input fields with proper validation
- **Navigation**: Intuitive menu structure with clear labeling
- **Modals**: Clean dialog boxes for AI tool interactions
- **Loading States**: Skeleton loaders and progress indicators

## 🤖 AI Integration

### Product Description Prodigy
Analyzes product images and tags to generate:
- SEO-friendly product descriptions
- Compelling product titles
- Relevant keywords and tags
- Engaging product stories

### Artisan Story Weaver
Transforms artisan input into:
- Professional bio summaries
- Compelling personal stories
- Craft descriptions
- Heritage and inspiration narratives

### Visual Virtuoso
Creates professional lifestyle images:
- Multiple setting options (Natural, Modern, Traditional, Minimalist)
- High-quality 1024x1024 images
- Context-aware backgrounds
- Product-focused compositions

### Trend Fusion Engine
Provides market insights:
- Current color palettes
- Popular design styles
- Material trends
- Customer preferences
- Pricing recommendations

## 📊 Database Schema

The platform uses a comprehensive database schema with the following main entities:

- **Users**: Authentication and role management
- **Artisans**: Detailed artisan profiles and business information
- **Products**: Product listings with AI-generated content
- **Messages**: Communication between artisans and buyers
- **Orders**: Purchase and shipping management
- **OrderItems**: Individual order line items

## 🔒 Security Features

- **Input Validation**: All user inputs are validated and sanitized
- **Authentication**: Secure user authentication system
- **Authorization**: Role-based access control
- **Data Protection**: Sensitive data encryption
- **API Security**: Protected API endpoints with proper error handling

## 🌐 Multi-language Support

The platform is designed to support multiple languages with:
- Language preference settings
- AI-powered translation for messages
- Localized content generation
- Regional customization options

## 📱 Responsive Design

The application is fully responsive with:
- **Mobile**: Optimized for smartphones with touch-friendly interfaces
- **Tablet**: Adaptive layouts for medium screens
- **Desktop**: Full-featured experience for larger screens
- **Accessibility**: Screen reader support and keyboard navigation

## 🚀 Deployment

The application is ready for deployment with:
- **Next.js Build**: Optimized production builds
- **Static Export**: Static pages for better performance
- **API Routes**: Serverless functions for backend logic
- **Database**: SQLite for easy deployment and scaling

## 📈 Performance Optimization

- **Code Splitting**: Automatic code splitting for faster loading
- **Image Optimization**: Next.js Image component for optimized images
- **Caching**: Strategic caching for improved performance
- **Lazy Loading**: Components load on demand
- **SEO**: Optimized meta tags and structured data

## 🎯 Impact Metrics

The platform aims to:
- **Empower Artisans**: Provide digital tools to 1000+ artisans
- **Increase Revenue**: Help artisans increase sales by 50%+
- **Expand Reach**: Connect artisans with global markets
- **Preserve Heritage**: Promote traditional crafts and techniques
- **Create Jobs**: Generate employment opportunities in rural areas

## 🤝 Contributing

We welcome contributions from developers, designers, and anyone passionate about supporting Indian artisans. Please follow our contribution guidelines and code of conduct.

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- **Indian Artisans**: The inspiration behind this platform
- **AI Technology**: ZAI Web Dev SDK for powering our AI features
- **Open Source Community**: For the amazing tools and libraries
- **Design Systems**: shadcn/ui for beautiful components

## 📞 Contact

For questions, suggestions, or collaboration opportunities:
- Email: info@kalaconnect.ai
- Website: www.kalaconnect.ai
- GitHub: [Project Repository]

---

**KalaConnect AI - Bridging Tradition with Technology** 🇮🇳