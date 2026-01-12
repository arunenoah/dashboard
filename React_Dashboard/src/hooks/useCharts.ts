/**
 * Custom Hook: useCharts
 *
 * This hook provides chart configuration and data transformation utilities.
 * It handles all the logic needed to prepare data for visualizations.
 *
 * @learning: Data Transformation Hook
 * - Separates data transformation logic from presentation logic
 * - Makes components cleaner (they just render what the hook provides)
 * - Easier to test and reuse chart logic
 * - Makes it easy to swap chart libraries (hook stays the same)
 *
 * @example
 * const { getChartConfig, getLineChartData } = useCharts();
 * const config = getChartConfig('monthly-trend');
 * const data = getLineChartData(events);
 */

import { useMemo, useCallback } from 'react';
import { Event, PeriodData } from '../types';

/**
 * Theme colors for charts
 *
 * @learning: Centralized color scheme
 * - All charts use the same colors
 * - Easy to maintain consistent look
 * - Can be replaced with theme variables later
 */
const CHART_COLORS = {
  install: '#3ddc97', // Green - positive action
  cancel: '#ff6b6b', // Red - negative action
  replace: '#ffd93d', // Yellow - neutral/replacement action
  primary: '#4c6ef5', // Blue - primary metric
  secondary: '#748ffc', // Light blue - secondary metric
  neutral: '#868e96', // Gray - neutral
};

/**
 * Hook for chart configurations and data transformation
 *
 * @returns Object containing chart utility functions
 */
