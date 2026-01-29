import { createContext, useContext, useState, useCallback, ReactNode, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, Home, ArrowLeft, MoreHorizontal, Bookmark, History, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger,
  DropdownMenuSeparator
} from '@/components/ui/dropdown-menu';
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator, BreadcrumbEllipsis } from '@/components/ui/breadcrumb';
import { cn } from '@/lib/utils';

// Breadcrumb Types
export interface BreadcrumbItem {
  id: string;
  label: string;
  href?: string;
  icon?: React.ComponentType<any>;
  description?: string;
  isActive?: boolean;
  onClick?: () => void;
  metadata?: Record<string, any>;
}

export interface NavigationContextValue {
  breadcrumbs: BreadcrumbItem[];
  history: BreadcrumbItem[];
  favorites: BreadcrumbItem[];
  addBreadcrumb: (item: BreadcrumbItem) => void;
  removeBreadcrumb: (id: string) => void;
  updateBreadcrumb: (id: string, updates: Partial<BreadcrumbItem>) => void;
  clearBreadcrumbs: () => void;
  setBreadcrumbs: (items: BreadcrumbItem[]) => void;
  goBack: () => void;
  canGoBack: boolean;
  addToFavorites: (item: BreadcrumbItem) => void;
  removeFromFavorites: (id: string) => void;
  isFavorite: (id: string) => boolean;
  maxBreadcrumbs: number;
  setMaxBreadcrumbs: (max: number) => void;
}

// Navigation Context
const NavigationContext = createContext<NavigationContextValue | undefined>(undefined);

export function useNavigation() {
  const context = useContext(NavigationContext);
  if (!context) {
    throw new Error('useNavigation must be used within a NavigationProvider');
  }
  return context;
}

// Navigation Provider
export function NavigationProvider({ 
  children,
  persistHistory = true,
  maxHistorySize = 50,
  maxBreadcrumbs = 5
}: { 
  children: ReactNode;
  persistHistory?: boolean;
  maxHistorySize?: number;
  maxBreadcrumbs?: number;
}) {
  const [breadcrumbs, setBreadcrumbsState] = useState<BreadcrumbItem[]>([]);
  const [history, setHistory] = useState<BreadcrumbItem[]>([]);
  const [favorites, setFavorites] = useState<BreadcrumbItem[]>([]);
  const [maxBreadcrumbsState, setMaxBreadcrumbs] = useState(maxBreadcrumbs);

  // Load persisted data on mount
  useEffect(() => {
    if (persistHistory) {
      try {
        const savedHistory = localStorage.getItem('navigation-history');
        const savedFavorites = localStorage.getItem('navigation-favorites');
        
        if (savedHistory) {
          setHistory(JSON.parse(savedHistory));
        }
        if (savedFavorites) {
          setFavorites(JSON.parse(savedFavorites));
        }
      } catch (error) {
        console.error('Failed to load navigation history:', error);
      }
    }
  }, [persistHistory]);

  // Persist history and favorites
  useEffect(() => {
    if (persistHistory) {
      localStorage.setItem('navigation-history', JSON.stringify(history));
    }
  }, [history, persistHistory]);

  useEffect(() => {
    if (persistHistory) {
      localStorage.setItem('navigation-favorites', JSON.stringify(favorites));
    }
  }, [favorites, persistHistory]);

  const addBreadcrumb = useCallback((item: BreadcrumbItem) => {
    setBreadcrumbsState(prev => {
      // Remove existing item with same id
      const filtered = prev.filter(b => b.id !== item.id);
      const newBreadcrumbs = [...filtered, item];
      
      // Limit breadcrumbs length
      if (newBreadcrumbs.length > maxBreadcrumbsState) {
        return newBreadcrumbs.slice(-maxBreadcrumbsState);
      }
      
      return newBreadcrumbs;
    });

    // Add to history
    setHistory(prev => {
      const filtered = prev.filter(h => h.id !== item.id);
      const newHistory = [item, ...filtered];
      
      // Limit history size
      if (newHistory.length > maxHistorySize) {
        return newHistory.slice(0, maxHistorySize);
      }
      
      return newHistory;
    });
  }, [maxBreadcrumbsState, maxHistorySize]);

  const removeBreadcrumb = useCallback((id: string) => {
    setBreadcrumbsState(prev => prev.filter(b => b.id !== id));
  }, []);

  const updateBreadcrumb = useCallback((id: string, updates: Partial<BreadcrumbItem>) => {
    setBreadcrumbsState(prev => 
      prev.map(b => b.id === id ? { ...b, ...updates } : b)
    );
  }, []);

  const clearBreadcrumbs = useCallback(() => {
    setBreadcrumbsState([]);
  }, []);

  const setBreadcrumbs = useCallback((items: BreadcrumbItem[]) => {
    setBreadcrumbsState(items);
  }, []);

  const goBack = useCallback(() => {
    if (history.length > 1) {
      const previous = history[1]; // Skip current item
      if (previous.onClick) {
        previous.onClick();
      } else if (previous.href) {
        window.location.href = previous.href;
      }
    }
  }, [history]);

  const canGoBack = history.length > 1;

  const addToFavorites = useCallback((item: BreadcrumbItem) => {
    setFavorites(prev => {
      if (prev.some(f => f.id === item.id)) return prev;
      return [...prev, item];
    });
  }, []);

  const removeFromFavorites = useCallback((id: string) => {
    setFavorites(prev => prev.filter(f => f.id !== id));
  }, []);

  const isFavorite = useCallback((id: string) => {
    return favorites.some(f => f.id === id);
  }, [favorites]);

  const value: NavigationContextValue = {
    breadcrumbs,
    history,
    favorites,
    addBreadcrumb,
    removeBreadcrumb,
    updateBreadcrumb,
    clearBreadcrumbs,
    setBreadcrumbs,
    goBack,
    canGoBack,
    addToFavorites,
    removeFromFavorites,
    isFavorite,
    maxBreadcrumbs: maxBreadcrumbsState,
    setMaxBreadcrumbs
  };

  return (
    <NavigationContext.Provider value={value}>
      {children}
    </NavigationContext.Provider>
  );
}

