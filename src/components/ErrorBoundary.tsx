import { Component, type ErrorInfo, type ReactNode } from 'react'

interface Props {
  children: ReactNode
}

interface State {
  hasError: boolean
}

/**
 * A last-resort screen for an unexpected client-side error. Static hosts do
 * not provide a server error page for React failures, so this prevents a
 * confusing blank white page and gives visitors a safe way back home.
 */
export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false }

  static getDerivedStateFromError(): State {
    return { hasError: true }
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    // Keep the portfolio usable without exposing implementation details.
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="grid min-h-full place-items-center bg-bg p-6 text-fg">
          <section className="w-full max-w-lg rounded-xl border border-line bg-raised p-7 shadow-2xl shadow-black/10">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent">aryan.dev</p>
            <h1 className="mt-3 text-2xl font-semibold tracking-tight">Something didn’t load correctly.</h1>
            <p className="mt-3 leading-7 text-muted">Please refresh the page. If the problem continues, return to the portfolio home page and try again.</p>
            <a href="/" className="mt-6 inline-flex rounded-md border border-accent/50 bg-accent-soft px-3.5 py-2 font-mono text-sm transition-colors hover:border-accent">
              Return home
            </a>
          </section>
        </main>
      )
    }

    return this.props.children
  }
}
