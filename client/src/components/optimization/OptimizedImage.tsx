import { useState, useRef, useEffect, ImgHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';
import { generateOptimizedImageUrl } from '@/lib/optimization';

interface OptimizedImageProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'loading' | 'onError'> {
  src: string;
  alt: string;
  placeholder?: string;
  priority?: boolean;
  quality?: number;
  sizes?: string;
  fill?: boolean;
  onLoadStart?: () => void;
  onLoadComplete?: () => void;
  onError?: (error: Error) => void;
}

const OptimizedImage = ({
  src,
  alt,
  className,
  placeholder = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBmaWxsPSIjMzMzIi8+Cjwvc3ZnPgo=',
  priority = false,
  quality = 75,
  sizes,
  fill = false,
  onLoadStart,
  onLoadComplete,
  onError,
  ...props
}: OptimizedImageProps) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isInView, setIsInView] = useState(priority);
  const [hasError, setHasError] = useState(false);
  const [currentSrc, setCurrentSrc] = useState<string>('');
  const imgRef = useRef<HTMLImageElement>(null);
  const intersectionRef = useRef<HTMLDivElement>(null);

  // Generate optimized source
  useEffect(() => {
    if (isInView && src) {
      const optimizedSrc = generateOptimizedImageUrl(src, {
        quality,
        width: props.width ? Number(props.width) : undefined,
        height: props.height ? Number(props.height) : undefined,
      });
      setCurrentSrc(optimizedSrc);
    }
  }, [isInView, src, quality, props.width, props.height]);

  // Intersection Observer for lazy loading
  useEffect(() => {
    if (priority || !intersectionRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsInView(true);
            observer.disconnect();
          }
        });
      },
      {
        rootMargin: '50px',
        threshold: 0.1,
      }
    );

    observer.observe(intersectionRef.current);

    return () => observer.disconnect();
  }, [priority]);

  // Handle load events
  const handleLoad = () => {
    setIsLoaded(true);
    onLoadComplete?.();
  };

  const handleLoadStart = () => {
    onLoadStart?.();
  };

  const handleError = () => {
    setHasError(true);
    onError?.(new Error(`Failed to load image: ${src}`));
  };

  // Preload critical images
  useEffect(() => {
    if (priority && src) {
      const img = new Image();
      img.src = generateOptimizedImageUrl(src, { quality });
      img.onload = () => setIsLoaded(true);
      img.onerror = handleError;
    }
  }, [priority, src, quality]);

  const imageClasses = cn(
    'transition-opacity duration-300',
    fill && 'absolute inset-0 w-full h-full object-cover',
    !fill && 'block',
    className
  );

  const containerClasses = cn(
    'relative overflow-hidden', // Always relative for positioning
    fill && 'w-full h-full',
    !fill && 'inline-block'
  );

  return (
    <div 
      ref={intersectionRef} 
      className={containerClasses}
    >
      {/* Placeholder */}
      {!isLoaded && (
        <img
          src={placeholder}
          alt=""
          className={cn(
            imageClasses,
            'blur-sm',
            hasError && 'hidden'
          )}
          aria-hidden="true"
          style={{
            ...props.style,
            opacity: isLoaded ? 0 : 1,
          }}
        />
      )}

      {/* Main image */}
      {isInView && currentSrc && !hasError && (
        <img
          ref={imgRef}
          src={currentSrc}
          alt={alt}
          className={cn(
            imageClasses,
            !isLoaded && 'opacity-0'
          )}
          onLoad={handleLoad}
          onLoadStart={handleLoadStart}
          onError={handleError}
          sizes={sizes}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          data-testid={`img-${alt.replace(/\s+/g, '-').toLowerCase()}`}
          {...props}
          style={{
            ...props.style,
            opacity: isLoaded ? 1 : 0,
          }}
        />
      )}

      {/* Error fallback */}
      {hasError && (
        <div 
          className={cn(
            imageClasses,
            'bg-gray-800 flex items-center justify-center text-gray-400 text-sm'
          )}
          style={props.style}
        >
          Failed to load image
        </div>
      )}

      {/* Loading indicator */}
      {isInView && currentSrc && !isLoaded && !hasError && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-900/50 rounded">
          <div className="animate-spin w-6 h-6 border-2 border-white border-t-transparent rounded-full" />
        </div>
      )}
    </div>
  );
};

export default OptimizedImage;