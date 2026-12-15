import { Component, type ReactNode } from 'react';
import { RefreshCw } from './icons';
import { IsoLifebuoy } from './illustrations';
import './ErrorBoundary.css';

/** Page-level error boundary — a crashing page degrades to a recoverable panel
 *  instead of white-screening the whole app. Remounts per page (parent keys by page). */
export class ErrorBoundary extends Component<
  { children: ReactNode; onReset?: () => void },
  { error: Error | null }
> {
  state: { error: Error | null } = { error: null };

  static getDerivedStateFromError(error: Error) {
    return { error };
  }

  componentDidCatch(error: Error) {
    console.error('[KartSetu] Page error boundary caught:', error);
  }

  render() {
    if (this.state.error) {
      return (
        <div className="errbound">
          <IsoLifebuoy size={56} />
          <h2>This page hit a snag</h2>
          <p className="sub" style={{ maxWidth: 460 }}>
            Something went wrong rendering this page (demo build). Your store data is untouched — head back to the dashboard or reload.
          </p>
          <p className="caption num" style={{ maxWidth: 560, wordBreak: 'break-word' }}>{this.state.error.message}</p>
          <div className="row" style={{ justifyContent: 'center', marginTop: 8 }}>
            <button type="button" className="btn btn-secondary" onClick={() => this.props.onReset?.()}><RefreshCw size={16} /> Go to Dashboard</button>
            <button type="button" className="btn btn-primary" onClick={() => window.location.reload()}>Reload page</button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
