// Comprehensive testing utilities for GT Pay Now

export interface TestResult {
  category: string;
  test: string;
  score: number;
  maxScore: number;
  status: 'pass' | 'fail' | 'warning';
  message: string;
  details?: any;
}

export interface QualityReport {
  overall: number;
  categories: {
    security: TestResult[];
    performance: TestResult[];
    accessibility: TestResult[];
    seo: TestResult[];
    browserCompatibility: TestResult[];
    codeQuality: TestResult[];
  };
  timestamp: string;
}

// Security Tests
export function runSecurityTests(): TestResult[] {
  const results: TestResult[] = [];

  // HTTPS Test
  results.push({
    category: 'security',
    test: 'HTTPS Enforcement',
    score: location.protocol === 'https:' ? 10 : 0,
    maxScore: 10,
    status: location.protocol === 'https:' ? 'pass' : 'fail',
    message: location.protocol === 'https:' 
      ? 'Site is served over HTTPS' 
      : 'Site should be served over HTTPS in production'
  });

  // CSP Test
  const cspMeta = document.querySelector('meta[http-equiv="Content-Security-Policy"]');
  results.push({
    category: 'security',
    test: 'Content Security Policy',
    score: cspMeta ? 10 : 0,
    maxScore: 10,
    status: cspMeta ? 'pass' : 'warning',
    message: cspMeta 
      ? 'Content Security Policy is implemented' 
      : 'Consider implementing Content Security Policy'
  });

  // Cookie Security Test
  const secureCookies = document.cookie.includes('Secure') || document.cookie === '';
  results.push({
    category: 'security',
    test: 'Secure Cookies',
    score: secureCookies ? 10 : 5,
    maxScore: 10,
    status: secureCookies ? 'pass' : 'warning',
    message: secureCookies 
      ? 'Cookies are configured securely' 
      : 'Ensure cookies have Secure flag in production'
  });

  // Form Security Test
  const forms = document.querySelectorAll('form');
  let secureFormsCount = 0;
  forms.forEach(form => {
    const hasCSRF = form.querySelector('input[name*="csrf"], input[name*="token"]');
    if (hasCSRF) secureFormsCount++;
  });

  results.push({
    category: 'security',
    test: 'Form CSRF Protection',
    score: forms.length === 0 ? 10 : (secureFormsCount / forms.length) * 10,
    maxScore: 10,
    status: forms.length === 0 || secureFormsCount === forms.length ? 'pass' : 'warning',
    message: `${secureFormsCount}/${forms.length} forms have CSRF protection`,
    details: { totalForms: forms.length, securedForms: secureFormsCount }
  });

  return results;
}

// Performance Tests
export function runPerformanceTests(): Promise<TestResult[]> {
  return new Promise((resolve) => {
    const results: TestResult[] = [];

    // First Contentful Paint
    const paintEntries = performance.getEntriesByType('paint');
    const fcp = paintEntries.find(entry => entry.name === 'first-contentful-paint');
    if (fcp) {
      const score = fcp.startTime < 1800 ? 10 : fcp.startTime < 3000 ? 7 : fcp.startTime < 4500 ? 4 : 0;
      results.push({
        category: 'performance',
        test: 'First Contentful Paint',
        score,
        maxScore: 10,
        status: score >= 7 ? 'pass' : score >= 4 ? 'warning' : 'fail',
        message: `FCP: ${Math.round(fcp.startTime)}ms`,
        details: { fcp: fcp.startTime }
      });
    }

    // Page Load Time
    const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
    if (navigation) {
      const loadTime = navigation.loadEventEnd - navigation.loadEventStart;
      const score = loadTime < 2000 ? 10 : loadTime < 4000 ? 7 : loadTime < 6000 ? 4 : 0;
      results.push({
        category: 'performance',
        test: 'Page Load Time',
        score,
        maxScore: 10,
        status: score >= 7 ? 'pass' : score >= 4 ? 'warning' : 'fail',
        message: `Load time: ${Math.round(loadTime)}ms`,
        details: { loadTime }
      });
    }

    // Resource Count
    const resources = performance.getEntriesByType('resource');
    const score = resources.length < 50 ? 10 : resources.length < 100 ? 7 : resources.length < 150 ? 4 : 0;
    results.push({
      category: 'performance',
      test: 'Resource Count',
      score,
      maxScore: 10,
      status: score >= 7 ? 'pass' : score >= 4 ? 'warning' : 'fail',
      message: `${resources.length} resources loaded`,
      details: { resourceCount: resources.length }
    });

    // Memory Usage (if available)
    if ('memory' in performance) {
      const memory = (performance as any).memory;
      const usageRatio = memory.usedJSHeapSize / memory.jsHeapSizeLimit;
      const score = usageRatio < 0.5 ? 10 : usageRatio < 0.7 ? 7 : usageRatio < 0.9 ? 4 : 0;
      results.push({
        category: 'performance',
        test: 'Memory Usage',
        score,
        maxScore: 10,
        status: score >= 7 ? 'pass' : score >= 4 ? 'warning' : 'fail',
        message: `Memory usage: ${Math.round(usageRatio * 100)}%`,
        details: { usageRatio, ...memory }
      });
    }

    resolve(results);
  });
}