// Enhanced Breadcrumb Navigation Component
export function BreadcrumbNavigation({
  variant = 'default',
  showBackButton = true,
  showHomeButton = true,
  showHistory = true,
  showFavorites = true,
  compact = false,
  className
}: {
  variant?: 'default' | 'compact' | 'detailed' | 'minimal';
  showBackButton?: boolean;
  showHomeButton?: boolean;
  showHistory?: boolean;
  showFavorites?: boolean;
  compact?: boolean;
  className?: string;
}) {
  const { 
    breadcrumbs, 
    history, 
    favorites, 
    goBack, 
    canGoBack,
    addToFavorites,
    removeFromFavorites,
    isFavorite,
    maxBreadcrumbs
  } = useNavigation();

  const visibleBreadcrumbs = breadcrumbs.slice(-maxBreadcrumbs);
  const hiddenBreadcrumbs = breadcrumbs.slice(0, -maxBreadcrumbs);
  const currentItem = breadcrumbs[breadcrumbs.length - 1];

  if (variant === 'minimal') {
    return (
      <div className={cn("flex items-center gap-2", className)} data-testid="breadcrumb-minimal">
        {showBackButton && canGoBack && (
          <Button
            variant="ghost"
            size="sm"
            onClick={goBack}
            className="text-white/60 hover:text-white"
          >
            <ArrowLeft className="w-4 h-4" />
          </Button>
        )}
        {currentItem && (
          <span className="text-white font-medium">{currentItem.label}</span>
        )}
      </div>
    );
  }

  if (variant === 'compact' || compact) {
    return (
      <div className={cn("flex items-center gap-2 p-2 glass rounded-lg", className)} data-testid="breadcrumb-compact">
        {showBackButton && canGoBack && (
          <Button
            variant="ghost"
            size="sm"
            onClick={goBack}
            className="text-white/60 hover:text-white"
          >
            <ArrowLeft className="w-4 h-4" />
          </Button>
        )}
        
        <div className="flex items-center gap-1 text-sm">
          {breadcrumbs.length > 2 && (
            <>
              <span className="text-white/60">...</span>
              <ChevronRight className="w-3 h-3 text-white/40" />
            </>
          )}
          {breadcrumbs.slice(-2).map((item, index, arr) => (
            <div key={item.id} className="flex items-center gap-1">
              <span className={cn(
                index === arr.length - 1 ? 'text-white' : 'text-white/60'
              )}>
                {item.label}
              </span>
              {index < arr.length - 1 && (
                <ChevronRight className="w-3 h-3 text-white/40" />
              )}
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className={cn("space-y-3", className)} data-testid="breadcrumb-navigation">
      {/* Navigation Actions */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          {showBackButton && canGoBack && (
            <Button
              variant="outline"
              size="sm"
              onClick={goBack}
              className="bg-gray-800/50 border-gray-700 text-white/80 hover:text-white"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
          )}
          
          {showHomeButton && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => window.location.href = '/'}
              className="text-white/60 hover:text-white"
            >
              <Home className="w-4 h-4" />
            </Button>
          )}
        </div>

        <div className="flex items-center gap-2">
          {/* Favorites Dropdown */}
          {showFavorites && favorites.length > 0 && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="text-white/60 hover:text-white">
                  <Bookmark className="w-4 h-4" />
                  <Badge variant="outline" className="ml-1 text-xs">
                    {favorites.length}
                  </Badge>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="glass-card border-glass">
                {favorites.map(item => (
                  <DropdownMenuItem
                    key={item.id}
                    onClick={item.onClick || (() => item.href && (window.location.href = item.href))}
                    className="flex items-center gap-2 text-white/80"
                  >
                    {item.icon && <item.icon className="w-4 h-4" />}
                    <span>{item.label}</span>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          )}

          {/* History Dropdown */}
          {showHistory && history.length > 1 && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="text-white/60 hover:text-white">
                  <History className="w-4 h-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="glass-card border-glass max-h-64 overflow-y-auto">
                {history.slice(1, 11).map((item, index) => (
                  <DropdownMenuItem
                    key={`${item.id}-${index}`}
                    onClick={item.onClick || (() => item.href && (window.location.href = item.href))}
                    className="flex items-center gap-2 text-white/80"
                  >
                    {item.icon && <item.icon className="w-4 h-4" />}
                    <div>
                      <div>{item.label}</div>
                      {item.description && (
                        <div className="text-xs text-white/60">{item.description}</div>
                      )}
                    </div>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>
      </div>

      {/* Breadcrumb Trail */}
      {breadcrumbs.length > 0 && (
        <Breadcrumb className="glass p-3 rounded-lg">
          <BreadcrumbList>
            {showHomeButton && (
              <>
                <BreadcrumbItem>
                  <BreadcrumbLink 
                    href="/"
                    className="flex items-center gap-1 text-white/60 hover:text-white"
                  >
                    <Home className="w-4 h-4" />
                    Home
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
              </>
            )}

            {/* Hidden breadcrumbs ellipsis */}
            {hiddenBreadcrumbs.length > 0 && (
              <>
                <BreadcrumbItem>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="sm" className="text-white/60 hover:text-white p-1">
                        <BreadcrumbEllipsis />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="glass-card border-glass">
                      {hiddenBreadcrumbs.map(item => (
                        <DropdownMenuItem
                          key={item.id}
                          onClick={item.onClick || (() => item.href && (window.location.href = item.href))}
                          className="flex items-center gap-2 text-white/80"
                        >
                          {item.icon && <item.icon className="w-4 h-4" />}
                          {item.label}
                        </DropdownMenuItem>
                      ))}
                    </DropdownMenuContent>
                  </DropdownMenu>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
              </>
            )}

            {/* Visible breadcrumbs */}
            {visibleBreadcrumbs.map((item, index) => (
              <div key={item.id} className="flex items-center">
                <BreadcrumbItem>
                  {index === visibleBreadcrumbs.length - 1 ? (
                    <div className="flex items-center gap-2">
                      <BreadcrumbPage className="flex items-center gap-1 text-white font-medium">
                        {item.icon && <item.icon className="w-4 h-4" />}
                        {item.label}
                      </BreadcrumbPage>
                      
                      {/* Favorite toggle for current item */}
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => 
                          isFavorite(item.id) 
                            ? removeFromFavorites(item.id) 
                            : addToFavorites(item)
                        }
                        className="text-white/60 hover:text-white p-1"
                      >
                        <Star className={cn(
                          "w-4 h-4",
                          isFavorite(item.id) ? "fill-yellow-400 text-yellow-400" : ""
                        )} />
                      </Button>
                    </div>
                  ) : (
                    <BreadcrumbLink
                      href={item.href}
                      onClick={item.onClick}
                      className="flex items-center gap-1 text-white/60 hover:text-white transition-colors"
                    >
                      {item.icon && <item.icon className="w-4 h-4" />}
                      {item.label}
                    </BreadcrumbLink>
                  )}
                </BreadcrumbItem>
                
                {index < visibleBreadcrumbs.length - 1 && <BreadcrumbSeparator />}
              </div>
            ))}
          </BreadcrumbList>
        </Breadcrumb>
      )}

      {/* Current Page Details */}
      {variant === 'detailed' && currentItem?.description && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-3 glass rounded-lg"
        >
          <p className="text-white/60 text-sm">{currentItem.description}</p>
        </motion.div>
      )}
    </div>
  );
}

// Hook for easy breadcrumb management
export function useBreadcrumbs() {
  const navigation = useNavigation();

  const updateCurrentPage = useCallback((item: Omit<BreadcrumbItem, 'isActive'>) => {
    navigation.addBreadcrumb({ ...item, isActive: true });
  }, [navigation]);

  const addStep = useCallback((item: BreadcrumbItem) => {
    navigation.addBreadcrumb(item);
  }, [navigation]);

  return {
    ...navigation,
    updateCurrentPage,
    addStep
  };
}