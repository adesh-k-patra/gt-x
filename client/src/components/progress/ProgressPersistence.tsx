import { createContext, useContext, useState, useCallback, useEffect, ReactNode } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Save, Download, Upload, RefreshCw, AlertCircle, CheckCircle, Clock, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

// Progress Persistence Types
export interface ProgressSnapshot {
  id: string;
  name: string;
  description?: string;
  data: any;
  metadata: {
    createdAt: number;
    updatedAt: number;
    version: string;
    type: 'auto' | 'manual';
    tags?: string[];
  };
  progress: {
    completed: number;
    total: number;
    percentage: number;
  };
}

export interface PersistenceContextValue {
  snapshots: ProgressSnapshot[];
  autoSaveEnabled: boolean;
  autoSaveInterval: number;
  lastSaved: number | null;
  isDirty: boolean;
  isLoading: boolean;
  saveSnapshot: (data: any, name?: string, description?: string) => Promise<string>;
  loadSnapshot: (id: string) => Promise<ProgressSnapshot | null>;
  deleteSnapshot: (id: string) => void;
  exportSnapshots: () => void;
  importSnapshots: (file: File) => Promise<void>;
  setAutoSave: (enabled: boolean, interval?: number) => void;
  markDirty: () => void;
  markClean: () => void;
  getSnapshotsByType: (type: 'auto' | 'manual') => ProgressSnapshot[];
  getSnapshotsByTag: (tag: string) => ProgressSnapshot[];
  cleanup: (olderThanDays: number) => void;
}

// Persistence Context
const PersistenceContext = createContext<PersistenceContextValue | undefined>(undefined);

export function useProgressPersistence() {
  const context = useContext(PersistenceContext);
  if (!context) {
    throw new Error('useProgressPersistence must be used within a ProgressPersistenceProvider');
  }
  return context;
}