// Accessibility Tests
export function runAccessibilityTests(): TestResult[] {
  const results: TestResult[] = [];

  // Images with alt text
  const images = document.querySelectorAll('img');
  const imagesWithAlt = Array.from(images).filter(img => img.alt);
  results.push({
    category: 'accessibility',
    test: 'Image Alt Text',
    score: images.length === 0 ? 10 : (imagesWithAlt.length / images.length) * 10,
    maxScore: 10,
    status: images.length === 0 || imagesWithAlt.length === images.length ? 'pass' : 'warning',
    message: `${imagesWithAlt.length}/${images.length} images have alt text`,
    details: { totalImages: images.length, imagesWithAlt: imagesWithAlt.length }
  });

  // Form labels
  const inputs = document.querySelectorAll('input, select, textarea');
  const inputsWithLabels = Array.from(inputs).filter(input => {
    return input.id && document.querySelector(`label[for="${input.id}"]`) ||
           input.closest('label') ||
           input.getAttribute('aria-label') ||
           input.getAttribute('aria-labelledby');
  });
  results.push({
    category: 'accessibility',
    test: 'Form Labels',
    score: inputs.length === 0 ? 10 : (inputsWithLabels.length / inputs.length) * 10,
    maxScore: 10,
    status: inputs.length === 0 || inputsWithLabels.length === inputs.length ? 'pass' : 'fail',
    message: `${inputsWithLabels.length}/${inputs.length} form controls have labels`,
    details: { totalInputs: inputs.length, labeledInputs: inputsWithLabels.length }
  });

  // Keyboard navigation
  const focusableElements = document.querySelectorAll(
    'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
  );
  const elementsWithTabIndex = Array.from(focusableElements).filter(el => 
    el.getAttribute('tabindex') !== null
  );
  results.push({
    category: 'accessibility',
    test: 'Keyboard Navigation',
    score: focusableElements.length > 0 ? 8 : 5,
    maxScore: 10,
    status: focusableElements.length > 0 ? 'pass' : 'warning',
    message: `${focusableElements.length} focusable elements found`,
    details: { focusableElements: focusableElements.length }
  });

  // Color contrast (basic check)
  const bodyStyles = getComputedStyle(document.body);
  const hasCustomColors = bodyStyles.backgroundColor !== 'rgba(0, 0, 0, 0)' || 
                          bodyStyles.color !== 'rgb(0, 0, 0)';
  results.push({
    category: 'accessibility',
    test: 'Color Contrast',
    score: hasCustomColors ? 7 : 5,
    maxScore: 10,
    status: hasCustomColors ? 'warning' : 'warning',
    message: 'Manual color contrast verification recommended',
    details: { hasCustomColors }
  });

  // ARIA landmarks
  const landmarks = document.querySelectorAll(
    'main, nav, aside, section, article, header, footer, [role="main"], [role="navigation"], [role="complementary"], [role="region"]'
  );
  results.push({
    category: 'accessibility',
    test: 'ARIA Landmarks',
    score: landmarks.length >= 3 ? 10 : landmarks.length >= 1 ? 7 : 0,
    maxScore: 10,
    status: landmarks.length >= 3 ? 'pass' : landmarks.length >= 1 ? 'warning' : 'fail',
    message: `${landmarks.length} ARIA landmarks found`,
    details: { landmarks: landmarks.length }
  });

  return results;
}

