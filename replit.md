# Music Video Portfolio

## Overview

This is a single-page portfolio website designed for a student drummer to showcase their music video work for college admissions. The application presents a professional yet creative portfolio featuring video performances, biographical information, musical experience, and contact details. The design emphasizes a dynamic, rhythm-driven aesthetic that balances youthful creative energy with academic professionalism, drawing inspiration from creative portfolio platforms like Behance and Dribbble, combined with music streaming services like Spotify and Apple Music.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Tooling:**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server, configured for fast hot module replacement
- Wouter for lightweight client-side routing (single-page application with "/" route and 404 handling)

**UI Component System:**
- Shadcn UI component library (New York style variant) providing a comprehensive set of pre-built, accessible components based on Radix UI primitives
- Tailwind CSS for utility-first styling with custom design tokens
- Custom CSS variables for theme management (light/dark mode support built into design system)

**Design System:**
- Typography: Uses Inter and Montserrat fonts from Google Fonts for headings and body text
- Color system based on HSL values with CSS custom properties for easy theming
- Spacing follows Tailwind's scale (units of 3, 4, 6, 8, 12, 16, 20, 24)
- Custom elevation system with hover and active states (hover-elevate, active-elevate-2 utility classes)
- Border radius customization (lg: 9px, md: 6px, sm: 3px)

**Page Structure:**
The application is organized as a single-page layout with multiple scrollable sections:
1. **Navigation**: Fixed header with smooth-scroll navigation to sections
2. **Hero Section**: Full-height hero with background image, headline overlay, and call-to-action
3. **Video Gallery**: Grid layout showcasing embedded video performances with play overlays
4. **About Section**: Two-column layout with portrait image and biographical text
5. **Experience Section**: Stats cards and skills breakdown organized by category
6. **Contact Section**: Social media links and contact information

**State Management:**
- TanStack Query (React Query) for server state management and data fetching
- Custom hooks for mobile detection and toast notifications
- React context for form state (via React Hook Form integration)

### Backend Architecture

**Server Framework:**
- Express.js server with TypeScript
- Modular route registration system via `registerRoutes` function
- In-memory storage implementation with interface-based design for future database integration

**Development Setup:**
- Vite middleware integration for hot module replacement in development
- Custom logging middleware for API request/response tracking
- Runtime error overlay via Replit plugins for improved developer experience

**Storage Layer:**
- Interface-based storage design (`IStorage`) allowing for easy swapping of implementations
- Current implementation uses in-memory storage (`MemStorage`) with Map data structure
- Prepared for database migration with schema already defined using Drizzle ORM

### Database Schema

**ORM & Tooling:**
- Drizzle ORM configured for PostgreSQL dialect
- Schema definition in TypeScript with Zod validation integration
- Migration system configured to output to `./migrations` directory

**Current Schema:**
- `users` table with UUID primary key, username (unique), and password fields
- Zod schemas for type-safe data validation (`insertUserSchema`)
- Schema designed for future authentication system (currently not implemented in routes)

**Note:** The database configuration expects a PostgreSQL connection via `DATABASE_URL` environment variable, but the application currently operates with in-memory storage. The schema exists as preparation for future persistence requirements.

### Asset Management

**Static Assets:**
- Generated images stored in `attached_assets/generated_images/` directory
- Images referenced via Vite's asset import system with `@assets` path alias
- Hero image and about section portrait pre-generated and included in repository

**Build Configuration:**
- Client build outputs to `dist/public`
- Server build bundles to `dist/index.js` using esbuild
- Path aliases configured for clean imports: `@/` (client src), `@shared/` (shared code), `@assets/` (assets)

## External Dependencies

### UI Component Libraries
- **Radix UI**: Comprehensive collection of accessible, unstyled UI primitives (accordion, dialog, dropdown, popover, toast, etc.)
- **Tailwind CSS**: Utility-first CSS framework with PostCSS for processing
- **Shadcn UI**: Pre-styled component system built on Radix UI and Tailwind
- **Class Variance Authority (CVA)**: For managing component variant styles
- **Lucide React**: Icon library for UI elements
- **Embla Carousel**: Touch-enabled carousel component

### Form Management
- **React Hook Form**: Performant form state management
- **Hookform Resolvers**: Integration layer for validation libraries
- **Zod**: TypeScript-first schema validation

### Data Fetching
- **TanStack Query**: Powerful data synchronization and caching for React
- **Custom fetch wrapper**: Centralized API request handling with credentials

### Database & ORM
- **Drizzle ORM**: TypeScript ORM for type-safe database operations
- **Drizzle Kit**: CLI tool for migrations and schema management
- **Drizzle Zod**: Integration between Drizzle schemas and Zod validation
- **@neondatabase/serverless**: PostgreSQL driver (serverless-compatible)
- **Neon Database**: Expected PostgreSQL provider (via DATABASE_URL environment variable)

### Development Tools
- **TypeScript**: Type safety across client and server code
- **Vite Plugins**: 
  - Runtime error modal (@replit/vite-plugin-runtime-error-modal)
  - Cartographer for code mapping (Replit-specific)
  - Development banner (Replit-specific)
- **ESBuild**: Fast server-side bundling for production builds

### Utility Libraries
- **clsx & tailwind-merge**: Utility for conditional className composition
- **date-fns**: Date manipulation and formatting
- **nanoid**: Unique ID generation

### Session Management
- **Express Session**: Session middleware (prepared but not currently active)
- **connect-pg-simple**: PostgreSQL session store (prepared for future use)

### Video Embedding
- YouTube embed URLs used for video gallery (currently placeholder URLs)
- Video playback handled via iframe embeds with custom play button overlay