// Progress Persistence Provider
export function ProgressPersistenceProvider({
  children,
  namespace = 'app',
  maxSnapshots = 50,
  defaultAutoSaveInterval = 30000, // 30 seconds
  enableAutoCleanup = true,
  cleanupAfterDays = 30
}: {
  children: ReactNode;
  namespace?: string;
  maxSnapshots?: number;
  defaultAutoSaveInterval?: number;
  enableAutoCleanup?: boolean;
  cleanupAfterDays?: number;
}) {
  const [snapshots, setSnapshots] = useState<ProgressSnapshot[]>([]);
  const [autoSaveEnabled, setAutoSaveEnabled] = useState(false);
  const [autoSaveInterval, setAutoSaveInterval] = useState(defaultAutoSaveInterval);
  const [lastSaved, setLastSaved] = useState<number | null>(null);
  const [isDirty, setIsDirty] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [currentData, setCurrentData] = useState<any>(null);

  const { toast } = useToast();
  const storageKey = `progress-snapshots-${namespace}`;

  // Load snapshots on mount
  useEffect(() => {
    loadSnapshotsFromStorage();
    
    if (enableAutoCleanup) {
      cleanup(cleanupAfterDays);
    }
  }, [namespace, enableAutoCleanup, cleanupAfterDays]);

  // Auto-save functionality
  useEffect(() => {
    if (!autoSaveEnabled || !isDirty || !currentData) return;

    const interval = setInterval(() => {
      if (isDirty) {
        saveSnapshot(currentData, undefined, undefined, 'auto');
      }
    }, autoSaveInterval);

    return () => clearInterval(interval);
  }, [autoSaveEnabled, autoSaveInterval, isDirty, currentData]);

  const loadSnapshotsFromStorage = useCallback(() => {
    try {
      const stored = localStorage.getItem(storageKey);
      if (stored) {
        const parsed = JSON.parse(stored);
        setSnapshots(parsed);
      }
    } catch (error) {
      console.error('Failed to load progress snapshots:', error);
    }
  }, [storageKey]);

  const saveSnapshotsToStorage = useCallback((newSnapshots: ProgressSnapshot[]) => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(newSnapshots));
    } catch (error) {
      console.error('Failed to save progress snapshots:', error);
      throw error;
    }
  }, [storageKey]);

  const calculateProgress = useCallback((data: any): { completed: number; total: number; percentage: number } => {
    // Default progress calculation - can be customized
    if (typeof data === 'object' && data !== null) {
      const values = Object.values(data);
      const completed = values.filter(v => v !== null && v !== undefined && v !== '').length;
      const total = values.length;
      return {
        completed,
        total,
        percentage: total > 0 ? Math.round((completed / total) * 100) : 0
      };
    }
    return { completed: 0, total: 1, percentage: 0 };
  }, []);

  const saveSnapshot = useCallback(async (
    data: any, 
    name?: string, 
    description?: string,
    type: 'auto' | 'manual' = 'manual'
  ): Promise<string> => {
    setIsLoading(true);

    try {
      const id = `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
      const now = Date.now();
      const progress = calculateProgress(data);

      const snapshot: ProgressSnapshot = {
        id,
        name: name || `${type === 'auto' ? 'Auto-save' : 'Snapshot'} ${new Date().toLocaleString()}`,
        description,
        data: JSON.parse(JSON.stringify(data)), // Deep clone
        metadata: {
          createdAt: now,
          updatedAt: now,
          version: '1.0.0',
          type
        },
        progress
      };

      setSnapshots(prev => {
        const newSnapshots = [snapshot, ...prev];
        
        // Limit snapshots by type
        const manualSnapshots = newSnapshots.filter(s => s.metadata.type === 'manual');
        const autoSnapshots = newSnapshots.filter(s => s.metadata.type === 'auto');
        
        // Keep only recent auto-saves (max 10)
        const limitedAutoSnapshots = autoSnapshots.slice(0, 10);
        
        // Keep manual snapshots within limit
        const limitedManualSnapshots = manualSnapshots.slice(0, maxSnapshots - limitedAutoSnapshots.length);
        
        const finalSnapshots = [...limitedManualSnapshots, ...limitedAutoSnapshots]
          .sort((a, b) => b.metadata.createdAt - a.metadata.createdAt);

        saveSnapshotsToStorage(finalSnapshots);
        return finalSnapshots;
      });

      setLastSaved(now);
      setIsDirty(false);
      setCurrentData(data);

      if (type === 'manual') {
        toast({
          title: "Progress Saved",
          description: "Your progress has been saved successfully.",
        });
      }

      return id;
    } catch (error) {
      toast({
        title: "Save Failed",
        description: "Failed to save progress. Please try again.",
        variant: "destructive"
      });
      throw error;
    } finally {
      setIsLoading(false);
    }
  }, [calculateProgress, maxSnapshots, saveSnapshotsToStorage, toast]);

  const loadSnapshot = useCallback(async (id: string): Promise<ProgressSnapshot | null> => {
    setIsLoading(true);

    try {
      const snapshot = snapshots.find(s => s.id === id);
      
      if (snapshot) {
        setCurrentData(snapshot.data);
        setIsDirty(false);
        
        toast({
          title: "Progress Loaded",
          description: `Loaded snapshot: ${snapshot.name}`,
        });
        
        return snapshot;
      }
      
      return null;
    } catch (error) {
      toast({
        title: "Load Failed",
        description: "Failed to load progress snapshot.",
        variant: "destructive"
      });
      throw error;
    } finally {
      setIsLoading(false);
    }
  }, [snapshots, toast]);

  const deleteSnapshot = useCallback((id: string) => {
    setSnapshots(prev => {
      const newSnapshots = prev.filter(s => s.id !== id);
      saveSnapshotsToStorage(newSnapshots);
      return newSnapshots;
    });

    toast({
      title: "Snapshot Deleted",
      description: "Progress snapshot has been removed.",
    });
  }, [saveSnapshotsToStorage, toast]);

  const exportSnapshots = useCallback(() => {
    try {
      const exportData = {
        snapshots,
        metadata: {
          exportedAt: Date.now(),
          namespace,
          version: '1.0.0'
        }
      };

      const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `progress-snapshots-${namespace}-${new Date().toISOString().split('T')[0]}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

      toast({
        title: "Export Complete",
        description: "Progress snapshots have been exported successfully.",
      });
    } catch (error) {
      toast({
        title: "Export Failed",
        description: "Failed to export progress snapshots.",
        variant: "destructive"
      });
    }
  }, [snapshots, namespace, toast]);

  const importSnapshots = useCallback(async (file: File) => {
    try {
      const text = await file.text();
      const importData = JSON.parse(text);
      
      if (importData.snapshots && Array.isArray(importData.snapshots)) {
        const importedSnapshots: ProgressSnapshot[] = importData.snapshots.map((s: any) => ({
          ...s,
          metadata: {
            ...s.metadata,
            type: 'manual' as const // Mark imported as manual
          }
        }));

        setSnapshots(prev => {
          const combined = [...importedSnapshots, ...prev];
          const unique = combined.filter((snapshot, index, arr) => 
            arr.findIndex(s => s.id === snapshot.id) === index
          );
          
          const limited = unique.slice(0, maxSnapshots);
          saveSnapshotsToStorage(limited);
          return limited;
        });

        toast({
          title: "Import Complete",
          description: `Imported ${importedSnapshots.length} progress snapshots.`,
        });
      } else {
        throw new Error('Invalid file format');
      }
    } catch (error) {
      toast({
        title: "Import Failed",
        description: "Failed to import progress snapshots. Please check the file format.",
        variant: "destructive"
      });
    }
  }, [maxSnapshots, saveSnapshotsToStorage, toast]);

  const setAutoSave = useCallback((enabled: boolean, interval?: number) => {
    setAutoSaveEnabled(enabled);
    if (interval) {
      setAutoSaveInterval(interval);
    }
  }, []);

  const markDirty = useCallback(() => {
    setIsDirty(true);
  }, []);

  const markClean = useCallback(() => {
    setIsDirty(false);
  }, []);

  const getSnapshotsByType = useCallback((type: 'auto' | 'manual') => {
    return snapshots.filter(s => s.metadata.type === type);
  }, [snapshots]);

  const getSnapshotsByTag = useCallback((tag: string) => {
    return snapshots.filter(s => s.metadata.tags?.includes(tag));
  }, [snapshots]);

  const cleanup = useCallback((olderThanDays: number) => {
    const cutoffTime = Date.now() - (olderThanDays * 24 * 60 * 60 * 1000);
    
    setSnapshots(prev => {
      const filtered = prev.filter(s => 
        s.metadata.type === 'manual' || s.metadata.createdAt > cutoffTime
      );
      
      if (filtered.length !== prev.length) {
        saveSnapshotsToStorage(filtered);
        const removed = prev.length - filtered.length;
        toast({
          title: "Cleanup Complete",
          description: `Removed ${removed} old auto-save snapshots.`,
        });
      }
      
      return filtered;
    });
  }, [saveSnapshotsToStorage, toast]);

  const value: PersistenceContextValue = {
    snapshots,
    autoSaveEnabled,
    autoSaveInterval,
    lastSaved,
    isDirty,
    isLoading,
    saveSnapshot,
    loadSnapshot,
    deleteSnapshot,
    exportSnapshots,
    importSnapshots,
    setAutoSave,
    markDirty,
    markClean,
    getSnapshotsByType,
    getSnapshotsByTag,
    cleanup
  };

  return (
    <PersistenceContext.Provider value={value}>
      {children}
    </PersistenceContext.Provider>
  );
}

