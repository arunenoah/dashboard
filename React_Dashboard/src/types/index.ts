/**
 * Central type definitions for the Provisioning Dashboard
 *
 * This file contains all TypeScript interfaces and types used across the application.
 * Keeping types centralized makes it easier to maintain and understand the data flow.
 *
 * @learning: What are TypeScript interfaces?
 * Interfaces define the shape of objects. They're contracts that say:
 * "Any object matching this interface must have these properties with these types."
 */

/**
 * Represents a single provisioning event
 *
 * @example
 * const event: Event = {
 *   date: "2025-01-03",
 *   customer: "ACME Pty Ltd",
 *   eventType: "install",
 *   deviceId: "DV-10012",
 *   notes: "New site onboarding"
 * };
 */
export interface Event {
  date: string;
  customer: string;
  eventType: 'install' | 'cancel' | 'replace';
  deviceId: string;
  notes: string;
}

/**
 * Represents aggregated event data for a time period
 * Used for displaying monthly/weekly trends
 */
export interface PeriodData {
  period: string; // e.g., "2025-01", "2025-W01"
  installs: number;
  cancels: number;
  replaces: number;
  total: number;
}

/**
 * Dashboard state that tracks user selections and filters
 *
 * @learning: This is the shape of our app state.
 * It tracks what the user has selected/filtered.
 */
export interface DashboardState {
  year: number;
  view: 'year' | 'month' | 'week';
  selectedPeriod: string | null;
  selectedEventType: 'all' | 'install' | 'cancel' | 'replace';
  search: string;
  dateFrom: string | null;
  dateTo: string | null;
  currentPage: number;
  pageSize: number;
}

/**
 * KPI (Key Performance Indicator) data for the top dashboard cards
 *
 * @learning: KPIs are important metrics that executives look at first.
 * We calculate these from raw event data.
 */
export interface KPIData {
  thisMonthInstalls: number;
  thisMonthCancels: number;
  thisMonthReplaces: number;
  ytdNetChange: number;
  ytdTotalEvents: number;
  selectedPeriodTotal: number;
  selectedPeriodUniqueCustomers: number;
}

/**
 * Customer metrics including segment tier
 * Used for the customer segmentation widget
 */
export interface CustomerMetrics {
  name: string;
  installs: number;
  cancels: number;
  replaces: number;
  churnRate: number;
  healthStatus: 'healthy' | 'caution' | 'critical';
}

/**
 * Customer segment with tier classification
 */
export interface CustomerSegment {
  tier: 'platinum' | 'gold' | 'silver';
  customers: string[];
  count: number;
}

/**
 * Churn analysis for a customer
 * Used in the at-risk customers widget
 */
export interface ChurnAnalysis {
  customer: string;
  churnScore: number; // 0-100
  riskLevel: 'low' | 'medium' | 'high' | 'critical';
  installs: number;
  cancels: number;
  replaces: number;
  qualityScore: number;
}

/**
 * Device performance metrics
 * Used to track problematic devices
 */
export interface DeviceMetrics {
  deviceId: string;
  reliability: number; // 0-100
  installs: number;
  cancels: number;
  replaces: number;
  status: 'good' | 'fair' | 'poor';
}

/**
 * Month-over-month growth data
 */
export interface MoMGrowth {
  month: string;
  previousCount: number;
  currentCount: number;
  growth: number;
  growthPercent: number;
}

/**
 * Health metrics for compliance dashboard
 */
export interface HealthMetric {
  name: string;
  value: string | number;
  status: string;
  details: string;
  icon: string;
}

/**
 * Risk alert in the alerts widget
 */
export interface RiskAlert {
  id: string;
  type: 'churn' | 'quality' | 'risk' | 'growth';
  customer: string;
  message: string;
  icon: string;
  severity: 'low' | 'medium' | 'high';
}

/**
 * Modal state for dialog management
 */
export interface ModalState {
  isOpen: boolean;
  title: string;
  content: React.ReactNode;
  type: 'detail' | 'confirmation' | 'info';
}

/**
 * Props for common Card component
 */
export interface CardProps {
  title?: string;
  children: React.ReactNode;
  onClick?: () => void;
  style?: React.CSSProperties;
  className?: string;
}

/**
 * Props for Modal component
 */
export interface ModalProps {
  isOpen: boolean;
  title: string;
  children: React.ReactNode;
  onClose: () => void;
  size?: 'small' | 'medium' | 'large';
}

/**
 * Props for Badge component
 */
export interface BadgeProps {
  children: React.ReactNode;
  variant?: 'primary' | 'success' | 'danger' | 'warning' | 'info';
  size?: 'small' | 'medium' | 'large';
}

/**
 * Comparison data between two periods
 */
export interface PeriodComparison {
  metric: string;
  previous: number;
  current: number;
  change: number;
  changePercent: number;
  isIncrease: boolean;
}

/**
 * Filter options for events
 */
export interface FilterOptions {
  year?: number;
  view?: 'year' | 'month' | 'week';
  eventType?: 'all' | 'install' | 'cancel' | 'replace';
  search?: string;
  dateFrom?: string;
  dateTo?: string;
}

/**
 * Pagination metadata
 */
export interface PaginationMeta {
  currentPage: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

/**
 * API response format (for future use with backend)
 */
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  error?: string;
  timestamp: string;
}
