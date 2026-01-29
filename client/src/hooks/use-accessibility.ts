import { useEffect, useRef, useState, useCallback } from 'react';
import { FocusManager, ScreenReaderUtils, KeyboardNavigation, AriaUtils } from '@/lib/accessibility';

/**
 * Accessibility hooks for React components
 * Provides easy-to-use accessibility features with proper cleanup
 */

// Hook for focus management
export function useFocusManagement() {
  const saveFocus = useCallback(() => FocusManager.saveFocus(), []);
  const restoreFocus = useCallback(() => FocusManager.restoreFocus(), []);
  
  const focusFirst = useCallback((container: HTMLElement) => {
    return FocusManager.focusFirst(container);
  }, []);
  
  const focusLast = useCallback((container: HTMLElement) => {
    return FocusManager.focusLast(container);
  }, []);

  return {
    saveFocus,
    restoreFocus,
    focusFirst,
    focusLast,
  };
}

// Hook for focus trapping (modals, dropdowns, etc.)
export function useFocusTrap(
  isActive: boolean,
  options: {
    initialFocus?: HTMLElement | (() => HTMLElement | null);
    restoreFocus?: boolean;
  } = {}
) {
  const containerRef = useRef<HTMLElement>(null);
  const cleanupRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    if (!isActive || !containerRef.current) {
      if (cleanupRef.current) {
        cleanupRef.current();
        cleanupRef.current = null;
      }
      return;
    }

    const container = containerRef.current;
    const initialFocus = typeof options.initialFocus === 'function' 
      ? options.initialFocus() 
      : options.initialFocus;

    cleanupRef.current = FocusManager.trapFocus(container, {
      initialFocus: initialFocus || undefined,
      restoreFocus: options.restoreFocus
    });

    return () => {
      if (cleanupRef.current) {
        cleanupRef.current();
        cleanupRef.current = null;
      }
    };
  }, [isActive, options.initialFocus, options.restoreFocus]);

  return containerRef;
}

// Hook for screen reader announcements
export function useScreenReader() {
  const announce = useCallback((message: string, priority: 'polite' | 'assertive' = 'polite') => {
    ScreenReaderUtils.announce(message, priority);
  }, []);

  const addScreenReaderText = useCallback((element: HTMLElement, text: string) => {
    return ScreenReaderUtils.createScreenReaderText(text);
  }, []);

  const addDescription = useCallback((element: HTMLElement, description: string) => {
    ScreenReaderUtils.addScreenReaderDescription(element, description);
  }, []);

  return {
    announce,
    addScreenReaderText,
    addDescription,
  };
}

// Hook for keyboard navigation
export function useKeyboardNavigation<T extends HTMLElement>(
  elements: T[],
  options: {
    wrap?: boolean;
    orientation?: 'horizontal' | 'vertical' | 'both';
    onActivate?: (element: T) => void;
    enabled?: boolean;
  } = {}
) {
  const { wrap = true, orientation = 'both', onActivate, enabled = true } = options;
  const [currentIndex, setCurrentIndex] = useState(-1);
  
  const handleKeyDown = useCallback(
    KeyboardNavigation.createArrowNavigationHandler(
      elements,
      {
        wrap,
        orientation,
        onActivate: (element) => {
          const index = elements.indexOf(element as T);
          setCurrentIndex(index);
          onActivate?.(element as T);
        }
      }
    ),
    [elements, wrap, orientation, onActivate]
  );

  useEffect(() => {
    if (!enabled) return;

    const activeElement = document.activeElement as T;
    const index = elements.indexOf(activeElement);
    if (index !== -1) {
      setCurrentIndex(index);
    }
  }, [elements, enabled]);

  useEffect(() => {
    if (!enabled) return;

    elements.forEach(element => {
      element.addEventListener('keydown', handleKeyDown);
    });

    return () => {
      elements.forEach(element => {
        element.removeEventListener('keydown', handleKeyDown);
      });
    };
  }, [elements, handleKeyDown, enabled]);

  const focusElement = useCallback((index: number) => {
    if (elements[index]) {
      elements[index].focus();
      setCurrentIndex(index);
    }
  }, [elements]);

  return {
    currentIndex,
    focusElement,
    focusFirst: () => focusElement(0),
    focusLast: () => focusElement(elements.length - 1),
  };
}

// Hook for ARIA attributes management
export function useAriaAttributes() {
  const labelElement = useCallback((element: HTMLElement, labelText: string) => {
    return AriaUtils.labelElement(element, labelText);
  }, []);

  const describeElement = useCallback((element: HTMLElement, description: string) => {
    return AriaUtils.describeElement(element, description);
  }, []);

  const [expandedStates, setExpandedStates] = useState<Map<string, boolean>>(new Map());
  
  const setupToggle = useCallback((
    triggerId: string,
    trigger: HTMLElement,
    target: HTMLElement,
    options: {
      initialState?: boolean;
      onToggle?: (isExpanded: boolean) => void;
    } = {}
  ) => {
    const { initialState = false, onToggle } = options;
    
    setExpandedStates(prev => new Map(prev.set(triggerId, initialState)));
    
    return AriaUtils.setupToggleButton(trigger, target, {
      initialState,
      toggleCallback: (isExpanded) => {
        setExpandedStates(prev => new Map(prev.set(triggerId, isExpanded)));
        onToggle?.(isExpanded);
      }
    });
  }, []);

  const isExpanded = useCallback((triggerId: string) => {
    return expandedStates.get(triggerId) || false;
  }, [expandedStates]);

  return {
    labelElement,
    describeElement,
    setupToggle,
    isExpanded,
    generateId: AriaUtils.generateId,
  };
}

