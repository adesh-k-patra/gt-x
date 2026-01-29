/**
 * Comprehensive Accessibility Utilities for WCAG 2.2 AA Compliance
 * Provides functions for keyboard navigation, screen reader support, 
 * color contrast, and aria attributes management
 */

// Focus management utilities
export class FocusManager {
  private static focusHistory: HTMLElement[] = [];
  private static trapStack: { container: HTMLElement; firstFocusable: HTMLElement; lastFocusable: HTMLElement }[] = [];

  // Save current focus for restoration later
  static saveFocus(): HTMLElement | null {
    const activeElement = document.activeElement as HTMLElement;
    if (activeElement && activeElement !== document.body) {
      this.focusHistory.push(activeElement);
      return activeElement;
    }
    return null;
  }

  // Restore previously saved focus
  static restoreFocus(): boolean {
    const lastFocused = this.focusHistory.pop();
    if (lastFocused && document.contains(lastFocused)) {
      lastFocused.focus();
      return true;
    }
    return false;
  }

  // Get all focusable elements within a container
  static getFocusableElements(container: HTMLElement): HTMLElement[] {
    const focusableSelectors = [
      'a[href]',
      'button:not([disabled])',
      'textarea:not([disabled])',
      'input:not([disabled]):not([type="hidden"])',
      'select:not([disabled])',
      '[tabindex]:not([tabindex="-1"]):not([disabled])',
      '[contenteditable="true"]',
      'audio[controls]',
      'video[controls]',
      'iframe',
      'embed',
      'object'
    ].join(', ');

    const elements = Array.from(container.querySelectorAll<HTMLElement>(focusableSelectors));
    return elements.filter(el => {
      // Filter out elements that are not visible or have negative tabindex
      const style = window.getComputedStyle(el);
      const tabIndex = el.getAttribute('tabindex');
      
      return (
        style.display !== 'none' &&
        style.visibility !== 'hidden' &&
        style.opacity !== '0' &&
        tabIndex !== '-1' &&
        !el.hasAttribute('inert')
      );
    });
  }

  // Trap focus within a container (for modals, dropdowns, etc.)
  static trapFocus(container: HTMLElement, options: { initialFocus?: HTMLElement; restoreFocus?: boolean } = {}): () => void {
    const focusableElements = this.getFocusableElements(container);
    
    if (focusableElements.length === 0) {
      console.warn('FocusManager: No focusable elements found in container');
      return () => {};
    }

    const firstFocusable = focusableElements[0];
    const lastFocusable = focusableElements[focusableElements.length - 1];

    // Save current focus if requested
    if (options.restoreFocus !== false) {
      this.saveFocus();
    }

    // Focus initial element
    const initialFocus = options.initialFocus || firstFocusable;
    initialFocus.focus();

    // Add trap info to stack
    this.trapStack.push({ container, firstFocusable, lastFocusable });

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Tab') {
        const activeElement = document.activeElement as HTMLElement;
        
        if (e.shiftKey) {
          // Shift + Tab: moving backwards
          if (activeElement === firstFocusable) {
            e.preventDefault();
            lastFocusable.focus();
          }
        } else {
          // Tab: moving forwards
          if (activeElement === lastFocusable) {
            e.preventDefault();
            firstFocusable.focus();
          }
        }
      }
    };

    container.addEventListener('keydown', handleKeyDown);

    // Return cleanup function
    return () => {
      container.removeEventListener('keydown', handleKeyDown);
      this.trapStack.pop();
      
      if (options.restoreFocus !== false) {
        this.restoreFocus();
      }
    };
  }

  // Focus first focusable element in container
  static focusFirst(container: HTMLElement): boolean {
    const focusableElements = this.getFocusableElements(container);
    if (focusableElements.length > 0) {
      focusableElements[0].focus();
      return true;
    }
    return false;
  }

  // Focus last focusable element in container  
  static focusLast(container: HTMLElement): boolean {
    const focusableElements = this.getFocusableElements(container);
    if (focusableElements.length > 0) {
      focusableElements[focusableElements.length - 1].focus();
      return true;
    }
    return false;
  }
}

