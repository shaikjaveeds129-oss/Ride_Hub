# RideHub - Ride-Hailing Aggregator

## Overview
A mobile-first ride-hailing aggregator app that allows users to compare prices and book rides across Uber, Ola, and Rapido from a single platform. Built with React, Express, TypeScript, and PostgreSQL.

## Recent Changes
- **2025-10-31**: Initial implementation
  - Created complete data schema for users, rides, saved locations, and payment methods
  - Built all frontend pages with mobile-first design
  - Implemented map-based home interface with location search
  - Added price comparison bottom sheet with provider cards
  - Created booking flow, ride tracking simulation, and ride history
  - Integrated PostgreSQL database for persistence
  - Added bottom tab navigation for mobile UX

## Project Architecture

### Technology Stack
- **Frontend**: React 18, TypeScript, Tailwind CSS, shadcn/ui components
- **Backend**: Express.js, Node.js
- **Database**: PostgreSQL (Neon) for persistence
- **State Management**: TanStack Query (React Query v5)
- **Routing**: Wouter
- **Maps**: Simulated map interface (Google Maps integration pending)

### Data Model
**Users Schema** (`shared/schema.ts`):
- Basic Info: id, email, password, name, phone
- Metadata: createdAt

**Saved Locations Schema**:
- User reference: userId
- Location details: label (home/work/custom), address, latitude, longitude
- Metadata: createdAt

**Rides Schema**:
- User reference: userId
- Service details: service (uber/ola/rapido), vehicleType
- Route: pickupAddress, pickupLat, pickupLng, dropoffAddress, dropoffLat, dropoffLng
- Metrics: distance, duration, baseFare, surgeFare, totalFare
- Status: status (confirmed/ongoing/completed/cancelled)
- Driver: driverName, driverRating, vehicleNumber
- Metadata: bookedAt, completedAt

**Payment Methods Schema**:
- User reference: userId
- Payment details: type (card/upi/wallet/cash), label, isDefault, last4
- Metadata: createdAt

### Frontend Structure

**Pages** (`client/src/pages/`):
1. **Home** (`home.tsx`)
   - Simulated map interface with pickup/dropoff markers
   - Floating search bar with location inputs
   - Recent searches quick access
   - Quick stats card (services, rating, availability)
   - Triggers price comparison sheet

2. **Price Comparison Sheet** (`components/price-comparison-sheet.tsx`)
   - Bottom sheet with drag handle
   - Provider cards for Uber, Ola, Rapido
   - Multiple vehicle types (sedan, hatchback, bike, auto)
   - "Best Price" badges
   - Surge pricing indicators
   - ETA display
   - Selection and booking CTA

3. **Book Ride** (`book.tsx`)
   - Route details with pickup/dropoff
   - Service information card
   - Payment method selection
   - Fare breakdown (base + taxes)
   - Confirm booking button

4. **Tracking** (`tracking.tsx`)
   - Full-screen map with animated driver marker
   - ETA badge at top
   - Driver details card with photo, rating, vehicle info
   - Call/Message buttons
   - Ride status timeline
   - Cancel ride option

5. **History** (`history.tsx`)
   - Stats cards (total rides, spent, avg fare)
   - Ride list with service logos
   - Route preview, date, time, price
   - More options menu per ride

6. **Saved Locations** (`saved.tsx`)
   - List of saved places with icons
   - Home, Work, and custom locations
   - Add location dialog
   - Delete functionality

7. **Profile** (`profile.tsx`)
   - User avatar and info
   - Stats cards (rides, spending, rating)
   - Menu items (edit profile, payment, notifications, help, etc.)
   - Logout button

**Navigation**:
- Bottom tab bar (Home, History, Saved, Profile)
- Hide navigation on booking and tracking screens
- Active state highlighting
- Icon-based navigation

### Backend Structure

**Storage Interface** (`server/storage.ts`):
- IStorage interface with all CRUD operations
- DatabaseStorage implementation using Drizzle ORM
- Methods for users, saved locations, rides, payment methods

