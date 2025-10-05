# Module Federation - Complete Guide & Implementation

## Table of Contents

1. [What is Module Federation?](#what-is-module-federation)
2. [Core Concepts](#core-concepts)
3. [Benefits & Use Cases](#benefits--use-cases)
4. [Implementation in Recipe Management System](#implementation-in-recipe-management-system)
5. [Configuration Details](#configuration-details)
6. [How It Works](#how-it-works)
7. [Development & Deployment](#development--deployment)
8. [Best Practices](#best-practices)
9. [Troubleshooting](#troubleshooting)

## What is Module Federation?

Module Federation is a revolutionary JavaScript architecture pattern introduced by Webpack that enables:

- **Runtime composition** of separate JavaScript applications
- **Dynamic importing** of code from other applications
- **Shared dependencies** across multiple applications
- **Independent deployment** of micro-frontends
- **Scalable micro-frontend architecture**

Think of it as "microservices for the frontend" - instead of building one large monolithic frontend, you create multiple smaller applications that can work together seamlessly.

## Core Concepts

### 1. Host Application

The **host** is the main application that consumes federated modules from other applications.

- Controls the overall application shell
- Defines which remote modules to load
- Manages shared dependencies

### 2. Remote Application

A **remote** is an application that exposes modules to be consumed by hosts or other remotes.

- Exposes specific components or entire applications
- Can be developed and deployed independently
- Maintains its own lifecycle

### 3. Federated Modules

These are the actual code chunks (components, services, utilities) that are exposed and consumed.

- Can be React components, Vue components, vanilla JS modules
- Dynamically loaded at runtime
- Maintain type safety with proper TypeScript configuration

### 4. Shared Dependencies

Libraries and packages that are shared across federated applications to avoid duplication.

- React, React DOM, lodash, etc.
- Version management and compatibility
- Reduces bundle size and improves performance

## Benefits & Use Cases

### ✅ Benefits

- **Independent Development**: Teams can work on separate applications
- **Independent Deployment**: Deploy parts of your application separately
- **Technology Agnostic**: Mix different frameworks and versions
- **Scalability**: Add new features as separate applications
- **Code Sharing**: Share components and libraries efficiently
- **Team Autonomy**: Different teams can own different parts

### 🎯 Use Cases

- **Large Enterprise Applications**: Multiple teams, multiple products
- **Micro-frontend Architecture**: Breaking monoliths into manageable pieces
- **Multi-tenant Applications**: Different features for different customers
- **Progressive Migration**: Gradually modernize legacy applications
- **Component Libraries**: Share UI components across applications

## Implementation in Recipe Management System

Our Recipe Management System demonstrates Module Federation with this architecture:

```
┌─────────────────────────────────────────────────────────────────┐
│                    🏠 HOME APPLICATION (HOST)                    │
│                         Port 3010                               │
│  ┌─────────────────────────────────────────────────────────────┐ │
│  │                    Navigation Hub                           │ │
│  │  • Central entry point                                     │ │
│  │  • Application discovery                                   │ │
│  │  • Architecture demonstration                              │ │
│  └─────────────────────────────────────────────────────────────┘ │
│                             │                                   │
│    ┌────────────────────────┼────────────────────────┐          │
│    │                        │                        │          │
│    ▼                        ▼                        ▼          │
│  ┌─────────────┐    ┌─────────────────┐    ┌──────────────┐     │
│  │ 👤 Customer │    │ ✏️ Creator       │    │ ⚙️ Admin      │     │
│  │    App      │    │   Dashboard     │    │   Panel      │     │
│  │ Port 3011   │    │  Port 3012      │    │ Port 3001    │     │
│  │             │    │                 │    │              │     │
│  │ • Browse    │    │ • Create        │    │ • Review     │     │
│  │ • Search    │    │ • Manage        │    │ • Approve    │     │
│  │ • Favorites │    │ • Analytics     │    │ • Analytics  │     │
│  │ • Auth      │    │ • SSR Support   │    │ • User Mgmt  │     │
│  └─────────────┘    └─────────────────┘    └──────────────┘     │
└─────────────────────────────────────────────────────────────────┘
```

### Application Roles

#### 🏠 Home Application (Host)

- **Technology**: Vite + React + TypeScript
- **Port**: 3010
- **Role**: Module Federation Host
- **Responsibilities**:
  - Central navigation and routing
  - Loads remote applications dynamically
  - Manages shared dependencies
  - Provides consistent layout and theming

#### 👤 Customer App (Remote)

- **Technology**: Vite + React + Redux Toolkit
- **Port**: 3011
- **Role**: Federated Remote Module
- **Exposes**: Recipe browsing components
- **Features**: Recipe catalog, search, favorites, authentication

#### ✏️ Creator Dashboard (Remote)

- **Technology**: Vite + React + Modern.js + SSR
- **Port**: 3012
- **Role**: Federated Remote with SSR
- **Exposes**: Recipe creation and management components
- **Features**: Recipe submission, analytics, creator tools

#### ⚙️ Admin Panel (Remote)

- **Technology**: Vite + React + TypeScript
- **Port**: 3001
- **Role**: Federated Remote Module
- **Exposes**: Admin management components
- **Features**: Recipe approval, user management, system analytics

## Configuration Details

### Host Configuration (Home App)

```typescript
// apps/home/vite.config.ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import federation from "@originjs/vite-plugin-federation";

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: "home", // Host application name
      remotes: {
        // Remote applications to consume
        customerApp: "http://localhost:3011/assets/remoteEntry.js",
        creatorDashboard: "http://localhost:3012/assets/remoteEntry.js",
        adminPanel: "http://localhost:3001/assets/remoteEntry.js",
      },
      shared: [
        // Shared dependencies
        "react",
        "react-dom",
        "react-router-dom",
      ],
    }),
  ],
  build: {
    target: "esnext",
    minify: false,
    cssCodeSplit: false,
  },
  server: {
    port: 3010,
    cors: true,
  },
});
```

### Remote Configuration (Creator Dashboard)

```typescript
// apps/creator-dashboard/vite.config.ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import federation from "@originjs/vite-plugin-federation";

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: "creatorDashboard", // Remote application name
      filename: "remoteEntry.js", // Entry file for federation
      exposes: {
        // Modules to expose
        "./App": "./src/App.tsx",
        "./Components": "./src/components/index.ts",
      },
      shared: [
        // Shared dependencies
        "react",
        "react-dom",
        "react-router-dom",
        "@reduxjs/toolkit",
        "react-redux",
      ],
    }),
  ],
  server: {
    port: 3012,
    cors: true,
  },
});
```

### Dynamic Import in Host

```typescript
// apps/home/src/components/RemoteApp.tsx
import React, { Suspense } from "react";

// Dynamic import of remote module
const CreatorDashboard = React.lazy(() => import("creatorDashboard/App"));
const CustomerApp = React.lazy(() => import("customerApp/App"));
const AdminPanel = React.lazy(() => import("adminPanel/App"));

export const RemoteAppLoader = ({ appName }: { appName: string }) => {
  const getRemoteApp = () => {
    switch (appName) {
      case "creator":
        return CreatorDashboard;
      case "customer":
        return CustomerApp;
      case "admin":
        return AdminPanel;
      default:
        return () => <div>App not found</div>;
    }
  };

  const RemoteApp = getRemoteApp();

  return (
    <Suspense fallback={<div>Loading {appName} app...</div>}>
      <RemoteApp />
    </Suspense>
  );
};
```

## How It Works

### 1. Build Process

```bash
# Each application builds independently
npm run build:customer    # → dist/assets/remoteEntry.js
npm run build:creator     # → dist/assets/remoteEntry.js
npm run build:admin       # → dist/assets/remoteEntry.js
npm run build:home        # → dist/ (with remote references)
```

### 2. Runtime Loading

```javascript
// Runtime flow
1. Home app starts → Port 3010
2. User navigates to /creator
3. Home app dynamically imports: 'creatorDashboard/App'
4. Browser fetches: http://localhost:3012/assets/remoteEntry.js
5. Creator app code loads and renders
6. Shared dependencies (React, etc.) are reused
```

### 3. Dependency Sharing

```javascript
// Shared dependency resolution
Host App (Home):     React v19.0.0
Remote 1 (Creator):  React v19.0.0  ✅ Same version - shared
Remote 2 (Customer): React v18.2.0  ⚠️  Different - might load separately
Remote 3 (Admin):    React v19.0.0  ✅ Same version - shared
```

### 4. Communication Between Apps

```typescript
// Event-based communication
// apps/home/src/utils/federationBus.ts
class FederationEventBus {
  private listeners: Map<string, Function[]> = new Map();

  emit(event: string, data: any) {
    const handlers = this.listeners.get(event) || [];
    handlers.forEach((handler) => handler(data));
  }

  on(event: string, handler: Function) {
    const handlers = this.listeners.get(event) || [];
    this.listeners.set(event, [...handlers, handler]);
  }

  off(event: string, handler: Function) {
    const handlers = this.listeners.get(event) || [];
    this.listeners.set(
      event,
      handlers.filter((h) => h !== handler)
    );
  }
}

export const federationBus = new FederationEventBus();

// Usage in components
federationBus.emit("user-logged-in", { userId: 123, username: "john" });
federationBus.on("recipe-created", (recipe) => updateRecipeList(recipe));
```

## Development & Deployment

### Development Setup

```bash
# Start all applications in development
npm run dev              # Starts all apps concurrently

# Or start individually
npm run dev:home         # Port 3010 (Host)
npm run dev:customer     # Port 3011 (Remote)
npm run dev:creator      # Port 3012 (Remote)
npm run dev:admin        # Port 3001 (Remote)
```

### Production Deployment

```bash
# Build all applications
npm run build:all

# Deploy each app independently
# Home App (Host)
aws s3 sync apps/home/dist s3://recipe-host-app --delete
aws cloudfront create-invalidation --distribution-id E123 --paths "/*"

# Creator Dashboard (Remote)
aws s3 sync apps/creator-dashboard/dist s3://recipe-creator-app --delete
aws cloudfront create-invalidation --distribution-id E456 --paths "/*"

# Each remote gets its own CDN/domain
# Host: https://recipes.example.com
# Creator: https://creator.recipes.example.com
# Customer: https://customer.recipes.example.com
# Admin: https://admin.recipes.example.com
```

### Docker Deployment

```dockerfile
# Dockerfile.home
FROM nginx:alpine
COPY apps/home/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/nginx.conf
EXPOSE 80

# Dockerfile.creator
FROM nginx:alpine
COPY apps/creator-dashboard/dist /usr/share/nginx/html
EXPOSE 80
```

## Best Practices

### 🎯 Architecture Guidelines

1. **Keep Remotes Independent**

   ```typescript
   // ❌ Don't import directly
   import { Button } from "../../../customer-app/src/components";

   // ✅ Use federation
   const CustomerButton = React.lazy(() => import("customerApp/Button"));
   ```

2. **Define Clear Contracts**

   ```typescript
   // shared/types/federation.ts
   export interface FederatedComponentProps {
     theme: "light" | "dark";
     onNavigate: (path: string) => void;
     userContext: UserContext;
   }
   ```

3. **Version Management**
   ```json
   {
     "shared": {
       "react": {
         "singleton": true,
         "requiredVersion": "^19.0.0"
       }
     }
   }
   ```

### 📦 Dependency Management

```typescript
// Shared dependencies strategy
const sharedDependencies = {
  // Core libraries - must be shared
  react: { singleton: true, eager: true },
  "react-dom": { singleton: true, eager: true },

  // Routing - should be shared
  "react-router-dom": { singleton: true },

  // State management - can be independent
  "@reduxjs/toolkit": { singleton: false },

  // Utilities - version tolerant
  lodash: { singleton: false },
};
```

### 🔒 Security Considerations

1. **CORS Configuration**

   ```typescript
   server: {
     cors: {
       origin: [
         "http://localhost:3010", // Host
         "http://localhost:3011", // Customer
         "http://localhost:3012", // Creator
         "http://localhost:3001", // Admin
       ];
     }
   }
   ```

2. **Content Security Policy**
   ```html
   <meta
     http-equiv="Content-Security-Policy"
     content="script-src 'self'
                  https://customer.recipes.example.com
                  https://creator.recipes.example.com
                  https://admin.recipes.example.com;"
   />
   ```

## Troubleshooting

### Common Issues & Solutions

#### 1. Module Not Found

```bash
Error: Module "customerApp/App" not found
```

**Solution:**

- Check if remote app is running
- Verify remoteEntry.js is accessible
- Check network tab for 404 errors

#### 2. Version Conflicts

```bash
Error: Shared module is not available for eager consumption
```

**Solution:**

```typescript
shared: {
    react: {
        singleton: true,
        eager: true,
        requiredVersion: '^19.0.0'
    }
}
```

#### 3. CORS Issues

```bash
Access to fetch at 'remoteEntry.js' has been blocked by CORS policy
```

**Solution:**

```typescript
server: {
    cors: true,
    headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type, Authorization'
    }
}
```

#### 4. Hot Reload Issues

**Solution:**

```typescript
// In development, use explicit URLs
const isDev = process.env.NODE_ENV === "development";
const remotes = isDev
  ? {
      customerApp: "http://localhost:3011/assets/remoteEntry.js",
      creatorDashboard: "http://localhost:3012/assets/remoteEntry.js",
    }
  : {
      customerApp: "https://customer.recipes.example.com/assets/remoteEntry.js",
      creatorDashboard:
        "https://creator.recipes.example.com/assets/remoteEntry.js",
    };
```

### Debug Tools

```typescript
// Federation debugging utility
export const debugFederation = () => {
  console.log(
    "Available remotes:",
    Object.keys(window.__webpack_remotes__ || {})
  );
  console.log("Shared modules:", window.__webpack_share_scopes__);

  // Test remote availability
  Object.keys(remotes).forEach(async (name) => {
    try {
      await import(name + "/App");
      console.log(`✅ ${name} is available`);
    } catch (error) {
      console.error(`❌ ${name} failed to load:`, error);
    }
  });
};
```

## Conclusion

Module Federation in our Recipe Management System demonstrates how to:

- **Scale development** across multiple teams
- **Deploy independently** while maintaining cohesion
- **Share code efficiently** without tight coupling
- **Mix technologies** and versions when needed
- **Maintain performance** through intelligent dependency sharing

This architecture enables our recipe platform to grow organically, with different teams responsible for customer experience, content creation, and administration, all while providing a seamless user experience.

The key to successful Module Federation is treating each remote as a truly independent application that can function on its own, while designing clear interfaces for integration with the host application.
