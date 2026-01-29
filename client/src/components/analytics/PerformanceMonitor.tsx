import { useEffect, useRef } from 'react';

interface PerformanceMetrics {
  pageLoadTime: number;
  firstContentfulPaint: number;
  largestContentfulPaint: number;
  cumulativeLayoutShift: number;
  firstInputDelay: number;
  timeToInteractive: number;
}

interface PerformanceMonitorProps {
  onMetricsCollected?: (metrics: Partial<PerformanceMetrics>) => void;
  reportInterval?: number;
  enableDetailedReporting?: boolean;
}

export function PerformanceMonitor({
  onMetricsCollected,
  reportInterval = 30000, // 30 seconds
  enableDetailedReporting = true
}: PerformanceMonitorProps) {
  const metricsRef = useRef<Partial<PerformanceMetrics>>({});
  const reportedRef = useRef(false);

  useEffect(() => {
    const collectMetrics = () => {
      try {
        const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
        const paint = performance.getEntriesByType('paint');

        // Basic page load metrics
        const metrics: Partial<PerformanceMetrics> = {
          pageLoadTime: navigation.loadEventEnd - navigation.loadEventStart,
        };

        // First Contentful Paint
        const fcp = paint.find(entry => entry.name === 'first-contentful-paint');
        if (fcp) {
          metrics.firstContentfulPaint = fcp.startTime;
        }

        // Largest Contentful Paint
        if ('getLCP' in window) {
          new PerformanceObserver((list) => {
            const entries = list.getEntries();
            const lastEntry = entries[entries.length - 1];
            metrics.largestContentfulPaint = lastEntry.startTime;
            metricsRef.current = { ...metricsRef.current, ...metrics };
          }).observe({ entryTypes: ['largest-contentful-paint'] });
        }

        // Cumulative Layout Shift
        if ('getCLS' in window) {
          let clsValue = 0;
          new PerformanceObserver((list) => {
            for (const entry of list.getEntries()) {
              if (!(entry as any).hadRecentInput) {
                clsValue += (entry as any).value;
              }
            }
            metrics.cumulativeLayoutShift = clsValue;
            metricsRef.current = { ...metricsRef.current, ...metrics };
          }).observe({ entryTypes: ['layout-shift'] });
        }

        // First Input Delay
        if ('getFID' in window) {
          new PerformanceObserver((list) => {
            for (const entry of list.getEntries()) {
              metrics.firstInputDelay = (entry as any).processingStart - entry.startTime;
              metricsRef.current = { ...metricsRef.current, ...metrics };
              break;
            }
          }).observe({ entryTypes: ['first-input'] });
        }

        metricsRef.current = { ...metricsRef.current, ...metrics };
      } catch (error) {
        console.warn('Performance monitoring error:', error);
      }
    };

    const reportMetrics = () => {
      if (!reportedRef.current && Object.keys(metricsRef.current).length > 0) {
        onMetricsCollected?.(metricsRef.current);
        reportedRef.current = true;
      }
    };

    // Collect initial metrics
    if (document.readyState === 'complete') {
      collectMetrics();
    } else {
      window.addEventListener('load', collectMetrics);
    }

    // Set up periodic reporting
    const interval = setInterval(reportMetrics, reportInterval);

    // Report when user is about to leave
    const handleBeforeUnload = () => {
      reportMetrics();
    };

    window.addEventListener('beforeunload', handleBeforeUnload);

    return () => {
      window.removeEventListener('load', collectMetrics);
      window.removeEventListener('beforeunload', handleBeforeUnload);
      clearInterval(interval);
    };
  }, [onMetricsCollected, reportInterval]);

  // Monitor memory usage if available
  useEffect(() => {
    if (!enableDetailedReporting || !('memory' in performance)) return;

    const monitorMemory = () => {
      const memory = (performance as any).memory;
      if (memory) {
        const memoryUsage = {
          usedJSHeapSize: memory.usedJSHeapSize,
          totalJSHeapSize: memory.totalJSHeapSize,
          jsHeapSizeLimit: memory.jsHeapSizeLimit
        };

        // Report memory pressure
        const usageRatio = memory.usedJSHeapSize / memory.jsHeapSizeLimit;
        if (usageRatio > 0.8) {
          console.warn('High memory usage detected:', usageRatio);
        }
      }
    };

    const interval = setInterval(monitorMemory, 60000); // Check every minute
    return () => clearInterval(interval);
  }, [enableDetailedReporting]);

  return null;
}