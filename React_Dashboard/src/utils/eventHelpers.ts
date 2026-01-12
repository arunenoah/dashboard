/**
 * Event Helper Utilities
 *
 * Pure functions for filtering, grouping, and analyzing event data.
 * These utilities help transform raw events into meaningful insights.
 *
 * @learning: Data Transformation Functions
 * - Separate data logic from component logic
 * - Pure functions: no side effects
 * - Easy to unit test
 * - Can be used in multiple contexts (hooks, utilities, services)
 *
 * @example
 * import { filterEventsByType, getEventStats } from '../utils/eventHelpers';
 * const installs = filterEventsByType(events, 'install');
 * const stats = getEventStats(events);
 */

import { Event, CustomerMetrics } from '../types';

/**
 * Filter events by type
 *
 * @param events - Array of events
 * @param eventType - Event type to filter ('install', 'cancel', 'replace')
 * @returns Filtered events
 *
 * @example
 * const installs = filterEventsByType(events, 'install');
 */
export const filterEventsByType = (
  events: Event[],
  eventType: Event['eventType']
): Event[] => {
  return events.filter((e) => e.eventType === eventType);
};

/**
 * Filter events by customer
 *
 * @param events - Array of events
 * @param customerName - Customer name to filter
 * @returns Filtered events
 *
 * @example
 * const acmeEvents = filterEventsByCustomer(events, 'ACME Pty Ltd');
 */
export const filterEventsByCustomer = (
  events: Event[],
  customerName: string
): Event[] => {
  return events.filter((e) => e.customer === customerName);
};

/**
 * Filter events by date range
 *
 * @param events - Array of events
 * @param startDate - Start date (ISO string)
 * @param endDate - End date (ISO string)
 * @returns Filtered events
 *
 * @example
 * const monthEvents = filterEventsByDateRange(events, '2025-01-01', '2025-01-31');
 */
export const filterEventsByDateRange = (
  events: Event[],
  startDate: string,
  endDate: string
): Event[] => {
  return events.filter((e) => e.date >= startDate && e.date <= endDate);
};

/**
 * Filter events by multiple criteria
 *
 * @param events - Array of events
 * @param criteria - Filter criteria object
 * @returns Filtered events
 *
 * @example
 * const filtered = filterEvents(events, {
 *   eventType: 'install',
 *   customerName: 'ACME',
 *   startDate: '2025-01-01'
 * });
 *
 * @learning: Flexible filtering
 * - Each criterion is optional (using Partial)
 * - Easy to add more criteria later
 * - Cleaner than multiple if-statements
 */
export const filterEvents = (
  events: Event[],
  criteria: {
    eventType?: Event['eventType'];
    customerName?: string;
    startDate?: string;
    endDate?: string;
    search?: string;
  }
): Event[] => {
  return events.filter((event) => {
    // Filter by event type
    if (criteria.eventType && event.eventType !== criteria.eventType) {
      return false;
    }

    // Filter by customer
    if (criteria.customerName && event.customer !== criteria.customerName) {
      return false;
    }

    // Filter by date range
    if (criteria.startDate && event.date < criteria.startDate) {
      return false;
    }
    if (criteria.endDate && event.date > criteria.endDate) {
      return false;
    }

    // Filter by search (matches customer or device ID)
    if (criteria.search) {
      const search = criteria.search.toLowerCase();
      const matchesCustomer = event.customer.toLowerCase().includes(search);
      const matchesDevice = event.deviceId.toLowerCase().includes(search);
      if (!matchesCustomer && !matchesDevice) {
        return false;
      }
    }

    return true;
  });
};

/**
 * Get statistics for a set of events
 *
 * @param events - Array of events
 * @returns Object with counts of each event type
 *
 * @example
 * const stats = getEventStats(events);
 * console.log(stats); // { installs: 45, cancels: 12, replaces: 8, total: 65 }
 *
 * @learning: Data aggregation
 * - Calculate metrics from raw data
 * - Used in KPI cards, charts, summaries
 */
export const getEventStats = (
  events: Event[]
): { installs: number; cancels: number; replaces: number; total: number } => {
  const installs = events.filter((e) => e.eventType === 'install').length;
  const cancels = events.filter((e) => e.eventType === 'cancel').length;
  const replaces = events.filter((e) => e.eventType === 'replace').length;

  return {
    installs,
    cancels,
    replaces,
    total: events.length,
  };
};

/**
 * Group events by customer
 *
 * @param events - Array of events
 * @returns Map of customer name to their events
 *
 * @example
 * const grouped = groupEventsByCustomer(events);
 * const acmeEvents = grouped.get('ACME Pty Ltd');
 *
 * @learning: Data grouping
 * - Common pattern for organizing data
 * - Easy to look up events for a customer
 * - Used before calculating per-customer metrics
 */
export const groupEventsByCustomer = (
  events: Event[]
): Map<string, Event[]> => {
  const grouped = new Map<string, Event[]>();

  events.forEach((event) => {
    if (!grouped.has(event.customer)) {
      grouped.set(event.customer, []);
    }
    grouped.get(event.customer)!.push(event);
  });

  return grouped;
};

