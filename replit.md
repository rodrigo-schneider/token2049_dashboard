# Token2049 Singapore Side Events Dashboard

## Overview

A premium interactive web dashboard for discovering and navigating 200+ cryptocurrency and Web3 side events during Token2049 Singapore. The application transforms a static spreadsheet experience into a modern, mobile-first platform with advanced filtering, interactive maps, timeline visualization, and real-time event management. Built as a showcase for MOIC Digital's technical capabilities in the Web3 space.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript and Vite for fast development and optimized builds
- **UI Library**: Shadcn/ui components built on Radix UI primitives for accessible, customizable components
- **Styling**: Tailwind CSS with custom dark mode theme matching MOIC Digital and Token2049 branding
- **State Management**: TanStack Query for server state management and caching
- **Routing**: Wouter for lightweight client-side routing
- **Design System**: Custom component library with consistent spacing (8px grid system) and typography (Inter/Poppins font stack)

### Backend Architecture
- **Server**: Express.js with TypeScript providing RESTful API endpoints
- **Development**: Vite middleware integration for hot module replacement in development
- **Data Layer**: In-memory storage interface with plans for database integration
- **Static Assets**: Served through Vite in development, built for production deployment

### Database Design
- **ORM**: Drizzle ORM configured for PostgreSQL with type-safe database operations
- **Schema**: User management system with extensible design for event data
- **Migrations**: Drizzle Kit for database schema management and version control
- **Connection**: Neon Database serverless PostgreSQL for production deployment

### Component Architecture
- **Layout Components**: Responsive header, hero section, and dashboard layout with mobile-first design
- **Event Components**: Feature-rich event cards with image support, cost indicators, and action buttons
- **Visualization Components**: Interactive map with cluster markers and timeline view for event scheduling
- **Filter System**: Advanced sidebar with multi-criteria filtering (region, time, cost, category)
- **Search**: Real-time search with suggestions and autocomplete functionality

### Mobile Optimization
- **Responsive Design**: Mobile-first approach with touch-friendly 44px minimum button sizes
- **Progressive Enhancement**: Desktop features gracefully scale down for mobile experience
- **Performance**: Optimized bundle size and lazy loading for fast mobile performance

## External Dependencies

### UI and Styling
- **Radix UI**: Comprehensive accessible component primitives for complex UI patterns
- **Tailwind CSS**: Utility-first CSS framework with custom theme configuration
- **Lucide React**: Consistent icon system with 1000+ icons
- **Class Variance Authority**: Type-safe component variant management

### Development and Build Tools
- **Vite**: Fast build tool with HMR and optimized production builds
- **TypeScript**: Type safety across frontend and backend
- **ESBuild**: Fast JavaScript bundler for server-side code
- **PostCSS**: CSS processing with Tailwind and Autoprefixer

### Data and State Management
- **TanStack Query**: Server state management with caching and synchronization
- **React Hook Form**: Form management with validation
- **Drizzle ORM**: Type-safe database operations and migrations
- **Zod**: Runtime type validation and schema definition

### Backend Infrastructure
- **Express.js**: Web framework for API development
- **Neon Database**: Serverless PostgreSQL database platform
- **Connect PG Simple**: PostgreSQL session store for Express sessions

### Asset Management
- **Custom Asset System**: Organized image assets including team photos, venue images, and brand logos
- **Font Integration**: Google Fonts integration for Inter and Poppins typefaces
- **Image Optimization**: Vite-based asset optimization and bundling