export const useCharts = () => {
  /**
   * Get Chart.js configuration for different chart types
   *
   * @param chartType - Type of chart to configure
   * @returns Chart.js config object
   *
   * @example
   * const config = getChartConfig('monthly-trend');
   * // Returns Chart.js line chart config
   *
   * @learning: Why extract chart configs?
   * - Configs are verbose and complex
   * - Centralizing them keeps components clean
   * - Easy to maintain consistent styling
   * - Can be updated globally for all charts
   */
  const getChartConfig = useCallback(
    (chartType: string) => {
      const baseConfig = {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
          legend: {
            display: true,
            position: 'top' as const,
            labels: {
              color: '#e8eefc',
              font: { size: 12 },
              padding: 15,
            },
          },
          tooltip: {
            backgroundColor: 'rgba(0, 0, 0, 0.8)',
            titleColor: '#e8eefc',
            bodyColor: '#e8eefc',
            borderColor: '#4c6ef5',
            borderWidth: 1,
            padding: 10,
            displayColors: true,
          },
        },
        scales: {
          x: {
            ticks: { color: '#868e96', font: { size: 11 } },
            grid: { color: 'rgba(255, 255, 255, 0.05)' },
          },
          y: {
            ticks: { color: '#868e96', font: { size: 11 } },
            grid: { color: 'rgba(255, 255, 255, 0.05)' },
          },
        },
      };

      switch (chartType) {
        case 'monthly-trend':
          return {
            ...baseConfig,
            type: 'line',
            options: {
              ...baseConfig,
              plugins: {
                ...baseConfig.plugins,
                title: {
                  display: true,
                  text: 'Monthly Trend',
                  color: '#e8eefc',
                },
              },
            },
          };

        case 'event-breakdown':
          return {
            ...baseConfig,
            type: 'doughnut',
            options: {
              ...baseConfig,
              plugins: {
                ...baseConfig.plugins,
                legend: {
                  ...baseConfig.plugins.legend,
                  position: 'bottom' as const,
                },
              },
            },
          };

        case 'customer-segment':
          return {
            ...baseConfig,
            type: 'bar',
            options: {
              ...baseConfig,
              indexAxis: 'y' as const,
              plugins: {
                ...baseConfig.plugins,
                title: {
                  display: true,
                  text: 'Customer Segments',
                  color: '#e8eefc',
                },
              },
            },
          };

        default:
          return { ...baseConfig, type: 'line' };
      }
    },
    []
  );

  /**
   * Prepare data for a line chart showing monthly trends
   *
   * @param periodData - Array of aggregated monthly data
   * @returns Chart.js dataset object
   *
   * @example
   * const data = getLineChartData(monthlyData);
   * // Returns: { labels: [...], datasets: [...] }
   *
   * @learning: Chart.js data format
   * - labels: X-axis labels
   * - datasets: Array of data series
   * - Each dataset has data, borderColor, backgroundColor, etc.
   */
  const getLineChartData = useCallback((periodData: PeriodData[]) => {
    return {
      labels: periodData.map((p) => p.period),
      datasets: [
        {
          label: 'Installs',
          data: periodData.map((p) => p.installs),
          borderColor: CHART_COLORS.install,
          backgroundColor: 'rgba(61, 220, 151, 0.1)',
          tension: 0.4,
          fill: true,
        },
        {
          label: 'Cancels',
          data: periodData.map((p) => p.cancels),
          borderColor: CHART_COLORS.cancel,
          backgroundColor: 'rgba(255, 107, 107, 0.1)',
          tension: 0.4,
          fill: true,
        },
        {
          label: 'Replaces',
          data: periodData.map((p) => p.replaces),
          borderColor: CHART_COLORS.replace,
          backgroundColor: 'rgba(255, 217, 61, 0.1)',
          tension: 0.4,
          fill: true,
        },
      ],
    };
  }, []);

  /**
   * Prepare data for a doughnut chart showing event type breakdown
   *
   * @param events - Array of all events
   * @returns Chart.js dataset object
   *
   * @example
   * const data = getDoughnutChartData(events);
   */
  const getDoughnutChartData = useCallback((events: Event[]) => {
    const installs = events.filter((e) => e.eventType === 'install').length;
    const cancels = events.filter((e) => e.eventType === 'cancel').length;
    const replaces = events.filter((e) => e.eventType === 'replace').length;

    return {
      labels: ['Installs', 'Cancels', 'Replaces'],
      datasets: [
        {
          data: [installs, cancels, replaces],
          backgroundColor: [
            CHART_COLORS.install,
            CHART_COLORS.cancel,
            CHART_COLORS.replace,
          ],
          borderColor: '#101a2e',
          borderWidth: 2,
        },
      ],
    };
  }, []);

  /**
   * Prepare data for a bar chart showing customer segments
   *
   * @param customerMetrics - Array of customer metrics
   * @returns Chart.js dataset object
   *
   * @example
   * const data = getBarChartData(customerMetrics);
   */
  const getBarChartData = useCallback((customerMetrics: any[]) => {
    return {
      labels: customerMetrics.map((c) => c.name),
      datasets: [
        {
          label: 'Installs',
          data: customerMetrics.map((c) => c.installs),
          backgroundColor: CHART_COLORS.install,
        },
        {
          label: 'Cancels',
          data: customerMetrics.map((c) => c.cancels),
          backgroundColor: CHART_COLORS.cancel,
        },
      ],
    };
  }, []);

  /**
   * Get color for an event type
   *
   * @param eventType - 'install', 'cancel', or 'replace'
   * @returns Hex color code
   *
   * @example
   * const color = getEventTypeColor('install'); // '#3ddc97'
   */
  const getEventTypeColor = useCallback((eventType: string): string => {
    return (
      CHART_COLORS[eventType as keyof typeof CHART_COLORS] || CHART_COLORS.neutral
    );
  }, []);

  /**
   * Get status color (for KPI cards, widgets, etc)
   *
   * @param status - 'healthy', 'caution', 'critical', 'good', 'fair', 'poor', etc.
   * @returns Hex color code
   *
   * @example
   * const color = getStatusColor('healthy'); // Green
   * const color = getStatusColor('critical'); // Red
   *
   * @learning: Status-based coloring
   * - Different statuses get different colors
   * - Makes it easy to spot problems at a glance
   * - Used in KPI cards, health metrics, risk levels
   */
  const getStatusColor = useCallback(
    (status: string): string => {
      const statusColors: { [key: string]: string } = {
        healthy: '#3ddc97',
        good: '#3ddc97',
        low: '#3ddc97',
        caution: '#ffd93d',
        fair: '#ffd93d',
        medium: '#ffd93d',
        critical: '#ff6b6b',
        poor: '#ff6b6b',
        high: '#ff6b6b',
      };
      return statusColors[status] || CHART_COLORS.neutral;
    },
    []
  );

  /**
   * Format a number as currency
   *
   * @param value - The number to format
   * @param currency - Currency code (default 'USD')
   * @returns Formatted currency string
   *
   * @example
   * formatCurrency(1000); // "$1,000.00"
   *
   * @learning: Number formatting
   * - Intl.NumberFormat handles locale-specific formatting
   * - Different countries format currency differently
   * - This is more flexible than simple string manipulation
   */
  const formatCurrency = useCallback((value: number, currency: string = 'USD'): string => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency,
      minimumFractionDigits: 0,
    }).format(value);
  }, []);

  /**
   * Format a number with thousand separators
   *
   * @param value - The number to format
   * @returns Formatted number string
   *
   * @example
   * formatNumber(1000); // "1,000"
   */
  const formatNumber = useCallback((value: number): string => {
    return new Intl.NumberFormat('en-US').format(value);
  }, []);

  /**
   * Format a number as a percentage
   *
   * @param value - The number (0-100 or 0-1)
   * @param decimals - Number of decimal places
   * @returns Formatted percentage string
   *
   * @example
   * formatPercent(25); // "25%"
   * formatPercent(0.25); // "25%"
   */
  const formatPercent = useCallback((value: number, decimals: number = 0): string => {
    // If value is between 0-1, multiply by 100
    const val = value <= 1 ? value * 100 : value;
    return `${val.toFixed(decimals)}%`;
  }, []);

  /**
   * Get a gradient for background styling
   *
   * @param type - 'primary', 'success', 'danger', 'warning'
   * @returns CSS gradient string
   *
   * @example
   * const gradient = getGradient('primary');
   * // Used in style: { background: gradient }
   */
  const getGradient = useCallback((type: string): string => {
    const gradients: { [key: string]: string } = {
      primary: 'linear-gradient(135deg, #4c6ef5 0%, #748ffc 100%)',
      success: 'linear-gradient(135deg, #3ddc97 0%, #2fb878 100%)',
      danger: 'linear-gradient(135deg, #ff6b6b 0%, #ff4757 100%)',
      warning: 'linear-gradient(135deg, #ffd93d 0%, #ffc107 100%)',
      neutral: 'linear-gradient(135deg, #868e96 0%, #495057 100%)',
    };
    return gradients[type] || gradients.neutral;
  }, []);

  return useMemo(
    () => ({
      getChartConfig,
      getLineChartData,
      getDoughnutChartData,
      getBarChartData,
      getEventTypeColor,
      getStatusColor,
      formatCurrency,
      formatNumber,
      formatPercent,
      getGradient,
      CHART_COLORS,
    }),
    [
      getChartConfig,
      getLineChartData,
      getDoughnutChartData,
      getBarChartData,
      getEventTypeColor,
      getStatusColor,
      formatCurrency,
      formatNumber,
      formatPercent,
      getGradient,
    ]
  );
};
