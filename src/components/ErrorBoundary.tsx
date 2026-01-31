// src/components/ErrorBoundary.tsx
import React from "react";

type Props = { children: React.ReactNode };
type State = { hasError: boolean; error?: any };

export default class ErrorBoundary extends React.Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(error: any) {
    return { hasError: true, error };
  }

  componentDidCatch(error: any, info: any) {
    // 你也可以发到日志系统
    console.error("ErrorBoundary caught:", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="p-6 text-red-600 dark:text-red-400">
          <h2 className="text-lg font-semibold mb-2">Something went wrong.</h2>
          <pre className="text-sm whitespace-pre-wrap">
            {String(this.state.error ?? "")}
          </pre>
        </div>
      );
    }
    return this.props.children;
  }
}

