# Trading Bot AI - Design Guidelines

## Design Approach

**Selected Approach:** Design System (Material Design + Fintech Patterns)

**Justification:** This is a utility-focused, information-dense financial application where clarity, data readability, and quick decision-making are critical. Drawing inspiration from modern fintech platforms like Robinhood (simplicity), TradingView (data visualization), and Coinbase (clarity).

**Core Principles:**
1. Signal Clarity: Buy/Sell recommendations must be instantly recognizable
2. Data Hierarchy: Critical trading data (price, profit/loss levels) prominently displayed
3. Reduce Cognitive Load: Clean, distraction-free interface for focused trading decisions
4. Trust & Professionalism: Visual design conveys reliability and precision

---

## Typography

**Font Families:**
- Primary: Inter or Roboto (via Google Fonts) - excellent readability for data
- Monospace: Roboto Mono - for prices, percentages, numerical data

**Hierarchy:**
- Page Titles: text-3xl md:text-4xl font-bold
- Section Headers: text-xl md:text-2xl font-semibold
- Trading Signals (BUY/SELL): text-2xl md:text-3xl font-bold uppercase
- Asset Names: text-lg md:text-xl font-medium
- Prices: text-xl md:text-2xl font-mono font-semibold
- Body Text: text-base font-normal
- Labels/Meta: text-sm font-medium
- Fine Print: text-xs

---

## Layout System

**Spacing Primitives:** Use Tailwind units of **2, 4, 8, 12, 16**
- Component padding: p-4, p-8
- Section spacing: space-y-8, space-y-12
- Card margins: m-4, m-8
- Grid gaps: gap-4, gap-8

**Grid Structure:**
- Desktop: Two-column split (sidebar + main content)
- Sidebar: w-80 fixed (market list, navigation)
- Main area: flex-1 (charts, signals, analysis)
- Mobile: Single column stack, bottom navigation

**Container Widths:**
- Full application: w-full h-screen (fixed viewport)
- Cards/Panels: max-w-4xl for content readability
- Chat messages: max-w-2xl

---

## Component Library

### Navigation & Layout

**App Shell:**
- Fixed header with app branding, account info
- Left sidebar (desktop) with market categories: Forex, Crypto, Stocks
- Mobile: Bottom navigation bar with icon + label
- All navigation sticky/fixed for constant access

**Market Sidebar:**
- Scrollable list of tradeable assets
- Each item shows: asset symbol, current price, 24h change percentage
- Active selection highlighted
- Search bar at top for quick asset lookup

### Core Trading Components

**Signal Display Card (Prominent):**
- Large centered card showing current signal
- Signal badge: "COMPRAR" or "VENDER" as primary element
- Below signal: AI reasoning/justification (2-3 sentences)
- Metrics grid: Current Price | Take Profit | Stop Loss
- Each metric in individual cell with label + large value
- Confidence indicator: percentage or visual bar
- Timestamp of analysis

**Chart Panel:**
- Full-width candlestick or line chart
- Integrated chart controls: timeframe selector (1H, 4H, 1D, 1W)
- Overlay indicators visible (RSI, MACD as subtle lines)
- Clean axes, minimal grid lines
- Current price line emphasized

**Analysis Details Section:**
- Expandable accordion or tabs
- Technical Indicators: RSI, MACD values with interpretations
- Market Conditions: trend direction, volatility assessment
- Risk Assessment: position sizing recommendation

### Interactive Elements

**Chat Interface (Primary Interaction):**
- Fixed bottom input bar: "Analizar EUR/USD" or "¿Qué invertir ahora?"
- Send button with icon
- Message bubbles: User queries on right, Bot responses on left
- Bot messages include quick action chips: "Analizar de nuevo" | "Ver gráfico"
- Messages show loading state while AI processes

**Quick Action Buttons:**
- "Analizar Mercado" - primary CTA, prominent
- "Actualizar Datos" - secondary, smaller
- Market filter chips: All | Forex | Crypto | Stocks

**Market Cards (Dashboard View):**
- Grid layout: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- Each card shows: Asset icon/logo, symbol, current price, 24h change
- Subtle hover effect
- Click to analyze

### Data Display

**Price Display Format:**
- Large, monospace font
- Positive changes: upward indicator
- Negative changes: downward indicator
- Percentage change adjacent to price

**Trade Levels Table:**
- Three-column layout: Current | Take Profit | Stop Loss
- Clear labels above values
- Separator lines between columns
- Optional: visual indicator showing price relationship

### Feedback & States

**Loading States:**
- Spinner with "Analizando mercado..." message
- Skeleton screens for charts while loading
- Pulsing animation on signal card during refresh

**Empty States:**
- Centered illustration + helpful text
- "Selecciona un activo para comenzar"
- Suggested popular assets as clickable chips

**Error States:**
- Alert banner at top
- Clear error message: "No se pudo obtener datos"
- Retry button

---

## Responsive Behavior

**Desktop (lg:):**
- Sidebar visible, main content uses remaining space
- Two-column layout for signal + chart side-by-side
- Three-column market grid

**Tablet (md:):**
- Collapsible sidebar with hamburger menu
- Stack signal above chart
- Two-column market grid

**Mobile:**
- Bottom navigation replaces sidebar
- Single column all content
- Chart full-width but reduced height
- Swipeable tabs for different sections

---

## Accessibility

- All interactive elements: min-h-12 for touch targets
- Form inputs: clear labels, placeholder text
- Keyboard navigation: focus states on all controls
- ARIA labels: "Señal de compra" for screen readers
- High contrast text throughout (no color coding specified per guidelines)

---

## Images

**No Hero Image Required** - This is a data-focused application, not a marketing site.

**Asset Icons/Logos:**
- Small icons next to asset symbols (20x20px to 32x32px)
- Sources: Cryptocurrency icon libraries, flag icons for forex pairs, company logos for stocks
- Fallback: First letter of symbol in circular badge

**Empty State Illustrations:**
- Simple line illustrations for "no data" states
- Trading-themed graphics (charts, graphs abstract)
- Keep minimal and non-distracting

---

## Animation Guidelines

**Use Sparingly:**
- Smooth transitions on signal changes (fade-in, 300ms)
- Chart updates animate incrementally, not jarring jumps
- Loading spinners for data fetching only
- NO complex animations that distract from trading decisions
- NO hover animations on critical data (prices, signals)

**Permitted Animations:**
- Number counter for price updates (brief)
- Progress bar for analysis completion
- Subtle fade for message bubbles appearing