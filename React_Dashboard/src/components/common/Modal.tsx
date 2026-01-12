/**
 * Modal Component
 *
 * A reusable modal/dialog component for displaying overlays with detailed information.
 * Used for drill-down details, confirmations, and additional information.
 *
 * @learning: Modal/Dialog Patterns
 * - Modals interrupt the main flow to show important information
 * - Should be easy to close (X button, Esc key, click outside)
 * - Content is often scrollable for long lists
 * - Focuses user attention on specific content
 *
 * @example
 * <Modal
 *   isOpen={isOpen}
 *   title="Customer Details"
 *   onClose={() => setIsOpen(false)}
 *   size="medium"
 * >
 *   <CustomerDetails />
 * </Modal>
 */

import React, { useEffect } from 'react';
import { ModalProps } from '../../types';

/**
 * Modal Component
 *
 * @param isOpen - Whether the modal is visible
 * @param title - Modal title/heading
 * @param children - Modal content
 * @param onClose - Callback when modal should close
 * @param size - Size variant: 'small', 'medium', 'large'
 *
 * @learning: React event handling
 * - useEffect for side effects (Escape key, click outside)
 * - React.MouseEvent for type-safe event handlers
 * - e.stopPropagation() to prevent event bubbling
 */
export const Modal: React.FC<ModalProps> = ({
  isOpen,
  title,
  children,
  onClose,
  size = 'medium',
}) => {
  /**
   * Handle Escape key press
   *
   * @learning: useEffect cleanup
   * - We add listener in useEffect
   * - We remove listener in cleanup function
   * - This prevents memory leaks and duplicate listeners
   */
  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    // Add listener
    document.addEventListener('keydown', handleEscape);

    // Cleanup function: remove listener when component unmounts or isOpen changes
    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, onClose]);

  /**
   * Handle clicking outside the modal
   *
   * @learning: Click outside pattern
   * - User clicks on backdrop (dark overlay), modal closes
   * - We check if click target is the backdrop itself
   * - stopPropagation() on modal prevents closing when clicking inside
   */
  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  /**
   * Prevent clicks inside modal from closing it
   *
   * @learning: Event bubbling
   * - Clicks bubble up from child to parent
   * - stopPropagation() stops this bubbling
   * - Necessary so clicking modal content doesn't close it
   */
  const handleModalClick = (e: React.MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
  };

  /**
   * Determine modal width based on size prop
   *
   * @learning: Responsive sizing
   * - Small modals for confirmation dialogs
   * - Medium for typical detail views
   * - Large for full information displays
   */
  const getModalWidth = (): string => {
    switch (size) {
      case 'small':
        return '400px';
      case 'large':
        return '900px';
      case 'medium':
      default:
        return '600px';
    }
  };

  /**
   * Backdrop styles (dark overlay behind modal)
   *
   * @learning: Fullscreen overlay
   * - position: fixed fills entire viewport
   * - pointer-events: none on backdrops that aren't clickable
   * - backgroundColor with opacity creates darkening effect
   */
  const backdropStyles: React.CSSProperties = {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000,
  };

  /**
   * Modal container styles
   *
   * @learning: Modal positioning
   * - position: relative for internal positioning
   * - max-height: 90vh with overflow-y: auto for long content
   * - max-width to prevent too-wide modals
   * - box-shadow for depth perception
   */
  const modalStyles: React.CSSProperties = {
    backgroundColor: '#101a2e',
    border: '1px solid #1f2a3e',
    borderRadius: '12px',
    width: '90%',
    maxWidth: getModalWidth(),
    maxHeight: '90vh',
    overflowY: 'auto',
    boxShadow: '0 20px 60px rgba(0, 0, 0, 0.8)',
    display: 'flex',
    flexDirection: 'column',
  };

  /**
   * Modal header styles
   *
   * @learning: Sticky headers
   * - position: sticky keeps header visible when scrolling
   * - top: 0 positions it at top of modal
   * - border-bottom separates header from content
   */
  const headerStyles: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '20px',
    borderBottom: '1px solid #1f2a3e',
    position: 'sticky',
    top: 0,
    backgroundColor: '#101a2e',
    zIndex: 1,
  };

  /**
   * Title styles
   */
  const titleStyles: React.CSSProperties = {
    margin: 0,
    fontSize: '20px',
    fontWeight: 600,
    color: '#e8eefc',
  };

  /**
   * Close button styles
   *
   * @learning: Close button UX
   * - Large hit target (40x40px) for easy clicking
   * - Hover effect to show it's clickable
   * - Background and border for definition
   */
  const closeButtonStyles: React.CSSProperties = {
    background: 'none',
    border: 'none',
    color: '#868e96',
    fontSize: '24px',
    cursor: 'pointer',
    width: '40px',
    height: '40px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '4px',
    transition: 'all 0.2s ease',
  };

  /**
   * Content styles
   *
   * @learning: Scrollable content
   * - flex: 1 makes content fill available space
   * - overflow-y: auto allows scrolling if content is long
   * - padding provides spacing from edges
   */
  const contentStyles: React.CSSProperties = {
    padding: '20px',
    overflow: 'auto',
    color: '#e8eefc',
    fontSize: '14px',
    lineHeight: '1.6',
  };

  // Don't render anything if modal is not open
  if (!isOpen) {
    return null;
  }

  return (
    <div style={backdropStyles} onClick={handleBackdropClick}>
      <div style={modalStyles} onClick={handleModalClick}>
        {/* Modal Header */}
        <div style={headerStyles}>
          <h2 style={titleStyles}>{title}</h2>
          <button
            style={closeButtonStyles}
            onClick={onClose}
            aria-label="Close modal"
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.backgroundColor = '#1f2a3e';
              (e.currentTarget as HTMLButtonElement).style.color = '#e8eefc';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.backgroundColor = 'transparent';
              (e.currentTarget as HTMLButtonElement).style.color = '#868e96';
            }}
          >
            ✕
          </button>
        </div>

        {/* Modal Content */}
        <div style={contentStyles}>{children}</div>
      </div>
    </div>
  );
};
