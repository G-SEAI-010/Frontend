const ErrorFallback = ({ error, resetErrorBoundary }) => {
  return (
    <div
      role="alert"
      className="rounded border border-red-500 bg-red-950/50 p-4 text-red-200 space-y-3"
    >
      <p className="font-bold">Hoppla, beim Senden ist etwas schiefgelaufen:</p>
      <pre className="text-sm text-red-300">{error.message}</pre>
      <button
        onClick={resetErrorBoundary}
        className="rounded bg-red-600 px-4 py-2 text-sm text-white hover:bg-red-700"
      >
        Erneut versuchen
      </button>
    </div>
  );
};

export default ErrorFallback;
