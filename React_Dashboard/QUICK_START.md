# Quick Start Guide - React Dashboard

Get up and running with the React Dashboard in 5 minutes.

## 📦 Installation

```bash
# Create React app with TypeScript
npx create-react-app provisioning-dashboard --template typescript

# Navigate to project
cd provisioning-dashboard

# Copy source files
# Copy all files from React_Dashboard/src/ to src/

# Install dependencies
npm install chart.js react-chartjs-2

# Start development server
npm start
```

## 🎯 Your First Component

Let's display a KPI card using the dashboard components.

### Step 1: Create a new component

```typescript
// src/components/features/Dashboard.tsx
import React from 'react';
import { Card } from '../common';
import { useEvents } from '../../hooks';
import { useCharts } from '../../hooks/useCharts';

export const Dashboard: React.FC = () => {
  const { events, getEventCounts } = useEvents();
  const { formatNumber } = useCharts();

  const counts = getEventCounts(new Date().getFullYear());

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
      <Card title="Total Installs">
        <h2 style={{ fontSize: '32px', color: '#3ddc97' }}>
          {formatNumber(counts.installs)}
        </h2>
      </Card>

      <Card title="Total Cancels">
        <h2 style={{ fontSize: '32px', color: '#ff6b6b' }}>
          {formatNumber(counts.cancels)}
        </h2>
      </Card>

      <Card title="Total Replaces">
        <h2 style={{ fontSize: '32px', color: '#ffd93d' }}>
          {formatNumber(counts.replaces)}
        </h2>
      </Card>
    </div>
  );
};
```

### Step 2: Use in App.tsx

```typescript
// src/App.tsx
import React from 'react';
import { Dashboard } from './components/features/Dashboard';
import { theme } from './styles/theme';

function App() {
  return (
    <div style={{
      backgroundColor: theme.colors.bg,
      color: theme.colors.text,
      padding: theme.spacing.lg,
      minHeight: '100vh',
      fontFamily: theme.typography.fontFamily,
    }}>
      <h1>Provisioning Dashboard</h1>
      <Dashboard />
    </div>
  );
}

export default App;
```

### Step 3: See it in action

```bash
npm start
# Visit http://localhost:3000
```

Done! 🎉

---

## 🔗 Using Different Hooks

### Get Events for a Specific Customer

```typescript
import { useEvents } from '../../hooks';
import { Card } from '../common';

export const CustomerEvents: React.FC<{ customerName: string }> = ({ customerName }) => {
  const { getEventsByCustomer } = useEvents();

  const customerEvents = getEventsByCustomer(customerName);

  return (
    <Card title={`${customerName} Events`}>
      <p>Total events: {customerEvents.length}</p>
      {customerEvents.map((event) => (
        <div key={`${event.date}-${event.deviceId}`}>
          {event.date} - {event.eventType}
        </div>
      ))}
    </Card>
  );
};
```

### Filter Multiple Events

```typescript
import { filterEvents } from '../../utils/eventHelpers';
import { useEvents } from '../../hooks';

export const FilteredEvents: React.FC = () => {
  const { events } = useEvents();

  const filtered = filterEvents(events, {
    eventType: 'install',
    startDate: '2025-01-01',
    endDate: '2025-01-31',
  });

  return <div>Found {filtered.length} installations in January</div>;
};
```

### Display Monthly Trends

```typescript
import { useEvents } from '../../hooks';
import { Card } from '../common';

export const MonthlyTrend: React.FC<{ year: number }> = ({ year }) => {
  const { aggregateByMonth } = useEvents();

  const monthlyData = aggregateByMonth(year);

  return (
    <Card title={`Monthly Trend - ${year}`}>
      {monthlyData.map((month) => (
        <div key={month.period} style={{ marginBottom: '12px' }}>
          <strong>{month.period}</strong>
          <div>Installs: {month.installs}</div>
          <div>Cancels: {month.cancels}</div>
          <div>Replaces: {month.replaces}</div>
        </div>
      ))}
    </Card>
  );
};
```

---

## 🎨 Using Theme Colors

```typescript
import { theme } from '../../styles/theme';

// In your component styles
const cardStyle: React.CSSProperties = {
  backgroundColor: theme.colors.panel,
  color: theme.colors.text,
  padding: theme.spacing.md,
  borderRadius: theme.borderRadius.md,
  border: `1px solid ${theme.colors.border}`,
};
```

---

## 🔘 Using Components

### Button

```typescript
import { Button } from '../common';

<Button variant="primary" onClick={() => alert('Clicked!')}>
  Click Me
</Button>
```

### Modal

```typescript
import { Modal } from '../common';
import { useState } from 'react';

const [isOpen, setIsOpen] = useState(false);

<Button onClick={() => setIsOpen(true)}>Open Details</Button>

<Modal
  isOpen={isOpen}
  title="Customer Details"
  onClose={() => setIsOpen(false)}
>
  <p>Customer information here</p>
</Modal>
```

### Badge

```typescript
import { Badge } from '../common';

<Badge variant="success" size="medium">Active</Badge>
<Badge variant="danger" size="small">Critical</Badge>
```

### Loading Spinner

