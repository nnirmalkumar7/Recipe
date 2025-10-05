# Customer App Documentation

## Overview

The Customer App is a user-facing application that allows customers to browse, search, and save recipes. It provides an intuitive interface for recipe discovery and personal recipe management.

## Application URL

- **Development**: http://localhost:3011
- **Port**: 3011

## Authentication

### Demo Credentials

- **Email**: `customer@recipe.com`
- **Password**: `customer123`
- **Role**: Customer

## Core Functionality

### 1. Recipe Browsing

- **Browse Featured Recipes**: View curated featured recipes on the homepage
- **Recipe Grid View**: See recipes in a responsive grid layout with images
- **Recipe Details**: Click on any recipe to view full details including:
  - Ingredients list with quantities
  - Step-by-step cooking instructions
  - Cooking time, prep time, and servings
  - Difficulty level and cuisine type
  - Nutritional information (if available)

### 2. Search & Discovery

- **Search Bar**: Search recipes by name, ingredients, or cuisine type
- **Advanced Filters**: Filter recipes by:
  - Difficulty level (Easy, Medium, Hard)
  - Cooking time
  - Cuisine type
  - Dietary restrictions
- **Search Results**: View paginated search results with filtering options

### 3. Favorites Management

- **Add to Favorites**: Save recipes to personal favorites list
- **Favorites Page**: View all saved recipes in one place
- **Remove from Favorites**: Easily remove recipes from favorites
- **Favorites Counter**: See total number of favorite recipes

### 4. User Profile

- **Account Management**: View and manage user profile information
- **Authentication**: Secure login/logout functionality
- **Session Management**: Automatic token-based session handling

## Navigation Structure

### Main Navigation

```
┌─ Home (/)
├─ Search Results (/search)
├─ Recipe Detail (/recipe/:id)
├─ Favorites (/favorites)
├─ Login (/login)
└─ Register (/register)
```

### Navigation Components

- **Header Navigation**: Always visible with brand logo, search bar, and user menu
- **Search Bar**: Available on all pages for quick recipe search
- **User Menu**: Shows authentication status and quick actions
- **Theme Toggle**: Switch between light and dark modes

## User Experience Features

### Responsive Design

- **Mobile-First**: Optimized for mobile devices
- **Tablet Support**: Adaptive layout for tablet screens
- **Desktop Experience**: Full-featured desktop interface

### Accessibility

- **Keyboard Navigation**: Full keyboard accessibility
- **Screen Reader Support**: Proper ARIA labels and semantic HTML
- **High Contrast**: Support for high contrast themes

### Performance

- **Image Optimization**: Lazy loading for recipe images
- **Caching**: Client-side caching for better performance
- **Pagination**: Efficient pagination for large recipe lists

## Technical Architecture

### Frontend Stack

- **React 18**: Modern React with hooks
- **TypeScript**: Type-safe development
- **Vite**: Fast build tool and development server
- **Redux Toolkit**: State management for recipes and user data
- **Zustand**: UI state management (theme, modals)

### State Management

```
Redux Store:
├─ auth: User authentication state
├─ recipes: Recipe data and search results
└─ favorites: User's favorite recipes

Zustand Store:
├─ darkMode: Theme preference
├─ language: Localization settings
└─ modals: Modal visibility state
```

### API Integration

- **Base URL**: http://localhost:8000/api
- **Authentication**: JWT token-based
- **Endpoints**:
  - `/recipes` - Browse and search recipes
  - `/recipes/featured` - Get featured recipes
  - `/recipes/:id` - Get recipe details
  - `/auth/login` - User authentication
  - `/auth/register` - User registration

## Use Cases

### Primary Use Cases

#### UC-1: Browse Featured Recipes

**Actor**: Customer
**Goal**: Discover new and popular recipes
**Steps**:

1. Customer visits the homepage
2. System displays featured recipes in grid layout
3. Customer can scroll through featured recipes
4. Customer clicks on recipe to view details

#### UC-2: Search for Recipes

**Actor**: Customer
**Goal**: Find specific recipes based on criteria
**Steps**:

1. Customer enters search term in search bar
2. Customer optionally applies filters
3. System displays matching recipes
4. Customer views paginated results
5. Customer selects recipe for detailed view

#### UC-3: Save Favorite Recipes

**Actor**: Authenticated Customer
**Goal**: Save recipes for future reference
**Steps**:

1. Customer views recipe details
2. Customer clicks "Add to Favorites" button
3. System saves recipe to user's favorites
4. Customer can access saved recipes from Favorites page

#### UC-4: View Recipe Details

**Actor**: Customer
**Goal**: Get complete recipe information
**Steps**:

1. Customer clicks on recipe card
2. System displays detailed recipe view with:
   - Full ingredient list
   - Cooking instructions
   - Timing and serving information
   - Nutritional data

### Secondary Use Cases

#### UC-5: Manage User Profile

**Actor**: Authenticated Customer
**Goal**: Update personal information
**Steps**:

1. Customer accesses profile settings
2. Customer updates information
3. System saves changes
4. Customer receives confirmation

#### UC-6: User Authentication

**Actor**: Customer
**Goal**: Access personalized features
**Steps**:

1. Customer clicks login/register
2. Customer enters credentials
3. System authenticates user
4. Customer gains access to favorites and profile

## Error Handling

### Network Errors

- **Connection Issues**: Graceful handling of network failures
- **API Errors**: User-friendly error messages
- **Retry Mechanism**: Automatic retry for failed requests

### User Input Validation

- **Form Validation**: Real-time validation of user inputs
- **Error Messages**: Clear, actionable error messages
- **Input Sanitization**: Protection against malicious inputs

## Security Features

### Authentication Security

- **JWT Tokens**: Secure token-based authentication
- **Token Expiration**: Automatic token refresh
- **Secure Storage**: Tokens stored in secure HTTP-only cookies

### Data Protection

- **Input Validation**: All user inputs validated
- **XSS Protection**: Protection against cross-site scripting
- **CSRF Protection**: Cross-site request forgery prevention

## Future Enhancements

### Planned Features

- **Recipe Rating**: Allow customers to rate recipes
- **Recipe Reviews**: Customer reviews and comments
- **Shopping Lists**: Generate shopping lists from recipes
- **Meal Planning**: Weekly meal planning functionality
- **Social Features**: Share recipes with friends
- **Offline Mode**: Browse saved recipes offline

### Technical Improvements

- **Progressive Web App**: PWA capabilities
- **Advanced Search**: AI-powered recipe recommendations
- **Voice Search**: Voice-activated recipe search
- **Barcode Scanner**: Ingredient identification via barcode

## Troubleshooting

### Common Issues

1. **Login Problems**: Clear browser cache and cookies
2. **Search Not Working**: Check network connection
3. **Images Not Loading**: Verify API gateway connection
4. **Favorites Not Saving**: Ensure user is logged in

### Support

- **Documentation**: Comprehensive user guides
- **Help Center**: FAQ and troubleshooting guides
- **Contact Support**: Customer service contact information
