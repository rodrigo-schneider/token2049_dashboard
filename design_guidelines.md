# Token2049 Side Events Dashboard - Design Guidelines

## Design Approach
**Reference-Based Approach**: Drawing inspiration from premium crypto/fintech platforms and event management tools, combining the professional aesthetics of platforms like Coinbase Pro and Linear with the visual richness of Airbnb's event discovery interface.

## Core Design Elements

### A. Color Palette
**Primary Colors (Dark Mode)**:
- Primary Blue: 216 100% 50% (matching MOIC Digital logo)
- Secondary Blue: 220 85% 35%
- Token2049 Orange Accent: 25 95% 55% (used sparingly for CTAs)

**Supporting Colors**:
- Background: 222 25% 8% (rich dark background)
- Surface: 220 20% 12% (card backgrounds)
- Border: 220 15% 20% (subtle divisions)
- Text Primary: 0 0% 95% (high contrast white)
- Text Secondary: 220 10% 65% (muted text)

### B. Typography
- **Primary Font**: Inter (clean, modern, excellent readability)
- **Display Font**: Poppins (for headers and hero text)
- **Sizes**: 12px (small), 14px (body), 16px (emphasis), 24px (h3), 32px (h2), 48px (h1)

### C. Layout System
**Spacing Units**: Tailwind units of 2, 4, 6, and 8 (8px, 16px, 24px, 32px)
- Consistent use of p-4, p-6, p-8 for padding
- m-2, m-4, m-6 for margins
- gap-4, gap-6 for flex/grid spacing

### D. Component Library

**Event Cards**:
- Premium design with subtle glassmorphism effect
- Rounded corners (rounded-xl)
- Hover elevation with smooth transitions
- Cost badges with color coding (green for free, orange for paid)
- Quick action buttons with blur backgrounds when over images

**Navigation & Filters**:
- Sticky header with MOIC + Token2049 co-branding
- Mobile-first filter drawer with bottom sheet design
- Toggle switches for Free/Paid filtering
- Interactive map integration with cluster markers

**Mobile Optimizations**:
- Touch-friendly 44px minimum button sizes
- Swipe cards for event browsing
- Bottom navigation for quick access
- One-thumb reachable primary actions

### E. Visual Treatments

**Gradients**:
- Hero background: Subtle blue gradient from primary to secondary blue
- Card overlays: Semi-transparent gradient overlays on venue images
- Button accents: Gentle gradient on primary CTAs

**Interactive Elements**:
- Smooth transitions (300ms ease-in-out)
- Subtle shadow elevations
- Micro-animations on card interactions
- Loading skeleton states with shimmer effects

## Images

**Hero Section**: 
Large hero background featuring Singapore skyline with Token2049 branding, overlaid with semi-transparent gradient for text readability

**Event Cards**: 
Venue/location images as card backgrounds with gradient overlays ensuring text legibility

**Map Integration**: 
Interactive Singapore map with custom markers for event locations and cluster visualization

## Key Features Integration

**Timeline Visualization**: Horizontal scrollable timeline showing event distribution across dates with visual density indicators

**Smart Filtering**: Real-time filter sidebar with category chips, price range sliders, and location-based selection

**Responsive Design**: Mobile-first approach with collapsible sidebars, swipeable cards, and touch-optimized interactions ensuring seamless experience across all devices