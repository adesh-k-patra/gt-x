import { forwardRef, HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';
import { useSkipLinks } from '@/hooks/use-accessibility';

/**
 * Skip Links Component
 * Provides keyboard navigation shortcuts for screen reader and keyboard users
 */

interface SkipLink {
  href: string;
  label: string;
  shortcut?: string;
}

interface SkipLinksProps extends HTMLAttributes<HTMLDivElement> {
  links?: SkipLink[];
  position?: 'top-left' | 'top-center' | 'top-right';
  showOnFocus?: boolean;
}

const defaultLinks: SkipLink[] = [
  { href: '#main-content', label: 'Skip to main content', shortcut: 'Alt+M' },
];

const positionClasses = {
  'top-left': 'top-4 left-4',
  'top-center': 'top-4 left-1/2 -translate-x-1/2',
  'top-right': 'top-4 right-4',
};

const SkipLinks = forwardRef<HTMLDivElement, SkipLinksProps>(
  ({
    links = defaultLinks,
    position = 'top-left',
    showOnFocus = true,
    className,
    ...props
  }, ref) => {
    const { skipLinksRef, showSkipLinks } = useSkipLinks(links);

    const containerClasses = cn(
      // Base positioning
      'fixed z-[9999] flex flex-col gap-2',
      positionClasses[position],
      
      // Show/hide behavior
      showOnFocus && !showSkipLinks && '-translate-y-full opacity-0',
      showOnFocus && showSkipLinks && 'translate-y-0 opacity-100',
      
      // Smooth transitions (respecting reduced motion)
      'transition-all duration-200 ease-in-out',
      
      className
    );

    const linkClasses = cn(
      // Base styling
      'inline-flex items-center justify-center',
      'px-4 py-2 text-sm font-medium',
      'bg-primary text-primary-foreground',
      'border-2 border-transparent',
      'rounded-md shadow-lg',
      
      // Focus styling
      'focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2',
      'focus:border-primary-foreground',
      
      // Hover effects
      'hover:bg-primary/90 hover:shadow-xl',
      
      // High contrast mode
      'high-contrast:border-white high-contrast:bg-black high-contrast:text-white',
      
      // Transitions
      'transition-all duration-150 ease-in-out',
      
      // Touch optimization
      'touch-manipulation min-h-[44px] min-w-[44px]'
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
          skipLinksRef.current = node;
        }}
        className={containerClasses}
        role="navigation"
        aria-label="Skip links"
        data-testid="skip-links"
        {...props}
      >
        {links.map((link, index) => (
          <a
            key={index}
            href={link.href}
            className={linkClasses}
            data-testid={`skip-link-${index}`}
            onClick={(e) => {
              // Ensure target element receives focus
              const target = document.querySelector(link.href);
              if (target) {
                e.preventDefault();
                const targetElement = target as HTMLElement;
                
                // Make sure target is focusable
                if (targetElement.getAttribute('tabindex') === null) {
                  targetElement.setAttribute('tabindex', '-1');
                }
                
                targetElement.focus();
                targetElement.scrollIntoView({ 
                  behavior: 'smooth', 
                  block: 'start' 
                });
                
                // Remove temporary tabindex after focus
                if (targetElement.getAttribute('tabindex') === '-1') {
                  setTimeout(() => {
                    targetElement.removeAttribute('tabindex');
                  }, 100);
                }
              }
            }}
          >
            <span>{link.label}</span>
            {link.shortcut && (
              <span className="ml-2 text-xs opacity-75 sr-only sm:not-sr-only">
                ({link.shortcut})
              </span>
            )}
          </a>
        ))}
      </div>
    );
  }
);

SkipLinks.displayName = 'SkipLinks';

export default SkipLinks;