/**
 * Group events by date
 *
 * @param events - Array of events
 * @returns Map of date string to events on that date
 *
 * @example
 * const grouped = groupEventsByDate(events);
 * const janEvents = grouped.get('2025-01-03');
 */
export const groupEventsByDate = (
  events: Event[]
): Map<string, Event[]> => {
  const grouped = new Map<string, Event[]>();

  events.forEach((event) => {
    if (!grouped.has(event.date)) {
      grouped.set(event.date, []);
    }
    grouped.get(event.date)!.push(event);
  });

  return grouped;
};

/**
 * Get most recent events
 *
 * @param events - Array of events
 * @param limit - Number of events to return
 * @returns Most recent events (sorted newest first)
 *
 * @example
 * const latest = getRecentEvents(events, 10); // Last 10 events
 */
export const getRecentEvents = (events: Event[], limit: number = 10): Event[] => {
  return [...events].sort((a, b) => b.date.localeCompare(a.date)).slice(0, limit);
};

/**
 * Get unique customers from events
 *
 * @param events - Array of events
 * @returns Sorted array of unique customer names
 *
 * @example
 * const customers = getUniqueCustomers(events);
 * console.log(customers); // ['ACME Pty Ltd', 'BlueWave Health', ...]
 */
export const getUniqueCustomers = (events: Event[]): string[] => {
  const customers = new Set(events.map((e) => e.customer));
  return Array.from(customers).sort();
};

/**
 * Get unique device IDs from events
 *
 * @param events - Array of events
 * @returns Sorted array of unique device IDs
 *
 * @example
 * const devices = getUniqueDevices(events);
 */
export const getUniqueDevices = (events: Event[]): string[] => {
  const devices = new Set(events.map((e) => e.deviceId));
  return Array.from(devices).sort();
};

/**
 * Calculate churn rate for a customer
 *
 * @param events - Events for a specific customer
 * @returns Churn rate (0-100)
 *
 * @example
 * const churn = calculateChurnRate(acmeEvents); // 20 (20% churn)
 *
 * @learning: Business metrics
 * - Churn = cancels / installs
 * - Shows how many customers stop using after starting
 * - Key metric for business health
 */
export const calculateChurnRate = (events: Event[]): number => {
  const installs = events.filter((e) => e.eventType === 'install').length;
  if (installs === 0) return 0;

  const cancels = events.filter((e) => e.eventType === 'cancel').length;
  return Math.round((cancels / installs) * 100);
};

/**
 * Get churn status based on rate
 *
 * @param churnRate - Churn rate percentage (0-100)
 * @returns Status string
 *
 * @example
 * getChurnStatus(15); // 'healthy'
 * getChurnStatus(30); // 'caution'
 * getChurnStatus(50); // 'critical'
 */
export const getChurnStatus = (
  churnRate: number
): 'healthy' | 'caution' | 'critical' => {
  if (churnRate > 40) return 'critical';
  if (churnRate > 20) return 'caution';
  return 'healthy';
};

/**
 * Sort events by date (newest first)
 *
 * @param events - Array of events
 * @returns Sorted events
 *
 * @example
 * const sorted = sortByDateNewest(events);
 */
export const sortByDateNewest = (events: Event[]): Event[] => {
  return [...events].sort((a, b) => b.date.localeCompare(a.date));
};

/**
 * Sort events by date (oldest first)
 *
 * @param events - Array of events
 * @returns Sorted events
 *
 * @example
 * const sorted = sortByDateOldest(events);
 */
export const sortByDateOldest = (events: Event[]): Event[] => {
  return [...events].sort((a, b) => a.date.localeCompare(b.date));
};

/**
 * Sort events by customer name
 *
 * @param events - Array of events
 * @returns Sorted events
 *
 * @example
 * const sorted = sortByCustomer(events);
 */
export const sortByCustomer = (events: Event[]): Event[] => {
  return [...events].sort((a, b) => a.customer.localeCompare(b.customer));
};

/**
 * Get event type emoji/icon
 *
 * @param eventType - Event type
 * @returns Emoji or icon character
 *
 * @example
 * getEventTypeEmoji('install'); // "📘"
 * getEventTypeEmoji('cancel'); // "🔴"
 * getEventTypeEmoji('replace'); // "🟡"
 *
 * @learning: Visual indicators
 * - Quick visual way to identify event type
 * - Used in tables, lists, activity logs
 */
export const getEventTypeEmoji = (eventType: Event['eventType']): string => {
  const emojis: { [key: string]: string } = {
    install: '📘',
    cancel: '🔴',
    replace: '🟡',
  };
  return emojis[eventType] || '◼';
};

/**
 * Get event type label
 *
 * @param eventType - Event type
 * @returns Human-readable label
 *
 * @example
 * getEventTypeLabel('install'); // "Installation"
 * getEventTypeLabel('cancel'); // "Cancellation"
 */
export const getEventTypeLabel = (eventType: Event['eventType']): string => {
  const labels: { [key: string]: string } = {
    install: 'Installation',
    cancel: 'Cancellation',
    replace: 'Replacement',
  };
  return labels[eventType] || eventType;
};
