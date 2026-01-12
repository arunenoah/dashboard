/**
 * Badge Component
 *
 * A small, visually distinct label component for displaying status, tags, or categories.
 * Used throughout the dashboard to highlight important information at a glance.
 *
 * @learning: Semantic Components
 * - Badges serve a specific purpose: categorize/label content
 * - Small, self-contained, reusable
 * - Different variants for different meanings
 * - Helps maintain visual consistency
 *
 * @example
 * <Badge variant="success" size="small">Active</Badge>
 * <Badge variant="danger" size="medium">Critical</Badge>
 * <Badge variant="warning" size="large">Warning</Badge>
 */

import React from 'react';
import { BadgeProps } from '../../types';

/**
 * Badge Component
 *
 * @param children - Badge text/content
 * @param variant - Visual style: 'primary', 'success', 'danger', 'warning', 'info'
 * @param size - Badge size: 'small', 'medium', 'large'
 *
 * @learning: Semantic variants
 * - primary (blue): default, informational
 * - success (green): positive, good status
 * - danger (red): negative, critical status
 * - warning (yellow): caution needed
 * - info (light blue): additional information
 */
export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'primary',
  size = 'medium',
}) => {
  /**
   * Get variant-specific styles
   *
   * @learning: Color coding for status
   * - Users intuitively understand colors
   * - Green = good, Red = bad, Yellow = caution
   * - Reduces cognitive load in scanning dashboards
   */
  const getVariantStyles = (): {
    backgroundColor: string;
    color: string;
    borderColor: string;
  } => {
    const variants: {
      [key: string]: { backgroundColor: string; color: string; borderColor: string };
    } = {
      primary: {
        backgroundColor: 'rgba(76, 110, 245, 0.2)',
        color: '#4c6ef5',
        borderColor: '#4c6ef5',
      },
      success: {
        backgroundColor: 'rgba(61, 220, 151, 0.2)',
        color: '#3ddc97',
        borderColor: '#3ddc97',
      },
      danger: {
        backgroundColor: 'rgba(255, 107, 107, 0.2)',
        color: '#ff6b6b',
        borderColor: '#ff6b6b',
      },
      warning: {
        backgroundColor: 'rgba(255, 217, 61, 0.2)',
        color: '#ffd93d',
        borderColor: '#ffd93d',
      },
      info: {
        backgroundColor: 'rgba(116, 143, 252, 0.2)',
        color: '#748ffc',
        borderColor: '#748ffc',
      },
    };

    return variants[variant] || variants.primary;
  };

  /**
   * Get size-specific styles
   *
   * @learning: Responsive sizing
   * - small: compact labels
   * - medium: standard badges
   * - large: prominent badges
   * - Affects both padding and font size
   */
  const getSizeStyles = (): {
    padding: string;
    fontSize: string;
    height: string;
  } => {
    const sizes: {
      [key: string]: { padding: string; fontSize: string; height: string };
    } = {
      small: {
        padding: '2px 8px',
        fontSize: '11px',
        height: '20px',
      },
      medium: {
        padding: '4px 12px',
        fontSize: '12px',
        height: '24px',
      },
      large: {
        padding: '6px 16px',
        fontSize: '14px',
        height: '32px',
      },
    };

    return sizes[size] || sizes.medium;
  };

  const variantStyles = getVariantStyles();
  const sizeStyles = getSizeStyles();

  /**
   * Badge container styles
   *
   * @learning: Badge styling pattern
   * - display: inline-flex for proper alignment
   * - align-items: center for vertical centering
   * - border-radius: 12px for pill-shaped appearance
   * - white-space: nowrap prevents text wrapping
   */
  const badgeStyles: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: variantStyles.backgroundColor,
    color: variantStyles.color,
    border: `1px solid ${variantStyles.borderColor}`,
    borderRadius: '12px',
    padding: sizeStyles.padding,
    fontSize: sizeStyles.fontSize,
    fontWeight: 500,
    whiteSpace: 'nowrap',
    lineHeight: sizeStyles.height,
    height: sizeStyles.height,
    userSelect: 'none',
  };

  return <span style={badgeStyles}>{children}</span>;
};
