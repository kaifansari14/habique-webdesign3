import React, { Component, ErrorInfo, ReactNode } from 'react';
import { Button } from './Button';
import { AlertCircle, RefreshCw } from 'lucide-react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught component error in Habique UI:', error, errorInfo);
  }

  public handleReload = () => {
    window.location.reload();
  };

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-[60vh] flex flex-col items-center justify-center p-8 text-center bg-[#F4F1EB]">
          <div className="w-14 h-14 rounded-full bg-[#171717] text-[#A58B68] flex items-center justify-center mb-6">
            <AlertCircle className="w-7 h-7" />
          </div>
          <h2 className="text-2xl md:text-3xl font-serif text-[#171717] mb-3 uppercase">
            Something went unexpectedly wrong
          </h2>
          <p className="text-sm text-[#6B675F] max-w-md mb-8 leading-relaxed">
            Our architectural interface encountered a rendering issue. Please reload the studio application or return home.
          </p>
          <div className="flex gap-4">
            <Button variant="primary" onClick={this.handleReload} icon={<RefreshCw className="w-4 h-4" />}>
              Reload Application
            </Button>
            <Button variant="outline" to="/">
              Return Home
            </Button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
