# MyMenu.AI - Angular Application

## Overview
MyMenu.AI is an AI-powered restaurant menu pricing application built with Angular 18. It helps restaurant owners optimize menu pricing to balance customer satisfaction with healthy profit margins.

## Project Structure
- `src/` - Main source code directory
  - `app/` - Angular application components, services, and routing
    - `components/` - UI components (home, about, features, header, footer, etc.)
    - `services/` - Application services for API calls, authentication, etc.
    - `config/` - Application configuration including environment settings
  - `assets/` - Static assets (images, videos, fonts)
- `server.ts` - Express server for SSR (Server-Side Rendering)
- `angular.json` - Angular CLI configuration
- `package.json` - Node.js dependencies and scripts

## Tech Stack
- **Frontend**: Angular 18 with standalone components
- **UI Framework**: TailwindCSS
- **UI Components**: Angular Material, FontAwesome
- **SSR**: Angular SSR with Express
- **Maps**: Leaflet with heatmap support
- **Payments**: Stripe integration
- **Spreadsheets**: ExcelJS, xlsx

## Development

### Running Locally
The application runs on port 5000 with:
```bash
npm start
```

This executes `ng serve` with proxy configuration for API calls.

### Building for Production
```bash
npm run build
```

The production build outputs to `dist/menu/` with SSR support.

## Environment Configuration
The app uses `scripts/generate-env.js` to generate environment configuration at build time. Key environment variables:
- `API_BASE_URL` - Backend API base URL (defaults to `/api` for proxy)
- `LOGIN_PROXY_TARGET` / `LOGIN_URL` - Login API endpoint for development proxy

## Key Features
- AI-powered menu pricing recommendations
- Coverage map with geographic data visualization
- User authentication and dashboard
- Subscription management with Stripe
- Bulk data upload and analysis
- Report generation

## Deployment
Configured for autoscale deployment with SSR support. The production server runs at:
```bash
node dist/menu/server/server.mjs
```

## Recent Changes
- Configured for Replit environment with port 5000
- Added SSR-safe platform checks for browser-only APIs
- Disabled Angular CLI analytics