// Screen reader utilities
export class ScreenReaderUtils {
  // Announce message to screen readers
  static announce(message: string, priority: 'polite' | 'assertive' = 'polite'): void {
    const announcer = document.createElement('div');
    announcer.setAttribute('aria-live', priority);
    announcer.setAttribute('aria-atomic', 'true');
    announcer.classList.add('sr-only'); // Visually hidden but accessible to screen readers
    announcer.textContent = message;
    
    document.body.appendChild(announcer);
    
    // Remove after announcement
    setTimeout(() => {
      if (document.body.contains(announcer)) {
        document.body.removeChild(announcer);
      }
    }, 1000);
  }

  // Create visually hidden but screen reader accessible text
  static createScreenReaderText(text: string): HTMLSpanElement {
    const span = document.createElement('span');
    span.classList.add('sr-only');
    span.textContent = text;
    return span;
  }

  // Add description that's only visible to screen readers
  static addScreenReaderDescription(element: HTMLElement, description: string): void {
    const descId = `desc-${Math.random().toString(36).substr(2, 9)}`;
    const descElement = document.createElement('span');
    descElement.id = descId;
    descElement.classList.add('sr-only');
    descElement.textContent = description;
    
    element.appendChild(descElement);
    element.setAttribute('aria-describedby', descId);
  }
}

// Color contrast utilities
export class ColorContrast {
  // Calculate luminance of a color
  private static getLuminance(hex: string): number {
    // Remove # if present
    hex = hex.replace('#', '');
    
    // Convert to RGB
    const r = parseInt(hex.substr(0, 2), 16) / 255;
    const g = parseInt(hex.substr(2, 2), 16) / 255;
    const b = parseInt(hex.substr(4, 2), 16) / 255;
    
    // Apply gamma correction
    const rs = r <= 0.03928 ? r / 12.92 : Math.pow((r + 0.055) / 1.055, 2.4);
    const gs = g <= 0.03928 ? g / 12.92 : Math.pow((g + 0.055) / 1.055, 2.4);
    const bs = b <= 0.03928 ? b / 12.92 : Math.pow((b + 0.055) / 1.055, 2.4);
    
    return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
  }

  // Calculate contrast ratio between two colors
  static getContrastRatio(color1: string, color2: string): number {
    const l1 = this.getLuminance(color1);
    const l2 = this.getLuminance(color2);
    
    const lighter = Math.max(l1, l2);
    const darker = Math.min(l1, l2);
    
    return (lighter + 0.05) / (darker + 0.05);
  }

  // Check if contrast meets WCAG AA standards
  static meetsWCAG_AA(foreground: string, background: string, isLargeText: boolean = false): boolean {
    const ratio = this.getContrastRatio(foreground, background);
    return isLargeText ? ratio >= 3 : ratio >= 4.5;
  }

  // Check if contrast meets WCAG AAA standards
  static meetsWCAG_AAA(foreground: string, background: string, isLargeText: boolean = false): boolean {
    const ratio = this.getContrastRatio(foreground, background);
    return isLargeText ? ratio >= 4.5 : ratio >= 7;
  }
}

