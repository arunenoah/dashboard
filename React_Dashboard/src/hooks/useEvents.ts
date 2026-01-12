/**
 * Custom Hook: useEvents
 *
 * This hook manages all event data and provides methods to filter/aggregate events.
 * It's a great example of extracting complex logic into a reusable custom hook.
 *
 * @learning: Custom Hooks
 * - Hooks let you reuse logic without creating a component
 * - This hook handles ALL event-related operations
 * - Any component can use this hook without knowing the implementation details
 *
 * @example
 * const { events, filteredEvents, getEventsForYear } = useEvents();
 * const yearEvents = getEventsForYear(2025);
 */

import { useMemo, useCallback } from 'react';
import { Event, PeriodData, CustomerMetrics } from '../types';
import { MOCK_EVENTS } from '../constants/mockData';

/**
 * Hook for managing event data
 *
 * @returns Object containing events and methods to filter/aggregate them
 */
export const useEvents = () => {
  // In a real app, this might come from an API
  // Example: const [events, setEvents] = useState([]);
  // useEffect(() => { fetch('/api/events').then(res => res.json()).then(setEvents) }, [])

  const events = MOCK_EVENTS;

  /**
   * Get all events for a specific year
   *
   * @example
   * const year2025Events = getEventsForYear(2025);
   */
  const getEventsForYear = useCallback((year: number): Event[] => {
    return events.filter(event => {
      const eventYear = new Date(event.date).getFullYear();
      return eventYear === year;
    });
  }, [events]);

  /**
   * Get events for a specific month
   *
   * @example
   * const janEvents = getEventsForMonth(2025, 1); // January 2025
   */
  const getEventsForMonth = useCallback((year: number, month: number): Event[] => {
    return events.filter(event => {
      const eventDate = new Date(event.date);
      return eventDate.getFullYear() === year && eventDate.getMonth() + 1 === month;
    });
  }, [events]);

  /**
   * Get events by customer
   *
   * @example
   * const acmeEvents = getEventsByCustomer('ACME Pty Ltd');
   */
  const getEventsByCustomer = useCallback((customerName: string): Event[] => {
    return events.filter(event => event.customer === customerName);
  }, [events]);

  /**
   * Get events by type (install, cancel, replace)
   *
   * @example
   * const installs = getEventsByType('install');
   */
  const getEventsByType = useCallback((eventType: Event['eventType']): Event[] => {
    return events.filter(event => event.eventType === eventType);
  }, [events]);

  /**
   * Aggregate events into time periods (month/week)
   *
   * @example
   * const monthlyData = aggregateByMonth(2025);
   *
   * @learning: Why aggregate?
   * Raw events are individual. Aggregation groups them to show trends.
   * E.g., 50 individual events → 12 monthly data points → easier to visualize
   */
  const aggregateByMonth = useCallback((year: number): PeriodData[] => {
    const yearEvents = getEventsForYear(year);
    const monthlyMap = new Map<string, PeriodData>();

    // Group events by month
    yearEvents.forEach(event => {
      const date = new Date(event.date);
      const monthKey = `${year}-${String(date.getMonth() + 1).padStart(2, '0')}`;

      if (!monthlyMap.has(monthKey)) {
        monthlyMap.set(monthKey, {
          period: monthKey,
          installs: 0,
          cancels: 0,
          replaces: 0,
          total: 0,
        });
      }

      const data = monthlyMap.get(monthKey)!;
      if (event.eventType === 'install') data.installs++;
      else if (event.eventType === 'cancel') data.cancels++;
      else if (event.eventType === 'replace') data.replaces++;
      data.total++;
    });

    // Convert map to sorted array
    return Array.from(monthlyMap.values()).sort(
      (a, b) => a.period.localeCompare(b.period)
    );
  }, [getEventsForYear]);

  /**
   * Get unique customers
   *
   * @example
   * const customers = getUniqueCustomers(); // ['ACME Pty Ltd', 'BlueWave Health', ...]
   */
  const getUniqueCustomers = useCallback((): string[] => {
    const customersSet = new Set(events.map(event => event.customer));
    return Array.from(customersSet).sort();
  }, [events]);

  /**
   * Get customer metrics (installs, cancels, replaces, churn rate)
   *
   * @learning: This is data transformation
   * We take raw events and calculate metrics
   */
  const getCustomerMetrics = useCallback((year: number): CustomerMetrics[] => {
    const yearEvents = getEventsForYear(year);
    const customerMap = new Map<string, {
      installs: number;
      cancels: number;
      replaces: number;
    }>();

    // Count events per customer
    yearEvents.forEach(event => {
      if (!customerMap.has(event.customer)) {
        customerMap.set(event.customer, { installs: 0, cancels: 0, replaces: 0 });
      }

      const data = customerMap.get(event.customer)!;
      if (event.eventType === 'install') data.installs++;
      else if (event.eventType === 'cancel') data.cancels++;
      else if (event.eventType === 'replace') data.replaces++;
    });

    // Convert to metrics with calculated churn rate
    return Array.from(customerMap.entries()).map(([name, data]) => {
      const churnRate = data.installs > 0
        ? Math.round((data.cancels / data.installs) * 100)
        : 0;

      // Determine health status based on churn rate
      let healthStatus: 'healthy' | 'caution' | 'critical';
      if (churnRate > 40) healthStatus = 'critical';
      else if (churnRate > 20) healthStatus = 'caution';
      else healthStatus = 'healthy';

      return {
        name,
        installs: data.installs,
        cancels: data.cancels,
        replaces: data.replaces,
        churnRate,
        healthStatus,
      };
    }).sort((a, b) => b.installs - a.installs);
  }, [getEventsForYear]);

  /**
   * Get event counts (total installs, cancels, replaces)
   *
   * @example
   * const { installs, cancels, replaces } = getEventCounts(2025);
   */
  const getEventCounts = useCallback((year: number) => {
    const yearEvents = getEventsForYear(year);

    return {
      installs: yearEvents.filter(e => e.eventType === 'install').length,
      cancels: yearEvents.filter(e => e.eventType === 'cancel').length,
      replaces: yearEvents.filter(e => e.eventType === 'replace').length,
      total: yearEvents.length,
    };
  }, [getEventsForYear]);

  return {
    events: useMemo(() => events, [events]),
    getEventsForYear,
    getEventsForMonth,
    getEventsByCustomer,
    getEventsByType,
    aggregateByMonth,
    getUniqueCustomers,
    getCustomerMetrics,
    getEventCounts,
  };
};