// Progress Persistence Dashboard Component
export function ProgressPersistenceDashboard({ className }: { className?: string }) {
  const {
    snapshots,
    autoSaveEnabled,
    lastSaved,
    isDirty,
    isLoading,
    saveSnapshot,
    loadSnapshot,
    deleteSnapshot,
    exportSnapshots,
    setAutoSave
  } = useProgressPersistence();

  const manualSnapshots = snapshots.filter(s => s.metadata.type === 'manual');
  const autoSnapshots = snapshots.filter(s => s.metadata.type === 'auto');

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // importSnapshots(file);
    }
  };

  return (
    <div className={cn("space-y-6", className)} data-testid="progress-persistence-dashboard">
      {/* Controls */}
      <Card className="glass-card border-glass">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Save className="w-5 h-5" />
            Progress Management
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Auto-save Toggle */}
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-white font-medium">Auto-save</h4>
              <p className="text-white/60 text-sm">Automatically save progress every 30 seconds</p>
            </div>
            <Button
              variant={autoSaveEnabled ? "default" : "outline"}
              size="sm"
              onClick={() => setAutoSave(!autoSaveEnabled)}
            >
              {autoSaveEnabled ? 'Enabled' : 'Disabled'}
            </Button>
          </div>

          {/* Status */}
          <div className="flex items-center gap-4 text-sm">
            <div className="flex items-center gap-2">
              {isDirty ? (
                <Clock className="w-4 h-4 text-yellow-400" />
              ) : (
                <CheckCircle className="w-4 h-4 text-green-400" />
              )}
              <span className="text-white/80">
                {isDirty ? 'Unsaved changes' : 'All changes saved'}
              </span>
            </div>
            
            {lastSaved && (
              <div className="text-white/60">
                Last saved: {new Date(lastSaved).toLocaleTimeString()}
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={exportSnapshots}
              className="bg-gray-800/50 border-gray-700"
            >
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
            
            <div className="relative">
              <input
                type="file"
                accept=".json"
                onChange={handleFileUpload}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              />
              <Button
                variant="outline"
                size="sm"
                className="bg-gray-800/50 border-gray-700"
              >
                <Upload className="w-4 h-4 mr-2" />
                Import
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Manual Snapshots */}
      {manualSnapshots.length > 0 && (
        <Card className="glass-card border-glass">
          <CardHeader>
            <CardTitle className="text-white">Manual Snapshots</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {manualSnapshots.map(snapshot => (
              <SnapshotCard
                key={snapshot.id}
                snapshot={snapshot}
                onLoad={() => loadSnapshot(snapshot.id)}
                onDelete={() => deleteSnapshot(snapshot.id)}
                isLoading={isLoading}
              />
            ))}
          </CardContent>
        </Card>
      )}

      {/* Auto Snapshots */}
      {autoSnapshots.length > 0 && (
        <Card className="glass-card border-glass">
          <CardHeader>
            <CardTitle className="text-white">Auto-save Snapshots</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {autoSnapshots.slice(0, 5).map(snapshot => (
              <SnapshotCard
                key={snapshot.id}
                snapshot={snapshot}
                onLoad={() => loadSnapshot(snapshot.id)}
                onDelete={() => deleteSnapshot(snapshot.id)}
                isLoading={isLoading}
                variant="compact"
              />
            ))}
          </CardContent>
        </Card>
      )}
    </div>
  );
}