```typescript
import { LoadingSpinner } from '../common';

{isLoading && <LoadingSpinner message="Loading data..." />}
```

---

## 📊 Displaying Data

### Unordered List of Customers

```typescript
import { getUniqueCustomers } from '../../utils/eventHelpers';
import { useEvents } from '../../hooks';

export const CustomerList: React.FC = () => {
  const { events } = useEvents();
  const customers = getUniqueCustomers(events);

  return (
    <ul>
      {customers.map((customer) => (
        <li key={customer}>{customer}</li>
      ))}
    </ul>
  );
};
```

### Formatted Date Display

```typescript
import { formatDateDisplay } from '../../utils/dateHelpers';

<div>{formatDateDisplay('2025-01-03', 'long')}</div>
{/* Output: "January 3, 2025" */}
```

### Statistics

```typescript
import { getEventStats } from '../../utils/eventHelpers';
import { useEvents } from '../../hooks';

export const Stats: React.FC = () => {
  const { events } = useEvents();
  const stats = getEventStats(events);

  return (
    <div>
      <p>Total: {stats.total}</p>
      <p>Installs: {stats.installs}</p>
      <p>Cancels: {stats.cancels}</p>
      <p>Replaces: {stats.replaces}</p>
    </div>
  );
};
```

---

## 🧪 Common Tasks

### Task 1: Show top 5 recent events

```typescript
import { getRecentEvents } from '../../utils/eventHelpers';
import { useEvents } from '../../hooks';

const { events } = useEvents();
const recent = getRecentEvents(events, 5);
```

### Task 2: Calculate churn for a customer

```typescript
import { filterEventsByCustomer, calculateChurnRate } from '../../utils/eventHelpers';
import { useEvents } from '../../hooks';

const { events } = useEvents();
const customerEvents = filterEventsByCustomer(events, 'ACME Pty Ltd');
const churnRate = calculateChurnRate(customerEvents); // 0-100
```

### Task 3: Get all events from January 2025

```typescript
import { filterEventsByDateRange } from '../../utils/eventHelpers';
import { useEvents } from '../../hooks';

const { events } = useEvents();
const janEvents = filterEventsByDateRange(
  events,
  '2025-01-01',
  '2025-01-31'
);
```

### Task 4: Group events by customer

```typescript
import { groupEventsByCustomer } from '../../utils/eventHelpers';
import { useEvents } from '../../hooks';

const { events } = useEvents();
const grouped = groupEventsByCustomer(events);

// Access events for a customer
const acmeEvents = grouped.get('ACME Pty Ltd');
```

### Task 5: Format a number with thousand separators

```typescript
import { useCharts } from '../../hooks';

const { formatNumber } = useCharts();
const formatted = formatNumber(12500); // "12,500"
```

---

## 📚 Learn More

- **Full Architecture Guide**: See `REACT_GUIDE.md`
- **Project Overview**: See `PROJECT_SUMMARY.md`
- **Learning Path**: See `README_REACT.md`
- **Hook Reference**: See `REACT_GUIDE.md` - Custom Hooks Reference
- **Component Reference**: See `REACT_GUIDE.md` - Component Reference

---

## 💡 Pro Tips

1. **Always use hooks from the `hooks/` folder**
   ```typescript
   ✅ import { useEvents } from '../../hooks';
   ❌ import { useEvents } from '../../hooks/useEvents';
   ```

2. **Use utilities for data transformations**
   ```typescript
   ✅ const filtered = filterEvents(events, criteria);
   ❌ const filtered = events.filter(...).filter(...);
   ```

3. **Use theme colors consistently**
   ```typescript
   ✅ color: theme.colors.primary
   ❌ color: '#4c6ef5'
   ```

4. **Memoize callbacks in custom hooks**
   ```typescript
   ✅ const handler = useCallback(() => {}, [deps]);
   ❌ const handler = () => {};
   ```

5. **Use TypeScript interfaces for props**
   ```typescript
   ✅ interface MyProps { title: string; }
   ❌ const MyComponent = ({ title }: any) => {}
   ```

---

## 🐛 Troubleshooting

### Chart library not found?
```bash
npm install chart.js react-chartjs-2
```

### Type errors with hooks?
Make sure you're importing from the barrel export:
```typescript
import { useEvents, useDashboardState } from '../../hooks';
```

### Component not rendering?
Check that your component returns a React element:
```typescript
export const MyComponent: React.FC = () => {
  return <div>Content</div>; // Must return JSX
};
```

### Styles not applying?
Use the theme object for consistency:
```typescript
import { theme } from '../../styles/theme';
// Then use theme.colors, theme.spacing, etc.
```

---

## ✅ Checklist for Your First Component

- [ ] Created component file in `components/features/`
- [ ] Used TypeScript interface for props
- [ ] Imported necessary hooks
- [ ] Used theme for colors and spacing
- [ ] Added JSDoc comments
- [ ] Exported as `React.FC`
- [ ] Used common components where appropriate
- [ ] Tested in browser

---

**Ready to build? Start with the Dashboard example above, then check `REACT_GUIDE.md` for deeper understanding!**

Happy coding! 🚀
