/**
 * Theme Configuration
 *
 * Centralized theme/design system for the entire dashboard.
 * Changing colors/spacing here updates the entire app.
 *
 * @learning: Design System Pattern
 * - Single source of truth for colors, spacing, fonts
 * - Easy to implement dark mode, branding, themes
 * - Ensures consistency across all components
 * - Easy to customize for different users/clients
 *
 * @example
 * import { theme } from '../styles/theme';
 * const backgroundColor = theme.colors.bg;
 * const spacing = theme.spacing.md;
 */

/**
 * Color Palette
 *
 * @learning: Color selection
 * - bg: Main background (dark)
 * - panel: Card/panel background (slightly lighter)
 * - text: Primary text color
 * - textSecondary: Secondary text (less important)
 * - border: Border colors
 * - Status colors: good, caution, bad
 */
const colors = {
  // Backgrounds
  bg: '#0b1220', // Very dark blue
  panel: '#101a2e', // Dark blue
  panelHover: '#1f2a3e', // Slightly lighter on hover
  overlay: 'rgba(0, 0, 0, 0.6)', // Semi-transparent black

  // Text
  text: '#e8eefc', // Light blue-white
  textSecondary: '#868e96', // Gray
  textMuted: '#495057', // Darker gray

  // Borders
  border: '#1f2a3e',
  borderLight: '#495057',

  // Status Colors
  success: '#3ddc97', // Green - good
  caution: '#ffd93d', // Yellow - warning
  danger: '#ff6b6b', // Red - critical/bad
  info: '#4c6ef5', // Blue - informational

  // Primary Brand Colors
  primary: '#4c6ef5', // Primary action
  primaryDark: '#3d54d1', // Darker on hover
  primaryLight: '#748ffc', // Lighter variant

  // Semantic Colors
  good: '#3ddc97',
  bad: '#ff6b6b',
  neutral: '#868e96',

  // Transparency
  transparent: 'transparent',
  black: '#000000',
  white: '#ffffff',
};

/**
 * Spacing Scale
 *
 * @learning: Spacing consistency
 * - Uses 8px base unit (common in design systems)
 * - Easier to remember: xs=4, sm=8, md=16, lg=24, xl=32
 * - Apply consistently for visual harmony
 * - Can use for padding, margin, gaps
 */
const spacing = {
  xs: '4px',
  sm: '8px',
  md: '16px',
  lg: '24px',
  xl: '32px',
  xxl: '48px',
};

/**
 * Typography
 *
 * @learning: Font hierarchy
 * - Consistent font sizes create visual hierarchy
 * - Line heights affect readability
 * - Font weights for emphasis
 */
const typography = {
  fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",

  sizes: {
    xs: '11px',
    sm: '12px',
    md: '14px',
    lg: '16px',
    xl: '18px',
    xxl: '20px',
    xxxl: '24px',
  },

  weights: {
    regular: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
  },

  lineHeights: {
    tight: 1.2,
    normal: 1.5,
    relaxed: 1.75,
    loose: 2,
  },
};

/**
 * Border Radius
 *
 * @learning: Consistency in rounding
 * - sm: subtle rounding (buttons, small elements)
 * - md: standard rounding (cards, modals)
 * - lg: more rounded (icons, badges)
 * - round: fully circular
 */
const borderRadius = {
  sm: '4px',
  md: '8px',
  lg: '12px',
  round: '50%',
};

/**
 * Shadows
 *
 * @learning: Depth perception
 * - Shadows create layering effect
 * - sm: subtle depth
 * - md: standard elevation
 * - lg: prominent elevation
 */
const shadows = {
  sm: '0 1px 3px rgba(0, 0, 0, 0.12)',
  md: '0 4px 12px rgba(0, 0, 0, 0.15)',
  lg: '0 20px 60px rgba(0, 0, 0, 0.3)',
  xl: '0 20px 60px rgba(0, 0, 0, 0.8)',
};

/**
 * Transitions
 *
 * @learning: Animation timing
 * - Fast: 150ms for micro-interactions (hover, focus)
 * - Normal: 300ms for modal opens, theme changes
 * - Slow: 500ms for loading animations, page transitions
 */