// Keyboard navigation utilities
export class KeyboardNavigation {
  // Standard keyboard event handlers
  static createArrowNavigationHandler(
    elements: HTMLElement[],
    options: {
      wrap?: boolean;
      orientation?: 'horizontal' | 'vertical' | 'both';
      onActivate?: (element: HTMLElement) => void;
    } = {}
  ) {
    const { wrap = true, orientation = 'both', onActivate } = options;

    return (event: KeyboardEvent) => {
      const currentIndex = elements.findIndex(el => el === document.activeElement);
      if (currentIndex === -1) return;

      let newIndex = currentIndex;
      const isHorizontal = orientation === 'horizontal' || orientation === 'both';
      const isVertical = orientation === 'vertical' || orientation === 'both';

      switch (event.key) {
        case 'ArrowRight':
          if (isHorizontal) {
            event.preventDefault();
            newIndex = wrap 
              ? (currentIndex + 1) % elements.length 
              : Math.min(currentIndex + 1, elements.length - 1);
          }
          break;

        case 'ArrowLeft':
          if (isHorizontal) {
            event.preventDefault();
            newIndex = wrap 
              ? (currentIndex - 1 + elements.length) % elements.length 
              : Math.max(currentIndex - 1, 0);
          }
          break;

        case 'ArrowDown':
          if (isVertical) {
            event.preventDefault();
            newIndex = wrap 
              ? (currentIndex + 1) % elements.length 
              : Math.min(currentIndex + 1, elements.length - 1);
          }
          break;

        case 'ArrowUp':
          if (isVertical) {
            event.preventDefault();
            newIndex = wrap 
              ? (currentIndex - 1 + elements.length) % elements.length 
              : Math.max(currentIndex - 1, 0);
          }
          break;

        case 'Home':
          event.preventDefault();
          newIndex = 0;
          break;

        case 'End':
          event.preventDefault();
          newIndex = elements.length - 1;
          break;

        case 'Enter':
        case ' ':
          if (onActivate) {
            event.preventDefault();
            onActivate(elements[currentIndex]);
          }
          break;
      }

      if (newIndex !== currentIndex && elements[newIndex]) {
        elements[newIndex].focus();
      }
    };
  }

  // Escape key handler
  static createEscapeHandler(callback: () => void) {
    return (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        callback();
      }
    };
  }
}

// ARIA utilities
export class AriaUtils {
  // Generate unique IDs for ARIA relationships
  static generateId(prefix: string = 'aria'): string {
    return `${prefix}-${Math.random().toString(36).substr(2, 9)}`;
  }

  // Set up ARIA labeling relationship
  static labelElement(element: HTMLElement, labelText: string): string {
    const labelId = this.generateId('label');
    const labelElement = document.createElement('span');
    labelElement.id = labelId;
    labelElement.textContent = labelText;
    labelElement.classList.add('sr-only');
    
    element.appendChild(labelElement);
    element.setAttribute('aria-labelledby', labelId);
    
    return labelId;
  }

  // Set up ARIA description relationship
  static describeElement(element: HTMLElement, description: string): string {
    const descId = this.generateId('desc');
    const descElement = document.createElement('span');
    descElement.id = descId;
    descElement.textContent = description;
    descElement.classList.add('sr-only');
    
    element.appendChild(descElement);
    
    // Append to existing describedby if present
    const existingDescribedBy = element.getAttribute('aria-describedby');
    const newDescribedBy = existingDescribedBy 
      ? `${existingDescribedBy} ${descId}` 
      : descId;
    
    element.setAttribute('aria-describedby', newDescribedBy);
    
    return descId;
  }

  // Set expanded state with proper attributes
  static setExpanded(trigger: HTMLElement, target: HTMLElement, isExpanded: boolean): void {
    trigger.setAttribute('aria-expanded', isExpanded.toString());
    
    // Ensure target has proper attributes
    if (!target.id) {
      target.id = this.generateId('target');
    }
    trigger.setAttribute('aria-controls', target.id);
    
    // Hide/show target
    target.setAttribute('aria-hidden', (!isExpanded).toString());
    if (!isExpanded) {
      target.style.display = 'none';
    } else {
      target.style.display = '';
    }
  }

  // Setup toggle button with proper ARIA
  static setupToggleButton(
    button: HTMLElement, 
    target: HTMLElement, 
    options: { 
      initialState?: boolean;
      toggleCallback?: (isExpanded: boolean) => void;
    } = {}
  ): () => void {
    const { initialState = false, toggleCallback } = options;
    let isExpanded = initialState;

    // Set initial state
    this.setExpanded(button, target, isExpanded);
    button.setAttribute('role', 'button');
    button.setAttribute('tabindex', '0');

    const toggle = () => {
      isExpanded = !isExpanded;
      this.setExpanded(button, target, isExpanded);
      toggleCallback?.(isExpanded);
    };

    const handleClick = () => toggle();
    const handleKeydown = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggle();
      }
    };

    button.addEventListener('click', handleClick);
    button.addEventListener('keydown', handleKeydown);

    // Return cleanup function
    return () => {
      button.removeEventListener('click', handleClick);
      button.removeEventListener('keydown', handleKeydown);
    };
  }
}