// Snapshot Card Component
function SnapshotCard({
  snapshot,
  onLoad,
  onDelete,
  isLoading,
  variant = 'default'
}: {
  snapshot: ProgressSnapshot;
  onLoad: () => void;
  onDelete: () => void;
  isLoading: boolean;
  variant?: 'default' | 'compact';
}) {
  const isAuto = snapshot.metadata.type === 'auto';

  if (variant === 'compact') {
    return (
      <div className="flex items-center justify-between p-3 glass rounded-lg" data-testid="snapshot-card-compact">
        <div className="flex items-center gap-3">
          <Badge variant={isAuto ? "secondary" : "default"} className="text-xs">
            {snapshot.progress.percentage}%
          </Badge>
          <div>
            <p className="text-white text-sm">{snapshot.name}</p>
            <p className="text-white/60 text-xs">
              {new Date(snapshot.metadata.createdAt).toLocaleString()}
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={onLoad}
            disabled={isLoading}
            className="text-white/60 hover:text-white"
          >
            Load
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 glass rounded-lg space-y-3" data-testid="snapshot-card">
      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <h4 className="text-white font-medium">{snapshot.name}</h4>
          {snapshot.description && (
            <p className="text-white/60 text-sm">{snapshot.description}</p>
          )}
          <div className="flex items-center gap-2 text-xs text-white/60">
            <span>{new Date(snapshot.metadata.createdAt).toLocaleString()}</span>
            <Badge variant={isAuto ? "secondary" : "default"} className="text-xs">
              {isAuto ? 'Auto' : 'Manual'}
            </Badge>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={onLoad}
            disabled={isLoading}
            className="bg-gray-800/50 border-gray-700"
          >
            <RefreshCw className="w-4 h-4 mr-2" />
            Load
          </Button>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={onDelete}
            className="text-red-400 hover:text-red-300"
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="space-y-2">
        <div className="flex justify-between text-xs text-white/60">
          <span>Progress</span>
          <span>{snapshot.progress.completed}/{snapshot.progress.total} ({snapshot.progress.percentage}%)</span>
        </div>
        <Progress value={snapshot.progress.percentage} className="h-2" />
      </div>
    </div>
  );
}