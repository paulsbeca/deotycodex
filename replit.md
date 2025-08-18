# Deity Explorer Application

## Overview

This is a full-stack web application for exploring and learning about deities from various mythologies and cultures. The application provides a comprehensive database of deities with detailed information including their cultural origins, domains, elements, symbols, epithets, and stories. Users can search, filter, and favorite deities while enjoying an immersive cosmic-themed user interface.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

The frontend is built with **React 18** using TypeScript and follows a modern component-based architecture:

- **Build Tool**: Vite for fast development and optimized builds
- **Routing**: Wouter for lightweight client-side routing
- **UI Framework**: shadcn/ui components built on Radix UI primitives
- **Styling**: Tailwind CSS with custom cosmic theme variables and animations
- **State Management**: React Query (@tanstack/react-query) for server state and local React state for UI interactions
- **Data Fetching**: Custom API client with fetch-based HTTP requests

**Key Design Decisions**:
- Chose Vite over Create React App for superior development experience and build performance
- Selected Wouter over React Router for minimal bundle size impact
- Implemented shadcn/ui for consistent, accessible component library
- Used React Query to eliminate prop drilling and provide robust caching/synchronization

### Backend Architecture

The backend follows an **Express.js REST API** pattern:

- **Framework**: Express.js with TypeScript
- **Development**: TSX for direct TypeScript execution in development
- **Production Build**: ESBuild for fast, optimized bundling
- **API Design**: RESTful endpoints with consistent JSON responses
- **Error Handling**: Centralized middleware for error processing and logging

**Storage Layer**:
- **Current Implementation**: In-memory storage with TypeScript interfaces
- **Future-Ready**: Abstract storage interface designed for easy database integration
- **Data Schema**: Strongly typed with Zod validation schemas

**Key Design Decisions**:
- Abstract storage interface allows switching from in-memory to database without changing business logic
- Consistent error handling middleware provides uniform API responses
- Request logging middleware tracks API performance and usage

### Data Storage Solutions

**Current**: In-memory storage with seed data for development and demonstration
**Future**: Designed for PostgreSQL integration via Drizzle ORM

**Schema Design**:
- **Deities Table**: Comprehensive deity information with JSON fields for arrays (domains, symbols, etc.)
- **Users Table**: Basic user authentication (prepared but not currently implemented)
- **Validation**: Zod schemas for runtime type checking and API validation

### Authentication and Authorization

**Current Status**: Authentication infrastructure is prepared but not implemented
**Prepared Components**:
- User schema and database table
- Session management with connect-pg-simple
- Abstract user storage interface

**Design Philosophy**: Authentication is architected to be easily enabled when needed without restructuring the application.

## External Dependencies

### Database and ORM
- **Drizzle ORM**: Modern TypeScript ORM with excellent PostgreSQL support
- **@neondatabase/serverless**: Prepared for serverless PostgreSQL deployment
- **connect-pg-simple**: PostgreSQL session store for future authentication

### UI and Styling
- **Radix UI**: Accessible, unstyled component primitives
- **shadcn/ui**: Pre-built component library based on Radix UI
- **Tailwind CSS**: Utility-first CSS framework with custom theme
- **Lucide React**: Icon library for consistent iconography

### Development and Build Tools
- **Vite**: Build tool with hot module replacement and optimizations
- **TSX**: TypeScript execution for development server
- **ESBuild**: Fast JavaScript bundler for production builds
- **PostCSS**: CSS processing with Tailwind and Autoprefixer

### Data Management
- **React Query**: Server state management with caching and synchronization
- **Zod**: Schema validation and type inference
- **date-fns**: Date manipulation utilities

### Deployment and Development
- **Replit Integration**: Custom Vite plugins for Replit environment
- **Runtime Error Overlay**: Development error handling
- **Cartographer**: Replit-specific development tooling