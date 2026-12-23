import { Component, type ErrorInfo, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = { hasError: false };

  public static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Application error:', error.message, errorInfo.componentStack);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-[#f7f9fc] px-6 text-center text-[#0d1b2a]">
          <h1 className="font-serif text-3xl font-semibold">
            Une erreur est survenue
          </h1>
          <p className="mt-3 max-w-md text-sm text-[#526277]">
            Merci de rafraîchir la page. Si le problème persiste, réessayez
            dans quelques instants.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-6 h-11 rounded-md bg-[#0f52ba] px-6 text-sm font-medium text-white transition-colors hover:bg-[#0a3f94]"
          >
            Rafraîchir la page
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
