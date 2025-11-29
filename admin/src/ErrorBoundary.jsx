import React, { Component } from "react";

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("ErrorBoundary caught an error:", error, errorInfo);
    this.setState({ errorInfo });
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ minHeight: "100vh", padding: "20px", background: "#0f172a", color: "#fff" }}>
          <div style={{ maxWidth: "600px", margin: "0 auto", background: "#7f1d1d", border: "1px solid #ef4444", borderRadius: "8px", padding: "20px" }}>
            <h1 style={{ fontSize: "20px", fontWeight: "bold", marginBottom: "16px", color: "#fca5a5" }}>
              ⚠️ Something went wrong
            </h1>
            <pre style={{ fontSize: "12px", color: "#fca5a5", overflow: "auto", background: "#991b1b", padding: "10px", borderRadius: "4px" }}>
              {this.state.error?.toString()}
              {this.state.errorInfo?.componentStack}
            </pre>
            <button
              onClick={() => window.location.reload()}
              style={{ marginTop: "16px", padding: "8px 16px", background: "#dc2626", color: "#fff", border: "none", borderRadius: "4px", cursor: "pointer" }}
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

export default ErrorBoundary;

