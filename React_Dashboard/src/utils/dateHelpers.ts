/**
 * Date Helper Utilities
 *
 * Collection of pure functions for common date operations.
 * These are shared utilities used across multiple components.
 *
 * @learning: Utility Functions
 * - Pure functions: same input always produces same output
 * - No side effects (don't modify external state)
 * - Easy to test
 * - Can be reused anywhere in the app
 * - Better than duplicating logic in hooks/components
 *
 * @example
 * import { formatDateDisplay, getDayName, isDateToday } from '../utils/dateHelpers';
 * const display = formatDateDisplay('2025-01-03'); // "Jan 03, 2025"
 */

/**
 * Format date string to display format
 *
 * @param dateString - ISO date string (YYYY-MM-DD)
 * @param format - Output format ('short', 'long', 'full')
 * @returns Formatted date string
 *
 * @example
 * formatDateDisplay('2025-01-03'); // "Jan 03, 2025"
 * formatDateDisplay('2025-01-03', 'long'); // "January 3, 2025"
 * formatDateDisplay('2025-01-03', 'full'); // "Friday, January 3, 2025"
 */
export const formatDateDisplay = (
  dateString: string,
  format: 'short' | 'long' | 'full' = 'short'
): string => {
  const date = new Date(dateString + 'T00:00:00');

  if (format === 'long') {
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  } else if (format === 'full') {
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  }

  // short format: "Jan 03, 2025"
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: '2-digit',
  });
};

/**
 * Get day name for a date
 *
 * @param dateString - ISO date string (YYYY-MM-DD)
 * @param short - Return short name (Mon) or full name (Monday)
 * @returns Day name
 *
 * @example
 * getDayName('2025-01-03'); // "Friday"
 * getDayName('2025-01-03', true); // "Fri"
 */
export const getDayName = (dateString: string, short: boolean = false): string => {
  const date = new Date(dateString + 'T00:00:00');
  return date.toLocaleDateString('en-US', {
    weekday: short ? 'short' : 'long',
  });
};

/**
 * Get month name
 *
 * @param month - Month number (1-12)
 * @param short - Return short name (Jan) or full name (January)
 * @returns Month name
 *
 * @example
 * getMonthName(1); // "January"
 * getMonthName(1, true); // "Jan"
 */
export const getMonthName = (month: number, short: boolean = false): string => {
  const date = new Date(2024, month - 1, 1);
  return date.toLocaleDateString('en-US', {
    month: short ? 'short' : 'long',
  });
};

/**
 * Check if a date is today
 *
 * @param dateString - ISO date string (YYYY-MM-DD)
 * @returns True if date is today
 *
 * @example
 * isDateToday('2025-01-02'); // true (if today is Jan 2, 2025)
 */
export const isDateToday = (dateString: string): boolean => {
  const date = new Date(dateString + 'T00:00:00');
  const today = new Date();
  return (
    date.getFullYear() === today.getFullYear() &&
    date.getMonth() === today.getMonth() &&
    date.getDate() === today.getDate()
  );
};

/**
 * Check if a date is in the past
 *
 * @param dateString - ISO date string (YYYY-MM-DD)
 * @returns True if date is before today
 *
 * @example
 * isDatePast('2024-12-31'); // true
 */
export const isDatePast = (dateString: string): boolean => {
  const date = new Date(dateString + 'T00:00:00');
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return date < today;
};

/**
 * Check if a date is in the future
 *
 * @param dateString - ISO date string (YYYY-MM-DD)
 * @returns True if date is after today
 *
 * @example
 * isDateFuture('2025-01-31'); // true
 */
export const isDateFuture = (dateString: string): boolean => {
  const date = new Date(dateString + 'T00:00:00');
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return date > today;
};

/**
 * Get the start of a month
 *
 * @param year - Year
 * @param month - Month (1-12)
 * @returns ISO date string for first day of month
 *
 * @example
 * getMonthStart(2025, 1); // "2025-01-01"
 */
export const getMonthStart = (year: number, month: number): string => {
  return `${year}-${String(month).padStart(2, '0')}-01`;
};

/**
 * Get the end of a month
 *
 * @param year - Year
 * @param month - Month (1-12)
 * @returns ISO date string for last day of month
 *
 * @example
 * getMonthEnd(2025, 1); // "2025-01-31"
 */
export const getMonthEnd = (year: number, month: number): string => {
  const lastDay = new Date(year, month, 0).getDate();
  return `${year}-${String(month).padStart(2, '0')}-${String(lastDay).padStart(2, '0')}`;
};

/**
 * Get difference between two dates in days
 *
 * @param from - ISO date string (YYYY-MM-DD)
 * @param to - ISO date string (YYYY-MM-DD)
 * @returns Number of days between dates (positive if to > from)
 *
 * @example
 * daysDifference('2025-01-01', '2025-01-08'); // 7
 */
export const daysDifference = (from: string, to: string): number => {
  const fromDate = new Date(from + 'T00:00:00');
  const toDate = new Date(to + 'T00:00:00');
  const diffTime = toDate.getTime() - fromDate.getTime();
  return Math.floor(diffTime / (1000 * 60 * 60 * 24));
};

/**
 * Add days to a date
 *
 * @param dateString - ISO date string (YYYY-MM-DD)
 * @param days - Number of days to add (can be negative)
 * @returns New ISO date string
 *
 * @example
 * addDays('2025-01-01', 7); // "2025-01-08"
 * addDays('2025-01-08', -7); // "2025-01-01"
 */
export const addDays = (dateString: string, days: number): string => {
  const date = new Date(dateString + 'T00:00:00');
  date.setDate(date.getDate() + days);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

/**
 * Get current date as ISO string
 *
 * @returns ISO date string for today
 *
 * @example
 * getTodayISO(); // "2025-01-02"
 */
export const getTodayISO = (): string => {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const day = String(today.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

/**
 * Check if year is a leap year
 *
 * @param year - Year to check
 * @returns True if leap year
 *
 * @example
 * isLeapYear(2024); // true
 * isLeapYear(2025); // false
 */
export const isLeapYear = (year: number): boolean => {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
};

/**
 * Get days in month
 *
 * @param year - Year
 * @param month - Month (1-12)
 * @returns Number of days in month
 *
 * @example
 * getDaysInMonth(2025, 2); // 28 (Feb 2025)
 * getDaysInMonth(2024, 2); // 29 (Feb 2024, leap year)
 */
export const getDaysInMonth = (year: number, month: number): number => {
  return new Date(year, month, 0).getDate();
};

/**
 * Convert milliseconds to readable time
 *
 * @param ms - Milliseconds
 * @returns Readable time string
 *
 * @example
 * formatMilliseconds(5000); // "5s"
 * formatMilliseconds(120000); // "2m"
 * formatMilliseconds(3600000); // "1h"
 */
export const formatMilliseconds = (ms: number): string => {
  const seconds = Math.floor(ms / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  if (days > 0) return `${days}d`;
  if (hours > 0) return `${hours}h`;
  if (minutes > 0) return `${minutes}m`;
  return `${seconds}s`;
};
