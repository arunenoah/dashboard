/**
 * Custom Hook: useDashboardState
 *
 * This hook manages the dashboard UI state including filters, pagination, and view preferences.
 * It centralizes state management, making it easy to sync state across multiple components.
 *
 * @learning: State Management Pattern
 * - This hook demonstrates the "State Management Hook" pattern
 * - Instead of managing state in individual components, we extract it into a hook
 * - Any component can use this hook to get/set dashboard state
 * - Makes testing easier (hook is testable independently)
 *
 * @example
 * const { state, setState, setYear, setView, resetFilters } = useDashboardState();
 * // Now use state and functions to manage dashboard
 */

import { useState, useCallback } from 'react';
import { DashboardState } from '../types';

/**
 * Initial state for dashboard filters and view preferences
 *
 * @learning: Why separate initial state?
 * - Makes it easy to reset to defaults
 * - Clear documentation of what state properties exist
 * - Easier to extend state later
 */
const INITIAL_STATE: DashboardState = {
  year: new Date().getFullYear(),
  view: 'month',
  selectedPeriod: null,
  selectedEventType: 'all',
  search: '',
  dateFrom: null,
  dateTo: null,
  currentPage: 1,
  pageSize: 25,
};

/**
 * Hook for managing dashboard state
 *
 * @returns Object with state and functions to update it
 *
 * @learning: Why return object with state + functions?
 * - Functions are memoized with useCallback
 * - Prevents unnecessary re-renders of child components
 * - Provides clear API: components only call functions, don't set state directly
 */
export const useDashboardState = () => {
  const [state, setStateInternal] = useState<DashboardState>(INITIAL_STATE);

  /**
   * Update a single state property
   * Generic function that updates any property while keeping others unchanged
   *
   * @example
   * updateState({ year: 2026 }); // Only updates year, keeps other props
   *
   * @learning: Partial updates
   * - Using Partial<DashboardState> allows passing only the properties you want to change
   * - Spread operator (...state) keeps existing properties unchanged
   */
  const updateState = useCallback(
    (updates: Partial<DashboardState>) => {
      setStateInternal((prevState) => ({
        ...prevState,
        ...updates,
      }));
    },
    []
  );

  /**
   * Set the selected year
   *
   * @example
   * setYear(2025);
   */
  const setYear = useCallback((year: number) => {
    updateState({ year });
  }, [updateState]);

  /**
   * Set the view type (year, month, or week)
   *
   * @example
   * setView('week');
   *
   * @learning: Union type constraints
   * - The type 'month' | 'week' | 'year' ensures only valid views can be set
   * - If someone tries setView('invalid'), TypeScript will error
   */
  const setView = useCallback((view: DashboardState['view']) => {
    updateState({ view });
  }, [updateState]);

  /**
   * Set the selected period (e.g., "2025-01" for January 2025, "2025-W01" for week 1)
   *
   * @example
   * setSelectedPeriod('2025-01'); // Select January 2025
   * setSelectedPeriod(null); // Clear selection
   */
  const setSelectedPeriod = useCallback((period: string | null) => {
    updateState({ selectedPeriod: period });
  }, [updateState]);

  /**
   * Set the event type filter
   *
   * @example
   * setEventType('install'); // Show only installs
   * setEventType('all'); // Show all event types
   */
  const setEventType = useCallback((eventType: DashboardState['selectedEventType']) => {
    updateState({ selectedEventType: eventType });
  }, [updateState]);

  /**
   * Set the search query
   *
   * @example
   * setSearch('ACME'); // Filter by customer name
   */
  const setSearch = useCallback((search: string) => {
    updateState({ search });
  }, [updateState]);

  /**
   * Set date range filters
   *
   * @example
   * setDateRange('2025-01-01', '2025-01-31');
   * setDateRange(null, null); // Clear date filters
   *
   * @learning: Date filtering
   * - Dates stored as strings in ISO format (YYYY-MM-DD)
   * - Easier to compare and serialize
   */
  const setDateRange = useCallback((from: string | null, to: string | null) => {
    updateState({ dateFrom: from, dateTo: to });
  }, [updateState]);

  /**
   * Set pagination page
   *
   * @example
   * setPage(2); // Go to page 2
   */
  const setPage = useCallback((page: number) => {
    updateState({ currentPage: page });
  }, [updateState]);

  /**
   * Set page size (items per page)
   *
   * @example
   * setPageSize(50); // Show 50 items per page
   */
  const setPageSize = useCallback((size: number) => {
    updateState({ currentPage: 1, pageSize: size }); // Reset to page 1 when changing size
  }, [updateState]);

  /**
   * Reset all filters to initial state
   *
   * @example
   * resetFilters(); // Clear all filters and selections
   *
   * @learning: Full reset pattern
   * - Useful for "Clear All Filters" button
   * - Ensures consistent behavior by resetting to INITIAL_STATE
   */
  const resetFilters = useCallback(() => {
    setStateInternal(INITIAL_STATE);
  }, []);

  /**
   * Reset to default view (useful when user clicks "Home" or "Reset")
   *
   * @example
   * resetToDefault();
   *
   * @learning: Partial reset pattern
   * - Keeps search but resets other filters
   * - Useful for different scenarios (e.g., reset view but keep pagination)
   */
  const resetToDefault = useCallback(() => {
    updateState({
      selectedPeriod: null,
      selectedEventType: 'all',
      dateFrom: null,
      dateTo: null,
      currentPage: 1,
    });
  }, [updateState]);

  return {
    // State object (read-only from component perspective)
    state,

    // State setter for advanced cases where you need to update multiple properties
    setState: updateState,

    // Individual setters (recommended for most use cases)
    setYear,
    setView,
    setSelectedPeriod,
    setEventType,
    setSearch,
    setDateRange,
    setPage,
    setPageSize,

    // Reset functions
    resetFilters,
    resetToDefault,
  };
};
