# DarkTrack OSINT Dashboard - Design Guidelines

## Design Approach: Utility-Focused Dashboard System

**Selected Approach:** Design System (Material Design adapted for security context)
**Justification:** This is a data-heavy, utility-focused application where efficiency, clarity, and information hierarchy are paramount. Users need to quickly assess security risks and understand complex OSINT data.

**Key Design Principles:**
- Information clarity over decoration
- Progressive disclosure of complex data
- Trust-building through professional polish
- Cybersecurity aesthetic (dark theme with neon blue accents as specified)

---

## Typography System

**Primary Font:** Inter (via Google Fonts CDN)
**Monospace Font:** JetBrains Mono (for data/IDs)

**Hierarchy:**
- **Hero/Page Titles:** text-4xl md:text-5xl, font-bold, tracking-tight
- **Section Headers:** text-2xl md:text-3xl, font-semibold
- **Card Titles:** text-lg font-semibold
- **Metric Values:** text-3xl md:text-4xl, font-bold, tabular-nums
- **Metric Labels:** text-sm font-medium, uppercase, tracking-wider
- **Body Text:** text-base, leading-relaxed
- **Small Text/Captions:** text-sm, leading-normal
- **Data/IDs:** font-mono, text-sm

---

## Layout System

**Spacing Units:** Use Tailwind units of 4, 6, 8, 12, and 16 consistently
- Component padding: p-6 to p-8
- Section spacing: space-y-8 to space-y-12
- Card gaps: gap-6
- Container max-width: max-w-7xl

**Dashboard Layout:**
- **Desktop:** Two-column split (40/60 or 30/70)
  - Left: Search/scan controls, filters, recent scans
  - Right: Results visualization, charts, data tables
- **Mobile:** Single column, stacked vertically

**Grid System:**
- Metric cards: grid-cols-1 md:grid-cols-2 lg:grid-cols-4
- Feature sections: grid-cols-1 md:grid-cols-3
- Always single column on mobile

---

## Component Library

### Navigation
- **Top Navigation Bar:** Sticky header with logo left, user menu right
- Logo area, scan button (primary CTA), user profile dropdown
- Height: h-16, backdrop-blur effect

### Authentication Page
- **Centered Layout:** max-w-md centered vertically and horizontally
- **Social Login Buttons:** Full-width buttons with provider logos (GitHub, Google, Apple)
- Icons via Heroicons or Font Awesome (choose one)
- Each button: h-12, rounded-lg, with provider icon + text

### Dashboard Cards
- **Metric Cards:** Rounded corners (rounded-xl), padding p-6
- Large number display at top, label below
- Optional trend indicator (↑/↓) or progress bar
- Border treatment for visual separation

### Data Visualization
- **Chart.js Integration:** For risk scores, breach timelines
- **Charts:** Doughnut (risk breakdown), bar (breach count over time), line (security score trend)
- Chart container: aspect-video or aspect-square, responsive

### Risk Assessment Section
- **Three-Column Layout (Desktop):** 
  - "Data in Danger" (critical)
  - "Potentially at Risk" (warning)  
  - "Secured Data" (success)
- Each column: Card with icon, count, percentage bar, list of items
- Visual indicators differentiate severity

### AI Recommendations Panel
- **Collapsible Section:** Can expand/collapse
- Chat-like interface for AI insights
- Message bubbles with timestamps
- Action buttons: "View Details", "Download Report"

### Tables
- **Data Tables:** Breach listings, profile detections
- Striped rows for readability
- Sortable columns (with sort icons)
- Responsive: horizontal scroll on mobile with sticky first column

### Buttons & CTAs
- **Primary:** "Scan Now", "Generate Report" - rounded-lg, px-6, py-3, font-semibold
- **Secondary:** Outlined style for less critical actions
- **Danger/Alert:** For "Remove Data" type actions

### Forms & Inputs
- **Search/Input Fields:** h-12, rounded-lg, consistent padding px-4
- Focus states with border emphasis
- Label above input pattern

---

## Visual Hierarchy & Spacing

**Vertical Rhythm:**
- Page sections: py-12 to py-16
- Card internal spacing: p-6 to p-8
- Element groups: space-y-6
- Tight groups (labels/values): space-y-2

**Containers:**
- Full-width sections with inner max-w-7xl mx-auto px-4
- Cards within containers: rounded-xl with consistent shadows

---

## Animations

**Minimal, Purposeful Motion:**
- Smooth transitions on hover states (transition-all duration-200)
- Loading states: Subtle pulse or spinner
- Chart animations: Brief entry animations only
- No scroll-triggered animations or parallax effects

---

## Images

**Hero Section:** 
No large hero image. Landing page uses a focused header with:
- Logo + tagline
- Brief description of OSINT capabilities
- Primary CTA: "Start Secure Scan" button
- Visual accent: Subtle gradient or geometric pattern (CSS-based, not image)

**Dashboard:**
- No decorative images
- Icons only: User avatars, provider logos (GitHub/Google/Apple), status icons
- Data visualization via charts, not imagery

**Icon Library:** Heroicons (via CDN) for all UI icons - security shields, alerts, checkmarks, info icons

---

## Accessibility

- Consistent focus states across all interactive elements
- Form labels properly associated with inputs
- ARIA labels for icon-only buttons
- Sufficient contrast ratios (especially important given dark theme requirement)
- Keyboard navigation support for dashboard panels

---

## Mobile Responsive Strategy

**Breakpoints:**
- Mobile: base (single column)
- Tablet: md (2 columns for cards)
- Desktop: lg (full dashboard split-view)

**Mobile Optimizations:**
- Stack dashboard panels vertically
- Collapsible sections for dense data
- Touch-friendly button sizes (min h-12)
- Horizontal scrolling tables with sticky columns
- Bottom navigation for key actions if needed

---

## Key UI Patterns

**Progressive Disclosure:**
- Summary metrics visible immediately
- Detailed breach data expandable
- AI recommendations in collapsible panel
- "View More" patterns for long lists

**Status Indicators:**
- Color-coded badges for risk levels
- Progress bars for security scores
- Icon + text combinations for clarity

**Empty States:**
- "No scans yet" with clear CTA to start first scan
- "No breaches found" with positive messaging