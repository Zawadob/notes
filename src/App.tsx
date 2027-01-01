import { Suspense } from 'react';
import { QueryErrorResetBoundary } from '@tanstack/react-query';
import { ErrorBoundary } from 'react-error-boundary';
import { useTheme } from './shared/context/ThemeContext';
import { ErrorFallback } from './shared/components/ErrorFallback';
import { NotesPage } from './features/notes/NotesPage';

export default function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <>
      <header className="header">
        <span />
        <h1 className="logo">notes</h1>
        <button
          className="nav"
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
        >
          {theme === 'light' ? 'dark' : 'light'}
        </button>
      </header>

      <main className="container">
        {/* Error boundary + Suspense: one place handles loading and failure for the whole notes area */}
        <QueryErrorResetBoundary>
          {({ reset }) => (
            <ErrorBoundary onReset={reset} FallbackComponent={ErrorFallback}>
              <Suspense fallback={<p className="muted">loading notes…</p>}>
                <NotesPage />
              </Suspense>
            </ErrorBoundary>
          )}
        </QueryErrorResetBoundary>
      </main>

      <footer className="footer">
        <span>© 2026</span>
      </footer>
    </>
  );
}
