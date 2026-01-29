import { forwardRef, HTMLAttributes, useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';
import { useLiveRegion } from '@/hooks/use-accessibility';

/**
 * Live Region Component
 * Provides screen reader announcements for dynamic content updates
 */

interface LiveRegionProps extends HTMLAttributes<HTMLDivElement> {
  priority?: 'polite' | 'assertive' | 'off';
  atomic?: boolean;
  relevant?: 'additions' | 'removals' | 'text' | 'all';
  busy?: boolean;
  initialMessage?: string;
}

const LiveRegion = forwardRef<HTMLDivElement, LiveRegionProps>(
  ({
    priority = 'polite',
    atomic = true,
    relevant = 'all',
    busy = false,
    initialMessage = '',
    className,
    children,
    ...props
  }, ref) => {
    const { liveRegionRef, message, announce, clear } = useLiveRegion(initialMessage);
    const previousMessage = useRef<string>('');

    // Update live region when children change
    useEffect(() => {
      if (typeof children === 'string' && children !== previousMessage.current) {
        announce(children, priority);
        previousMessage.current = children;
      }
    }, [children, announce, priority]);

    const liveRegionClasses = cn(
      // Visually hidden but accessible to screen readers
      'sr-only',
      
      // Ensure it's not completely hidden from assistive technology
      'absolute w-px h-px overflow-hidden whitespace-nowrap',
      'border-0 p-0 m-0',
      '[clip:rect(0,0,0,0)]',
      
      className
    );

    return (
      <div
        ref={(node) => {
          if (ref) {
            if (typeof ref === 'function') {
              ref(node);
            } else {
              ref.current = node;
            }
          }
          liveRegionRef.current = node;
        }}
        className={liveRegionClasses}
        role="status"
        aria-live={priority}
        aria-atomic={atomic}
        aria-relevant={relevant}
        aria-busy={busy}
        data-testid="live-region"
        {...props}
      >
        {message || children}
      </div>
    );
  }
);

LiveRegion.displayName = 'LiveRegion';

// Pre-configured variants
export const PoliteRegion = forwardRef<HTMLDivElement, Omit<LiveRegionProps, 'priority'>>(
  (props, ref) => (
    <LiveRegion ref={ref} priority="polite" {...props} />
  )
);

export const AssertiveRegion = forwardRef<HTMLDivElement, Omit<LiveRegionProps, 'priority'>>(
  (props, ref) => (
    <LiveRegion ref={ref} priority="assertive" {...props} />
  )
);

export const StatusRegion = forwardRef<HTMLDivElement, Omit<LiveRegionProps, 'priority' | 'relevant'>>(
  (props, ref) => (
    <LiveRegion 
      ref={ref} 
      priority="polite" 
      relevant="all"
      role="status"
      {...props} 
    />
  )
);

export const AlertRegion = forwardRef<HTMLDivElement, Omit<LiveRegionProps, 'priority' | 'atomic'>>(
  (props, ref) => (
    <LiveRegion 
      ref={ref} 
      priority="assertive" 
      atomic={true}
      role="alert"
      {...props} 
    />
  )
);

PoliteRegion.displayName = 'PoliteRegion';
AssertiveRegion.displayName = 'AssertiveRegion';
StatusRegion.displayName = 'StatusRegion';
AlertRegion.displayName = 'AlertRegion';

export default LiveRegion;