**API Routes** (`server/routes.ts`):
- POST `/api/auth/register` - User registration
- GET `/api/auth/user/:id` - Get user profile
- GET `/api/locations/:userId` - List saved locations
- POST `/api/locations` - Create saved location
- DELETE `/api/locations/:id/:userId` - Delete location
- GET `/api/rides/:userId` - User ride history
- POST `/api/rides` - Create new ride booking
- PATCH `/api/rides/:id` - Update ride status
- GET `/api/payment-methods/:userId` - List payment methods
- POST `/api/payment-methods` - Add payment method
- DELETE `/api/payment-methods/:id/:userId` - Delete payment method
- PUT `/api/payment-methods/:id/:userId/default` - Set default payment
- POST `/api/estimate-price` - Get price estimation (simulated)

### Design System

**Colors** (Mobile-first theme):
- Primary: Blue for actions and highlights
- Service colors: Black (Uber), Green (Ola), Yellow (Rapido)
- Status colors: Blue (active), Green (completed), Yellow (waiting)
- Backgrounds: Gradient map backgrounds with subtle patterns

**Typography**:
- Primary Font: Inter for UI and body text
- Monospace Font: Roboto Mono for prices and numerical data
- Hierarchy: 2xl (page titles), lg (card titles), base (body), sm (supporting), xs (labels)

**Spacing**:
- Tight: p-2, gap-2 (8px) for card internals
- Standard: p-4, gap-4 (16px) for general layouts
- Section: p-6, gap-6 (24px) for major sections

**Components**:
- Bottom sheet with drag handle for price comparison
- Floating cards on map interface
- Avatar components for driver profiles
- Status badges with appropriate colors
- Loading skeletons for async data
- Empty states with icons and CTAs
- Bottom navigation with active states

### Key Features

1. **Multi-Service Comparison**
   - Simulated Uber, Ola, and Rapido integrations
   - Real-time price comparison
   - Multiple vehicle types per service
   - Best price highlighting
   - Surge pricing indicators

2. **Booking Flow**
   - Location search and selection
   - Price comparison and service selection
   - Payment method choice
   - Ride confirmation
   - Live tracking simulation

3. **Ride Management**
   - Complete ride history
   - Ride details with route, price, date
   - Statistics dashboard
   - Past ride filtering

4. **User Experience**
   - Mobile-first responsive design
   - Bottom tab navigation
   - Map-centric interface
   - Smooth animations and transitions
   - Loading and empty states
   - Toast notifications

5. **Saved Features**
   - Quick access to frequent locations
   - Multiple payment methods
   - Default payment selection
   - User profile management

## Development Workflow

**Running the Application**:
```bash
npm run dev
```
This starts both the Express backend and Vite frontend on the same port.

**Database Management**:
```bash
npm run db:push
```
Pushes schema changes to PostgreSQL database.

**Key Dependencies**:
- @tanstack/react-query - Data fetching and caching
- @neondatabase/serverless - PostgreSQL connection
- drizzle-orm - Type-safe database queries
- wouter - Lightweight routing
- lucide-react - Icon library
- date-fns - Date formatting
- shadcn/ui - Component library

## Implementation Notes

**Simulated Features** (Demo Mode):
- Service integrations (Uber/Ola/Rapido APIs require partnerships)
- Map interface (Google Maps API integration pending)
- Real-time location tracking
- Price calculations (using distance-based algorithms)
- Driver assignment and tracking
- Live ETA updates

**Production Requirements**:
- Google Maps JavaScript API key for real maps
- Official API partnerships with Uber, Ola, Rapido
- Real-time location services integration
- Payment gateway integration (Stripe/Razorpay)
- SMS/Push notification services
- Driver database and assignment logic
- Legal compliance and insurance requirements

## Future Enhancements
- Real Google Maps integration with API key
- Actual ride service API integrations (requires B2B partnerships)
- Real-time WebSocket updates for tracking
- Payment processing with Stripe/Razorpay
- Ride scheduling for future bookings
- Driver ratings and reviews system
- Multi-stop ride support
- Ride sharing options
- Referral and rewards program
- Customer support chat
- Push notifications
- SMS alerts