// SEO Tests
export function runSEOTests(): TestResult[] {
  const results: TestResult[] = [];

  // Title tag
  const title = document.title;
  results.push({
    category: 'seo',
    test: 'Page Title',
    score: title && title.length >= 10 && title.length <= 60 ? 10 : title ? 5 : 0,
    maxScore: 10,
    status: title && title.length >= 10 && title.length <= 60 ? 'pass' : title ? 'warning' : 'fail',
    message: title ? `Title: "${title}" (${title.length} chars)` : 'No title tag found',
    details: { title, length: title.length }
  });

  // Meta description
  const description = document.querySelector('meta[name="description"]')?.getAttribute('content');
  results.push({
    category: 'seo',
    test: 'Meta Description',
    score: description && description.length >= 120 && description.length <= 160 ? 10 : description ? 5 : 0,
    maxScore: 10,
    status: description && description.length >= 120 && description.length <= 160 ? 'pass' : description ? 'warning' : 'fail',
    message: description ? `Description found (${description.length} chars)` : 'No meta description found',
    details: { description, length: description?.length || 0 }
  });

  // Heading structure
  const headings = document.querySelectorAll('h1, h2, h3, h4, h5, h6');
  const h1Count = document.querySelectorAll('h1').length;
  results.push({
    category: 'seo',
    test: 'Heading Structure',
    score: h1Count === 1 && headings.length >= 3 ? 10 : h1Count === 1 ? 7 : headings.length >= 3 ? 5 : 0,
    maxScore: 10,
    status: h1Count === 1 && headings.length >= 3 ? 'pass' : 'warning',
    message: `${h1Count} H1 tags, ${headings.length} total headings`,
    details: { h1Count, totalHeadings: headings.length }
  });

  // Open Graph tags
  const ogTags = document.querySelectorAll('meta[property^="og:"]');
  results.push({
    category: 'seo',
    test: 'Open Graph Tags',
    score: ogTags.length >= 4 ? 10 : ogTags.length >= 2 ? 7 : ogTags.length >= 1 ? 3 : 0,
    maxScore: 10,
    status: ogTags.length >= 4 ? 'pass' : ogTags.length >= 2 ? 'warning' : 'fail',
    message: `${ogTags.length} Open Graph tags found`,
    details: { ogTagCount: ogTags.length }
  });

  // Structured data
  const structuredData = document.querySelectorAll('script[type="application/ld+json"]');
  results.push({
    category: 'seo',
    test: 'Structured Data',
    score: structuredData.length > 0 ? 10 : 0,
    maxScore: 10,
    status: structuredData.length > 0 ? 'pass' : 'warning',
    message: `${structuredData.length} structured data blocks found`,
    details: { structuredDataCount: structuredData.length }
  });

  return results;
}

// Browser Compatibility Tests
export function runBrowserCompatibilityTests(): TestResult[] {
  const results: TestResult[] = [];

  // ES6 Features
  const es6Support = {
    arrow: (() => { try { eval('() => {}'); return true; } catch { return false; } })(),
    const: (() => { try { eval('const x = 1'); return true; } catch { return false; } })(),
    classes: (() => { try { eval('class Test {}'); return true; } catch { return false; } })(),
    modules: 'noModule' in HTMLScriptElement.prototype
  };

  const supportedFeatures = Object.values(es6Support).filter(Boolean).length;
  results.push({
    category: 'browserCompatibility',
    test: 'ES6 Support',
    score: (supportedFeatures / Object.keys(es6Support).length) * 10,
    maxScore: 10,
    status: supportedFeatures >= 3 ? 'pass' : supportedFeatures >= 2 ? 'warning' : 'fail',
    message: `${supportedFeatures}/${Object.keys(es6Support).length} ES6 features supported`,
    details: es6Support
  });

  // CSS Features
  const cssSupport = {
    grid: CSS.supports('display', 'grid'),
    flexbox: CSS.supports('display', 'flex'),
    customProperties: CSS.supports('color', 'var(--test)'),
    calc: CSS.supports('width', 'calc(100% - 10px)')
  };

  const supportedCSS = Object.values(cssSupport).filter(Boolean).length;
  results.push({
    category: 'browserCompatibility',
    test: 'CSS Features',
    score: (supportedCSS / Object.keys(cssSupport).length) * 10,
    maxScore: 10,
    status: supportedCSS >= 3 ? 'pass' : supportedCSS >= 2 ? 'warning' : 'fail',
    message: `${supportedCSS}/${Object.keys(cssSupport).length} CSS features supported`,
    details: cssSupport
  });

  // API Support
  const apiSupport = {
    fetch: 'fetch' in window,
    intersectionObserver: 'IntersectionObserver' in window,
    resizeObserver: 'ResizeObserver' in window,
    webWorkers: 'Worker' in window,
    localStorage: (() => { try { return 'localStorage' in window && window.localStorage !== null; } catch { return false; } })()
  };

  const supportedAPIs = Object.values(apiSupport).filter(Boolean).length;
  results.push({
    category: 'browserCompatibility',
    test: 'Modern APIs',
    score: (supportedAPIs / Object.keys(apiSupport).length) * 10,
    maxScore: 10,
    status: supportedAPIs >= 4 ? 'pass' : supportedAPIs >= 3 ? 'warning' : 'fail',
    message: `${supportedAPIs}/${Object.keys(apiSupport).length} modern APIs supported`,
    details: apiSupport
  });

  return results;
}

