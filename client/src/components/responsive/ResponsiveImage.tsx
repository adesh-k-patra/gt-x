import { forwardRef, ImgHTMLAttributes, useState } from 'react';
import { cn } from '@/lib/utils';
import { useResponsive } from '@/hooks/use-responsive';
import OptimizedImage from '@/components/optimization/OptimizedImage';

interface ResponsiveImageProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'srcSet' | 'sizes' | 'onError'> {
  // Image sources
  src: string;
  alt: string;
  
  // Responsive source configuration
  sources?: {
    mobile?: { src: string; width?: number };
    tablet?: { src: string; width?: number };
    desktop?: { src: string; width?: number };
    ultrawide?: { src: string; width?: number };
    retina?: { src: string; width?: number };
  };
  
  // Sizes for srcSet
  sizes?: string | {
    mobile?: string;
    tablet?: string;
    desktop?: string;
    ultrawide?: string;
  };
  
  // Aspect ratio
  aspectRatio?: 'auto' | 'square' | 'video' | 'cinema' | 'photo' | 'portrait' | 'golden' | 'ultra-wide' | 'mobile' | string;
  
  // Responsive aspect ratios
  responsiveAspectRatio?: {
    mobile?: ResponsiveImageProps['aspectRatio'];
    tablet?: ResponsiveImageProps['aspectRatio'];
    desktop?: ResponsiveImageProps['aspectRatio'];
    ultrawide?: ResponsiveImageProps['aspectRatio'];
  };
  
  // Object fit
  fit?: 'cover' | 'contain' | 'fill' | 'none' | 'scale-down';
  
  // Loading behavior
  loading?: 'lazy' | 'eager';
  priority?: boolean;
  
  // Placeholder
  placeholder?: string;
  blurDataURL?: string;
  
  // Quality
  quality?: number;
  
  // Container styling
  containerClassName?: string;
  
  // Error handling
  fallback?: string;
  onImageError?: (error: Error) => void;
  onLoadComplete?: () => void;
  
  'data-testid'?: string;
}

const aspectRatioClasses = {
  auto: 'aspect-auto',
  square: 'aspect-square',
  video: 'aspect-video',
  cinema: 'aspect-cinema',
  photo: 'aspect-photo',
  portrait: 'aspect-portrait',
  golden: 'aspect-golden',
  'ultra-wide': 'aspect-ultra-wide',
  mobile: 'aspect-mobile',
};

const fitClasses = {
  cover: 'object-cover',
  contain: 'object-contain',
  fill: 'object-fill',
  none: 'object-none',
  'scale-down': 'object-scale-down',
};

