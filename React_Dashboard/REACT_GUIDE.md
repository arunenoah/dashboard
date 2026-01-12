# React Dashboard - Complete Development Guide

A comprehensive guide for understanding and extending the professional React dashboard built with modern best practices.

## 📋 Table of Contents

1. [Architecture Overview](#architecture-overview)
2. [File Structure](#file-structure)
3. [Core Concepts](#core-concepts)
4. [Custom Hooks Reference](#custom-hooks-reference)
5. [Component Reference](#component-reference)
6. [Utility Functions](#utility-functions)
7. [Theme System](#theme-system)
8. [Common Patterns](#common-patterns)
9. [Development Workflow](#development-workflow)
10. [Testing Guidelines](#testing-guidelines)

---

## Architecture Overview

The dashboard follows a **layered architecture** pattern:

```
┌─────────────────────────────────────────────────────────────┐
│  React Components (UI Layer)                                │
│  - Feature components: Dashboard, Charts, Widgets          │
│  - Common components: Card, Modal, Button, Badge           │
│  - Layout components: Header, Sidebar, MainLayout          │
└────────────────────┬────────────────────────────────────────┘
                     │
┌────────────────────▼────────────────────────────────────────┐
│  Custom Hooks (Logic Layer)                                 │
│  - useEvents: Event data management and filtering          │
│  - useDashboardState: UI state and filter management      │
│  - usePeriod: Date/period calculations                    │
│  - useCharts: Chart configuration and formatting          │
└────────────────────┬────────────────────────────────────────┘
                     │
┌────────────────────▼────────────────────────────────────────┐
│  Utilities (Pure Functions Layer)                           │
│  - dateHelpers: Date operations                            │
│  - eventHelpers: Event filtering and analysis              │
└────────────────────┬────────────────────────────────────────┘
                     │
┌────────────────────▼────────────────────────────────────────┐
│  Data Layer                                                 │
│  - constants/mockData: Sample event data                   │
│  - types: TypeScript interfaces                            │
│  - theme: Design system (colors, spacing, fonts)          │
└─────────────────────────────────────────────────────────────┘
```

**Key Principle**: Each layer depends only on layers below it, never upward.

---

## File Structure

```
src/
├── components/
│   ├── common/                  # Reusable UI components
│   │   ├── Card.tsx             # Container component
│   │   ├── Modal.tsx            # Dialog/overlay component
│   │   ├── Button.tsx           # Styled button with states
│   │   ├── Badge.tsx            # Status labels
│   │   ├── LoadingSpinner.tsx    # Loading indicator
│   │   └── index.ts             # Barrel export
│   ├── features/                # Feature-specific components (TBD)
│   │   ├── Dashboard/
│   │   ├── Charts/
│   │   └── Widgets/
│   └── layout/                  # Layout components (TBD)
│       ├── Header.tsx
│       ├── Sidebar.tsx
│       └── MainLayout.tsx
├── hooks/                       # Custom React hooks
│   ├── useEvents.ts             # Event data management
│   ├── useDashboardState.ts    # Dashboard UI state
│   ├── usePeriod.ts             # Date calculations
│   ├── useCharts.ts             # Chart utilities
│   └── index.ts                 # Barrel export
├── utils/                       # Pure utility functions
│   ├── dateHelpers.ts           # Date operations (13 functions)
│   ├── eventHelpers.ts          # Event analysis (18 functions)
│   └── index.ts                 # Barrel export
├── types/
│   └── index.ts                 # TypeScript interfaces (20+)
├── styles/
│   └── theme.ts                 # Design system & global styles
├── constants/
│   └── mockData.ts              # 140 sample events
├── App.tsx                      # Root component (TBD)
└── index.tsx                    # Entry point (TBD)
```

---

## Core Concepts

### 1. **Functional Components + Hooks**

All components are functional (no class components):

```typescript
// ✅ Good
export const Card: React.FC<CardProps> = ({ title, children }) => {
  return <div>{title && <h3>{title}</h3>}{children}</div>;
};

// ❌ Avoid
class Card extends React.Component {
  // ...
}
```

### 2. **TypeScript for Type Safety**

Every piece of data is typed:

```typescript
// ✅ Good
interface Event {
  date: string;
  customer: string;
  eventType: 'install' | 'cancel' | 'replace';
  deviceId: string;
  notes: string;
}

// ❌ Avoid
const event = { date: '2025-01-03', ... }; // No type info
```

### 3. **Separation of Concerns**

- **Components** handle rendering only
- **Hooks** handle logic and state
- **Utilities** handle pure data transformations
- **Types** define the contract

### 4. **Custom Hooks for Reusability**

Don't repeat logic in multiple components. Extract to hooks:

```typescript
// ❌ Don't do this in multiple components
const [events, setEvents] = useState(MOCK_EVENTS);
const getEventsForYear = useCallback((year) => {...}, [events]);

// ✅ Do this instead
const { events, getEventsForYear } = useEvents();
```

### 5. **Memoization for Performance**

Use `useCallback` and `useMemo` wisely:

```typescript
// ✅ Memoize functions passed to child components
const handleClick = useCallback(() => {
  // action
}, []);

// ✅ Memoize expensive calculations
const stats = useMemo(() => {
  return events.reduce((acc, e) => {...}, {});
}, [events]);
```

---

## Custom Hooks Reference

### `useEvents()`

Manages all event data and provides filtering/aggregation methods.

```typescript
const {
  events,                    // All events array
  getEventsForYear,         // (year: number) => Event[]
  getEventsForMonth,        // (year, month) => Event[]
  getEventsByCustomer,      // (customerName) => Event[]
  getEventsByType,          // (eventType) => Event[]
  aggregateByMonth,         // (year) => PeriodData[]
  getUniqueCustomers,       // () => string[]
  getCustomerMetrics,       // (year) => CustomerMetrics[]
  getEventCounts,           // (year) => { installs, cancels, ... }
} = useEvents();
```

**Use cases:**
- Getting all events for a selected year
- Filtering events by customer
- Aggregating events for charts
- Getting customer metrics for rankings

### `useDashboardState()`

Manages UI state: selected year, view type, filters, pagination.

```typescript
const {
  state,                    // Current state object
  setState,                 // Update multiple properties
  setYear,                  // Set selected year
  setView,                  // Set view ('month', 'week', 'year')
  setSelectedPeriod,        // Set selected period
  setEventType,             // Filter by event type
  setSearch,                // Set search query
  setDateRange,             // Set date range filter
  setPage,                  // Set pagination page
  setPageSize,              // Set items per page
  resetFilters,             // Reset all to defaults
  resetToDefault,           // Reset partial filters
} = useDashboardState();
```

**State structure:**
```typescript
{
  year: 2025,
  view: 'month',
  selectedPeriod: '2025-01',
  selectedEventType: 'all',
  search: '',
  dateFrom: null,
  dateTo: null,
  currentPage: 1,
  pageSize: 25,
}
```

### `usePeriod()`

Provides date/period calculation utilities.

```typescript
const {
  getMonthName,            // (month: 1-12) => 'January'
  getDaysInMonth,          // (year, month) => 28|29|30|31
  getWeekNumber,           // (date) => ISO week number
  getWeekStart,            // (year, week) => Date
  getWeekEnd,              // (year, week) => Date
  formatDate,              // (date) => '2025-01-03'
  parseDate,               // ('2025-01-03') => Date
  getPeriodKey,            // (date, viewType) => '2025-01'
  isDateInRange,           // (date, from, to) => boolean
  getQuarter,              // (month) => 1|2|3|4
  getMonthNumber,          // ('January') => 1
} = usePeriod();
```

### `useCharts()`

Provides chart configuration and data formatting.

```typescript
const {
  getChartConfig,          // (chartType) => Chart.js config
  getLineChartData,        // (periodData) => chart data
  getDoughnutChartData,    // (events) => chart data
  getBarChartData,         // (customerMetrics) => chart data
  getEventTypeColor,       // ('install') => '#3ddc97'
  getStatusColor,          // ('healthy') => '#3ddc97'
  formatCurrency,          // (1000) => '$1,000'
  formatNumber,            // (1000) => '1,000'
  formatPercent,           // (25) => '25%'
  getGradient,             // (type) => CSS gradient string
  CHART_COLORS,            // Color constants
} = useCharts();
```

---

## Component Reference

### Common Components

#### `<Card>`

Reusable container with optional title and click handler.

```typescript
<Card
  title="Monthly Installs"
  onClick={() => console.log('clicked')}
  style={{ minHeight: '100px' }}
>
  <div>42 new installations</div>
</Card>
```

**Props:**
- `title?: string` - Optional title
- `children: React.ReactNode` - Content
- `onClick?: () => void` - Click handler
- `style?: CSSProperties` - Additional styles
- `className?: string` - Additional class

#### `<Modal>`

Dialog/overlay component for detailed information.

```typescript
<Modal
  isOpen={isModalOpen}
  title="Customer Details"
  onClose={() => setIsModalOpen(false)}
  size="medium"
>
  <CustomerDetails {...props} />
</Modal>
```

**Props:**
- `isOpen: boolean` - Whether modal is visible
- `title: string` - Modal heading
- `children: React.ReactNode` - Modal content
- `onClose: () => void` - Called when closing
- `size?: 'small' | 'medium' | 'large'` - Modal width

**Features:**
- Close with X button, Escape key, or click outside
- Automatically handles scroll on long content
- Customizable sizes

#### `<Button>`

Styled button with variants and states.

```typescript
<Button
  variant="primary"
  size="large"
  onClick={handleSubmit}
  isLoading={isSaving}
>
  Save Changes
</Button>
```

**Props:**
- `children: React.ReactNode` - Button text
- `variant?: 'primary' | 'secondary' | 'danger' | 'success' | 'ghost'`
- `size?: 'small' | 'medium' | 'large'`
- `disabled?: boolean`
- `isLoading?: boolean`
- `fullWidth?: boolean`
- `onClick?: () => void`
- `type?: 'button' | 'submit' | 'reset'`

#### `<Badge>`

Status label/badge component.

```typescript
<Badge variant="success" size="medium">Active</Badge>
<Badge variant="danger" size="small">Critical</Badge>
```

**Props:**
- `children: React.ReactNode` - Badge text
- `variant?: 'primary' | 'success' | 'danger' | 'warning' | 'info'`
- `size?: 'small' | 'medium' | 'large'`

#### `<LoadingSpinner>`

Loading indicator for async operations.

```typescript
{isLoading && <LoadingSpinner message="Loading data..." size="medium" />}
```

**Props:**
- `size?: 'small' | 'medium' | 'large'`
- `message?: string` - Optional message below spinner
- `fullScreen?: boolean` - Whether to overlay entire screen

---

## Utility Functions

### Date Helpers (13 functions)

```typescript
import {
  formatDateDisplay,        // Date string to readable format
  getDayName,              // Get 'Monday', 'Tuesday', etc.
  getMonthName,            // Get 'January', etc.
  isDateToday,             // Check if date is today
  isDatePast,              // Check if date is past
  isDateFuture,            // Check if date is future
  getMonthStart,           // First day of month
  getMonthEnd,             // Last day of month
  daysDifference,          // Days between two dates
  addDays,                 // Add/subtract days
  getTodayISO,             // Today as ISO string
  isLeapYear,              // Check leap year
  getDaysInMonth,          // Days in a month
  formatMilliseconds,      // Convert ms to 's', 'm', 'h'
} from '../utils/dateHelpers';
```

### Event Helpers (18 functions)

```typescript
import {
  filterEventsByType,       // Filter by 'install', 'cancel', etc.
  filterEventsByCustomer,   // Filter by customer name
  filterEventsByDateRange,  // Filter by date range
  filterEvents,             // Multi-criteria filtering
  getEventStats,            // Count installs/cancels/replaces
  groupEventsByCustomer,    // Map of customer -> events
  groupEventsByDate,        // Map of date -> events
  getRecentEvents,          // Get last N events
  getUniqueCustomers,       // List of unique customers
  getUniqueDevices,         // List of unique devices
  calculateChurnRate,       // Calculate churn percentage
  getChurnStatus,           // 'healthy' | 'caution' | 'critical'
  sortByDateNewest,         // Sort events, newest first
  sortByDateOldest,         // Sort events, oldest first
  sortByCustomer,           // Sort by customer name
  getEventTypeEmoji,        // '📘' | '🔴' | '🟡'
  getEventTypeLabel,        // 'Installation' | 'Cancellation'
} from '../utils/eventHelpers';
```

---

## Theme System

The `theme.ts` file contains the entire design system.

### Colors

```typescript
import { theme } from '../styles/theme';

// Backgrounds
theme.colors.bg              // '#0b1220' - Main background
theme.colors.panel           // '#101a2e' - Card background
theme.colors.panelHover      // '#1f2a3e' - Hover state

// Text
theme.colors.text            // '#e8eefc' - Primary text
theme.colors.textSecondary   // '#868e96' - Secondary text
theme.colors.textMuted       // '#495057' - Muted text

// Status
theme.colors.success         // '#3ddc97' - Green
theme.colors.caution         // '#ffd93d' - Yellow
theme.colors.danger          // '#ff6b6b' - Red
theme.colors.info            // '#4c6ef5' - Blue

// Primary
theme.colors.primary         // '#4c6ef5' - Main action color
```

### Spacing Scale

```typescript
theme.spacing.xs    // '4px'
theme.spacing.sm    // '8px'
theme.spacing.md    // '16px'
theme.spacing.lg    // '24px'
theme.spacing.xl    // '32px'
theme.spacing.xxl   // '48px'
```

### Typography

```typescript
theme.typography.fontFamily          // Font stack
theme.typography.sizes.md            // '14px'
theme.typography.weights.semibold    // 600
theme.typography.lineHeights.normal  // 1.5
```

### Shadows

```typescript
theme.shadows.sm    // Subtle shadow
theme.shadows.md    // Standard shadow
theme.shadows.lg    // Prominent shadow
theme.shadows.xl    // Dark shadow
```

### Border Radius

```typescript
theme.borderRadius.sm       // '4px'
theme.borderRadius.md       // '8px'
theme.borderRadius.lg       // '12px'
theme.borderRadius.round    // '50%'
```

### Transitions

```typescript
theme.transitions.fast      // '150ms ease-in-out'
theme.transitions.normal    // '300ms ease-in-out'
theme.transitions.slow      // '500ms ease-in-out'
```

---

## Common Patterns

### 1. Using Hooks in Components

```typescript
export const Dashboard: React.FC = () => {
  const { events, getEventsForYear } = useEvents();
  const { state, setYear } = useDashboardState();
  const { formatDateDisplay } = usePeriod();
  const { getEventStats } = useCharts();

  const yearEvents = getEventsForYear(state.year);
  const stats = getEventStats(yearEvents);

  return (
    <Card title={`Events for ${state.year}`}>
      <p>Total: {stats.total}</p>
      <p>Installs: {stats.installs}</p>
    </Card>
  );
};
```

### 2. Filtering with Multiple Criteria

```typescript
const { events, getEventsByCustomer, getEventsByType } = useEvents();

// Chain filters
const customerEvents = getEventsByCustomer('ACME Pty Ltd');
const customerInstalls = customerEvents.filter(
  (e) => e.eventType === 'install'
);

// Or use utility
import { filterEvents } from '../utils/eventHelpers';
const filtered = filterEvents(events, {
  customerName: 'ACME Pty Ltd',
  eventType: 'install',
  startDate: '2025-01-01',
});
```

### 3. Formatting for Display

```typescript
import { formatDateDisplay, formatNumber } from '../utils';
import { useCharts } from '../hooks';

const { formatPercent } = useCharts();

export const MetricDisplay: React.FC<{ date: string; value: number }> = ({
  date,
  value,
}) => {
  return (
    <div>
      <p>{formatDateDisplay(date, 'long')}</p>
      <p>{formatNumber(value)}</p>
      <p>Churn: {formatPercent(25)}</p>
    </div>
  );
};
```

### 4. Modal with Data

```typescript
const [selectedCustomer, setSelectedCustomer] = useState<string | null>(null);
const { events } = useEvents();

const customerEvents = selectedCustomer
  ? events.filter((e) => e.customer === selectedCustomer)
  : [];

return (
  <>
    <button onClick={() => setSelectedCustomer('ACME Pty Ltd')}>
      View Details
    </button>

    <Modal
      isOpen={!!selectedCustomer}
      title={selectedCustomer || ''}
      onClose={() => setSelectedCustomer(null)}
    >
      <div>
        <h3>Events ({customerEvents.length})</h3>
        {customerEvents.map((event) => (
          <div key={`${event.date}-${event.deviceId}`}>
            {event.date} - {event.eventType}
          </div>
        ))}
      </div>
    </Modal>
  </>
);
```

---

## Development Workflow

### 1. Creating a New Feature Component

**Step 1:** Define types in `types/index.ts`

```typescript
export interface MyFeatureData {
  id: string;
  name: string;
  value: number;
}
```

**Step 2:** Create the component in `components/features/`

```typescript
import React from 'react';
import { useEvents } from '../../hooks';
import { Card } from '../common';

export const MyFeature: React.FC = () => {
  const { events } = useEvents();
  // ... component logic
  return <Card title="My Feature">{/* content */}</Card>;
};
```

**Step 3:** Use in Dashboard

```typescript
import { MyFeature } from './features/MyFeature';

export const Dashboard: React.FC = () => {
  return (
    <div>
      <MyFeature />
    </div>
  );
};
```

### 2. Adding a New Utility Function

**Step 1:** Add function to appropriate file (`dateHelpers` or `eventHelpers`)

```typescript
// In eventHelpers.ts
export const myNewHelper = (data: Event[]): number => {
  return data.length;
};
```

**Step 2:** Use in components or hooks

```typescript
import { myNewHelper } from '../utils/eventHelpers';

const result = myNewHelper(events);
```

### 3. Extending the Theme

**Step 1:** Add new color/spacing to theme.ts

```typescript
const colors = {
  // ... existing colors
  customColor: '#FF00FF',
};
```

**Step 2:** Use in components

```typescript
import { theme } from '../styles/theme';

const myStyles = {
  backgroundColor: theme.colors.customColor,
  padding: theme.spacing.md,
};
```

---

## Testing Guidelines

### Unit Testing Utilities

```typescript
// dateHelpers.test.ts
import { formatDateDisplay, addDays } from '../utils/dateHelpers';

describe('dateHelpers', () => {
  test('formatDateDisplay formats correctly', () => {
    const result = formatDateDisplay('2025-01-03');
    expect(result).toBe('Jan 03, 2025');
  });

  test('addDays adds days correctly', () => {
    const result = addDays('2025-01-01', 7);
    expect(result).toBe('2025-01-08');
  });
});
```

### Testing Hooks

```typescript
// useEvents.test.ts
import { renderHook } from '@testing-library/react-hooks';
import { useEvents } from '../hooks/useEvents';

describe('useEvents', () => {
  test('getEventsForYear filters correctly', () => {
    const { result } = renderHook(() => useEvents());
    const events2025 = result.current.getEventsForYear(2025);
    expect(events2025.every((e) => e.date.startsWith('2025'))).toBe(true);
  });
});
```

### Testing Components

```typescript
// Card.test.tsx
import { render, screen } from '@testing-library/react';
import { Card } from '../components/common/Card';

describe('Card', () => {
  test('renders title', () => {
    render(<Card title="Test">Content</Card>);
    expect(screen.getByText('Test')).toBeInTheDocument();
  });

  test('calls onClick when clicked', () => {
    const onClick = jest.fn();
    const { container } = render(<Card onClick={onClick}>Content</Card>);
    container.querySelector('div')?.click();
    expect(onClick).toHaveBeenCalled();
  });
});
```

---

## Next Steps

1. **Build Layout Components**: Create Header, Sidebar, MainLayout
2. **Build Feature Components**: Create Dashboard, Charts, Widgets using hooks
3. **Implement Main App**: Wire together all components in App.tsx
4. **Add State Management**: Consider Context API for global state
5. **Add Error Handling**: Implement error boundaries
6. **Add API Integration**: Replace mock data with real API calls
7. **Write Tests**: Add comprehensive unit and integration tests

---

## Quick Reference

| Task | File | Example |
|------|------|---------|
| Add new interface | `types/index.ts` | `export interface MyType {}` |
| Add date utility | `utils/dateHelpers.ts` | `export const myDate = ...` |
| Add event utility | `utils/eventHelpers.ts` | `export const myEvent = ...` |
| Create component | `components/features/` | `export const MyComponent = () => {}` |
| Create hook | `hooks/` | `export const useMyHook = () => {}` |
| Update colors | `styles/theme.ts` | `colors: { myColor: '...' }` |
| Use hook | Any component | `const {...} = useEvents()` |
| Use utility | Any file | `import { func } from '../utils'` |
| Use component | Any component | `<MyComponent prop="value" />` |

---

**Happy coding! 🚀**

This guide should give freshers and experienced developers everything they need to understand and extend the React dashboard with confidence.
