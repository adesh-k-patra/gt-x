import { Button } from '@/components/ui/button';

export function SkipToContent() {
  const handleSkipToContent = () => {
    const main = document.getElementById('main-content');
    if (main) {
      main.focus();
      main.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <Button
      onClick={handleSkipToContent}
      className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 bg-primary text-primary-foreground"
      data-testid="skip-to-content"
    >
      Skip to main content
    </Button>
  );
}