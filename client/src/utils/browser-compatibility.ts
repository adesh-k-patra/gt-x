// Browser compatibility utilities and polyfills

export interface BrowserInfo {
  name: string;
  version: string;
  isSupported: boolean;
  features: BrowserFeatures;
}

export interface BrowserFeatures {
  intersectionObserver: boolean;
  resizeObserver: boolean;
  webWorkers: boolean;
  serviceWorkers: boolean;
  webgl: boolean;
  webgl2: boolean;
  localStorage: boolean;
  sessionStorage: boolean;
  indexedDB: boolean;
  webComponents: boolean;
  cssGrid: boolean;
  cssFlexbox: boolean;
  es6Modules: boolean;
  fetch: boolean;
  promises: boolean;
  asyncAwait: boolean;
  webcrypto: boolean;
}

export function detectBrowser(): BrowserInfo {
  const userAgent = navigator.userAgent;
  
  let name = 'Unknown';
  let version = 'Unknown';
  
  // Chrome
  if (userAgent.includes('Chrome') && !userAgent.includes('Edg')) {
    name = 'Chrome';
    const match = userAgent.match(/Chrome\/(\d+)/);
    version = match ? match[1] : 'Unknown';
  }
  // Firefox
  else if (userAgent.includes('Firefox')) {
    name = 'Firefox';
    const match = userAgent.match(/Firefox\/(\d+)/);
    version = match ? match[1] : 'Unknown';
  }
  // Safari
  else if (userAgent.includes('Safari') && !userAgent.includes('Chrome')) {
    name = 'Safari';
    const match = userAgent.match(/Version\/(\d+)/);
    version = match ? match[1] : 'Unknown';
  }
  // Edge
  else if (userAgent.includes('Edg')) {
    name = 'Edge';
    const match = userAgent.match(/Edg\/(\d+)/);
    version = match ? match[1] : 'Unknown';
  }
  
  const features = detectFeatures();
  const isSupported = checkBrowserSupport(name, parseInt(version), features);
  
  return { name, version, isSupported, features };
}

export function detectFeatures(): BrowserFeatures {
  return {
    intersectionObserver: 'IntersectionObserver' in window,
    resizeObserver: 'ResizeObserver' in window,
    webWorkers: 'Worker' in window,
    serviceWorkers: 'serviceWorker' in navigator,
    webgl: !!getWebGLContext(),
    webgl2: !!getWebGL2Context(),
    localStorage: isStorageSupported('localStorage'),
    sessionStorage: isStorageSupported('sessionStorage'),
    indexedDB: 'indexedDB' in window,
    webComponents: 'customElements' in window,
    cssGrid: CSS.supports('display', 'grid'),
    cssFlexbox: CSS.supports('display', 'flex'),
    es6Modules: 'noModule' in HTMLScriptElement.prototype,
    fetch: 'fetch' in window,
    promises: 'Promise' in window,
    asyncAwait: (function() {
      try {
        eval('(async () => {})');
        return true;
      } catch (e) {
        return false;
      }
    })(),
    webcrypto: 'crypto' in window && 'subtle' in crypto
  };
}

function getWebGLContext(): WebGLRenderingContext | null {
  try {
    const canvas = document.createElement('canvas');
    return canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
  } catch (e) {
    return null;
  }
}

function getWebGL2Context(): WebGL2RenderingContext | null {
  try {
    const canvas = document.createElement('canvas');
    return canvas.getContext('webgl2');
  } catch (e) {
    return null;
  }
}

function isStorageSupported(type: 'localStorage' | 'sessionStorage'): boolean {
  try {
    const storage = window[type];
    const x = '__storage_test__';
    storage.setItem(x, x);
    storage.removeItem(x);
    return true;
  } catch (e) {
    return false;
  }
}

function checkBrowserSupport(name: string, version: number, features: BrowserFeatures): boolean {
  // Minimum version requirements
  const minimumVersions: Record<string, number> = {
    Chrome: 80,
    Firefox: 75,
    Safari: 13,
    Edge: 80
  };
  
  const minVersion = minimumVersions[name];
  if (!minVersion || version < minVersion) {
    return false;
  }
  
  // Check for required features
  const requiredFeatures: (keyof BrowserFeatures)[] = [
    'fetch',
    'promises',
    'localStorage',
    'cssFlexbox'
  ];
  
  return requiredFeatures.every(feature => features[feature]);
}

// Polyfills
export function loadPolyfills(features: BrowserFeatures): Promise<void> {
  const polyfills: Promise<any>[] = [];
  
  // IntersectionObserver polyfill
  if (!features.intersectionObserver) {
    polyfills.push(
      import('intersection-observer').catch(() => {
        console.warn('Failed to load IntersectionObserver polyfill');
      })
    );
  }
  
  // ResizeObserver polyfill
  if (!features.resizeObserver) {
    polyfills.push(
      import('resize-observer-polyfill').then(module => {
        window.ResizeObserver = module.default;
      }).catch(() => {
        console.warn('Failed to load ResizeObserver polyfill');
      })
    );
  }
  
  // Fetch polyfill
  if (!features.fetch) {
    polyfills.push(
      import('whatwg-fetch').catch(() => {
        console.warn('Failed to load fetch polyfill');
      })
    );
  }
  
  // Promise polyfill
  if (!features.promises) {
    polyfills.push(
      import('es6-promise/auto').catch(() => {
        console.warn('Failed to load Promise polyfill');
      })
    );
  }
  
  return Promise.all(polyfills).then(() => {});
}

// Browser-specific CSS classes
export function addBrowserClasses(): void {
  const browser = detectBrowser();
  const classes = [
    `browser-${browser.name.toLowerCase()}`,
    `browser-version-${browser.version}`,
    browser.isSupported ? 'browser-supported' : 'browser-unsupported'
  ];
  
  // Add feature classes
  Object.entries(browser.features).forEach(([feature, supported]) => {
    classes.push(`feature-${feature}-${supported ? 'supported' : 'unsupported'}`);
  });
  
  document.documentElement.classList.add(...classes);
}

// Check if running in secure context
export function isSecureContext(): boolean {
  return window.isSecureContext || location.protocol === 'https:';
}

// Check if browser prefers reduced motion
export function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

// Check if browser prefers dark theme
export function prefersDarkTheme(): boolean {
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

// Get browser's preferred language
export function getBrowserLanguage(): string {
  return navigator.language || navigator.languages[0] || 'en-US';
}

// Check if device has touch capability
export function isTouchDevice(): boolean {
  return 'ontouchstart' in window || navigator.maxTouchPoints > 0;
}

// Initialize browser compatibility
export function initBrowserCompatibility(): void {
  const browser = detectBrowser();
  
  // Add browser classes to HTML element
  addBrowserClasses();
  
  // Load polyfills if needed
  loadPolyfills(browser.features);
  
  // Show warning for unsupported browsers
  if (!browser.isSupported) {
    console.warn(
      `Your browser (${browser.name} ${browser.version}) may not be fully supported. ` +
      'Please update to the latest version for the best experience.'
    );
  }
  
  // Log browser info for debugging
  console.log('Browser info:', browser);
}