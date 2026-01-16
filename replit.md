# Danawa Sales Radar Dashboard

## Overview

This is a Korean automotive sales radar dashboard that tracks rising/trending car models. It displays domestic and imported vehicle sales data from Danawa, showing month-over-month changes, rank movements, and a calculated "surge score" to identify rapidly growing models. The application serves as an analytics tool for tracking automotive market trends without redistributing raw data.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight React router)
- **State Management**: TanStack React Query for server state
- **Styling**: Tailwind CSS with shadcn/ui component library
- **Build Tool**: Vite with HMR support
- **Theme**: Light/dark mode support via CSS variables

The frontend follows a single-page dashboard pattern with components organized by function:
- Page components in `client/src/pages/`
- Reusable UI components in `client/src/components/ui/` (shadcn)
- Feature components in `client/src/components/`

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **API Pattern**: RESTful endpoints under `/api/`
- **Development**: Hot reloading via Vite middleware
- **Production**: Static file serving from built assets

Key API endpoints:
- `GET /api/months` - Available data months
- `GET /api/radar?month=YYYY-MM-00&nation=domestic|import` - Radar data with filters

### Data Storage
- **ORM**: Drizzle ORM configured for PostgreSQL
- **Schema**: Defined in `shared/schema.ts`
- **Current State**: Uses in-memory sample data generation (storage.ts) with PostgreSQL schema ready for real data integration

The storage layer is abstracted via `IStorage` interface, making it easy to swap between in-memory mock data and real database queries.

### Build System
- **Client**: Vite builds to `dist/public/`
- **Server**: esbuild bundles server to `dist/index.cjs`
- **Script**: `script/build.ts` orchestrates full build

## External Dependencies

### Database
- **PostgreSQL**: Required via `DATABASE_URL` environment variable
- **Drizzle Kit**: Schema push with `npm run db:push`
- **Session Store**: connect-pg-simple for session persistence

### UI Component Library
- **shadcn/ui**: Pre-built accessible components via Radix UI primitives
- **Configuration**: `components.json` defines paths and styling preferences

### Data Source Context
The application is designed to work with Danawa automotive sales data:
- Domestic models: KAMA official data (updated 1st of month)
- Import models: KAIDA official data (updated ~15th of month)
- Links to original Danawa pages for detailed model info

### Key NPM Packages
- `@tanstack/react-query`: Server state management
- `drizzle-orm` + `drizzle-zod`: Database ORM with Zod validation
- `wouter`: Client-side routing
- `date-fns`: Date formatting
- `lucide-react`: Icon library

## Netlify Deployment

This application is configured for Netlify deployment with serverless functions.

### Configuration Files
- **`netlify.toml`**: Build settings, redirects, and functions configuration
- **`netlify/functions/`**: Serverless API functions
  - `months.ts`: Returns available data months
  - `radar.ts`: Returns radar data with month/nation filters

### Deployment Steps
1. Connect your GitHub repository to Netlify
2. Netlify will auto-detect `netlify.toml` configuration
3. Build command: `npx tsx script/build-netlify.ts`
4. Publish directory: `dist/public/`
5. Functions directory: `netlify/functions/`

### API Redirects
- `/api/months` → `/.netlify/functions/months`
- `/api/radar` → `/.netlify/functions/radar`

### Environment Variables (Netlify)
No environment variables required for the MVP (sample data is generated in-memory).

For production with real data:
- `DATABASE_URL`: PostgreSQL connection string (if integrating Supabase/Neon)