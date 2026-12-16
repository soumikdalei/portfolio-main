import React from 'react';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-nexus-ink text-nexus-white flex items-center justify-center p-6 font-mono text-xs">
          <div className="max-w-md w-full p-8 bg-nexus-surface border border-nexus-border rounded-2xl space-y-4 text-center">
            <div className="text-nexus-lime font-bold uppercase tracking-wider">
              Display Recovery Mode
            </div>
            <p className="font-sans text-sm text-nexus-warm">
              An unexpected rendering issue occurred. Reload to restore the full experience.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-5 py-2.5 bg-nexus-lime text-nexus-ink font-bold uppercase tracking-wider rounded-lg"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
