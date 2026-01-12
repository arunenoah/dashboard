/**
 * Card Component
 *
 * A reusable container component for displaying content with consistent styling.
 * This is one of the most fundamental building blocks used throughout the dashboard.
 *
 * @learning: Component Composition
 * - Components are like LEGO blocks
 * - Each component does one thing well
 * - Combine them to build complex UIs
 * - This Card is used in KPI cards, widgets, modals, etc.
 *
 * @example
 * <Card title="Monthly Installs" onClick={() => console.log('clicked')}>
 *   <div>42 new installations this month</div>
 * </Card>
 */

import React from 'react';
import { CardProps } from '../../types';

/**
 * Card Component
 *
 * @param title - Optional title displayed at the top
 * @param children - Content to display inside the card
 * @param onClick - Optional click handler
 * @param style - Optional custom inline styles
 * @param className - Optional CSS class for additional styling
 *
 * @learning: TypeScript Props
 * - CardProps interface is defined in types/index.ts
 * - This ensures type safety
 * - IDEs can provide autocomplete for props
 */
export const Card: React.FC<CardProps> = ({
  title,
  children,
  onClick,
  style,
  className,
}) => {
  /**
   * Card wrapper styles
   * Using inline styles for simple, reusable components is fine.
   * For complex styling, use CSS modules or styled-components.
   *
   * @learning: CSS-in-JS
   * - We define styles as JavaScript objects
   * - React converts them to inline styles
   * - Keeps styles close to component code
   * - Easy to use JavaScript variables in styles
   */
  const cardStyles: React.CSSProperties = {
    backgroundColor: '#101a2e',
    border: '1px solid #1f2a3e',
    borderRadius: '8px',
    padding: '16px',
    cursor: onClick ? 'pointer' : 'default',
    transition: 'all 0.3s ease',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'flex-start',
    minHeight: '90px',
    ...style, // Allow style overrides
  };

  /**
   * Hover effect for clickable cards
   *
   * @learning: Why hover effects?
   * - Provides visual feedback to users
   * - Makes it clear that the card is clickable
   * - Improves UX without code complexity
   */
  const handleMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    if (onClick) {
      (e.currentTarget as HTMLDivElement).style.backgroundColor = '#1f2a3e';
      (e.currentTarget as HTMLDivElement).style.borderColor = '#4c6ef5';
      (e.currentTarget as HTMLDivElement).style.boxShadow =
        '0 4px 12px rgba(76, 110, 245, 0.3)';
    }
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    if (onClick) {
      (e.currentTarget as HTMLDivElement).style.backgroundColor = '#101a2e';
      (e.currentTarget as HTMLDivElement).style.borderColor = '#1f2a3e';
      (e.currentTarget as HTMLDivElement).style.boxShadow = 'none';
    }
  };

  /**
   * Title styles
   *
   * @learning: Component styling hierarchy
   * - Different parts of component have different styles
   * - Title: smaller, lighter color
   * - Content: larger, main color
   */
  const titleStyles: React.CSSProperties = {
    margin: '0 0 8px 0',
    fontSize: '14px',
    fontWeight: 600,
    color: '#868e96',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
  };

  /**
   * Content wrapper styles
   *
   * @learning: Flex layout
   * - flex: 1 makes content take remaining space
   * - Ensures title stays at top, content fills space
   */
  const contentStyles: React.CSSProperties = {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
  };

  return (
    <div
      style={cardStyles}
      className={className}
      onClick={onClick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyPress={
        onClick
          ? (e: React.KeyboardEvent) => {
              if (e.key === 'Enter' || e.key === ' ') {
                onClick();
              }
            }
          : undefined
      }
    >
      {title && <h3 style={titleStyles}>{title}</h3>}
      <div style={contentStyles}>{children}</div>
    </div>
  );
};
