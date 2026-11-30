import React from 'react';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Janmat360 ErrorBoundary captured an error:', error, errorInfo);
    this.setState({ errorInfo });
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="container-x py-16">
          <div className="rounded-3xl border border-red-200 bg-red-50/70 p-8 text-slate-800 shadow-md">
            <div className="inline-flex items-center gap-2 rounded-full bg-red-100 px-3 py-1 text-xs font-bold text-red-700">
              ⚠️ Page Render Error
            </div>
            <h2 className="mt-3 text-2xl font-bold text-red-900">Something went wrong on this page</h2>
            <p className="mt-2 text-sm text-slate-600">
              An error occurred while loading this section. Please try reloading or navigating back to services.
            </p>
            <div className="mt-4 rounded-xl bg-white p-4 font-mono text-xs text-red-600 border border-red-100 overflow-x-auto">
              {this.state.error?.toString()}
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <button
                onClick={() => window.location.reload()}
                className="btn btn-primary"
              >
                Reload Page
              </button>
              <a href="/services" className="btn btn-ghost">
                Go to All Services
              </a>
            </div>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
