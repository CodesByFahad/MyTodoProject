# Overview

This is a full-stack todo list application built with a React frontend and Express.js backend. The application allows users to create, read, update, and delete todo items with a modern UI built using shadcn/ui components and Tailwind CSS. The backend uses Drizzle ORM with PostgreSQL for data persistence and follows REST API conventions.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture

The frontend is built with React and TypeScript, using Vite as the build tool. It follows a component-based architecture with:

- **UI Framework**: React with TypeScript for type safety
- **Styling**: Tailwind CSS with shadcn/ui component library for consistent design
- **State Management**: React Query (@tanstack/react-query) for server state management and caching
- **Routing**: Wouter for lightweight client-side routing
- **Forms**: React Hook Form with Zod validation for type-safe form handling
- **Build Tool**: Vite for fast development and optimized builds

The frontend uses a modular component structure with reusable UI components, custom hooks for data fetching, and proper separation of concerns between presentation and business logic.

## Backend Architecture

The backend follows a RESTful API design using Express.js with:

- **Framework**: Express.js with TypeScript for type safety
- **Database Layer**: Drizzle ORM for type-safe database operations
- **API Design**: RESTful endpoints following standard HTTP methods (GET, POST, PUT, DELETE)
- **Error Handling**: Centralized error handling middleware with proper HTTP status codes
- **Validation**: Zod schemas for request validation and type safety
- **Development**: Hot reloading with tsx for rapid development

The backend implements a storage abstraction layer that allows for easy testing and potential database switching.

## Data Storage

The application uses PostgreSQL as the primary database with:

- **ORM**: Drizzle ORM for type-safe database queries and migrations
- **Schema Management**: Drizzle Kit for database migrations and schema management
- **Database Provider**: Neon Database (serverless PostgreSQL) for cloud hosting
- **Connection**: Connection pooling with @neondatabase/serverless

The database schema includes tables for todos and users, with proper relationships and constraints.

## Authentication and Authorization

Currently, the application has user schema defined but authentication is not fully implemented. The infrastructure is in place for future authentication features with user management capabilities.

# External Dependencies

## Database Services
- **Neon Database**: Serverless PostgreSQL database hosting
- **Drizzle ORM**: Type-safe database toolkit and query builder
- **Drizzle Kit**: Database migration and schema management tool

## UI and Styling
- **shadcn/ui**: High-quality React component library built on Radix UI
- **Radix UI**: Unstyled, accessible UI components
- **Tailwind CSS**: Utility-first CSS framework
- **Lucide React**: Icon library for consistent iconography

## Development Tools
- **Vite**: Fast build tool and development server
- **TypeScript**: Static type checking for JavaScript
- **React Query**: Server state management and caching
- **Wouter**: Lightweight routing library
- **date-fns**: Date utility library for formatting and manipulation

## Backend Dependencies
- **Express.js**: Web framework for Node.js
- **Zod**: TypeScript-first schema validation
- **connect-pg-simple**: PostgreSQL session store (for future session management)
- **tsx**: TypeScript execution environment for development

The application is designed to be deployed on platforms that support Node.js and can connect to PostgreSQL databases, with environment variables for configuration management.