// Hook for escape key handling
export function useEscapeKey(callback: () => void, enabled: boolean = true) {
  useEffect(() => {
    if (!enabled) return;

    const handleEscape = KeyboardNavigation.createEscapeHandler(callback);
    
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, [callback, enabled]);
}

// Hook for live regions
export function useLiveRegion(initialMessage: string = '') {
  const [message, setMessage] = useState(initialMessage);
  const [priority, setPriority] = useState<'polite' | 'assertive'>('polite');
  const liveRegionRef = useRef<HTMLDivElement>(null);

  const announce = useCallback((newMessage: string, newPriority: 'polite' | 'assertive' = 'polite') => {
    setMessage(newMessage);
    setPriority(newPriority);
  }, []);

  const clear = useCallback(() => {
    setMessage('');
  }, []);

  return {
    liveRegionRef,
    message,
    priority,
    announce,
    clear,
  };
}

// Hook for reduced motion preference
export function useReducedMotion(): boolean {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handleChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };

    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', handleChange);
      return () => mediaQuery.removeEventListener('change', handleChange);
    } else {
      // Fallback for older browsers
      mediaQuery.addListener(handleChange);
      return () => mediaQuery.removeListener(handleChange);
    }
  }, []);

  return prefersReducedMotion;
}

// Hook for high contrast preference
export function useHighContrast(): boolean {
  const [prefersHighContrast, setPrefersHighContrast] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-contrast: high)');
    setPrefersHighContrast(mediaQuery.matches);

    const handleChange = (e: MediaQueryListEvent) => {
      setPrefersHighContrast(e.matches);
    };

    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', handleChange);
      return () => mediaQuery.removeEventListener('change', handleChange);
    } else {
      // Fallback for older browsers
      mediaQuery.addListener(handleChange);
      return () => mediaQuery.removeListener(handleChange);
    }
  }, []);

  return prefersHighContrast;
}

// Hook for color scheme preference
export function useColorScheme(): 'light' | 'dark' | null {
  const [colorScheme, setColorScheme] = useState<'light' | 'dark' | null>(null);

  useEffect(() => {
    const darkMediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const lightMediaQuery = window.matchMedia('(prefers-color-scheme: light)');

    const updateColorScheme = () => {
      if (darkMediaQuery.matches) {
        setColorScheme('dark');
      } else if (lightMediaQuery.matches) {
        setColorScheme('light');
      } else {
        setColorScheme(null);
      }
    };

    updateColorScheme();

    const handleDarkChange = () => updateColorScheme();
    const handleLightChange = () => updateColorScheme();

    if (darkMediaQuery.addEventListener) {
      darkMediaQuery.addEventListener('change', handleDarkChange);
      lightMediaQuery.addEventListener('change', handleLightChange);
      
      return () => {
        darkMediaQuery.removeEventListener('change', handleDarkChange);
        lightMediaQuery.removeEventListener('change', handleLightChange);
      };
    } else {
      // Fallback for older browsers
      darkMediaQuery.addListener(handleDarkChange);
      lightMediaQuery.addListener(handleLightChange);
      
      return () => {
        darkMediaQuery.removeListener(handleDarkChange);
        lightMediaQuery.removeListener(handleLightChange);
      };
    }
  }, []);

  return colorScheme;
}

// Hook for managing skip links
export function useSkipLinks(links: Array<{ href: string; label: string }>) {
  const skipLinksRef = useRef<HTMLDivElement>(null);
  const [showSkipLinks, setShowSkipLinks] = useState(false);

  useEffect(() => {
    const handleFocus = (e: FocusEvent) => {
      if (skipLinksRef.current?.contains(e.target as Node)) {
        setShowSkipLinks(true);
      }
    };

    const handleBlur = (e: FocusEvent) => {
      if (!skipLinksRef.current?.contains(e.relatedTarget as Node)) {
        setShowSkipLinks(false);
      }
    };

    document.addEventListener('focusin', handleFocus);
    document.addEventListener('focusout', handleBlur);

    return () => {
      document.removeEventListener('focusin', handleFocus);
      document.removeEventListener('focusout', handleBlur);
    };
  }, []);

  return {
    skipLinksRef,
    showSkipLinks,
    links,
  };
}

// Combined accessibility hook for common patterns
export function useAccessibleModal(isOpen: boolean) {
  const modalRef = useFocusTrap(isOpen, { restoreFocus: true });
  const { announce } = useScreenReader();
  
  useEscapeKey(() => {
    // Modal should provide its own close function
  }, isOpen);

  useEffect(() => {
    if (isOpen) {
      // Announce modal opening
      announce('Dialog opened', 'assertive');
      
      // Prevent body scroll
      document.body.style.overflow = 'hidden';
      
      // Add inert attribute to main content
      const mainContent = document.querySelector('main');
      if (mainContent) {
        mainContent.setAttribute('inert', '');
      }
    } else {
      // Restore body scroll
      document.body.style.overflow = '';
      
      // Remove inert attribute
      const mainContent = document.querySelector('main');
      if (mainContent) {
        mainContent.removeAttribute('inert');
      }
    }
  }, [isOpen, announce]);

  return modalRef;
}

// All hooks are already exported above as functions