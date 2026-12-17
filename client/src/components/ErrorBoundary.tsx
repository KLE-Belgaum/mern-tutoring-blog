import { Component, type ErrorInfo, type ReactNode } from 'react';
import { ErrorState } from './ErrorState';

export class ErrorBoundary extends Component<{ children: ReactNode }, { error: Error | null }> {
  state: { error: Error | null } = { error: null };
  static getDerivedStateFromError(error: Error) { return { error }; }
  componentDidCatch(error: Error, info: ErrorInfo) { console.error('Tutorial rendering failed', error, info); }
  render() {
    return this.state.error
      ? <ErrorState error={this.state.error} onRetry={() => window.location.reload()} />
      : this.props.children;
  }
}