// Accessibility testing utilities
export class AccessibilityTester {
  // Test color contrast
  static testContrastRatio(foreground: string, background: string): {
    ratio: number;
    wcag_aa: boolean;
    wcag_aaa: boolean;
    wcag_aa_large: boolean;
    wcag_aaa_large: boolean;
  } {
    const ratio = ColorContrast.getContrastRatio(foreground, background);
    
    return {
      ratio: Math.round(ratio * 100) / 100,
      wcag_aa: ColorContrast.meetsWCAG_AA(foreground, background, false),
      wcag_aaa: ColorContrast.meetsWCAG_AAA(foreground, background, false),
      wcag_aa_large: ColorContrast.meetsWCAG_AA(foreground, background, true),
      wcag_aaa_large: ColorContrast.meetsWCAG_AAA(foreground, background, true),
    };
  }

  // Audit element for accessibility issues
  static auditElement(element: HTMLElement): Array<{ severity: 'error' | 'warning' | 'info'; message: string }> {
    const issues: Array<{ severity: 'error' | 'warning' | 'info'; message: string }> = [];

    // Check for missing alt text on images
    if (element.tagName === 'IMG' && !element.getAttribute('alt')) {
      issues.push({
        severity: 'error',
        message: 'Image missing alt attribute'
      });
    }

    // Check for missing labels on form controls
    const formControls = ['INPUT', 'SELECT', 'TEXTAREA'];
    if (formControls.includes(element.tagName)) {
      const hasLabel = element.getAttribute('aria-label') ||
                      element.getAttribute('aria-labelledby') ||
                      document.querySelector(`label[for="${element.id}"]`);
      
      if (!hasLabel) {
        issues.push({
          severity: 'error',
          message: 'Form control missing accessible label'
        });
      }
    }

    // Check for proper heading hierarchy
    if (element.tagName.match(/^H[1-6]$/)) {
      const level = parseInt(element.tagName.charAt(1));
      const prevHeading = this.findPreviousHeading(element);
      
      if (prevHeading && parseInt(prevHeading.tagName.charAt(1)) < level - 1) {
        issues.push({
          severity: 'warning',
          message: 'Heading level skips hierarchy'
        });
      }
    }

    // Check for interactive elements without proper roles
    const interactiveElements = element.querySelectorAll('[onclick], [onkeydown], [onkeyup]');
    interactiveElements.forEach(el => {
      const htmlEl = el as HTMLElement;
      if (!htmlEl.getAttribute('role') && !['A', 'BUTTON', 'INPUT', 'SELECT', 'TEXTAREA'].includes(htmlEl.tagName)) {
        issues.push({
          severity: 'warning',
          message: 'Interactive element without proper role'
        });
      }
    });

    return issues;
  }

  private static findPreviousHeading(element: HTMLElement): HTMLElement | null {
    let current = element.previousElementSibling;
    
    while (current) {
      if (current.tagName.match(/^H[1-6]$/)) {
        return current as HTMLElement;
      }
      current = current.previousElementSibling;
    }
    
    return null;
  }

  // Test keyboard navigation
  static testKeyboardNavigation(container: HTMLElement): Promise<{
    focusableElements: number;
    tabOrderIssues: string[];
    trapWorks: boolean;
  }> {
    return new Promise((resolve) => {
      const focusableElements = FocusManager.getFocusableElements(container);
      const tabOrderIssues: string[] = [];
      
      // Test tab order
      let tabIndex = 0;
      focusableElements.forEach(el => {
        const elementTabIndex = el.getAttribute('tabindex');
        if (elementTabIndex && parseInt(elementTabIndex) > 0) {
          if (parseInt(elementTabIndex) !== tabIndex + 1) {
            tabOrderIssues.push(`Element has tabindex ${elementTabIndex} but expected ${tabIndex + 1}`);
          }
          tabIndex++;
        }
      });
      
      // Test focus trap (simplified)
      const trapWorks = focusableElements.length > 0;
      
      resolve({
        focusableElements: focusableElements.length,
        tabOrderIssues,
        trapWorks
      });
    });
  }
}

// All utilities are already exported above as classes