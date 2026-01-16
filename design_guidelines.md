# Design Guidelines: Automotive Sales Radar Dashboard

## Design Approach
**System Selected:** Material Design with data-focused customization
**Rationale:** Information-dense dashboard requiring clear data hierarchy, efficient scanning, and functional excellence over aesthetic experimentation.

## Core Design Principles
1. **Data First:** Metrics and comparisons are hero content, not marketing copy
2. **Scanning Efficiency:** Users need to quickly identify rising models across 20+ items
3. **Trust Through Clarity:** Automotive industry expects professional, no-nonsense interfaces

---

## Typography System

**Primary Font:** Inter (Google Fonts)
- Headers (H1): 32px, 700 weight
- Section Headers (H2): 24px, 600 weight
- Card Titles: 18px, 600 weight
- Body/Data: 16px, 400 weight
- Metrics/Numbers: 20px, 700 weight (tabular-nums)
- Small Labels: 14px, 500 weight

---

## Layout System

**Spacing Units:** Tailwind 3, 4, 6, 8, 12
- Card padding: p-6
- Section spacing: py-12
- Metric gaps: gap-4
- Tight groups: gap-2

**Grid Structure:**
- Container: max-w-7xl mx-auto px-6
- Desktop cards: grid-cols-2 gap-6
- Mobile: grid-cols-1

---

## Component Library

### Dashboard Header
- Logo/Title left, month selector center, domestic/import toggle right
- Sticky positioning (top-0) for constant access
- Height: h-16 with shadow on scroll

### Filter Bar
- Horizontal layout below header
- Minimum sales slider (300-5000 range)
- "Exclude new models" checkbox
- Filter count badge

### Ranking Cards (Primary Component)
```
Each card contains:
- Rank badge (top-left corner, large)
- Model name (prominent header)
- Current sales (large number with "units" label)
- 3-column metric grid:
  * MoM Change: "+XXX units" with up arrow
  * MoM %: "+XX%" 
  * Rank Change: "↑X positions"
- "View on Danawa" button (full-width, secondary style)
```

**Card Hierarchy:**
- Top 3: Elevated shadow, accent border-left (4px)
- 4-10: Standard elevation
- 11-20: Subtle background differentiation

### Metric Display Pattern
- Icon + Value + Label vertically stacked
- Green for positive trends, neutral for context
- Arrows: ↑ up, ↓ down, → unchanged

### Empty/Loading States
- Loading: Shimmer skeleton cards
- No data: Centered message with illustration placeholder
- Error: Alert banner with retry action

---

## Data Visualization

**Trend Indicators:**
- Use directional arrows (↑↓→) not icons
- Numeric values always accompany percentages
- Growth shown as "+XXX" format

**Rank Badges:**
- Circular or rounded square
- Numbers 1-20 clearly legible
- Top 3 use accent treatment

---

## Navigation & Interaction

**Month Navigation:**
- Dropdown showing last 12 months
- Format: "January 2024" with quick "Latest" button
- Keyboard accessible (arrow keys to change months)

**Domestic/Import Toggle:**
- Segmented button style
- Equal width segments
- Clear active state

**External Links:**
- All Danawa links open in new tab
- Icon indicator for external navigation
- Preserve user's dashboard state

---

## Responsive Behavior

**Desktop (1024px+):** 2-column card grid, full filter bar
**Tablet (768-1023px):** 2-column with condensed filters
**Mobile (<768px):** Single column, collapsible filters

---

## Information Architecture

**Page Structure:**
1. Header (fixed)
2. Filter bar (sticky)
3. Update timestamp notice ("Data from KAMA/KAIDA, updated MM/DD")
4. Ranking cards grid
5. Footer with data source attribution

---

## Accessibility Standards

- All interactive elements min 44px touch target
- ARIA labels for rank positions
- Keyboard navigation through cards (Tab)
- Screen reader announces trend direction
- Focus indicators on all controls

---

## Performance Considerations

- Lazy load cards below fold
- Debounce filter inputs (300ms)
- Preserve scroll position on month changes
- Cache month data client-side

---

## Images

**No hero image required** - this is a data dashboard where functionality is paramount.

**Icon usage:** Material Icons via CDN for arrows, filters, and external link indicators only.