# Campaign Manager - Marketing Campaign Tracking Tool

## Overview
A professional business tool for account managers to create, track, and analyze marketing campaigns. Built with React, Express, and TypeScript using a modern B2B SaaS design approach.

## Recent Changes
- **2025-10-31**: Initial implementation
  - Created complete data schema for campaigns with performance metrics
  - Built all frontend components (Dashboard, Campaigns, Campaign Form, Analytics)
  - Implemented professional B2B design system with Inter font and clean aesthetics
  - Added comprehensive filtering, search, and export capabilities

## Project Architecture

### Technology Stack
- **Frontend**: React 18, TypeScript, Tailwind CSS, shadcn/ui components
- **Backend**: Express.js, Node.js
- **Database**: In-memory storage (MemStorage) for development
- **Charts**: Recharts for data visualization
- **Forms**: React Hook Form with Zod validation
- **State Management**: TanStack Query (React Query v5)
- **Routing**: Wouter

### Data Model
**Campaign Schema** (`shared/schema.ts`):
- Basic Info: id, name, client, status (draft/active/paused/completed/archived)
- Financial: budget, spend
- Timeline: startDate, endDate
- Content: objectives (campaign goals)
- Distribution: channels[] (social, email, search, display, video, content)
- Metrics: impressions, clicks, conversions
- Metadata: createdAt

### Frontend Structure

**Pages** (`client/src/pages/`):
1. **Dashboard** (`dashboard.tsx`)
   - Metric cards showing Active Campaigns, Total Budget, Clicks, Conversions
   - Recent campaigns list with status badges
   - Performance summary with calculated metrics (CTR, conversion rate, ROI)
   - Empty states for new users

2. **Campaigns** (`campaigns.tsx`)
   - Full campaign list with data table
   - Advanced filtering by status and channel
   - Search functionality by campaign name or client
   - Export button triggering export dialog
   - Inline actions (edit, delete)

3. **Campaign Form** (`campaign-form.tsx`)
   - Multi-section form layout (Basic Info, Budget & Timeline, Channels, Performance)
   - Create new or edit existing campaigns
   - Form validation using Zod schemas
   - Channel selection with checkboxes
   - Status dropdown selection

4. **Analytics** (`analytics.tsx`)
   - Summary metric cards
   - Performance timeline line chart (impressions, clicks, conversions over time)
   - Channel performance bar chart
   - Campaign comparison chart with dual Y-axis

**Components** (`client/src/components/`):
- **export-dialog.tsx**: Modal for exporting data as CSV or JSON with date filtering

**Navigation**:
- Top horizontal navigation bar with logo and page links
- Sticky header with active state highlighting
- Responsive design with mobile considerations

### Backend Structure

**Storage Interface** (`server/storage.ts`):
- IStorage interface defining all CRUD operations
- MemStorage implementation with in-memory Map storage
- Campaign operations: create, read, update, delete, list, filter

**API Routes** (`server/routes.ts`):
- GET `/api/campaigns` - List all campaigns with optional filtering
- POST `/api/campaigns` - Create new campaign
- GET `/api/campaigns/:id` - Get single campaign
- PATCH `/api/campaigns/:id` - Update campaign
- DELETE `/api/campaigns/:id` - Delete campaign
- GET `/api/campaigns/export` - Export data (CSV/JSON)

### Design System

**Colors** (Professional B2B theme):
- Primary: Blue (#3B82F6 variants) for actions and highlights
- Backgrounds: Subtle grays with minimal contrast for hierarchy
- Status colors: Green (active), Gray (draft), Amber (paused), Blue (completed)
- Charts: Multi-color palette for data visualization

**Typography**:
- Primary Font: Inter (sans-serif) for UI and body text
- Monospace Font: JetBrains Mono for numerical data and metrics
- Hierarchy: 3xl (page titles), xl (section headers), lg (card titles), base (body), sm (supporting)

**Spacing**:
- Small: p-2, gap-2 (8px) for tight groupings
- Standard: p-4, gap-4 (16px) for general layouts
- Section: p-6, py-8 (24-32px) for major sections
- Layout: p-8, gap-12 (32-48px) for page-level spacing

**Components**:
- Cards with subtle borders and minimal shadows
- Buttons using hover-elevate and active-elevate-2 utilities
- Status badges with rounded-full styling
- Data tables with sticky headers and row hover states
- Loading skeletons for async data
- Empty states with icons and CTAs

### Key Features

1. **Campaign Management**
   - Create/edit campaigns with comprehensive details
   - Status tracking through campaign lifecycle
   - Multi-channel support
   - Budget and timeline management
   - Performance metrics tracking

2. **Analytics & Insights**
   - Visual charts showing performance trends
   - Channel-based analysis
   - Campaign comparisons
   - Calculated metrics: CTR, conversion rate, ROI

3. **Data Export**
   - CSV export (Excel-compatible)
   - JSON export (developer-friendly)
   - Date range filtering
   - Calculated metrics included in export

4. **User Experience**
   - Professional business interface
   - Responsive design for all screen sizes
   - Consistent spacing and typography
   - Loading and empty states
   - Form validation with helpful error messages
   - Toast notifications for actions

## Development Workflow

**Running the Application**:
```bash
npm run dev
```
This starts both the Express backend and Vite frontend on the same port.

**Key Dependencies**:
- @tanstack/react-query - Data fetching and caching
- react-hook-form - Form state management
- zod - Runtime type validation
- recharts - Data visualization
- lucide-react - Icon library
- date-fns - Date formatting
- shadcn/ui - Component library

## Future Enhancements
- Persistent PostgreSQL database integration
- Multi-user authentication and authorization
- File uploads for campaign assets
- Automated reporting with scheduled emails
- Campaign templates for faster creation
- Budget tracking with spend alerts
- Advanced analytics with custom metrics
- Integration with advertising platforms
- Collaborative features (comments, assignments)
