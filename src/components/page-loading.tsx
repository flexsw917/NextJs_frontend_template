import { LoadingIndicator } from './application/loading-indicator/loading-indicator';

export function PageLoading() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <LoadingIndicator size="lg" />
    </div>
  );
}
