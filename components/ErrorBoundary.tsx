"use client";

import React, { Component, ReactNode } from "react";

interface ErrorBoundaryProps {
  children: ReactNode;
  fallback?: ReactNode;
  componentName?: string;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

export default class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
    };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      error,
    };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error(
      `Error in ${this.props.componentName || "component"}:`,
      error,
      errorInfo
    );
  }

  render() {
    if (this.state.hasError) {
      // Use custom fallback if provided, otherwise use default
      if (this.props.fallback) {
        return this.props.fallback;
      }

      // Default fallback UI
      return (
        <div
          style={{
            padding: "20px",
            color: "rgba(255, 255, 255, 0.5)",
            fontSize: "14px",
            textAlign: "center",
          }}
        >
          {this.props.componentName && (
            <p>
              Something went wrong with {this.props.componentName}.
            </p>
          )}
          {process.env.NODE_ENV === "development" && this.state.error && (
            <details style={{ marginTop: "10px", fontSize: "12px" }}>
              <summary>Error details</summary>
              <pre style={{ textAlign: "left", overflowX: "auto" }}>
                {this.state.error.message}
              </pre>
            </details>
          )}
        </div>
      );
    }

    return this.props.children;
  }
}

