import { TriangleAlert } from 'lucide-react';

export function ErrorState({ error, onRetry }: { error: Error; onRetry?: () => void }) {
  return (
    <div className="state-panel error-panel" role="alert">
      <TriangleAlert size={28} /><h2>Something needs a second look</h2>
      <p>{error.message}</p>
      {onRetry && <button className="button button-outline" onClick={onRetry}>Try again</button>}
    </div>
  );
}
