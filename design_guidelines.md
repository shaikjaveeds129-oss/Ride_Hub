# Design Guidelines: Marketing Campaign Management Tool

## Design Approach

**Selected Approach**: Design System-Based (Modern B2B SaaS)
**Justification**: This is a utility-focused, data-intensive business productivity tool where efficiency, clarity, and professional presentation are paramount. Drawing inspiration from Linear, Notion, and similar enterprise tools.

**Key Design Principles**:
- Data clarity over decoration
- Efficient workflows and minimal clicks
- Professional, trustworthy appearance
- Scannable information architecture

## Typography System

**Primary Font**: Inter (Google Fonts)
**Secondary Font**: JetBrains Mono (for data/numbers)

**Hierarchy**:
- Page Titles: text-3xl, font-semibold
- Section Headers: text-xl, font-semibold
- Card/Panel Titles: text-lg, font-medium
- Body Text: text-base, font-normal
- Supporting Text: text-sm, font-normal
- Data Labels: text-xs, font-medium, uppercase, tracking-wider
- Numerical Data: text-base, font-mono

## Layout System

**Spacing Primitives**: Use Tailwind units of 2, 4, 6, 8, and 12
- Micro spacing: p-2, gap-2
- Standard spacing: p-4, gap-4, m-4
- Section spacing: p-6, py-8
- Major layout: p-8, gap-12

**Grid Structure**:
- Main container: max-w-7xl with px-4 md:px-6 lg:px-8
- Dashboard cards: grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4
- Content sections: Single column with sidebars where appropriate

## Component Library

### Navigation
**Top Navigation Bar**:
- Fixed header with application logo/name
- Main navigation links (Dashboard, Campaigns, Analytics, Export)
- User profile dropdown in top-right
- Height: h-16
- Border bottom for separation

### Dashboard Layout
**Metrics Cards** (4-column grid on desktop):
- Icon + Label + Large Number display
- Small trend indicator (up/down arrows with percentage)
- Compact card design with p-6
- Subtle border, rounded corners (rounded-lg)

**Campaign List/Table**:
- Full-width data table with sticky header
- Columns: Campaign Name, Client, Status Badge, Budget, Timeline, Channels, Performance Metrics, Actions
- Row hover states for interactivity
- Status badges with rounded-full design
- Action buttons (icon-only) aligned right

### Forms (Campaign Creation/Edit)
**Multi-Section Form Layout**:
- Sidebar navigation showing form sections
- Main content area with form fields
- Section organization: Basic Info, Budget & Timeline, Channels, Objectives, Performance Metrics

**Form Elements**:
- Input fields: Full-width with consistent h-12, rounded-md borders
- Labels: text-sm, font-medium, mb-2
- Helper text: text-xs below inputs
- Select dropdowns: Chevron icon, same height as inputs
- Textarea: min-h-32 for descriptions
- Multi-select chips: rounded-full tags with remove icons
- Date pickers: Calendar icon prefix

### Data Visualization
**Chart Containers**:
- Use Chart.js or Recharts library
- Card wrapper with p-6
- Chart title at top (text-lg, font-semibold)
- Legend below chart
- Responsive aspect ratio (aspect-w-16 aspect-h-9)

**Chart Types**:
- Line charts for trends over time
- Bar charts for campaign comparisons
- Donut charts for budget allocation
- Minimal grid lines, clean axes

### Modals & Overlays
**Export Modal**:
- Center-aligned modal (max-w-md)
- Clear header with close button
- Form fields for export options (format, date range, campaigns)
- Two-button footer: Cancel (subtle) + Export (prominent)

**Confirmation Dialogs**:
- Compact design (max-w-sm)
- Icon at top (warning/info)
- Clear action buttons

### Data Tables
**Advanced Features**:
- Column sorting (arrows in headers)
- Filters above table (dropdowns for status, client, date range)
- Search bar (icon prefix, rounded-lg)
- Pagination at bottom
- Row selection checkboxes for bulk actions
- Empty state with icon + message when no data

### Buttons & Actions
**Button Hierarchy**:
- Primary: Medium size, rounded-md, font-medium
- Secondary: Border style, same sizing
- Tertiary: Text-only with icon
- Icon buttons: Square with p-2, rounded-md
- Destructive actions: Use sparingly with confirmation

### Status Indicators
**Badge System**:
- Rounded-full with px-3 py-1
- Text-xs, font-medium
- Different visual treatments for: Draft, Active, Paused, Completed, Archived

### Empty States
- Centered icon (large, subtle)
- Heading + description text
- Primary CTA button
- Use for: No campaigns, No data in date range, Search results

## Icons
**Library**: Heroicons (outline for navigation, solid for status/actions)
**Sizing**: w-5 h-5 for inline icons, w-6 h-6 for card icons

## Responsive Behavior
- Desktop (lg:): Full multi-column layouts, sidebar visible
- Tablet (md:): 2-column grids, collapsible sidebar
- Mobile (base): Single column, hamburger menu, stacked forms

## Animation Guidelines
Use sparingly:
- Subtle transitions on hover (transition-colors duration-200)
- Loading spinners for data fetch
- Modal fade-in/out
- No complex scroll animations or micro-interactions