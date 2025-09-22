'use client';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-screen gradient-bg flex items-center justify-center px-4">
      <div className="text-center bg-white/90 backdrop-blur-sm rounded-lg p-8 max-w-md w-full card-shadow">
        <div className="text-6xl mb-4">⚡</div>
        <h2 className="text-2xl font-semibold text-foreground mb-4">
          Something went wrong!
        </h2>
        <p className="text-text-secondary mb-6">
          We couldn't load TaskSpark. Please try again.
        </p>
        <button
          onClick={reset}
          className="bg-primary text-white px-6 py-3 rounded-lg hover:bg-primary/90 transition-colors duration-200 font-medium"
        >
          Try again
        </button>
      </div>
    </div>
  );
}
