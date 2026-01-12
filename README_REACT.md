# Provisioning Dashboard - React Version

A professional, enterprise-grade dashboard built with React. This project serves as a learning resource for best practices in React development.

## 📚 Learning Objectives

This codebase demonstrates:
- ✅ Component-based architecture
- ✅ Custom hooks for data management
- ✅ Proper state management
- ✅ TypeScript for type safety
- ✅ Reusable utilities and helpers
- ✅ Clean code principles (SOLID, DRY)
- ✅ Professional folder structure
- ✅ CSS-in-JS with proper theming
- ✅ Error handling and edge cases
- ✅ Documentation and comments for learners

## 📁 Project Structure

```
src/
├── components/
│   ├── common/              # Reusable UI components
│   │   ├── Card.tsx
│   │   ├── Modal.tsx
│   │   ├── Badge.tsx
│   │   └── ...
│   ├── features/            # Feature-specific components
│   │   ├── Dashboard/
│   │   ├── Charts/
│   │   ├── Widgets/
│   │   └── ...
│   └── layout/              # Layout components
│       ├── Header.tsx
│       ├── Sidebar.tsx
│       └── ...
├── hooks/                   # Custom React hooks
│   ├── useEvents.ts
│   ├── useDashboardState.ts
│   └── ...
├── utils/                   # Helper functions
│   ├── eventHelpers.ts
│   ├── dateHelpers.ts
│   └── ...
├── types/                   # TypeScript types & interfaces
│   └── index.ts
├── styles/                  # Global styles & theme
│   ├── theme.ts
│   └── globalStyles.ts
├── constants/               # Constants and config
│   ├── mockData.ts
│   └── config.ts
└── App.tsx                  # Root component
```

## 🎯 Key Concepts for Learners

### 1. **Components (Functional + Hooks)**
- All components use modern React hooks (useState, useCallback, useMemo)
- No class components
- Each component has a single responsibility

### 2. **Custom Hooks**
- `useEvents()` - Manage event data
- `useDashboardState()` - Centralized dashboard state
- `usePeriod()` - Period calculations (month/week/year)
- `useCharts()` - Chart configuration

### 3. **Type Safety**
- Full TypeScript coverage
- Interfaces for all data structures
- Proper prop typing for components

### 4. **Reusability**
- Shared components in `/components/common`
- Utility functions in `/utils`
- Custom hooks reduce code duplication

### 5. **State Management**
- Local component state for UI
- Custom hooks for business logic
- Context API for shared state (optional)

## 🚀 Quick Start

```bash
# Create React app
npx create-react-app provisioning-dashboard --template typescript

# Navigate to project
cd provisioning-dashboard

# Copy the src files
# (Follow the structure above)

# Install dependencies
npm install chart.js react-chartjs-2

# Start development server
npm start
```

## 📖 Code Examples

### Creating a Reusable Component

```tsx
// components/common/Card.tsx
interface CardProps {
  title: string;
  children: React.ReactNode;
  onClick?: () => void;
}

export const Card: React.FC<CardProps> = ({ title, children, onClick }) => {
  return (
    <div onClick={onClick} style={styles.card}>
      {title && <h3 style={styles.title}>{title}</h3>}
      {children}
    </div>
  );
};
```

### Using Custom Hooks

```tsx
// In a component
const { events, filteredEvents } = useEvents();
const { state, setState } = useDashboardState();

// Use the data
useEffect(() => {
  console.log('Events loaded:', events);
}, [events]);
```

### Type-Safe Props

```tsx
// types/index.ts
export interface Event {
  date: string;
  customer: string;
  eventType: 'install' | 'cancel' | 'replace';
  deviceId: string;
  notes: string;
}

// In component
interface DashboardProps {
  events: Event[];
  onEventClick: (event: Event) => void;
}
```

## 💡 Best Practices Demonstrated

1. **Single Responsibility Principle**
   - Each component does one thing
   - Each hook handles one concern

2. **DRY (Don't Repeat Yourself)**
   - Reusable components
   - Utility functions for common logic
   - Custom hooks for shared state

3. **Clean Code**
   - Meaningful names
   - Comments explaining "why", not "what"
   - Proper error handling

4. **Performance**
   - useCallback for function memoization
   - useMemo for expensive calculations
   - List keys for rendering optimization

5. **Maintainability**
   - Clear file organization
   - Consistent naming conventions
   - Comprehensive documentation

## 🔧 Configuration

### Theme Customization

Edit `styles/theme.ts` to customize colors:

```tsx
export const theme = {
  colors: {
    bg: '#0b1220',
    panel: '#101a2e',
    text: '#e8eefc',
    good: '#3ddc97',
    bad: '#ff6b6b',
  },
};
```

### Mock Data

Edit `constants/mockData.ts` to modify sample data or `hooks/useEvents.ts` to fetch from API.

## 📚 Learning Path

**Day 1: Foundations**
- Understand folder structure
- Review `types/index.ts` for data models
- Study `constants/mockData.ts`

**Day 2: Components**
- Review `components/common/*` for reusable UI
- Understand component props and composition
- Study one feature component

**Day 3: State Management**
- Review custom hooks in `/hooks`
- Understand useState and useCallback
- Learn how data flows through components

**Day 4: Advanced**
- Implement a new feature component
- Create a custom hook
- Add error handling

## 🎓 Interview Questions (Based on This Code)

1. Why do we split components into `common/` and `features/`?
2. What's the purpose of custom hooks?
3. How do we prevent unnecessary re-renders?
4. Why use TypeScript in React?
5. How would you add authentication to this dashboard?
6. How would you fetch data from a real API?
7. What are the benefits of the current folder structure?

## 🤝 Contributing

To add a new feature:

1. Create a new component in appropriate folder
2. Write TypeScript interfaces
3. Use existing hooks and utilities
4. Add comments for clarity
5. Follow the existing code style

## 📝 Notes

- This is an educational project
- It demonstrates best practices and patterns
- It's suitable for learning and building upon
- Production deployment would need additional setup (error boundaries, logging, etc.)

---

**Start with `src/App.tsx` and follow the component tree to understand the full architecture.**

Good luck learning! 🚀