const ResponsiveImage = forwardRef<HTMLImageElement, ResponsiveImageProps>(
  ({
    src,
    alt,
    sources,
    sizes = '100vw',
    aspectRatio = 'auto',
    responsiveAspectRatio,
    fit = 'cover',
    loading = 'lazy',
    priority = false,
    placeholder,
    blurDataURL,
    quality = 75,
    containerClassName,
    fallback,
    onImageError,
    onLoadComplete,
    className,
    ...props
  }, ref) => {
    const responsive = useResponsive();
    const [hasError, setHasError] = useState(false);
    
    // Get current source based on device
    const getCurrentSource = () => {
      if (!sources) return src;
      
      // Check for retina displays first
      if (responsive.isRetina && sources.retina) {
        return sources.retina.src;
      }
      
      switch (responsive.deviceType) {
        case '4k':
        case 'ultrawide':
          return sources.ultrawide?.src ?? sources.desktop?.src ?? sources.tablet?.src ?? sources.mobile?.src ?? src;
        case 'desktop':
          return sources.desktop?.src ?? sources.tablet?.src ?? sources.mobile?.src ?? src;
        case 'tablet':
          return sources.tablet?.src ?? sources.mobile?.src ?? src;
        case 'mobile':
        default:
          return sources.mobile?.src ?? src;
      }
    };
    
    // Get current aspect ratio
    const getCurrentAspectRatio = () => {
      if (!responsiveAspectRatio) return aspectRatio;
      
      switch (responsive.deviceType) {
        case '4k':
        case 'ultrawide':
          return responsiveAspectRatio.ultrawide ?? responsiveAspectRatio.desktop ?? responsiveAspectRatio.tablet ?? responsiveAspectRatio.mobile ?? aspectRatio;
        case 'desktop':
          return responsiveAspectRatio.desktop ?? responsiveAspectRatio.tablet ?? responsiveAspectRatio.mobile ?? aspectRatio;
        case 'tablet':
          return responsiveAspectRatio.tablet ?? responsiveAspectRatio.mobile ?? aspectRatio;
        case 'mobile':
        default:
          return responsiveAspectRatio.mobile ?? aspectRatio;
      }
    };
    
    // Generate sizes string
    const getSizes = () => {
      if (typeof sizes === 'string') return sizes;
      
      const sizeEntries = [];
      if (sizes.mobile) sizeEntries.push(`(max-width: 767px) ${sizes.mobile}`);
      if (sizes.tablet) sizeEntries.push(`(min-width: 768px) and (max-width: 1023px) ${sizes.tablet}`);
      if (sizes.desktop) sizeEntries.push(`(min-width: 1024px) and (max-width: 1919px) ${sizes.desktop}`);
      if (sizes.ultrawide) sizeEntries.push(`(min-width: 1920px) ${sizes.ultrawide}`);
      
      return sizeEntries.length > 0 ? sizeEntries.join(', ') : '100vw';
    };
    
    // Generate srcSet if sources are provided
    const generateSrcSet = () => {
      if (!sources) return undefined;
      
      const srcSetEntries = [];
      if (sources.mobile) srcSetEntries.push(`${sources.mobile.src} ${sources.mobile.width || 640}w`);
      if (sources.tablet) srcSetEntries.push(`${sources.tablet.src} ${sources.tablet.width || 1024}w`);
      if (sources.desktop) srcSetEntries.push(`${sources.desktop.src} ${sources.desktop.width || 1280}w`);
      if (sources.ultrawide) srcSetEntries.push(`${sources.ultrawide.src} ${sources.ultrawide.width || 1920}w`);
      if (sources.retina) srcSetEntries.push(`${sources.retina.src} ${sources.retina.width || 2560}w`);
      
      return srcSetEntries.length > 0 ? srcSetEntries.join(', ') : undefined;
    };
    
    const currentSource = getCurrentSource();
    const currentAspectRatio = getCurrentAspectRatio();
    const currentSizes = getSizes();
    const srcSet = generateSrcSet();
    
    const containerClasses = cn(
      // Base container
      'relative overflow-hidden',
      
      // Aspect ratio
      typeof currentAspectRatio === 'string' && currentAspectRatio in aspectRatioClasses
        ? aspectRatioClasses[currentAspectRatio as keyof typeof aspectRatioClasses]
        : currentAspectRatio !== 'auto' && `aspect-[${currentAspectRatio}]`,
      
      // Touch optimizations
      responsive.isTouchDevice && [
        'touch-optimized',
        'select-none'
      ],
      
      // High DPI optimizations
      responsive.isRetina && 'retina-optimized',
      
      containerClassName
    );
    
    const imageClasses = cn(
      // Base styling
      'w-full h-full',
      
      // Object fit
      fitClasses[fit],
      
      // Transitions (respecting reduced motion)
      !responsive.isReducedMotion && 'transition-opacity duration-300',
      
      // High DPI rendering
      responsive.isRetina && 'image-rendering-crisp-edges',
      
      className
    );
    
    const handleImageError = (error: Error) => {
      setHasError(true);
      onImageError?.(error);
    };
    
    const handleLoadComplete = () => {
      setHasError(false);
      onLoadComplete?.();
    };
    
    // Use fallback source if there's an error
    const finalSource = hasError && fallback ? fallback : currentSource;
    
    return (
      <div 
        className={containerClasses}
        data-responsive-image=""
        data-device-type={responsive.deviceType}
        data-aspect-ratio={currentAspectRatio}
      >
        <OptimizedImage
          ref={ref}
          src={finalSource}
          alt={alt}
          srcSet={srcSet}
          sizes={currentSizes}
          className={imageClasses}
          loading={loading}
          priority={priority}
          placeholder={placeholder}
          quality={quality}
          onError={handleImageError}
          onLoadComplete={handleLoadComplete}
          {...props}
        />
      </div>
    );
  }
);

ResponsiveImage.displayName = 'ResponsiveImage';

export default ResponsiveImage;