/**
 * Mock Data for Provisioning Dashboard
 *
 * This file contains all sample/mock data used for demonstration.
 *
 * @learning: Why use mock data?
 * - Allows development without a backend
 * - Provides consistent test data
 * - Easy to modify for testing different scenarios
 *
 * In a real application, this data would come from an API.
 * See: hooks/useEvents.ts for how to replace this with API calls
 */

import { Event } from '../types';

/**
 * Complete list of provisioning events
 * 140+ events with varied customers and event types
 *
 * In a production app, this would be fetched from an API:
 * fetch('/api/events').then(res => res.json())
 */
export const MOCK_EVENTS: Event[] = [
  // PLATINUM TIER CUSTOMERS (5+ installs)
  // ACME Pty Ltd (10 installs, 2 cancels, 2 replaces)
  { date: '2025-01-03', customer: 'ACME Pty Ltd', eventType: 'install', deviceId: 'DV-10012', notes: 'New site onboarding' },
  { date: '2025-01-15', customer: 'ACME Pty Ltd', eventType: 'install', deviceId: 'DV-10015', notes: 'Production facility' },
  { date: '2025-02-02', customer: 'ACME Pty Ltd', eventType: 'install', deviceId: 'DV-10088', notes: 'Additional device' },
  { date: '2025-03-25', customer: 'ACME Pty Ltd', eventType: 'install', deviceId: 'DV-10205', notes: 'Regional expansion' },
  { date: '2025-04-03', customer: 'ACME Pty Ltd', eventType: 'cancel', deviceId: 'DV-10012', notes: 'Contract downgrade' },
  { date: '2025-06-25', customer: 'ACME Pty Ltd', eventType: 'replace', deviceId: 'DV-10015', notes: 'Storage upgrade' },
  { date: '2025-08-01', customer: 'ACME Pty Ltd', eventType: 'install', deviceId: 'DV-10340', notes: 'New region rollout' },
  { date: '2025-10-18', customer: 'ACME Pty Ltd', eventType: 'replace', deviceId: 'DV-10340', notes: 'Overheating fix' },
  { date: '2025-12-02', customer: 'ACME Pty Ltd', eventType: 'install', deviceId: 'DV-10341', notes: 'Q4 rollout' },
  { date: '2026-01-02', customer: 'ACME Pty Ltd', eventType: 'install', deviceId: 'DV-20001', notes: 'New year expansion' },

  // BlueWave Health (11 installs, 2 cancels, 2 replaces)
  { date: '2025-01-04', customer: 'BlueWave Health', eventType: 'install', deviceId: 'DV-10013', notes: 'Clinic #1' },
  { date: '2025-01-25', customer: 'BlueWave Health', eventType: 'replace', deviceId: 'DV-09998', notes: 'Firmware upgrade' },
  { date: '2025-03-01', customer: 'BlueWave Health', eventType: 'install', deviceId: 'DV-10200', notes: 'Emergency center' },
  { date: '2025-03-05', customer: 'BlueWave Health', eventType: 'replace', deviceId: 'DV-10013', notes: 'Battery issue' },
  { date: '2025-05-05', customer: 'BlueWave Health', eventType: 'cancel', deviceId: 'DV-10200', notes: 'Clinic consolidation' },
  { date: '2025-05-15', customer: 'BlueWave Health', eventType: 'install', deviceId: 'DV-10210', notes: 'Clinic #2' },
  { date: '2025-07-28', customer: 'BlueWave Health', eventType: 'install', deviceId: 'DV-10314', notes: 'Mobile unit' },
  { date: '2025-10-11', customer: 'BlueWave Health', eventType: 'install', deviceId: 'DV-10410', notes: 'Mobile clinic' },
  { date: '2025-11-11', customer: 'BlueWave Health', eventType: 'install', deviceId: 'DV-10411', notes: 'Clinic #4' },
  { date: '2025-12-15', customer: 'BlueWave Health', eventType: 'install', deviceId: 'DV-10412', notes: 'Clinic #5' },
  { date: '2026-01-05', customer: 'BlueWave Health', eventType: 'install', deviceId: 'DV-20002', notes: 'Q1 expansion' },

  // Harbor Retail (9 installs, 4 cancels, 4 replaces - HIGH CHURN)
  { date: '2025-01-10', customer: 'Harbor Retail', eventType: 'replace', deviceId: 'DV-09321', notes: 'Device swap (screen issue)' },
  { date: '2025-02-11', customer: 'Harbor Retail', eventType: 'cancel', deviceId: 'DV-09001', notes: 'Branch closure' },
  { date: '2025-03-08', customer: 'Harbor Retail', eventType: 'install', deviceId: 'DV-10202', notes: 'New location' },
  { date: '2025-04-15', customer: 'Harbor Retail', eventType: 'install', deviceId: 'DV-10300', notes: 'Regional hub' },
  { date: '2025-05-01', customer: 'Harbor Retail', eventType: 'install', deviceId: 'DV-10301', notes: 'New pop-up store' },
  { date: '2025-07-12', customer: 'Harbor Retail', eventType: 'replace', deviceId: 'DV-10300', notes: 'Antenna repair' },
  { date: '2025-09-05', customer: 'Harbor Retail', eventType: 'install', deviceId: 'DV-10400', notes: 'Mall expansion' },
  { date: '2025-09-21', customer: 'Harbor Retail', eventType: 'replace', deviceId: 'DV-10200', notes: 'Device swap' },
  { date: '2025-09-28', customer: 'Harbor Retail', eventType: 'cancel', deviceId: 'DV-10301', notes: 'Store review' },
  { date: '2025-11-19', customer: 'Harbor Retail', eventType: 'cancel', deviceId: 'DV-10400', notes: 'Store closure' },
  { date: '2025-12-28', customer: 'Harbor Retail', eventType: 'replace', deviceId: 'DV-10301', notes: 'Pre-year upgrade' },
  { date: '2026-01-02', customer: 'Harbor Retail', eventType: 'cancel', deviceId: 'DV-10202', notes: 'Budget cut' },

  // Nova Rentals (8 installs, 4 cancels, 1 replace - HIGH CHURN)
  { date: '2025-02-14', customer: 'Nova Rentals', eventType: 'install', deviceId: 'DV-10095', notes: 'Fleet expansion' },
  { date: '2025-03-12', customer: 'Nova Rentals', eventType: 'install', deviceId: 'DV-10120', notes: 'First device' },
  { date: '2025-03-18', customer: 'Nova Rentals', eventType: 'install', deviceId: 'DV-10121', notes: 'Second device' },
  { date: '2025-04-20', customer: 'Nova Rentals', eventType: 'cancel', deviceId: 'DV-10095', notes: 'Reorganization' },
  { date: '2025-06-02', customer: 'Nova Rentals', eventType: 'cancel', deviceId: 'DV-10120', notes: 'Moved provider' },
  { date: '2025-08-08', customer: 'Nova Rentals', eventType: 'install', deviceId: 'DV-10315', notes: 'Vehicle tracking' },
  { date: '2025-10-25', customer: 'Nova Rentals', eventType: 'install', deviceId: 'DV-10320', notes: 'Additional fleet' },
  { date: '2025-11-15', customer: 'Nova Rentals', eventType: 'cancel', deviceId: 'DV-10315', notes: 'Contract end' },
  { date: '2025-12-08', customer: 'Nova Rentals', eventType: 'install', deviceId: 'DV-10323', notes: 'Year-end addition' },

  // GOLD TIER CUSTOMERS (3-4 installs)
  // GreenField Logistics (5 installs, 1 cancel, 3 replaces)
  { date: '2025-02-07', customer: 'GreenField Logistics', eventType: 'install', deviceId: 'DV-10090', notes: 'Warehouse setup' },
  { date: '2025-03-22', customer: 'GreenField Logistics', eventType: 'replace', deviceId: 'DV-10090', notes: 'Network issue' },
  { date: '2025-04-09', customer: 'GreenField Logistics', eventType: 'replace', deviceId: 'DV-10090', notes: 'RMA replacement' },
  { date: '2025-07-19', customer: 'GreenField Logistics', eventType: 'install', deviceId: 'DV-10313', notes: 'New facility' },
  { date: '2025-09-28', customer: 'GreenField Logistics', eventType: 'replace', deviceId: 'DV-10313', notes: 'Power module' },
  { date: '2025-10-04', customer: 'GreenField Logistics', eventType: 'cancel', deviceId: 'DV-10090', notes: 'Service consolidation' },
  { date: '2025-12-22', customer: 'GreenField Logistics', eventType: 'install', deviceId: 'DV-10324', notes: 'Distribution center' },

  // Quantum Labs (5 installs, 0 cancels, 2 replaces)
  { date: '2025-01-20', customer: 'Quantum Labs', eventType: 'install', deviceId: 'DV-10016', notes: 'Research center' },
  { date: '2025-02-28', customer: 'Quantum Labs', eventType: 'replace', deviceId: 'DV-10016', notes: 'Calibration' },
  { date: '2025-06-18', customer: 'Quantum Labs', eventType: 'install', deviceId: 'DV-10312', notes: 'Division B' },
  { date: '2025-08-22', customer: 'Quantum Labs', eventType: 'replace', deviceId: 'DV-10312', notes: 'Memory issue' },
  { date: '2025-11-08', customer: 'Quantum Labs', eventType: 'install', deviceId: 'DV-10322', notes: 'Lab C setup' },
  { date: '2026-01-10', customer: 'Quantum Labs', eventType: 'install', deviceId: 'DV-20003', notes: 'Lab D expansion' },

  // Cedar Finance (4 installs, 0 cancels, 2 replaces)
  { date: '2025-02-22', customer: 'Cedar Finance', eventType: 'install', deviceId: 'DV-10100', notes: 'Headquarters office' },
  { date: '2025-06-09', customer: 'Cedar Finance', eventType: 'install', deviceId: 'DV-10290', notes: 'New customer' },
  { date: '2025-07-07', customer: 'Cedar Finance', eventType: 'replace', deviceId: 'DV-10290', notes: 'SIM fault' },
  { date: '2025-09-12', customer: 'Cedar Finance', eventType: 'install', deviceId: 'DV-10316', notes: 'Branch office' },
  { date: '2025-11-25', customer: 'Cedar Finance', eventType: 'replace', deviceId: 'DV-10316', notes: 'Display issue' },

  // SILVER TIER & NEW CUSTOMERS (1-2 installs)
  // TechStart Inc (3 installs, 1 cancel, 1 replace)
  { date: '2025-01-04', customer: 'TechStart Inc', eventType: 'install', deviceId: 'DV-10014', notes: 'Initial rollout' },
  { date: '2025-02-18', customer: 'TechStart Inc', eventType: 'replace', deviceId: 'DV-10014', notes: 'Component failure' },
  { date: '2025-05-22', customer: 'TechStart Inc', eventType: 'install', deviceId: 'DV-10311', notes: 'Expansion phase' },
  { date: '2025-08-15', customer: 'TechStart Inc', eventType: 'cancel', deviceId: 'DV-10311', notes: 'Downsize decision' },
  { date: '2025-11-02', customer: 'TechStart Inc', eventType: 'install', deviceId: 'DV-10321', notes: 'Restart project' },

  // Additional customers (other events continue...)
  // SkyView Airlines
  { date: '2025-04-05', customer: 'SkyView Airlines', eventType: 'install', deviceId: 'DV-10330', notes: 'Fleet management' },
  { date: '2025-04-12', customer: 'SkyView Airlines', eventType: 'install', deviceId: 'DV-10331', notes: 'Hub expansion' },
  { date: '2025-04-20', customer: 'SkyView Airlines', eventType: 'replace', deviceId: 'DV-10330', notes: 'GPS module' },
  { date: '2025-05-08', customer: 'SkyView Airlines', eventType: 'cancel', deviceId: 'DV-10331', notes: 'Budget review' },
  { date: '2025-10-15', customer: 'SkyView Airlines', eventType: 'install', deviceId: 'DV-10332', notes: 'Q4 expansion' },

  // EcoTech Solutions
  { date: '2025-05-10', customer: 'EcoTech Solutions', eventType: 'install', deviceId: 'DV-10335', notes: 'Sustainability project' },
  { date: '2025-06-15', customer: 'EcoTech Solutions', eventType: 'install', deviceId: 'DV-10336', notes: 'Expansion phase 2' },
  { date: '2025-07-20', customer: 'EcoTech Solutions', eventType: 'install', deviceId: 'DV-10337', notes: 'Market expansion' },
  { date: '2025-08-05', customer: 'EcoTech Solutions', eventType: 'replace', deviceId: 'DV-10335', notes: 'Module upgrade' },
  { date: '2025-09-10', customer: 'EcoTech Solutions', eventType: 'cancel', deviceId: 'DV-10336', notes: 'Merger impact' },
  { date: '2025-11-30', customer: 'EcoTech Solutions', eventType: 'install', deviceId: 'DV-10338', notes: 'Year-end addition' },

  // MediCare Plus
  { date: '2025-06-01', customer: 'MediCare Plus', eventType: 'install', deviceId: 'DV-10340', notes: 'Healthcare rollout' },
  { date: '2025-07-01', customer: 'MediCare Plus', eventType: 'install', deviceId: 'DV-10341', notes: 'Regional clinic' },
  { date: '2025-08-10', customer: 'MediCare Plus', eventType: 'install', deviceId: 'DV-10342', notes: 'New facility' },
  { date: '2025-09-15', customer: 'MediCare Plus', eventType: 'cancel', deviceId: 'DV-10340', notes: 'Operational change' },
  { date: '2025-10-20', customer: 'MediCare Plus', eventType: 'install', deviceId: 'DV-10343', notes: 'Q4 rollout' },

  // RetailPro Corp
  { date: '2025-07-15', customer: 'RetailPro Corp', eventType: 'install', deviceId: 'DV-10345', notes: 'POS system' },
  { date: '2025-08-20', customer: 'RetailPro Corp', eventType: 'replace', deviceId: 'DV-10345', notes: 'Hardware refresh' },
  { date: '2025-09-25', customer: 'RetailPro Corp', eventType: 'install', deviceId: 'DV-10346', notes: 'New branch' },
  { date: '2025-10-30', customer: 'RetailPro Corp', eventType: 'cancel', deviceId: 'DV-10346', notes: 'ROI review' },
  { date: '2025-11-28', customer: 'RetailPro Corp', eventType: 'install', deviceId: 'DV-10347', notes: 'Holiday rollout' },

  // LogisticHub Inc
  { date: '2025-08-25', customer: 'LogisticHub Inc', eventType: 'install', deviceId: 'DV-10350', notes: 'Shipping hub' },
  { date: '2025-09-30', customer: 'LogisticHub Inc', eventType: 'install', deviceId: 'DV-10351', notes: 'Regional office' },
  { date: '2025-10-15', customer: 'LogisticHub Inc', eventType: 'cancel', deviceId: 'DV-10350', notes: 'Operational change' },
  { date: '2025-11-10', customer: 'LogisticHub Inc', eventType: 'replace', deviceId: 'DV-10351', notes: 'System upgrade' },
  { date: '2025-12-05', customer: 'LogisticHub Inc', eventType: 'cancel', deviceId: 'DV-10351', notes: 'Cost reduction' },

  // CloudNext Systems
  { date: '2025-09-01', customer: 'CloudNext Systems', eventType: 'install', deviceId: 'DV-10355', notes: 'Cloud infrastructure' },
  { date: '2025-10-05', customer: 'CloudNext Systems', eventType: 'install', deviceId: 'DV-10356', notes: 'Enterprise solution' },
  { date: '2025-11-12', customer: 'CloudNext Systems', eventType: 'replace', deviceId: 'DV-10355', notes: 'Version upgrade' },
  { date: '2025-12-20', customer: 'CloudNext Systems', eventType: 'install', deviceId: 'DV-10357', notes: 'New customer region' },

  // SecureBank Ltd
  { date: '2025-10-10', customer: 'SecureBank Ltd', eventType: 'install', deviceId: 'DV-10360', notes: 'Banking ops' },
  { date: '2025-10-25', customer: 'SecureBank Ltd', eventType: 'install', deviceId: 'DV-10361', notes: 'Regional branch' },
  { date: '2025-11-20', customer: 'SecureBank Ltd', eventType: 'cancel', deviceId: 'DV-10360', notes: 'Internal decision' },
  { date: '2025-12-10', customer: 'SecureBank Ltd', eventType: 'replace', deviceId: 'DV-10361', notes: 'Security update' },

  // FreshFarm Organics
  { date: '2025-11-30', customer: 'FreshFarm Organics', eventType: 'install', deviceId: 'DV-10365', notes: 'Supply chain' },
  { date: '2025-12-15', customer: 'FreshFarm Organics', eventType: 'install', deviceId: 'DV-10366', notes: 'Distribution center' },

  // PureWater Tech
  { date: '2025-12-01', customer: 'PureWater Tech', eventType: 'install', deviceId: 'DV-10370', notes: 'Water management' },
  { date: '2025-12-18', customer: 'PureWater Tech', eventType: 'install', deviceId: 'DV-10371', notes: 'Branch expansion' },
];

/**
 * Configuration constants
 * These are values that don't change often but are referenced throughout the app
 */
export const CONFIG = {
  DEFAULT_YEAR: 2025,
  DEFAULT_VIEW: 'month' as const,
  PAGE_SIZE: 25,
  ITEMS_PER_PAGE: [10, 25, 50, 100],
  EVENT_TYPES: ['install', 'cancel', 'replace'] as const,
};

/**
 * Label mappings for display
 * Maps event type values to human-readable labels
 */
export const EVENT_LABELS = {
  install: 'Installation',
  cancel: 'Cancellation',
  replace: 'Replacement',
} as const;

/**
 * Month names for date formatting
 */
export const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];
