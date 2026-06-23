import { Component } from "react";

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, errorMessage: "" };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      errorMessage: error instanceof Error ? error.message : "Erreur inconnue.",
    };
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="page">
          <section className="status-message error">
            <h1>Une erreur de rendu est survenue</h1>
            <p>{this.state.errorMessage}</p>
          </section>
        </main>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
