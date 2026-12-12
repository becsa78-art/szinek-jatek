import React from 'react';
import { RotateCcw } from 'lucide-react';

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo): void {
    console.error('App error boundary caught:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="flex h-dvh w-full items-center justify-center bg-[#FFF9EE] p-6">
          <button
            type="button"
            onClick={() => this.setState({ hasError: false })}
            aria-label="Újra"
            className="flex h-28 w-28 items-center justify-center rounded-full bg-amber-400 text-white border-4 border-amber-500 shadow-[0_8px_0_#D97706] active:translate-y-1.5 active:shadow-none transition-all"
          >
            <RotateCcw className="h-14 w-14" strokeWidth={2.8} />
          </button>
        </main>
      );
    }
    return this.props.children;
  }
}