// Code Quality Tests
export function runCodeQualityTests(): TestResult[] {
  const results: TestResult[] = [];

  // Test coverage (placeholder)
  results.push({
    category: 'codeQuality',
    test: 'Test Coverage',
    score: 0,
    maxScore: 10,
    status: 'warning',
    message: 'Implement automated testing for accurate coverage metrics',
    details: { coverage: 'Unknown - implement testing framework' }
  });

  // Error handling
  const hasErrorBoundary = document.querySelector('[data-error-boundary]') !== null;
  results.push({
    category: 'codeQuality',
    test: 'Error Handling',
    score: hasErrorBoundary ? 8 : 5,
    maxScore: 10,
    status: hasErrorBoundary ? 'pass' : 'warning',
    message: hasErrorBoundary ? 'Error boundaries detected' : 'Consider implementing error boundaries',
    details: { hasErrorBoundary }
  });

  // Data attributes for testing
  const testIds = document.querySelectorAll('[data-testid]');
  const interactiveElements = document.querySelectorAll('button, input, select, textarea, a[href]');
  const testCoverage = interactiveElements.length > 0 ? (testIds.length / interactiveElements.length) : 1;
  
  results.push({
    category: 'codeQuality',
    test: 'Test ID Coverage',
    score: testCoverage * 10,
    maxScore: 10,
    status: testCoverage >= 0.8 ? 'pass' : testCoverage >= 0.5 ? 'warning' : 'fail',
    message: `${testIds.length}/${interactiveElements.length} interactive elements have test IDs`,
    details: { testIds: testIds.length, interactiveElements: interactiveElements.length, coverage: testCoverage }
  });

  return results;
}

// Run all tests and generate report
export async function generateQualityReport(): Promise<QualityReport> {
  const [
    security,
    performance,
    accessibility,
    seo,
    browserCompatibility,
    codeQuality
  ] = await Promise.all([
    Promise.resolve(runSecurityTests()),
    runPerformanceTests(),
    Promise.resolve(runAccessibilityTests()),
    Promise.resolve(runSEOTests()),
    Promise.resolve(runBrowserCompatibilityTests()),
    Promise.resolve(runCodeQualityTests())
  ]);

  const categories = {
    security,
    performance,
    accessibility,
    seo,
    browserCompatibility,
    codeQuality
  };

  // Calculate overall score
  const allResults = Object.values(categories).flat();
  const totalScore = allResults.reduce((sum, result) => sum + result.score, 0);
  const maxPossibleScore = allResults.reduce((sum, result) => sum + result.maxScore, 0);
  const overall = Math.round((totalScore / maxPossibleScore) * 100);

  return {
    overall,
    categories,
    timestamp: new Date().toISOString()
  };
}

// Display quality report in console
export function displayQualityReport(report: QualityReport): void {
  console.group(`🎯 Quality Report - Overall Score: ${report.overall}%`);
  
  Object.entries(report.categories).forEach(([category, results]) => {
    const categoryScore = results.reduce((sum, r) => sum + r.score, 0);
    const categoryMax = results.reduce((sum, r) => sum + r.maxScore, 0);
    const percentage = Math.round((categoryScore / categoryMax) * 100);
    
    console.group(`📊 ${category.charAt(0).toUpperCase() + category.slice(1)} (${percentage}%)`);
    
    results.forEach(result => {
      const icon = result.status === 'pass' ? '✅' : result.status === 'warning' ? '⚠️' : '❌';
      console.log(`${icon} ${result.test}: ${result.message} (${result.score}/${result.maxScore})`);
    });
    
    console.groupEnd();
  });
  
  console.groupEnd();
}

// Export report as downloadable JSON
export function exportQualityReport(report: QualityReport): void {
  const blob = new Blob([JSON.stringify(report, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `quality-report-${new Date().toISOString().split('T')[0]}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

// Initialize quality monitoring
export function initQualityMonitoring(): void {
  // Run initial quality check after page load
  if (document.readyState === 'complete') {
    setTimeout(async () => {
      const report = await generateQualityReport();
      displayQualityReport(report);
    }, 1000);
  } else {
    window.addEventListener('load', () => {
      setTimeout(async () => {
        const report = await generateQualityReport();
        displayQualityReport(report);
      }, 1000);
    });
  }
}