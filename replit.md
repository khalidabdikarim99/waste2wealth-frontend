# Overview

Waste2Wealth is a comprehensive waste management platform that connects communities, collectors, recyclers, and employers in a sustainable ecosystem. The application features role-based dashboards, pickup scheduling, marketplace functionality for recycled goods, job postings, and administrative controls. Built with React and modern web technologies, it provides a professional interface for managing waste collection, recycling processes, and related business operations.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
The frontend is built using React with TypeScript, utilizing a modern component-based architecture with the following design decisions:

**Component Library**: Uses shadcn/ui components built on Radix UI primitives for consistent, accessible UI elements. This provides a professional design system with customizable components.

**Styling**: Implements Tailwind CSS with a custom design system featuring CSS variables for theming, including dark/light mode support and a neutral color palette.

**State Management**: Uses TanStack React Query for server state management with custom query functions and Axios for HTTP requests. Authentication state is managed through a custom React Context provider.

**Routing**: Implements wouter for lightweight client-side routing with role-based access controls.

**Form Handling**: Integrates React Hook Form with Zod validation through hookform/resolvers for type-safe form management.

## Backend Architecture
The backend follows a REST API pattern using Express.js with TypeScript:

**API Structure**: Organized around resource-based endpoints (/api/login, /api/users, /api/pickup, etc.) with consistent error handling and request/response logging middleware.

**Data Layer**: Implements a storage abstraction layer (IStorage interface) with in-memory implementation for development, designed to be easily swappable with database implementations.

**Schema Validation**: Uses Zod schemas for runtime type validation and data transformation across the application boundary.

## Database Design
Uses Drizzle ORM with PostgreSQL, featuring a well-structured schema for the waste management domain:

**User Management**: Supports role-based access (normal, collector, recycler, employer, admin) with profile information and verification status.

**Core Entities**:
- Pickup Requests: Handles waste collection scheduling with status tracking
- Orders: Manages marketplace transactions for recycled goods
- Notifications: Provides user communication system
- Job Postings: Enables employment opportunities in the waste management sector

**Data Relationships**: Implements foreign key relationships between users and their associated data (pickup requests, orders, notifications, job postings).

## Authentication & Authorization
Implements a simple credential-based authentication system with role-based access control:

**Authentication Flow**: Uses email/password login with JWT-like user sessions stored in localStorage.

**Role-Based Access**: Differentiates between user types (normal users, collectors, recyclers, employers, admin) with specific dashboard access and permissions.

**Admin Controls**: Single admin email approach for system administration with full access to user management and system overview.

# External Dependencies

## UI & Styling Dependencies
- **shadcn/ui**: Component library built on Radix UI primitives for consistent, accessible components
- **Tailwind CSS**: Utility-first CSS framework for styling with custom design system
- **Material UI Icons**: Icon library for professional iconography
- **Chart.js**: Data visualization library for dashboard analytics
- **SweetAlert2**: Modern alert library for user notifications

## Backend & Database
- **Neon Database**: Serverless PostgreSQL database for production deployment
- **Drizzle ORM**: Type-safe database ORM with schema migrations
- **Express.js**: Web framework for REST API implementation

## Development & Build Tools
- **Vite**: Modern build tool and development server
- **TypeScript**: Type safety across the entire application
- **React Query**: Server state management and caching
- **Axios**: HTTP client for API requests
- **Replit Integration**: Development environment integration with error overlays and cartographer

## Form & Validation
- **React Hook Form**: Form state management and validation
- **Zod**: Runtime type validation and schema definition
- **Hookform Resolvers**: Integration between React Hook Form and Zod

The application is designed with a clear separation of concerns, making it easy to extend functionality, swap database implementations, or modify authentication strategies while maintaining type safety throughout the stack.