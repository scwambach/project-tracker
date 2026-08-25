export function LoadingSpinner() {
  return (
    <div className="text-center py-12">
      <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-blue-600 border-r-transparent"></div>
      <p className="mt-4 text-gray-600 dark:text-gray-400">
        Loading repositories...
      </p>
    </div>
  );
}
