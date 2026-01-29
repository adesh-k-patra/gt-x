import { useEffect, useRef } from 'react';

interface UserEvent {
  type: 'click' | 'scroll' | 'focus' | 'form_submit' | 'error' | 'page_view';
  element?: string;
  page: string;
  timestamp: number;
  userId?: string;
  sessionId: string;
  data?: Record<string, any>;
}

interface UserAnalyticsProps {
  userId?: string;
  enableHeatmap?: boolean;
  enableScrollTracking?: boolean;
  enableErrorTracking?: boolean;
  onEvent?: (event: UserEvent) => void;
}

export function UserAnalytics({
  userId,
  enableHeatmap = true,
  enableScrollTracking = true,
  enableErrorTracking = true,
  onEvent
}: UserAnalyticsProps) {
  const sessionId = useRef(generateSessionId());
  const events = useRef<UserEvent[]>([]);
  const scrollDepth = useRef(0);

  function generateSessionId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }

  const trackEvent = (event: Omit<UserEvent, 'sessionId' | 'timestamp'>) => {
    const fullEvent: UserEvent = {
      ...event,
      sessionId: sessionId.current,
      timestamp: Date.now(),
      userId
    };

    events.current.push(fullEvent);
    onEvent?.(fullEvent);

    // Store events in localStorage for offline capability
    try {
      const stored = localStorage.getItem('analytics_events') || '[]';
      const storedEvents = JSON.parse(stored);
      storedEvents.push(fullEvent);
      
      // Keep only last 100 events to prevent storage bloat
      if (storedEvents.length > 100) {
        storedEvents.splice(0, storedEvents.length - 100);
      }
      
      localStorage.setItem('analytics_events', JSON.stringify(storedEvents));
    } catch (error) {
      console.warn('Failed to store analytics event:', error);
    }
  };

  useEffect(() => {
    // Track page view
    trackEvent({
      type: 'page_view',
      page: window.location.pathname,
      data: {
        referrer: document.referrer,
        userAgent: navigator.userAgent,
        viewport: {
          width: window.innerWidth,
          height: window.innerHeight
        }
      }
    });

    // Click tracking with heatmap data
    const handleClick = (e: MouseEvent) => {
      if (!enableHeatmap) return;

      const target = e.target as HTMLElement;
      const rect = target.getBoundingClientRect();
      
      trackEvent({
        type: 'click',
        element: target.tagName.toLowerCase(),
        page: window.location.pathname,
        data: {
          x: e.clientX,
          y: e.clientY,
          elementX: e.clientX - rect.left,
          elementY: e.clientY - rect.top,
          elementSelector: getElementSelector(target),
          testId: target.getAttribute('data-testid')
        }
      });
    };

    // Scroll tracking
    const handleScroll = () => {
      if (!enableScrollTracking) return;

      const scrollPercentage = Math.round(
        (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100
      );

      if (scrollPercentage > scrollDepth.current) {
        scrollDepth.current = scrollPercentage;
        
        // Track major scroll milestones
        if (scrollPercentage > 0 && scrollPercentage % 25 === 0) {
          trackEvent({
            type: 'scroll',
            page: window.location.pathname,
            data: {
              depth: scrollPercentage,
              scrollY: window.scrollY
            }
          });
        }
      }
    };

    // Focus tracking for accessibility insights
    const handleFocus = (e: FocusEvent) => {
      const target = e.target as HTMLElement;
      
      trackEvent({
        type: 'focus',
        element: target.tagName.toLowerCase(),
        page: window.location.pathname,
        data: {
          elementSelector: getElementSelector(target),
          testId: target.getAttribute('data-testid'),
          focusMethod: e.isTrusted ? 'user' : 'programmatic'
        }
      });
    };

    // Form submission tracking
    const handleFormSubmit = (e: SubmitEvent) => {
      const form = e.target as HTMLFormElement;
      
      trackEvent({
        type: 'form_submit',
        element: 'form',
        page: window.location.pathname,
        data: {
          formId: form.id,
          formClass: form.className,
          testId: form.getAttribute('data-testid')
        }
      });
    };

    // Error tracking
    const handleError = (e: ErrorEvent) => {
      if (!enableErrorTracking) return;

      trackEvent({
        type: 'error',
        page: window.location.pathname,
        data: {
          message: e.message,
          filename: e.filename,
          lineno: e.lineno,
          colno: e.colno,
          stack: e.error?.stack
        }
      });
    };

    // Promise rejection tracking
    const handleUnhandledRejection = (e: PromiseRejectionEvent) => {
      if (!enableErrorTracking) return;

      trackEvent({
        type: 'error',
        page: window.location.pathname,
        data: {
          type: 'unhandled_promise_rejection',
          reason: e.reason
        }
      });
    };

    // Add event listeners
    document.addEventListener('click', handleClick);
    document.addEventListener('scroll', handleScroll, { passive: true });
    document.addEventListener('focusin', handleFocus);
    document.addEventListener('submit', handleFormSubmit);
    
    if (enableErrorTracking) {
      window.addEventListener('error', handleError);
      window.addEventListener('unhandledrejection', handleUnhandledRejection);
    }

    return () => {
      document.removeEventListener('click', handleClick);
      document.removeEventListener('scroll', handleScroll);
      document.removeEventListener('focusin', handleFocus);
      document.removeEventListener('submit', handleFormSubmit);
      
      if (enableErrorTracking) {
        window.removeEventListener('error', handleError);
        window.removeEventListener('unhandledrejection', handleUnhandledRejection);
      }
    };
  }, [userId, enableHeatmap, enableScrollTracking, enableErrorTracking]);

  // Helper function to generate CSS selector for element
  function getElementSelector(element: HTMLElement): string {
    if (element.id) {
      return `#${element.id}`;
    }
    
    if (element.className) {
      return `.${element.className.split(' ').join('.')}`;
    }
    
    let selector = element.tagName.toLowerCase();
    let parent = element.parentElement;
    
    while (parent && parent !== document.body) {
      const index = Array.from(parent.children).indexOf(element) + 1;
      selector = `${parent.tagName.toLowerCase()}:nth-child(${index}) > ${selector}`;
      element = parent;
      parent = parent.parentElement;
    }
    
    return selector;
  }

  // Send analytics data to server periodically
  useEffect(() => {
    const sendAnalytics = async () => {
      try {
        const stored = localStorage.getItem('analytics_events');
        if (!stored) return;

        const events = JSON.parse(stored);
        if (events.length === 0) return;

        // In a real app, send to analytics service
        console.log('Sending analytics data:', events);

        // Clear sent events
        localStorage.removeItem('analytics_events');
      } catch (error) {
        console.warn('Failed to send analytics:', error);
      }
    };

    // Send data every 5 minutes
    const interval = setInterval(sendAnalytics, 5 * 60 * 1000);
    
    // Send data when user leaves
    const handleBeforeUnload = () => {
      sendAnalytics();
    };
    
    window.addEventListener('beforeunload', handleBeforeUnload);

    return () => {
      clearInterval(interval);
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, []);

  return null;
}