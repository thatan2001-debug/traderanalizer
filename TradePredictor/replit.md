# Trading Bot AI

## Overview

Trading Bot AI is a financial analysis application that provides AI-powered trading signals for Forex, Cryptocurrency, and Stock markets. The application analyzes market data using technical indicators (RSI, MACD, Moving Averages) and leverages OpenAI's GPT-5 to generate intelligent BUY/SELL/HOLD recommendations with entry prices, take profit levels, stop loss levels, and risk-reward ratios.

The application features a chat-based interface where users can request market analysis, view real-time trading signals, and explore technical indicators through an intuitive dashboard designed for clarity and quick decision-making.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- React with TypeScript for type-safe component development
- Vite as the build tool and development server
- Wouter for lightweight client-side routing
- React Query (@tanstack/react-query) for server state management and caching

**UI Component System**
- Shadcn/ui with Radix UI primitives for accessible, composable components
- Tailwind CSS for utility-first styling with custom design tokens
- Design system follows Material Design + Fintech patterns for data clarity
- Custom color scheme for trading signals (green for buy, red for sell, amber for hold)
- Responsive grid layout: desktop uses two-column split (sidebar + main content), mobile uses single column stack

**State Management**
- React Query handles all server state (market data, analysis results)
- Local React state for UI interactions (chat messages, selected markets)
- No global state management library needed due to React Query's capabilities

**Key Frontend Features**
- Chat interface for user interaction with AI trading bot
- Market selector with search and categorization (Forex, Crypto, Stocks)
- Signal cards displaying trading recommendations with confidence levels
- Technical indicators dashboard with visual representations
- Price charts using Recharts library
- Theme support (light/dark mode) with persistent preferences

### Backend Architecture

**Server Framework**
- Express.js as the HTTP server
- TypeScript for type safety across the entire backend
- ESM modules for modern JavaScript standards

**API Design**
- RESTful endpoint structure with `/api` prefix
- POST `/api/analyze` - Main endpoint for market analysis requests
- Request validation using Zod schemas
- JSON responses with comprehensive error handling

**Service Layer Architecture**
The backend is organized into focused service modules:

1. **Market Data Service** (`server/lib/market-data.ts`)
   - Currently uses simulated market data for MVP
   - Designed for future integration with real APIs (Alpha Vantage, Yahoo Finance, CoinGecko)
   - Generates realistic price data with randomized variations
   - Supports multiple asset classes (Forex, Crypto, Stocks)

2. **Technical Indicators Service** (`server/lib/technical-indicators.ts`)
   - Calculates RSI (Relative Strength Index) with 14-period default
   - Computes MACD (Moving Average Convergence Divergence)
   - Generates Simple Moving Averages (SMA 20, 50)
   - Calculates Exponential Moving Averages (EMA 12, 26)
   - Determines market trend and volatility metrics

3. **AI Analysis Service** (`server/lib/openai.ts`)
   - Integrates with OpenAI API using GPT-5 model
   - Generates trading signals based on technical indicators and market data
   - Provides detailed reasoning for each recommendation
   - Calculates risk-reward ratios and position sizing recommendations
   - Spanish language prompts for localized analysis

**Data Flow**
1. Client requests market analysis via `/api/analyze`
2. Server validates request with Zod schema
3. Market data service fetches/generates price data
4. Technical indicators service calculates all metrics
5. OpenAI service generates AI-powered trading signal
6. Comprehensive analysis result returned to client

**Error Handling**
- Try-catch blocks wrap async operations
- Validation errors caught at request entry point
- Service-level errors propagated with meaningful messages
- Client receives detailed error responses for debugging

### Data Storage Solutions

**Current Implementation**
- In-memory storage using Map-based data structures (`server/storage.ts`)
- User storage interface (IStorage) with CRUD operations
- Suitable for MVP and development environment

**Database Configuration**
- Drizzle ORM configured for PostgreSQL
- Schema definition in `shared/schema.ts` using Zod
- Database migrations output to `./migrations` directory
- Environment-based configuration via `DATABASE_URL`
- Neon Database serverless driver for cloud deployments

**Schema Design**
The application uses a shared schema approach where:
- Zod schemas define both validation and TypeScript types
- Market types: forex, crypto, stocks
- Signal types: BUY, SELL, HOLD
- Market data includes price, change percentages, volume, timestamps
- Technical indicators stored as nested objects
- Trading signals include confidence, entry/exit points, reasoning

### External Dependencies

**AI & Machine Learning**
- OpenAI API (GPT-5 model) for intelligent trading signal generation
- Configured via `OPENAI_API_KEY` environment variable
- Processes technical indicators and market data to produce recommendations

**Database & ORM**
- PostgreSQL as the production database
- Neon Database serverless PostgreSQL (@neondatabase/serverless)
- Drizzle ORM for type-safe database queries
- Drizzle Kit for schema migrations
- Connection managed via environment variable

**UI Libraries**
- Radix UI primitives (@radix-ui/*) for accessible component foundations
- Recharts for financial chart visualizations
- Embla Carousel for scrollable content
- Lucide React for consistent iconography
- date-fns for date manipulation and formatting

**Styling & Theming**
- Tailwind CSS with custom configuration
- PostCSS for CSS processing
- Class Variance Authority (CVA) for component variant management
- Custom CSS variables for theme colors and trading-specific palettes

**Form Handling**
- React Hook Form for form state management
- Hookform Resolvers for Zod schema integration
- Validates user inputs before submission

**Development Tools**
- Vite plugins for Replit integration (runtime error overlay, cartographer, dev banner)
- TypeScript for static type checking
- ESBuild for production bundling

**Session & Authentication**
- Connect-pg-simple for PostgreSQL-backed sessions (configured but not actively used in MVP)
- Session management infrastructure in place for future authentication features