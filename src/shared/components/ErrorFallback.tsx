import type { FallbackProps } from 'react-error-boundary';

export function ErrorFallback({ error, resetErrorBoundary }: FallbackProps) {
  const message = error instanceof Error ? error.message : 'Unknown error';
  return (
    <div role="alert" className="error-box">
      <p className="label">something went wrong</p>
      <p>{message.toLowerCase()}</p>
      <p className="muted">check your internet and your supabase settings.</p>
      <button className="btn-outline" onClick={resetErrorBoundary}>try again</button>
    </div>
  );
}
