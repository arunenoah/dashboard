/**
 * Custom Hook: usePeriod
 *
 * This hook handles all period and date calculations for the dashboard.
 * It provides utilities for working with months, weeks, years, and date ranges.
 *
 * @learning: Utility Hooks
 * - This hook extracts "computational logic" (calculations, not data)
 * - Useful for date/time operations which are complex and error-prone
 * - Can be reused across multiple components
 * - Easy to unit test (pure functions)
 *
 * @example
 * const { getMonthName, getWeekNumber, getDaysInMonth } = usePeriod();
 * const monthName = getMonthName(1); // "January"
 * const week = getWeekNumber(new Date()); // ISO week number
 */

import { useMemo } from 'react';

/**
 * Hook for period and date calculations
 *
 * @returns Object containing utility functions for date/period calculations
 *
 * @learning: Why use useMemo?
 * - Functions returned are constant (never recreated)
 * - Prevents unnecessary re-renders of components using this hook
 * - If hook deps never change, memoization provides benefit
 */
export const usePeriod = () => {
  /**
   * Array of month names for easy lookup
   *
   * @learning: Static data
   * - Constants inside hooks are only created once
   * - Using const prevents re-creation on every render
   */
  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December',
  ];

  /**
   * Get the name of a month by number
   *
   * @param month - Month number (1-12)
   * @returns Month name (e.g., "January")
   *
   * @example
   * getMonthName(1); // "January"
   * getMonthName(12); // "December"
   *
   * @learning: Input validation
   * - We should validate inputs to prevent unexpected behavior
   * - Array access with invalid index returns undefined
   */
  const getMonthName = (month: number): string => {
    if (month < 1 || month > 12) {
      console.warn(`Invalid month: ${month}. Expected 1-12.`);
      return '';
    }
    return monthNames[month - 1];
  };

  /**
   * Get the number of days in a month
   *
   * @param year - The year
   * @param month - The month (1-12)
   * @returns Number of days in that month
   *
   * @example
   * getDaysInMonth(2025, 2); // 28 (February 2025)
   * getDaysInMonth(2024, 2); // 29 (leap year)
   *
   * @learning: Leap year calculation
   * - JavaScript Date constructor is clever:
   * - Date(2024, 2, 0) gives last day of February
   * - getDate() on that gives number of days
   * - This works for any month
   */
  const getDaysInMonth = (year: number, month: number): number => {
    if (month < 1 || month > 12) {
      console.warn(`Invalid month: ${month}`);
      return 0;
    }
    return new Date(year, month, 0).getDate();
  };

  /**
   * Get ISO week number for a given date
   *
   * @param date - The date to get week number for
   * @returns ISO week number (1-53)
   *
   * @example
   * getWeekNumber(new Date('2025-01-06')); // 2 (week 2 of 2025)
   *
   * @learning: ISO 8601 weeks
   * - Week starts on Monday
   * - Week 1 contains the first Thursday
   * - This is the international standard for week numbering
   * - Algorithm: calculate days from Jan 1 to Thursday of that week
   */
  const getWeekNumber = (date: Date): number => {
    const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
    const dayNum = d.getUTCDay() || 7;
    d.setUTCDate(d.getUTCDate() + 4 - dayNum);
    const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
    const timeDiff = d.getTime() - yearStart.getTime();
    return Math.floor(timeDiff / (24 * 60 * 60 * 1000 / 7)) + 1;
  };

  /**
   * Get the start date of a week (Monday)
   *
   * @param year - The year
   * @param week - The week number (1-53)
   * @returns Date object for Monday of that week
   *
   * @example
   * getWeekStart(2025, 1); // Monday of week 1
   *
   * @learning: Week calculation
   * - ISO weeks start on Monday (day 1)
   * - This function reverses the getWeekNumber logic
   * - Used for filtering events by week
   */
  const getWeekStart = (year: number, week: number): Date => {
    const simple = new Date(year, 0, 1 + (week - 1) * 7);
    const dow = simple.getDay();
    const ISOweekStart = simple;
    if (dow <= 4) {
      ISOweekStart.setDate(simple.getDate() - simple.getDay() + 1);
    } else {
      ISOweekStart.setDate(simple.getDate() + 8 - simple.getDay());
    }
    return ISOweekStart;
  };

  /**
   * Get the end date of a week (Sunday)
   *
   * @param year - The year
   * @param week - The week number (1-53)
   * @returns Date object for Sunday of that week
   *
   * @example
   * getWeekEnd(2025, 1); // Sunday of week 1
   */
  const getWeekEnd = (year: number, week: number): Date => {
    const start = getWeekStart(year, week);
    const end = new Date(start);
    end.setDate(end.getDate() + 6);
    return end;
  };

  /**
   * Format a date to ISO string (YYYY-MM-DD)
   *
   * @param date - The date to format
   * @returns ISO date string
   *
   * @example
   * formatDate(new Date()); // "2025-01-02"
   *
   * @learning: Date formatting
   * - ISO format is standard and sortable
   * - JavaScript toISOString() includes time
   * - We need just the date part (YYYY-MM-DD)
   */
  const formatDate = (date: Date): string => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  /**
   * Parse a date string to Date object
   *
   * @param dateString - ISO date string (YYYY-MM-DD)
   * @returns Date object
   *
   * @example
   * parseDate('2025-01-02'); // Date object
   *
   * @learning: Date parsing
   * - JavaScript new Date() is quirky with string parsing
   * - "2025-01-02" is parsed in UTC
   * - Always specify format explicitly when parsing
   */
  const parseDate = (dateString: string): Date => {
    return new Date(dateString + 'T00:00:00');
  };

  /**
   * Get the period key for a date (useful for grouping)
   *
   * @param date - The date
   * @param viewType - 'month' or 'week' or 'year'
   * @returns Period key (e.g., "2025-01" for month, "2025-W02" for week)
   *
   * @example
   * getPeriodKey(new Date('2025-01-15'), 'month'); // "2025-01"
   * getPeriodKey(new Date('2025-01-15'), 'week'); // "2025-W03"
   *
   * @learning: Period keying
   * - Useful for grouping events into buckets
   * - Used in aggregateByMonth and similar functions
   */
  const getPeriodKey = (date: Date, viewType: 'month' | 'week' | 'year'): string => {
    if (viewType === 'month') {
      const month = String(date.getMonth() + 1).padStart(2, '0');
      return `${date.getFullYear()}-${month}`;
    } else if (viewType === 'week') {
      const week = String(getWeekNumber(date)).padStart(2, '0');
      return `${date.getFullYear()}-W${week}`;
    } else {
      return String(date.getFullYear());
    }
  };

  /**
   * Check if a date is within a range
   *
   * @param date - The date to check
   * @param from - Start of range (ISO string)
   * @param to - End of range (ISO string)
   * @returns True if date is within range
   *
   * @example
   * isDateInRange('2025-01-15', '2025-01-01', '2025-01-31'); // true
   *
   * @learning: Date comparison
   * - ISO strings can be compared directly as strings (they sort correctly)
   * - This makes date range checking simple
   */
  const isDateInRange = (date: string, from: string | null, to: string | null): boolean => {
    if (!from && !to) return true;
    if (from && date < from) return false;
    if (to && date > to) return false;
    return true;
  };

  /**
   * Get the quarter of a year
   *
   * @param month - Month number (1-12)
   * @returns Quarter number (1-4)
   *
   * @example
   * getQuarter(1); // Q1
   * getQuarter(6); // Q2
   * getQuarter(10); // Q4
   *
   * @learning: Quarter calculation
   * - Q1: Jan-Mar (months 1-3)
   * - Q2: Apr-Jun (months 4-6)
   * - Q3: Jul-Sep (months 7-9)
   * - Q4: Oct-Dec (months 10-12)
   */
  const getQuarter = (month: number): number => {
    if (month < 1 || month > 12) return 0;
    return Math.ceil(month / 3);
  };

  /**
   * Get month number from month name
   *
   * @param name - Month name (case-insensitive)
   * @returns Month number (1-12) or 0 if invalid
   *
   * @example
   * getMonthNumber('January'); // 1
   * getMonthNumber('december'); // 12
   */
  const getMonthNumber = (name: string): number => {
    const index = monthNames.findIndex((m) => m.toLowerCase() === name.toLowerCase());
    return index === -1 ? 0 : index + 1;
  };

  return useMemo(
    () => ({
      getMonthName,
      getDaysInMonth,
      getWeekNumber,
      getWeekStart,
      getWeekEnd,
      formatDate,
      parseDate,
      getPeriodKey,
      isDateInRange,
      getQuarter,
      getMonthNumber,
    }),
    []
  );
};
