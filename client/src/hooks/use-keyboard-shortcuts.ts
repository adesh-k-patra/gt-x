import { useEffect } from 'react';

interface ShortcutConfig {
  key: string;
  ctrlKey?: boolean;
  metaKey?: boolean;
  shiftKey?: boolean;
  altKey?: boolean;
  callback: () => void;
  description?: string;
}

export function useKeyboardShortcuts(shortcuts: ShortcutConfig[]) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      for (const shortcut of shortcuts) {
        const matchesKey = event.key.toLowerCase() === shortcut.key.toLowerCase();
        const matchesCtrl = shortcut.ctrlKey ? event.ctrlKey : true;
        const matchesMeta = shortcut.metaKey ? event.metaKey : true;
        const matchesShift = shortcut.shiftKey ? event.shiftKey : true;
        const matchesAlt = shortcut.altKey ? event.altKey : true;

        if (matchesKey && matchesCtrl && matchesMeta && matchesShift && matchesAlt) {
          // Prevent default behavior for keyboard shortcuts
          event.preventDefault();
          shortcut.callback();
          break;
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [shortcuts]);
}

// Global keyboard shortcuts for the app
export const globalShortcuts: ShortcutConfig[] = [
  {
    key: 'k',
    metaKey: true,
    ctrlKey: true,
    callback: () => {
      // This will be handled by the AI Command component
      const event = new CustomEvent('openAICommand');
      window.dispatchEvent(event);
    },
    description: 'Open AI Command Center'
  },
  {
    key: '/',
    callback: () => {
      // Focus search
      const searchInput = document.querySelector('input[type="search"]') as HTMLInputElement;
      if (searchInput) {
        searchInput.focus();
      }
    },
    description: 'Focus search'
  }
];