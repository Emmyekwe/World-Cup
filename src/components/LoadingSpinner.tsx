interface LoadingSpinnerProps {
  message?: string
}

export default function LoadingSpinner({
  message = 'Loading tournament data...',
}: LoadingSpinnerProps) {
  return (
    <div className="flex flex-col items-center justify-center py-24">
      <div className="h-12 w-12 animate-spin rounded-full border-4 border-wc-border border-t-wc-green" />
      <p className="mt-4 text-gray-400">{message}</p>
    </div>
  )
}
