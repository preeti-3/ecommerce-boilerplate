# 🛍️ Ecommerce Boilerplate

A full-stack ecommerce application built with **NestJS** (backend) and **Next.js** (frontend), featuring JWT authentication, Stripe payments, and a complete admin dashboard.

## ✨ Features

- **🔐 Authentication**: JWT-based login/signup system
- **👥 User Management**: Admin and customer roles with different permissions
- **📦 Product Management**: CRUD operations, categories, and image support
- **🛒 Shopping Cart**: Add, remove, and update cart items
- **📋 Orders**: Complete order management with status tracking
- **💳 Payments**: Stripe integration for secure checkout
- **📊 Admin Dashboard**: Comprehensive analytics and management tools
- **📱 Responsive Design**: Modern UI built with Tailwind CSS
- **🔍 Search & Filtering**: Product search and category filtering
- **📈 Real-time Updates**: Live cart and order status updates

## 🏗️ Architecture

### Backend (NestJS)
- **Framework**: NestJS with TypeScript
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: JWT with Passport.js
- **Payments**: Stripe integration
- **Documentation**: Swagger/OpenAPI
- **Validation**: Class-validator with DTOs

### Frontend (Next.js)
- **Framework**: Next.js 14 with App Router
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **HTTP Client**: Axios with interceptors
- **UI Components**: Custom components with Lucide icons
- **Forms**: React Hook Form

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm
- PostgreSQL database
- Stripe account (for payments)

## 🎯 **100% Complete Features**

### **Frontend Pages** ✅
- **Home Page** (`/`) - Featured products, categories, hero section
- **Products Page** (`/products`) - Product listing with search, filters, pagination
- **Product Detail** (`/products/[slug]`) - Product information, image gallery, add to cart
- **Shopping Cart** (`/cart`) - Cart management, quantity updates, checkout
- **Checkout** (`/checkout`) - Address forms, order creation, payment integration
- **Orders History** (`/orders`) - Order tracking, status updates, history
- **Admin Dashboard** (`/admin`) - Statistics, recent activity, management tabs
- **Authentication** (`/auth/login`, `/auth/signup`) - User login and registration

### **Components** ✅
- **Navigation** - Responsive navigation with cart, user menu
- **Product Cards** - Product display with add to cart functionality
- **Category Cards** - Category browsing and navigation
- **Hero Section** - Landing page hero with call-to-action
- **Cart Store** - Zustand state management for shopping cart

### **User Experience** ✅
- **Responsive Design** - Mobile-first design with Tailwind CSS
- **Real-time Updates** - Cart updates, order status changes
- **Form Validation** - Client-side validation with error handling
- **Toast Notifications** - User feedback for actions
- **Loading States** - Skeleton loaders and spinners

### 1. Clone the Repository
```bash
git clone <your-repo-url>
cd ecommerce-boilerplate
```

### 2. Environment Setup
```bash
# Backend
cp backend/env.example backend/.env
# Edit backend/.env with your database and Stripe credentials

# Frontend
cp frontend/env.example frontend/.env
# Edit frontend/.env with your API URL and Stripe public key
```

### 3. Run Setup Script
```bash
npm run setup
```

This will:
- Install all dependencies
- Generate Prisma client
- Set up database schema
- Seed with sample data

### 4. Start the Application
```bash
# Terminal 1: Start Backend
cd backend
npm run start:dev

# Terminal 2: Start Frontend
cd frontend
npm run dev
```

### 5. Access the Application
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:3001
- **API Docs**: http://localhost:3001/api

## 🔧 Configuration

### Backend Environment Variables
```env
# Database
DATABASE_URL="postgresql://username:password@localhost:5432/ecommerce_db"

# JWT
JWT_SECRET="your-super-secret-jwt-key"

# Stripe
STRIPE_SECRET_KEY="sk_test_your_stripe_secret_key"
STRIPE_WEBHOOK_SECRET="whsec_your_webhook_secret"

# App
PORT=3001
FRONTEND_URL="http://localhost:3000"
```

### Frontend Environment Variables
```env
# API
NEXT_PUBLIC_API_URL="http://localhost:3001"

# Stripe
NEXT_PUBLIC_STRIPE_PUBLIC_KEY="pk_test_your_stripe_public_key"
```

## 📊 Sample Data

