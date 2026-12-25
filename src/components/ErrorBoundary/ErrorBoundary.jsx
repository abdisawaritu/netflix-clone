import { Component } from "react";
import styles from "./ErrorBoundary.module.css";

/**
 * Catches render-time errors anywhere below it so a single bad component
 * shows a recoverable message instead of unmounting the whole app and
 * leaving the user on a blank black page.
 *
 * React has no hook equivalent for this, so it has to be a class.
 */
class ErrorBoundary extends Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    // Keep the stack in the console for whoever is debugging; there is no
    // error-reporting service wired up in this project.
    console.error("Unhandled render error:", error, info.componentStack);
  }

  // Let the user recover without a full page reload: re-mounting the subtree
  // is enough when the error came from a transient prop or a bad API payload.
  handleReset = () => this.setState({ hasError: false });

  render() {
    if (!this.state.hasError) return this.props.children;

    return (
      <div className={styles.wrapper} role="alert">
        <h1 className={styles.heading}>Something went wrong.</h1>
        <p className={styles.message}>
          This part of the page failed to load. You can try again, or go back to
          the home page.
        </p>
        <div className={styles.actions}>
          <button type="button" className={styles.button} onClick={this.handleReset}>
            Try again
          </button>
          <a className={styles.link} href="/">
            Back to home
          </a>
        </div>
      </div>
    );
  }
}

export default ErrorBoundary;
