import { Component, ReactNode, ErrorInfo } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { RefreshCw, AlertCircle } from 'lucide-react';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
  onRetry?: () => void;
}

interface State {
  hasError: boolean;
  error: Error | null;
  errorInfo: ErrorInfo | null;
  retryCount: number;
}

class ChunkErrorBoundary extends Component<Props, State> {
  private maxRetries = 3;
  
  constructor(props: Props) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null,
      retryCount: 0
    };
  }

  static getDerivedStateFromError(error: Error): Partial<State> {
    return {
      hasError: true,
      error
    };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('🚨 Chunk loading error:', error, errorInfo);
    
    // Report to error monitoring service
    if (typeof window !== 'undefined') {
      // Send error to analytics
      if (window.gtag) {
        window.gtag('event', 'exception', {
          description: `Chunk Error: ${error.message}`,
          fatal: false
        });
      }
    }
    
    this.setState({
      error,
      errorInfo,
    });
  }

  handleRetry = () => {
    const { onRetry } = this.props;
    const { retryCount } = this.state;
    
    if (retryCount < this.maxRetries) {
      this.setState({
        hasError: false,
        error: null,
        errorInfo: null,
        retryCount: retryCount + 1
      });
      
      if (onRetry) {
        onRetry();
      } else {
        // Reload the page as fallback
        window.location.reload();
      }
    }
  };

  render() {
    const { hasError, error, retryCount } = this.state;
    const { children, fallback } = this.props;

    if (hasError) {
      if (fallback) {
        return fallback;
      }

      const canRetry = retryCount < this.maxRetries;
      const isChunkError = error?.message?.includes('Loading chunk') || 
                          error?.message?.includes('Loading CSS chunk');

      return (
        <div className="min-h-screen flex items-center justify-center p-4 bg-gray-900">
          <Card className="max-w-lg w-full glass-card">
            <CardHeader className="text-center">
              <div className="mx-auto w-12 h-12 rounded-full bg-red-500/10 flex items-center justify-center mb-4">
                <AlertCircle className="w-6 h-6 text-red-500" />
              </div>
              <CardTitle className="text-xl text-white">
                {isChunkError ? 'Loading Error' : 'Something went wrong'}
              </CardTitle>
            </CardHeader>
            
            <CardContent className="text-center space-y-4">
              <p className="text-gray-300">
                {isChunkError 
                  ? 'Failed to load application resources. This might be due to a poor network connection or an application update.'
                  : 'An unexpected error occurred. Please try refreshing the page.'
                }
              </p>
              
              {process.env.NODE_ENV === 'development' && (
                <details className="text-left mt-4 p-3 bg-gray-800 rounded text-sm">
                  <summary className="cursor-pointer text-gray-400 mb-2">
                    Error Details
                  </summary>
                  <pre className="text-red-400 text-xs overflow-auto">
                    {error?.stack}
                  </pre>
                </details>
              )}
              
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                {canRetry && (
                  <Button 
                    onClick={this.handleRetry}
                    className="btn-primary flex items-center gap-2"
                    data-testid="button-retry"
                  >
                    <RefreshCw className="w-4 h-4" />
                    Try Again {retryCount > 0 && `(${retryCount}/${this.maxRetries})`}
                  </Button>
                )}
                
                <Button 
                  onClick={() => window.location.reload()}
                  variant="outline"
                  className="btn-secondary"
                  data-testid="button-refresh"
                >
                  Refresh Page
                </Button>
              </div>
              
              {!canRetry && (
                <p className="text-sm text-gray-400 mt-4">
                  Maximum retries exceeded. Please refresh the page or contact support if the problem persists.
                </p>
              )}
            </CardContent>
          </Card>
        </div>
      );
    }

    return children;
  }
}

export default ChunkErrorBoundary;