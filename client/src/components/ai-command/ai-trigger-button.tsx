import { useState, useEffect } from "react";
import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AICommandInterface } from "./ai-command-interface";

export function AITriggerButton() {
  const [commandOpen, setCommandOpen] = useState(false);

  // Listen for keyboard shortcut
  useEffect(() => {
    const handleOpen = () => setCommandOpen(true);
    window.addEventListener('openAICommand', handleOpen);
    
    // Also handle Cmd/Ctrl+K directly
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setCommandOpen(true);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    
    return () => {
      window.removeEventListener('openAICommand', handleOpen);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <>
      <Button
        onClick={() => setCommandOpen(true)}
        className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
      >
        <Sparkles className="w-4 h-4 mr-2" />
        AI Create
        <kbd className="ml-2 hidden sm:inline-flex items-center gap-1 px-1.5 py-0.5 text-xs bg-white/20 border border-white/30 rounded">
          ⌘K
        </kbd>
      </Button>

      <AICommandInterface 
        open={commandOpen} 
        onOpenChange={setCommandOpen} 
      />
    </>
  );
}