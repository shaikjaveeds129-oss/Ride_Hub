# Design Guidelines: RideHub - Ride-Hailing Aggregator

## Design Approach

**Selected Approach**: Reference-Based (Modern Mobile-First Aggregator)
**Primary References**: Uber (ride booking flow), Hopper (price comparison), Google Maps (map interaction), Kayak (multi-provider aggregation)
**Justification**: Experience-focused consumer app where speed, trust, and seamless booking are critical differentiators in a competitive market.

**Key Design Principles**:
- Mobile-first, thumb-friendly interactions
- Map as primary canvas with floating UI
- Instant price visibility without hunting
- One-tap booking confidence
- Visual hierarchy for deal spotting

## Typography System

**Primary Font**: Inter (Google Fonts) - clean, readable at small sizes
**Secondary Font**: SF Mono (for pricing, ETAs)

**Hierarchy**:
- Page Headers: text-2xl, font-bold (rarely used - map-centric)
- Card Titles: text-lg, font-semibold
- Price Display: text-2xl, font-bold, font-mono
- Body Text: text-base, font-normal
- Supporting Info: text-sm, font-normal
- Micro Labels: text-xs, font-medium
- ETA/Distance: text-sm, font-mono

## Layout System

**Spacing Primitives**: Tailwind units of 2, 4, and 8
- Tight spacing: p-2, gap-2 (within cards)
- Standard: p-4, gap-4 (between elements)
- Section: p-8 (major containers)

**Mobile-First Grid**: Single column with map overlay pattern, desktop uses 40/60 split (sidebar/map)

## Component Library

### Map Interface
**Full-Screen Map Canvas**:
- Mapbox GL or Google Maps integration
- Occupies full viewport with UI floating above
- Pickup/dropoff markers with animated pulse
- Route polyline when ride selected
- Zoom controls bottom-right
- Current location button top-right

**Floating Search Bar** (top of screen):
- Two-field design: "Pickup" and "Dropoff" with swap icon between
- Rounded-2xl with shadow-xl
- Height: h-16 per field stacked vertically with gap-2
- Icons: location pin, search magnifying glass
- Tap reveals autocomplete dropdown with recent/saved locations

### Price Comparison Bottom Sheet
**Sliding Panel** (from bottom, over map):
- Initial peek state shows 3 provider cards (h-24 each)
- Swipe up to expand full comparison view
- Drag handle indicator at top-center
- Backdrop blur when expanded

**Provider Card**:
- Horizontal layout: Provider Logo (w-12 h-12) | Service Name + Vehicle Type | Price (text-2xl, font-bold, font-mono) | ETA
- Subtle border with rounded-xl
- Tap entire card to select
- Selected state: border-2 with checkmark icon
- "Best Deal" badge (rounded-full, absolute top-right) for cheapest
- Service icons: economy car, sedan, bike, auto-rickshaw

**Card Sections** (within expanded sheet):
- Sort/Filter Pills (top): "Cheapest First", "Fastest", "Premium"
- Provider Cards Grid (scrollable)
- Saved Payment Method preview at bottom

### Booking Confirmation Flow
**Confirmation Screen** (full takeover):
- Top: Route summary card (pickup → dropoff with distance/time)
- Middle: Selected provider large card with driver rating, vehicle details
- Payment method selector (horizontal scroll of cards)
- Price breakdown dropdown (fare split, taxes)
- Large CTA button at bottom: "Confirm & Book" (h-14, rounded-xl, font-semibold)

**Post-Booking Tracking**:
- Map with live driver location
- Top card: Driver photo, name, rating, vehicle number, ETA countdown
- Bottom fixed bar: Call/Chat buttons, "Cancel Ride" link
- Status timeline: Waiting → Arriving → En route → Completed

### Navigation & Structure
**Bottom Tab Bar** (mobile):
- 4 tabs: Home (map icon), History, Saved Places, Profile
- Icons: w-6 h-6, active state with fill
- Tab labels: text-xs below icons
- Height: h-16

**Desktop Layout**:
- Left sidebar (w-96): Search + price comparison + booking history
- Right: Full-height map
- No bottom tabs, sidebar navigation instead

### Forms & Inputs
**Location Search Input**:
- Icon prefix (location pin)
- Clear button suffix when filled
- Autocomplete dropdown: Recent (clock icon), Saved (star icon), Map results
- Each result: name + address in text-sm

**Payment Method Cards**:
- Horizontal scroll container
- Card design: rounded-lg, p-4, card network logo, last 4 digits, default indicator
- Add payment CTA card at end

### Feedback & Status
**Loading States**:
- Skeleton cards for price fetching (animated pulse)
- Map route drawing animation
- Booking confirmation spinner overlay

**Empty States**:
- No ride history: Illustration + "Start your first ride" CTA
- No saved places: "Add home/work for faster booking"

**Error States**:
- Toast notifications from top (rounded-lg, p-4, shadow-lg)
- Inline validation for location inputs
- Booking failure modal with retry CTA

### Badges & Indicators
**Provider Badges**:
- "Fastest ETA" - rounded-full, text-xs
- "Best Price" - same style
- "Eco-Friendly" for bike/electric
- Position: top-right of provider cards

**Trust Elements**:
- Provider ratings: Star icon + number (text-sm)
- Driver ratings: Large stars + trip count
- Safety badges: "Verified Driver", "Insurance Covered"

### Buttons & Actions
**Primary CTA**: Large touch target (min-h-14), rounded-xl, font-semibold, w-full on mobile
**Secondary**: Outline variant, same sizing
**Icon Buttons**: Square p-3, rounded-lg for map controls
**Floating Action**: Large circular (w-14 h-14) for "Book Again" on history

## Icons
**Library**: Heroicons
**Custom Needs**: Provider logos (Uber, Ola, Rapido), vehicle type icons (car, bike, auto)
**Sizing**: w-5 h-5 standard, w-12 h-12 for provider logos, w-6 h-6 for vehicle types

## Images
**Hero Image**: Not applicable - map-centric interface
**Provider Logos**: Brand assets from Uber, Ola, Rapido (maintain official styling)
**Vehicle Illustrations**: Simplified side-view illustrations of car/bike/auto
**Driver Photos**: Circular avatars (w-16 h-16) in booking confirmation
**Empty State Illustrations**: Simple line art for no history/saved places
**Placement**: Provider logos in comparison cards, vehicle illustrations in service type selection, driver photos in post-booking screens

## Responsive Behavior
**Mobile (base)**: Full-screen map with bottom sheets, bottom tab navigation
**Tablet (md:)**: Slight sidebar peek with larger bottom sheet
**Desktop (lg:)**: Split view with persistent sidebar (w-96), no bottom tabs

## Animation Guidelines
**Essential Only**:
- Bottom sheet slide (duration-300, ease-out)
- Provider card selection scale (scale-105 on active)
- Map marker drop animation
- Price update fade (transition-opacity)
- Route polyline drawing
**No**: Excessive page transitions, decorative animations

## Accessibility
- Touch targets minimum 44x44 (h-14 buttons)
- High contrast for prices and CTAs
- Clear focus states for keyboard navigation on desktop
- Screen reader labels for map elements
- Haptic feedback on booking confirmation (mobile)