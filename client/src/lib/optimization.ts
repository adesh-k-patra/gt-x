// Advanced optimization utilities for better performance
import { lazy, ComponentType } from 'react';

// Lazy loading with retry mechanism
export function createRetryableLazy<T extends ComponentType<any>>(
  importFn: () => Promise<{ default: T }>,
  componentName: string,
  maxRetries = 3
): React.LazyExoticComponent<T> {
  return lazy(async () => {
    let lastError: Error | null = null;
    
    for (let attempt = 1; attempt <= maxRetries; attempt++) {
      try {
        const module = await importFn();
        return module;
      } catch (error) {
        lastError = error as Error;
        console.warn(`Failed to load ${componentName} (attempt ${attempt}/${maxRetries}):`, error);
        
        // Wait before retrying (exponential backoff)
        if (attempt < maxRetries) {
          await new Promise(resolve => setTimeout(resolve, Math.pow(2, attempt) * 1000));
        }
      }
    }
    
    throw new Error(`Failed to load ${componentName} after ${maxRetries} attempts: ${lastError?.message}`);
  });
}

// Preload critical chunks
export function preloadComponent(importFn: () => Promise<any>) {
  if (typeof window !== 'undefined') {
    // Use requestIdleCallback for non-blocking preloading
    if ('requestIdleCallback' in window) {
      requestIdleCallback(() => {
        importFn().catch(() => {
          // Silently fail for preloading
        });
      });
    } else {
      // Fallback for browsers without requestIdleCallback
      setTimeout(() => {
        importFn().catch(() => {
          // Silently fail for preloading
        });
      }, 0);
    }
  }
}

// Create optimized chart imports
export const lazyLoadChartComponents = () => {
  return {
    LineChart: lazy(() => 
      import('recharts').then(module => ({ default: module.LineChart }))
    ),
    AreaChart: lazy(() => 
      import('recharts').then(module => ({ default: module.AreaChart }))
    ),
    BarChart: lazy(() => 
      import('recharts').then(module => ({ default: module.BarChart }))
    ),
    PieChart: lazy(() => 
      import('recharts').then(module => ({ default: module.PieChart }))
    ),
    ResponsiveContainer: lazy(() => 
      import('recharts').then(module => ({ default: module.ResponsiveContainer }))
    ),
  };
};

// Resource loading priority manager
export class ResourcePriorityManager {
  private static instance: ResourcePriorityManager;
  private preloadedResources = new Set<string>();
  
  static getInstance(): ResourcePriorityManager {
    if (!ResourcePriorityManager.instance) {
      ResourcePriorityManager.instance = new ResourcePriorityManager();
    }
    return ResourcePriorityManager.instance;
  }
  
  // Preload critical route components
  preloadCriticalRoutes() {
    const criticalRoutes = [
      () => import('@/pages/admin/dashboard-new'),
      () => import('@/pages/member/dashboard-new'),
      () => import('@/pages/login'),
    ];
    
    criticalRoutes.forEach(importFn => {
      preloadComponent(importFn);
    });
  }
  
  // Preload based on user behavior
  preloadOnHover(routeImport: () => Promise<any>, routeName: string) {
    if (this.preloadedResources.has(routeName)) return;
    
    this.preloadedResources.add(routeName);
    preloadComponent(routeImport);
  }
  
  // Prefetch next likely page based on current route
  prefetchNextPage(currentRoute: string) {
    const routeMap: Record<string, () => Promise<any>> = {
      '/admin/dashboard': () => import('@/pages/admin/analytics'),
      '/admin/analytics': () => import('@/pages/admin/treasury-new'),
      '/admin/treasury': () => import('@/pages/admin/team'),
      '/member/dashboard': () => import('@/pages/member/analytics'),
    };
    
    const nextRoute = routeMap[currentRoute];
    if (nextRoute) {
      preloadComponent(nextRoute);
    }
  }
}

// Image optimization helpers
export interface OptimizedImageProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  priority?: boolean;
  sizes?: string;
  quality?: number;
  loading?: 'lazy' | 'eager';
}

export function generateOptimizedImageUrl(src: string, options: {
  width?: number;
  height?: number;
  quality?: number;
  format?: 'webp' | 'avif' | 'jpg' | 'png';
}): string {
  // For attached assets, return as-is (could be enhanced with image service)
  if (src.startsWith('/attached_assets/') || src.startsWith('@assets/')) {
    return src;
  }
  
  // For external images, could integrate with image optimization service
  // This is a placeholder for future image CDN integration
  return src;
}

// Bundle size analyzer (development only)
export function analyzeBundleSize() {
  if (process.env.NODE_ENV === 'development') {
    console.group('📦 Bundle Analysis');
    
    // Analyze performance entries
    const navigationEntries = performance.getEntriesByType('navigation') as PerformanceNavigationTiming[];
    const resourceEntries = performance.getEntriesByType('resource');
    
    if (navigationEntries.length > 0) {
      const nav = navigationEntries[0];
      console.log('⏱️ Page Load Time:', Math.round(nav.loadEventEnd - nav.fetchStart), 'ms');
    }
    
    // Group resources by type
    const resourceTypes: Record<string, PerformanceResourceTiming[]> = {};
    resourceEntries.forEach(entry => {
      const resource = entry as PerformanceResourceTiming;
      const url = new URL(resource.name);
      const extension = url.pathname.split('.').pop() || 'unknown';
      
      if (!resourceTypes[extension]) {
        resourceTypes[extension] = [];
      }
      resourceTypes[extension].push(resource);
    });
    
    // Log resource analysis
    Object.entries(resourceTypes).forEach(([type, resources]) => {
      const totalSize = resources.reduce((sum, r) => sum + (r.transferSize || 0), 0);
      const avgLoadTime = resources.reduce((sum, r) => sum + r.duration, 0) / resources.length;
      
      console.log(`📄 ${type.toUpperCase()}:`, {
        count: resources.length,
        totalSize: `${Math.round(totalSize / 1024)}KB`,
        avgLoadTime: `${Math.round(avgLoadTime)}ms`
      });
    });
    
    console.groupEnd();
  }
}

// Memory usage monitor
export function monitorMemoryUsage() {
  if ('performance' in window && 'memory' in (performance as any)) {
    const memory = (performance as any).memory;
    return {
      usedJSHeapSize: Math.round(memory.usedJSHeapSize / 1048576), // MB
      totalJSHeapSize: Math.round(memory.totalJSHeapSize / 1048576), // MB
      jsHeapSizeLimit: Math.round(memory.jsHeapSizeLimit / 1048576), // MB
    };
  }
  return null;
}

// Initialize optimizations
export function initializeOptimizations() {
  const resourceManager = ResourcePriorityManager.getInstance();
  
  // Preload critical routes after initial render
  setTimeout(() => {
    resourceManager.preloadCriticalRoutes();
  }, 1000);
  
  // Add hover preloading to navigation links
  document.addEventListener('mouseover', (event) => {
    const target = event.target as HTMLElement;
    const link = target.closest('a[href]') as HTMLAnchorElement;
    
    if (link && link.href.includes(window.location.origin)) {
      const route = new URL(link.href).pathname;
      // Implementation would need route-to-import mapping
      // resourceManager.preloadOnHover(importFn, route);
    }
  });
  
  // Memory monitoring (development only)
  if (process.env.NODE_ENV === 'development') {
    setInterval(() => {
      const memory = monitorMemoryUsage();
      if (memory && memory.usedJSHeapSize > 100) { // Warn if using more than 100MB
        console.warn('🧠 High memory usage:', memory);
      }
    }, 30000);
  }
}