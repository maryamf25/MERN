import React from 'react';
import { AlertTriangle } from 'lucide-react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '400px',
          padding: '2rem',
          textAlign: 'center'
        }}>
          <div style={{
            width: '64px',
            height: '64px',
            borderRadius: '50%',
            backgroundColor: '#fee2e2',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '1rem'
          }}>
            <AlertTriangle size={32} style={{color: '#ef4444'}} />
          </div>
          <h2 style={{fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '0.5rem', color: '#1e293b'}}>
            Oops! Something went wrong
          </h2>
          <p style={{color: '#64748b', marginBottom: '1.5rem', maxWidth: '500px'}}>
            We're sorry, but something unexpected happened. Please try refreshing the page.
          </p>
          <button 
            onClick={() => window.location.reload()} 
            className="btn btn-primary"
          >
            Refresh Page
          </button>
          {process.env.NODE_ENV === 'development' && (
            <details style={{marginTop: '2rem', textAlign: 'left', maxWidth: '600px'}}>
              <summary style={{cursor: 'pointer', color: '#64748b', fontSize: '0.875rem'}}>
                Error Details
              </summary>
              <pre style={{
                marginTop: '1rem',
                padding: '1rem',
                backgroundColor: '#f8fafc',
                borderRadius: '8px',
                fontSize: '0.75rem',
                overflow: 'auto',
                color: '#ef4444'
              }}>
                {this.state.error?.toString()}
              </pre>
            </details>
          )}
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
