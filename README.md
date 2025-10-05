# Recipe Management System

A comprehensive microservices-based recipe management system built with Vite, React, TypeScript, and modern web technologies.

## 🏗️ Architecture

This project implements a complete recipe management platform with:

- **Customer App** - Browse and save recipes
- **Creator Dashboard** - Recipe submission with SSR capabilities
- **Admin Panel** - Review and approval workflow
- **Backend Services** - Microservices architecture

## 🚀 Tech Stack

### Frontend

- **Framework**: React 19 + TypeScript
- **Build Tool**: Vite 7.x
- **State Management**: Redux Toolkit + Jotai
- **Routing**: React Router v6
- **Styling**: CSS Grid/Flexbox + Custom CSS
- **UI**: Responsive design with mobile-first approach

### Backend

- **Runtime**: Node.js + Express
- **Architecture**: Microservices
- **API Gateway**: Centralized routing and proxy
- **Services**: Recipe, Auth, User, Workflow, Notification
- **Database**: PostgreSQL (planned)
- **Authentication**: JWT-based

## 📁 Project Structure

```
recipe-management-system/
├── apps/
│   ├── home/                  # Host application (Module Federation)
│   ├── customer-app/          # Customer-facing app
│   ├── creator-dashboard/     # Recipe creator interface
│   └── admin-panel/          # Admin workflow management
├── backend/
│   ├── api-gateway/          # Central API gateway
│   └── services/             # Microservices
├── shared/
│   ├── types/               # TypeScript interfaces
│   └── components/          # Shared components
└──
```

## 🚦 Getting Started

### Prerequisites

- Node.js 18+
- npm 9+

### Installation

1. **Clone and install dependencies**:

   ```bash
   npm install
   ```

2. **Start development servers**:

   **Home Application** (Port 3010):

   ```bash
   npm run dev:home
   ```

   **Customer App** (Port 3011):

   ```bash
   npm run dev:customer
   ```

   **Creator Dashboard** (Port 3012):

   ```bash
   npm run dev:creator
   ```

   **Admin Panel** (Port 3001):

   ```bash
   npm run dev:admin
   ```

   **Backend Services**:

   ```bash
   npm run dev:backend
   ```

3. **Build for production**:
   ```bash
   npm run build:all
   ```

## 🎯 Available Scripts

### Development

- `npm run dev` - Start customer app development server
- `npm run dev:customer` - Start customer app (port 3001)
- `npm run dev:creator` - Start creator dashboard (port 3002)
- `npm run dev:admin` - Start admin panel (port 3003)
- `npm run dev:backend` - Start API gateway (port 8000)

### Building

- `npm run build` - Build customer app
- `npm run build:all` - Build all frontend applications
- `npm run build:customer` - Build customer app only
- `npm run build:creator` - Build creator dashboard only
- `npm run build:admin` - Build admin panel only

### Testing & Quality

- `npm run test` - Run tests with Vitest
- `npm run test:ui` - Run tests with UI
- `npm run lint` - Run ESLint

## 🌟 Features

### Customer App ✅

- ✅ Browse recipes with responsive cards
- ✅ Search and filter functionality
- ✅ Recipe detail pages
- ✅ Favorites system with local storage
- ✅ User authentication (UI ready)
- ✅ Responsive navigation
- ✅ Mobile-first design

### Creator Dashboard 🚧

- ✅ Basic dashboard layout
- 🚧 Recipe submission form
- 🚧 Image upload functionality
- 🚧 Draft management
- 🚧 SSR integration with Modern.js

### Admin Panel 🚧

- 🚧 Review interface
- 🚧 Approval workflow
- 🚧 Comment system
- 🚧 Analytics dashboard

### Backend Services 🚧

- ✅ API Gateway with proxy routing
- ✅ Recipe service with mock data
- 🚧 Authentication service
- 🚧 User management service
- 🚧 Workflow engine
- 🚧 Notification service

## 🔧 Development Status

### ✅ Completed

- [x] Project scaffold with Vite + React + TypeScript
- [x] Customer app with recipe browsing
- [x] Redux store with proper state management
- [x] Responsive UI components
- [x] Search and navigation functionality
- [x] Basic backend API structure
- [x] Development environment setup

### 🚧 In Progress

- [ ] Recipe submission workflow
- [ ] Admin review system
- [ ] Authentication integration
- [ ] Database integration
- [ ] Image upload functionality

### 📋 Planned

- [ ] Module Federation for micro-frontends
- [ ] Nx monorepo migration
- [ ] Comprehensive testing suite
- [ ] CI/CD pipeline
- [ ] Production deployment

## 🎨 Design Principles

- **Mobile-First**: Responsive design starting from mobile
- **Component-Based**: Reusable UI components
- **Type Safety**: Full TypeScript implementation
- **Performance**: Optimized builds with Vite
- **Accessibility**: WCAG compliant interfaces
- **Microservices**: Scalable backend architecture

## 🔌 API Endpoints

### Customer App APIs

- `GET /api/recipes` - Get paginated recipes
- `GET /api/recipes/featured` - Get featured recipes
- `GET /api/recipes/:id` - Get recipe by ID
- `POST /api/recipes/search` - Search recipes
- `GET /api/recipes/meta/cuisine-types` - Get cuisine types
- `GET /api/recipes/meta/tags` - Get available tags

### Auth APIs (Planned)

- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `POST /api/auth/refresh` - Refresh token
- `POST /api/auth/logout` - User logout

## 🏃‍♂️ Quick Development

1. **Start the full stack**:

   ```bash
   # Terminal 1: Frontend
   npm run dev

   # Terminal 2: Backend
   npm run dev:backend
   ```

2. **Visit the apps**:
   - Customer App: http://localhost:3000
   - Creator Dashboard: http://localhost:3002
   - Admin Panel: http://localhost:3003
   - API Gateway: http://localhost:8000

## 🤝 Contributing

This project follows modern React and TypeScript best practices:

1. Use functional components with hooks
2. Implement proper TypeScript types
3. Follow component composition patterns
4. Write responsive CSS with mobile-first approach
5. Maintain clean project structure

## 📄 License

This project is part of a comprehensive recipe management system implementation.

---

**Status**: Active Development 🚀
**Last Updated**: October 2025
