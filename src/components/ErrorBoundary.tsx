import { Component, ErrorInfo, ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  public state: ErrorBoundaryState = { hasError: false };

  public static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  public componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Application error:', error, info);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="flex h-[100dvh] w-full flex-col items-center justify-center bg-[#0B1D12] p-6 text-center text-white">
          <h1 className="font-display text-2xl font-black text-emerald-300">VEGAN RUN</h1>
          <p className="mt-2 max-w-xs text-sm text-slate-300">
            Something went wrong. Please reload the page.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-5 rounded-xl bg-emerald-400 px-6 py-2.5 text-sm font-black text-slate-950"
          >
            Reload
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