The setup script creates:
- **5 Categories**: Electronics, Clothing, Home & Garden, Books, Sports
- **8 Products**: Sample products across all categories
- **2 Users**: Admin and customer accounts
- **Sample Reviews**: Product reviews for demonstration

### Default Login Credentials
- **Admin**: `admin@example.com` / `admin123`
- **Customer**: `customer@example.com` / `customer123`

## 🛠️ Development

### Backend Commands
```bash
cd backend

# Development
npm run start:dev          # Start with hot reload
npm run build              # Build for production
npm run start:prod         # Start production build

# Database
npm run db:generate        # Generate Prisma client
npm run db:push            # Push schema to database
npm run db:migrate         # Run migrations
npm run db:seed            # Seed database
npm run db:studio          # Open Prisma Studio

# Testing
npm run test               # Run tests
npm run test:watch         # Run tests in watch mode
npm run test:cov           # Run tests with coverage
```

### Frontend Commands
```bash
cd frontend

# Development
npm run dev                # Start development server
npm run build              # Build for production
npm run start              # Start production server
npm run lint               # Run ESLint
```

## 📁 Project Structure

```
ecommerce-boilerplate/
├── backend/                 # NestJS Backend
│   ├── src/
│   │   ├── auth/           # Authentication module
│   │   ├── users/          # User management
│   │   ├── products/       # Product management
│   │   ├── cart/           # Shopping cart
│   │   ├── orders/         # Order management
│   │   ├── payments/       # Payment processing
│   │   ├── admin/          # Admin dashboard
│   │   └── common/         # Shared utilities
│   ├── prisma/             # Database schema & migrations
│   └── package.json
├── frontend/                # Next.js Frontend
│   ├── src/
│   │   ├── app/            # App router pages
│   │   ├── components/     # Reusable components
│   │   ├── hooks/          # Custom hooks
│   │   ├── lib/            # Utilities & API
│   │   └── types/          # TypeScript types
│   └── package.json
├── config.json              # App configuration
├── setup.js                 # Setup script
└── README.md
```

## 🔌 API Endpoints

### Authentication
- `POST /auth/login` - User login
- `POST /auth/signup` - User registration

### Products
- `GET /products` - List all products
- `GET /products/:slug` - Get product by slug
- `GET /products/featured` - Get featured products
- `GET /products/categories` - Get all categories
- `GET /products/category/:id` - Get products by category

### Cart
- `GET /cart` - Get user cart
- `POST /cart/add` - Add item to cart
- `PUT /cart/:id` - Update cart item
- `DELETE /cart/:id` - Remove item from cart

### Orders
- `POST /orders` - Create new order
- `GET /orders` - Get user orders
- `GET /orders/:id` - Get order details
- `PUT /orders/:id/status` - Update order status

### Payments
- `POST /payments/create-intent` - Create payment intent
- `POST /payments/confirm/:id` - Confirm payment
- `POST /payments/webhook` - Stripe webhook handler

### Admin
- `GET /admin/dashboard` - Dashboard statistics
- `GET /admin/stats/*` - Various statistics
- `GET /admin/activity` - Recent activity

## 🎨 Customization

### Store Configuration
Edit `config.json` to customize:
- Store name
- Currency
- Theme colors
- Contact information

### Styling
- Modify `frontend/tailwind.config.js` for theme customization
- Update `frontend/src/app/globals.css` for global styles
- Customize component styles in individual component files

### Database Schema
- Edit `backend/prisma/schema.prisma` for data model changes
- Run `npm run db:migrate` after schema changes

## 🚀 Deployment

### Backend Deployment
1. Set production environment variables
2. Build the application: `npm run build`
3. Deploy to your preferred hosting service
4. Set up production database
5. Configure Stripe webhooks

### Frontend Deployment
1. Set production environment variables
2. Build the application: `npm run build`
3. Deploy to Vercel, Netlify, or your preferred hosting service
4. Update API URLs for production

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License.

## 🆘 Support

If you encounter any issues:
1. Check the [Issues](../../issues) page
2. Review the setup instructions
3. Ensure all environment variables are set correctly
4. Verify database connectivity

## 🙏 Acknowledgments

- [NestJS](https://nestjs.com/) - Backend framework
- [Next.js](https://nextjs.org/) - Frontend framework
- [Prisma](https://www.prisma.io/) - Database ORM
- [Tailwind CSS](https://tailwindcss.com/) - CSS framework
- [Stripe](https://stripe.com/) - Payment processing
