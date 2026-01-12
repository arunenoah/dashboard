/**
 * Central export file for all custom hooks
 *
 * This file re-exports all custom hooks, making imports cleaner in components.
 *
 * @learning: Barrel exports
 * - Instead of: import { useEvents } from '../hooks/useEvents'
 * - We can write: import { useEvents } from '../hooks'
 * - Makes imports shorter and easier to refactor
 * - Standard pattern in modern React projects
 *
 * @example
 * import { useEvents, useDashboardState, usePeriod, useCharts } from '../hooks';
 */

export { useEvents } from './useEvents';
export { useDashboardState } from './useDashboardState';
export { usePeriod } from './usePeriod';
export { useCharts } from './useCharts';
