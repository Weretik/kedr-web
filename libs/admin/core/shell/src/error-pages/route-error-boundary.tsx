import { Component } from 'react';

import { CrashPage } from './crash-page';

import type { ReactNode } from 'react';

interface RouteErrorBoundaryProps {
  children: ReactNode;
  fullScreen?: boolean;
  /** Clears the error when it changes: the path, so another page opens after a crash. */
  resetKey?: string;
}

interface RouteErrorBoundaryState {
  hasError: boolean;
}

/**
 * Catches a render crash below it and shows the 500 page instead of a white screen.
 * The error itself is reported by the React root (`onCaughtError`). Give it a `resetKey`
 * (the path) so navigation clears the error without mounting the page again.
 */
export class RouteErrorBoundary extends Component<
  RouteErrorBoundaryProps,
  RouteErrorBoundaryState
> {
  override state: RouteErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): RouteErrorBoundaryState {
    return { hasError: true };
  }

  override componentDidUpdate(previous: RouteErrorBoundaryProps) {
    if (this.state.hasError && previous.resetKey !== this.props.resetKey)
      this.setState({ hasError: false });
  }

  override render() {
    if (this.state.hasError) {
      return (
        <CrashPage
          fullScreen={this.props.fullScreen}
          onRetry={() => this.setState({ hasError: false })}
        />
      );
    }

    return this.props.children;
  }
}
