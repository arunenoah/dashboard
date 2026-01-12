/**
 * Button Component
 *
 * A reusable button component with multiple variants and states.
 * Provides consistent styling and behavior across the dashboard.
 *
 * @learning: Button Best Practices
 * - Buttons should have clear labels
 * - Provide visual feedback on hover and active states
 * - Disabled state prevents accidental clicks
 * - Loading state shows progress during async operations
 * - Aria labels for accessibility
 *
 * @example
 * <Button variant="primary" onClick={() => handleSubmit()}>Save</Button>
 * <Button variant="danger" size="small" disabled>Delete</Button>
 * <Button variant="secondary" isLoading={isSubmitting}>Saving...</Button>
 */

import React from 'react';

/**
 * Button Props Interface
 *
 * @learning: Defining button props
 * - Extends standard HTML button attributes
 * - Adds custom props for variants and styling
 * - Makes button flexible and reusable
 */
interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'danger' | 'success' | 'ghost';
  size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
  isLoading?: boolean;
  fullWidth?: boolean;
  type?: 'button' | 'submit' | 'reset';
  className?: string;
  style?: React.CSSProperties;
}

/**
 * Button Component
 *
 * @param children - Button text/content
 * @param onClick - Click handler
 * @param variant - Button style variant
 * @param size - Button size
 * @param disabled - Whether button is disabled
 * @param isLoading - Whether button is in loading state
 * @param fullWidth - Whether button takes full container width
 * @param type - HTML button type
 * @param className - Additional CSS class
 * @param style - Additional inline styles
 */
export const Button: React.FC<ButtonProps> = ({
  children,
  onClick,
  variant = 'primary',
  size = 'medium',
  disabled = false,
  isLoading = false,
  fullWidth = false,
  type = 'button',
  className,
  style,
}) => {
  /**
   * Get variant-specific styles
   *
   * @learning: Visual hierarchy
   * - primary: main action (blue)
   * - secondary: alternative action (gray)
   * - danger: destructive action (red)
   * - success: positive action (green)
   * - ghost: minimal style (transparent)
   */
  const getVariantStyles = (): {
    backgroundColor: string;
    color: string;
    border: string;
    hoverBackground: string;
    activeBackground: string;
  } => {
    const variants: {
      [key: string]: {
        backgroundColor: string;
        color: string;
        border: string;
        hoverBackground: string;
        activeBackground: string;
      };
    } = {
      primary: {
        backgroundColor: '#4c6ef5',
        color: '#ffffff',
        border: 'none',
        hoverBackground: '#5a78f7',
        activeBackground: '#3d54d1',
      },
      secondary: {
        backgroundColor: '#495057',
        color: '#e8eefc',
        border: 'none',
        hoverBackground: '#545c63',
        activeBackground: '#3a4249',
      },
      danger: {
        backgroundColor: '#ff6b6b',
        color: '#ffffff',
        border: 'none',
        hoverBackground: '#ff8080',
        activeBackground: '#e55555',
      },
      success: {
        backgroundColor: '#3ddc97',
        color: '#ffffff',
        border: 'none',
        hoverBackground: '#50e8a3',
        activeBackground: '#2fc27a',
      },
      ghost: {
        backgroundColor: 'transparent',
        color: '#e8eefc',
        border: '1px solid #495057',
        hoverBackground: 'rgba(255, 255, 255, 0.05)',
        activeBackground: 'rgba(255, 255, 255, 0.1)',
      },
    };

    return variants[variant] || variants.primary;
  };

  /**
   * Get size-specific styles
   *
   * @learning: Consistent spacing
   * - small: compact buttons for secondary actions
   * - medium: standard buttons
   * - large: prominent action buttons
   */
  const getSizeStyles = (): {
    padding: string;
    fontSize: string;
    height: string;
    minWidth: string;
  } => {
    const sizes: {
      [key: string]: {
        padding: string;
        fontSize: string;
        height: string;
        minWidth: string;
      };
    } = {
      small: {
        padding: '6px 12px',
        fontSize: '12px',
        height: '32px',
        minWidth: '60px',
      },
      medium: {
        padding: '8px 16px',
        fontSize: '14px',
        height: '40px',
        minWidth: '80px',
      },
      large: {
        padding: '10px 20px',
        fontSize: '16px',
        height: '48px',
        minWidth: '100px',
      },
    };

    return sizes[size] || sizes.medium;
  };

  /**
   * Handle mouse enter for hover effect
   *
   * @learning: Manual state management for styles
   * - We could use :hover CSS, but inline styles are easier here
   * - useState could work, but that's overkill for hover
   * - Direct DOM manipulation is fine for transitions
   */
  const handleMouseEnter = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!disabled && !isLoading) {
      const styles = getVariantStyles();
      (e.currentTarget as HTMLButtonElement).style.backgroundColor =
        styles.hoverBackground;
      (e.currentTarget as HTMLButtonElement).style.transform = 'translateY(-2px)';
      (e.currentTarget as HTMLButtonElement).style.boxShadow =
        '0 4px 12px rgba(0, 0, 0, 0.3)';
    }
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLButtonElement>) => {
    const styles = getVariantStyles();
    (e.currentTarget as HTMLButtonElement).style.backgroundColor =
      styles.backgroundColor;
    (e.currentTarget as HTMLButtonElement).style.transform = 'translateY(0)';
    (e.currentTarget as HTMLButtonElement).style.boxShadow = 'none';
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!disabled && !isLoading) {
      const styles = getVariantStyles();
      (e.currentTarget as HTMLButtonElement).style.backgroundColor =
        styles.activeBackground;
      (e.currentTarget as HTMLButtonElement).style.transform = 'translateY(0)';
    }
  };

  const variantStyles = getVariantStyles();
  const sizeStyles = getSizeStyles();

  /**
   * Button styles
   *
   * @learning: Button styling pattern
   * - Proper padding and height for clickability
   * - Border-radius for modern look
   * - Transition for smooth hover effects
   * - Cursor pointer to show clickability
   */
  const buttonStyles: React.CSSProperties = {
    backgroundColor: variantStyles.backgroundColor,
    color: variantStyles.color,
    border: variantStyles.border,
    padding: sizeStyles.padding,
    fontSize: sizeStyles.fontSize,
    height: sizeStyles.height,
    minWidth: sizeStyles.minWidth,
    borderRadius: '6px',
    cursor: disabled || isLoading ? 'not-allowed' : 'pointer',
    transition: 'all 0.2s ease',
    fontWeight: 500,
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: fullWidth ? '100%' : 'auto',
    opacity: disabled || isLoading ? 0.6 : 1,
    ...style,
  };

  /**
   * Loading spinner
   *
   * @learning: Loading states
   * - Show visual feedback during async operations
   * - Spinner icon with animation
   * - Usually paired with disabled state
   */
  const spinnerStyles: React.CSSProperties = {
    display: 'inline-block',
    width: '14px',
    height: '14px',
    border: '2px solid rgba(255, 255, 255, 0.3)',
    borderTop: '2px solid #ffffff',
    borderRadius: '50%',
    animation: 'spin 0.6s linear infinite',
    marginRight: '6px',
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
      <button
        type={type}
        onClick={onClick}
        disabled={disabled || isLoading}
        className={className}
        style={buttonStyles}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onMouseDown={handleMouseDown}
      >
        {isLoading && <div style={spinnerStyles}></div>}
        {children}
      </button>
    </>
  );
};
