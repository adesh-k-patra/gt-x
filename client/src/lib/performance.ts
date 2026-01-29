// Performance monitoring utilities

// Declare global analytics types
declare global {
  interface Window {
    gtag?: (...args: any[]) => void;
    posthog?: {
      capture: (event: string, properties: Record<string, any>) => void;
    };
  }
}

export interface PerformanceMetric {
  name: string;
  value: number;
  id: string;
  entries?: PerformanceEntry[];
}

export interface WebVitalMetric extends PerformanceMetric {
  delta: number;
  rating: 'good' | 'needs-improvement' | 'poor';
}

// Performance thresholds based on Core Web Vitals
export const PERFORMANCE_THRESHOLDS = {
  LCP: { good: 2500, poor: 4000 },
  FID: { good: 100, poor: 300 },
  CLS: { good: 0.1, poor: 0.25 },
  FCP: { good: 1800, poor: 3000 },
  TTFB: { good: 800, poor: 1800 }
};

// Get rating for a metric
export function getRating(metricName: keyof typeof PERFORMANCE_THRESHOLDS, value: number): 'good' | 'needs-improvement' | 'poor' {
  const thresholds = PERFORMANCE_THRESHOLDS[metricName];
  if (value <= thresholds.good) return 'good';
  if (value <= thresholds.poor) return 'needs-improvement';
  return 'poor';
}

// Performance observer for custom metrics
export class PerformanceMonitor {
  private static instance: PerformanceMonitor;
  private observers: PerformanceObserver[] = [];
  private metrics: Map<string, PerformanceMetric> = new Map();

  static getInstance(): PerformanceMonitor {
    if (!PerformanceMonitor.instance) {
      PerformanceMonitor.instance = new PerformanceMonitor();
    }
    return PerformanceMonitor.instance;
  }

  // Start monitoring specific performance entries
  startMonitoring(entryTypes: string[] = ['navigation', 'resource', 'paint', 'largest-contentful-paint']) {
    if (!('PerformanceObserver' in window)) {
      console.warn('PerformanceObserver not supported');
      return;
    }

    entryTypes.forEach(entryType => {
      try {
        const observer = new PerformanceObserver((list) => {
          list.getEntries().forEach(entry => {
            this.recordMetric({
              name: entry.name || entryType,
              value: entry.duration || 0,
              id: `${entryType}-${Date.now()}`,
              entries: [entry]
            });
          });
        });

        observer.observe({ entryTypes: [entryType] });
        this.observers.push(observer);
      } catch (error) {
        console.warn(`Failed to observe ${entryType}:`, error);
      }
    });
  }

  // Record custom performance metric
  recordMetric(metric: PerformanceMetric) {
    this.metrics.set(metric.id, metric);
    this.sendToAnalytics(metric);
  }

  // Measure React component render time
  measureComponent<T>(name: string, fn: () => T): T {
    const startTime = performance.now();
    const result = fn();
    const endTime = performance.now();
    
    this.recordMetric({
      name: `component-${name}`,
      value: endTime - startTime,
      id: `${name}-${Date.now()}`
    });
    
    return result;
  }

  // Measure async operations
  async measureAsync<T>(name: string, fn: () => Promise<T>): Promise<T> {
    const startTime = performance.now();
    const result = await fn();
    const endTime = performance.now();
    
    this.recordMetric({
      name: `async-${name}`,
      value: endTime - startTime,
      id: `${name}-${Date.now()}`
    });
    
    return result;
  }

  // Get all recorded metrics
  getMetrics(): Map<string, PerformanceMetric> {
    return new Map(this.metrics);
  }

  // Clear metrics
  clearMetrics() {
    this.metrics.clear();
  }

  // Send metrics to analytics service
  private sendToAnalytics(metric: PerformanceMetric) {
    // In development, just log to console
    if (process.env.NODE_ENV === 'development') {
      console.log('Performance metric:', metric);
      return;
    }

    // In production, send to your analytics service
    // Example implementations:
    
    // Google Analytics 4
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', 'performance_metric', {
        metric_name: metric.name,
        metric_value: Math.round(metric.value),
        custom_parameter_1: metric.id
      });
    }

    // PostHog
    if (typeof window !== 'undefined' && window.posthog) {
      window.posthog.capture('performance_metric', {
        metric_name: metric.name,
        metric_value: metric.value,
        metric_id: metric.id
      });
    }

    // Custom endpoint
    if (typeof fetch !== 'undefined') {
      fetch('/api/analytics/performance', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(metric)
      }).catch(console.error);
    }
  }

  // Cleanup observers
  disconnect() {
    this.observers.forEach(observer => observer.disconnect());
    this.observers = [];
  }
}

// React hook for performance monitoring
export function usePerformance() {
  const monitor = PerformanceMonitor.getInstance();

  return {
    measureComponent: monitor.measureComponent.bind(monitor),
    measureAsync: monitor.measureAsync.bind(monitor),
    recordMetric: monitor.recordMetric.bind(monitor),
    getMetrics: monitor.getMetrics.bind(monitor),
    clearMetrics: monitor.clearMetrics.bind(monitor)
  };
}

// Initialize performance monitoring
export function initializePerformanceMonitoring() {
  const monitor = PerformanceMonitor.getInstance();
  monitor.startMonitoring();

  // Measure initial page load
  window.addEventListener('load', () => {
    const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
    if (navigation) {
      monitor.recordMetric({
        name: 'page-load',
        value: navigation.loadEventEnd - navigation.fetchStart,
        id: `page-load-${Date.now()}`
      });
    }
  });

  return monitor;
}