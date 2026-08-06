import { formatCacheAge } from '../utils/apiCache'

interface StaleDataBannerProps {
  cacheAge: number
  onRetry: () => void
  refreshing?: boolean
}

export default function StaleDataBanner({
  cacheAge,
  onRetry,
  refreshing = false,
}: StaleDataBannerProps) {
  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-200">
      <p>
        Live data is unavailable. Showing cached data from{' '}
        <span className="font-medium">{formatCacheAge(cacheAge)}</span>.
      </p>
      <button
        type="button"
        onClick={onRetry}
        disabled={refreshing}
        className="rounded-lg bg-amber-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-amber-500 disabled:opacity-60"
      >
        {refreshing ? 'Retrying…' : 'Retry'}
      </button>
    </div>
  )
}
