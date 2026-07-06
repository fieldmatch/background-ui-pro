import { Component, type ErrorInfo, type ReactNode } from "react";

type Props = {
  itemName: string;
  children: ReactNode;
};

type State = {
  error?: Error;
};

export class ErrorBoundary extends Component<Props, State> {
  state: State = {};

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error(`Preview failed: ${this.props.itemName}`, error, errorInfo);
  }

  render() {
    if (this.state.error) {
      return (
        <div className="preview-error" data-preview-error="true">
          <strong>{this.props.itemName} failed to render</strong>
          <span>{this.state.error.message}</span>
        </div>
      );
    }

    return this.props.children;
  }
}
