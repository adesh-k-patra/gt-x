import * as React from 'react';

interface Position {
  top: number;
  left: number;
}

interface ElementRect {
  top: number;
  left: number;
  right: number;
  bottom: number;
  width: number;
  height: number;
}

export type PreferredPosition = 'top' | 'bottom' | 'left' | 'right' | 'auto';

/**
 * Calculate the optimal position for a popup/tooltip to ensure it stays within viewport bounds
 * @param triggerRect - The bounding rect of the trigger element
 * @param popupRect - The bounding rect of the popup element
 * @param preferredPosition - The preferred position for the popup
 * @param offset - The offset from the trigger element (default: 8px)
 * @returns The calculated position {top, left} that keeps the popup within viewport
 */
export function calculateSmartPosition(
  triggerRect: ElementRect,
  popupRect: ElementRect,
  preferredPosition: PreferredPosition = 'auto',
  offset: number = 8
): Position {
  const viewportWidth = window.innerWidth;
  const viewportHeight = window.innerHeight;
  const scrollX = window.scrollX;
  const scrollY = window.scrollY;
  
  // Add padding from viewport edges
  const viewportPadding = 10;
  
  // Calculate available space in each direction
  const spaceTop = triggerRect.top - viewportPadding;
  const spaceBottom = viewportHeight - triggerRect.bottom - viewportPadding;
  const spaceLeft = triggerRect.left - viewportPadding;
  const spaceRight = viewportWidth - triggerRect.right - viewportPadding;
  
  // Determine best position if auto
  let position = preferredPosition;
  if (preferredPosition === 'auto') {
    // Find position with most available space
    const spaces = {
      top: spaceTop,
      bottom: spaceBottom,
      left: spaceLeft,
      right: spaceRight
    };
    
    // Check if popup fits in preferred positions
    if (spaceBottom >= popupRect.height) {
      position = 'bottom';
    } else if (spaceTop >= popupRect.height) {
      position = 'top';
    } else if (spaceRight >= popupRect.width) {
      position = 'right';
    } else if (spaceLeft >= popupRect.width) {
      position = 'left';
    } else {
      // Default to position with most space
      position = Object.entries(spaces).reduce((a, b) => a[1] > b[1] ? a : b)[0] as PreferredPosition;
    }
  }
  
  let top = 0;
  let left = 0;
  
  // Calculate initial position based on preferred position
  switch (position) {
    case 'top':
      top = triggerRect.top - popupRect.height - offset;
      left = triggerRect.left + (triggerRect.width - popupRect.width) / 2;
      break;
    case 'bottom':
      top = triggerRect.bottom + offset;
      left = triggerRect.left + (triggerRect.width - popupRect.width) / 2;
      break;
    case 'left':
      top = triggerRect.top + (triggerRect.height - popupRect.height) / 2;
      left = triggerRect.left - popupRect.width - offset;
      break;
    case 'right':
      top = triggerRect.top + (triggerRect.height - popupRect.height) / 2;
      left = triggerRect.right + offset;
      break;
  }
  
  // Add scroll offset
  top += scrollY;
  left += scrollX;
  
  // Adjust horizontal position to keep within viewport
  if (left < viewportPadding + scrollX) {
    left = viewportPadding + scrollX;
  } else if (left + popupRect.width > viewportWidth - viewportPadding + scrollX) {
    left = viewportWidth - popupRect.width - viewportPadding + scrollX;
  }
  
  // Adjust vertical position to keep within viewport
  if (top < viewportPadding + scrollY) {
    // If popup would go above viewport, try positioning below
    if (position === 'top') {
      top = triggerRect.bottom + offset + scrollY;
    } else {
      top = viewportPadding + scrollY;
    }
  } else if (top + popupRect.height > viewportHeight - viewportPadding + scrollY) {
    // If popup would go below viewport, try positioning above
    if (position === 'bottom') {
      top = triggerRect.top - popupRect.height - offset + scrollY;
    }
    // If still doesn't fit, position at bottom of viewport
    if (top + popupRect.height > viewportHeight - viewportPadding + scrollY) {
      top = viewportHeight - popupRect.height - viewportPadding + scrollY;
    }
  }
  
  return { top, left };
}

/**
 * Hook to handle smart positioning for popups
 */
export function useSmartPosition(
  triggerRef: React.RefObject<HTMLElement>,
  popupRef: React.RefObject<HTMLElement>,
  isOpen: boolean,
  preferredPosition: PreferredPosition = 'auto',
  offset: number = 8
) {
  const [position, setPosition] = React.useState<Position>({ top: 0, left: 0 });
  
  const updatePosition = React.useCallback(() => {
    if (!triggerRef.current || !popupRef.current) return;
    
    const triggerRect = triggerRef.current.getBoundingClientRect();
    const popupRect = popupRef.current.getBoundingClientRect();
    
    const newPosition = calculateSmartPosition(
      triggerRect,
      popupRect,
      preferredPosition,
      offset
    );
    
    setPosition(newPosition);
  }, [triggerRef, popupRef, preferredPosition, offset]);
  
  React.useEffect(() => {
    if (!isOpen) return;
    
    // Update position on mount and when dependencies change
    updatePosition();
    
    // Update position on window events
    const handleUpdate = () => updatePosition();
    
    window.addEventListener('resize', handleUpdate);
    window.addEventListener('scroll', handleUpdate);
    
    return () => {
      window.removeEventListener('resize', handleUpdate);
      window.removeEventListener('scroll', handleUpdate);
    };
  }, [isOpen, updatePosition]);
  
  return position;
}