const transitions = {
  fast: '150ms ease-in-out',
  normal: '300ms ease-in-out',
  slow: '500ms ease-in-out',
};

/**
 * Breakpoints for responsive design
 *
 * @learning: Mobile-first responsive
 * - Mobile: < 640px
 * - Tablet: 640px - 1024px
 * - Desktop: > 1024px
 */
const breakpoints = {
  mobile: '640px',
  tablet: '1024px',
  desktop: '1280px',
};

/**
 * Z-Index Scale
 *
 * @learning: Stacking context
 * - dropdown: tooltips, dropdowns
 * - sticky: sticky headers
 * - fixed: fixed/floating elements
 * - modal: modals, dialogs (should be highest)
 */
const zIndex = {
  base: 0,
  dropdown: 100,
  sticky: 500,
  fixed: 600,
  modal: 1000,
  notification: 1100,
  tooltip: 1200,
};

/**
 * Export complete theme object
 *
 * @learning: Theme structure
 * - Organized by category
 * - Easy to extend with new properties
 * - Can be passed through Context API to all components
 * - Can be swapped out for different themes
 */
export const theme = {
  colors,
  spacing,
  typography,
  borderRadius,
  shadows,
  transitions,
  breakpoints,
  zIndex,
};

/**
 * Type for theme object (useful for TypeScript)
 *
 * @example
 * const myStyles = (theme: Theme) => ({...})
 */
export type Theme = typeof theme;

/**
 * Global CSS-in-JS styles
 *
 * @learning: Global styles
 * - Reset browser defaults
 * - Set base styles for body, text
 * - Configure scrollbars
 * - Apply theme colors globally
 *
 * @example
 * This can be used with a <style> tag or CSS-in-JS library
 */
export const globalStyles = `
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  html {
    font-size: 16px;
    scroll-behavior: smooth;
  }

  body {
    background-color: ${colors.bg};
    color: ${colors.text};
    font-family: ${typography.fontFamily};
    font-size: ${typography.sizes.md};
    line-height: ${typography.lineHeights.normal};
    overflow-x: hidden;
  }

  /* Scrollbar Styling */
  ::-webkit-scrollbar {
    width: 8px;
    height: 8px;
  }

  ::-webkit-scrollbar-track {
    background-color: ${colors.panel};
  }

  ::-webkit-scrollbar-thumb {
    background-color: ${colors.border};
    border-radius: ${borderRadius.sm};
  }

  ::-webkit-scrollbar-thumb:hover {
    background-color: ${colors.borderLight};
  }

  /* Selection Color */
  ::selection {
    background-color: ${colors.primary};
    color: ${colors.white};
  }

  /* Focus Outline */
  *:focus {
    outline: 2px solid ${colors.primary};
    outline-offset: 2px;
  }

  /* Link Styling */
  a {
    color: ${colors.primary};
    text-decoration: none;
    transition: ${transitions.fast};
  }

  a:hover {
    color: ${colors.primaryLight};
    text-decoration: underline;
  }

  /* Input Styling */
  input, textarea, select {
    background-color: ${colors.panel};
    color: ${colors.text};
    border: 1px solid ${colors.border};
    border-radius: ${borderRadius.sm};
    padding: ${spacing.sm} ${spacing.md};
    font-family: inherit;
    font-size: inherit;
  }

  input:hover,
  textarea:hover,
  select:hover {
    border-color: ${colors.borderLight};
  }

  input:focus,
  textarea:focus,
  select:focus {
    border-color: ${colors.primary};
    background-color: ${colors.panelHover};
  }

  /* Button Reset */
  button {
    font-family: inherit;
  }

  /* Table Styling */
  table {
    border-collapse: collapse;
  }

  th, td {
    padding: ${spacing.md};
    text-align: left;
    border-bottom: 1px solid ${colors.border};
  }

  th {
    background-color: ${colors.panel};
    font-weight: ${typography.weights.semibold};
    color: ${colors.textSecondary};
  }

  tr:hover {
    background-color: ${colors.panelHover};
  }
`;
