import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { useReducedMotion, useHighContrast, useColorScheme } from '@/hooks/use-accessibility';

/**
 * Accessibility Context Provider
 * Provides global accessibility state and utilities
 */

interface AccessibilityContextValue {
  // User preferences
  prefersReducedMotion: boolean;
  prefersHighContrast: boolean;
  colorScheme: 'light' | 'dark' | null;
  
  // Keyboard navigation state
  isKeyboardUser: boolean;
  
  // Screen reader detection
  hasScreenReader: boolean;
  
  // Font size preference
  fontSizeScale: number;
  
  // Actions
  setFontSizeScale: (scale: number) => void;
  announceMessage: (message: string, priority?: 'polite' | 'assertive') => void;
}

const AccessibilityContext = createContext<AccessibilityContextValue | undefined>(undefined);

interface AccessibilityProviderProps {
  children: ReactNode;
}

export function AccessibilityProvider({ children }: AccessibilityProviderProps) {
  const prefersReducedMotion = useReducedMotion();
  const prefersHighContrast = useHighContrast();
  const colorScheme = useColorScheme();
  
  const [isKeyboardUser, setIsKeyboardUser] = useState(false);
  const [hasScreenReader, setHasScreenReader] = useState(false);
  const [fontSizeScale, setFontSizeScale] = useState(1);
  const [announcer, setAnnouncer] = useState<HTMLElement | null>(null);

  // Detect keyboard usage
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Tab') {
        setIsKeyboardUser(true);
      }
    };

    const handleMouseDown = () => {
      setIsKeyboardUser(false);
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleMouseDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleMouseDown);
    };
  }, []);

  // Detect screen reader
  useEffect(() => {
    // Screen reader detection heuristics
    const detectScreenReader = () => {
      // Check for common screen reader properties
      const hasAriaLive = document.querySelector('[aria-live]') !== null;
      const hasScreenReaderClass = document.querySelector('.sr-only') !== null;
      
      // Check for screen reader specific CSS
      const style = document.createElement('style');
      style.textContent = '.screen-reader-test { position: absolute; left: -10000px; }';
      document.head.appendChild(style);
      
      const testElement = document.createElement('div');
      testElement.className = 'screen-reader-test';
      testElement.textContent = 'test';
      document.body.appendChild(testElement);
      
      const isOffScreen = testElement.offsetLeft < -5000;
      
      document.head.removeChild(style);
      document.body.removeChild(testElement);
      
      // Additional checks
      const hasHighContrast = window.matchMedia('(prefers-contrast: high)').matches;
      const hasForcedColors = window.matchMedia('(forced-colors: active)').matches;
      const hasReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      
      // If multiple accessibility features are active, likely using assistive technology
      const accessibilityScore = [
        hasAriaLive,
        hasScreenReaderClass,
        isOffScreen,
        hasHighContrast,
        hasForcedColors,
        hasReducedMotion
      ].filter(Boolean).length;
      
      return accessibilityScore >= 2;
    };

    // Delay detection to allow page to fully load
    const timeout = setTimeout(() => {
      setHasScreenReader(detectScreenReader());
    }, 1000);

    return () => clearTimeout(timeout);
  }, []);

  // Create live region for announcements
  useEffect(() => {
    const liveRegion = document.createElement('div');
    liveRegion.setAttribute('aria-live', 'polite');
    liveRegion.setAttribute('aria-atomic', 'true');
    liveRegion.className = 'sr-only';
    liveRegion.id = 'accessibility-announcements';
    
    document.body.appendChild(liveRegion);
    setAnnouncer(liveRegion);

    return () => {
      if (document.body.contains(liveRegion)) {
        document.body.removeChild(liveRegion);
      }
    };
  }, []);

  // Apply accessibility preferences to document
  useEffect(() => {
    const root = document.documentElement;
    
    // Apply reduced motion
    if (prefersReducedMotion) {
      root.classList.add('reduce-motion');
    } else {
      root.classList.remove('reduce-motion');
    }
    
    // Apply high contrast
    if (prefersHighContrast) {
      root.classList.add('high-contrast');
    } else {
      root.classList.remove('high-contrast');
    }
    
    // Apply keyboard user class
    if (isKeyboardUser) {
      root.classList.add('keyboard-user');
    } else {
      root.classList.remove('keyboard-user');
    }
    
    // Apply screen reader class
    if (hasScreenReader) {
      root.classList.add('screen-reader-user');
    } else {
      root.classList.remove('screen-reader-user');
    }
    
    // Apply font size scale
    root.style.setProperty('--accessibility-font-scale', fontSizeScale.toString());
    
  }, [prefersReducedMotion, prefersHighContrast, isKeyboardUser, hasScreenReader, fontSizeScale]);

  const announceMessage = (message: string, priority: 'polite' | 'assertive' = 'polite') => {
    if (!announcer) return;
    
    announcer.setAttribute('aria-live', priority);
    announcer.textContent = message;
    
    // Clear after announcement
    setTimeout(() => {
      if (announcer.textContent === message) {
        announcer.textContent = '';
      }
    }, 1000);
  };

  const contextValue: AccessibilityContextValue = {
    prefersReducedMotion,
    prefersHighContrast,
    colorScheme,
    isKeyboardUser,
    hasScreenReader,
    fontSizeScale,
    setFontSizeScale,
    announceMessage,
  };

  return (
    <AccessibilityContext.Provider value={contextValue}>
      {children}
    </AccessibilityContext.Provider>
  );
}

export function useAccessibility(): AccessibilityContextValue {
  const context = useContext(AccessibilityContext);
  if (context === undefined) {
    throw new Error('useAccessibility must be used within an AccessibilityProvider');
  }
  return context;
}

export { AccessibilityContext };