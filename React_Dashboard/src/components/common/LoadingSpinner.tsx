/**
 * LoadingSpinner Component
 *
 * A simple, centered loading spinner for displaying loading states.
 * Used when fetching data or processing operations.
 *
 * @learning: Loading States
 * - Always show feedback when data is loading
 * - Prevents users from thinking the app is frozen
 * - Should be unobtrusive but visible
 * - Can be integrated into any section
 *
 * @example
 * {isLoading && <LoadingSpinner />}
 * {isLoading && <LoadingSpinner size="small" message="Loading..." />}
 */

import React from 'react';

interface LoadingSpinnerProps {
  size?: 'small' | 'medium' | 'large';
  message?: string;
  fullScreen?: boolean;
}

/**
 * LoadingSpinner Component
 *
 * @param size - Spinner size
 * @param message - Optional loading message
 * @param fullScreen - Whether spinner takes full screen
 */
export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({
  size = 'medium',
  message,
  fullScreen = false,
}) => {
  /**
   * Get size dimensions
   *
   * @learning: Responsive sizing
   * - different sizes for different contexts
   * - page load: large
   * - section load: medium
   * - button loading: small
   */
  const getSizeStyles = (): { containerSize: string; spinnerSize: number } => {
    const sizes: {
      [key: string]: { containerSize: string; spinnerSize: number };
    } = {
      small: { containerSize: '20px', spinnerSize: 2 },
      medium: { containerSize: '40px', spinnerSize: 3 },
      large: { containerSize: '60px', spinnerSize: 4 },
    };
    return sizes[size] || sizes.medium;
  };

  const sizeStyles = getSizeStyles();

  /**
   * Container styles
   *
   * @learning: Fullscreen vs inline
   * - fullScreen: fixed position, overlay effect
   * - inline: display: flex for content areas
   */
  const containerStyles: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'column',
    gap: '16px',
    ...(fullScreen && {
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.6)',
      zIndex: 999,
    }),
    ...(!fullScreen && {
      minHeight: '200px',
    }),
  };

  /**
   * Spinner styles
   *
   * @learning: CSS loading animation
   * - Border creates the circle
   * - border-top is the visible part
   * - Animation rotates it
   * - No JavaScript needed for animation
   */
  const spinnerStyles: React.CSSProperties = {
    width: sizeStyles.containerSize,
    height: sizeStyles.containerSize,
    border: `${sizeStyles.spinnerSize}px solid rgba(76, 110, 245, 0.2)`,
    borderTop: `${sizeStyles.spinnerSize}px solid #4c6ef5`,
    borderRadius: '50%',
    animation: 'spin 0.8s linear infinite',
  };

  /**
   * Message styles
   */
  const messageStyles: React.CSSProperties = {
    color: '#e8eefc',
    fontSize: '14px',
    fontWeight: 500,
  };

  return (
    <>
      <style>
        {`
          @keyframes spin {
            to { transform: rotate(360deg); }
          }
        `}
      </style>
      <div style={containerStyles}>
        <div style={spinnerStyles}></div>
        {message && <p style={messageStyles}>{message}</p>}
      </div>
    </>
  );
};
