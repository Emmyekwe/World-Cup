import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { fetchEspnWorldCupEvents } from '../services/espnApi'
import type { AiPrediction } from '../types/aiPrediction'
import { buildAiPredictions } from '../utils/aiPredictions'
import { useWorldCup } from './useWorldCup'

interface AiPredictionsContextValue {
  predictions: Map<string, AiPrediction>
  loading: boolean
  error: string | null
  refetch: () => void
  getPrediction: (gameId: string) => AiPrediction | undefined
}

const AiPredictionsContext = createContext<AiPredictionsContextValue | null>(
  null,
)

export function AiPredictionsProvider({ children }: { children: ReactNode }) {
  const { games, teamsMap, teamStats } = useWorldCup()
  const [predictions, setPredictions] = useState<Map<string, AiPrediction>>(
    new Map(),
  )
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const loadPredictions = useCallback(async () => {
    if (!games.length) return
    setLoading(true)
    setError(null)
    try {
      const espnEvents = await fetchEspnWorldCupEvents()
      const built = buildAiPredictions(games, teamsMap, teamStats, espnEvents)
      setPredictions(built)

      const espnCount = [...built.values()].filter(
        (p) => p.source === 'espn',
      ).length
      if (espnCount === 0) {
        setError(
          'ESPN odds unavailable for upcoming matches. Showing form-based predictions.',
        )
      }
    } catch (err) {
      const built = buildAiPredictions(games, teamsMap, teamStats, [])
      setPredictions(built)
      setError(
        err instanceof Error
          ? `${err.message}. Showing form-based predictions instead.`
          : 'Could not load ESPN data. Showing form-based predictions.',
      )
    } finally {
      setLoading(false)
    }
  }, [games, teamsMap, teamStats])

  useEffect(() => {
    loadPredictions()
  }, [loadPredictions])

  const getPrediction = useCallback(
    (gameId: string) => predictions.get(gameId),
    [predictions],
  )

  const value = useMemo(
    () => ({
      predictions,
      loading,
      error,
      refetch: loadPredictions,
      getPrediction,
    }),
    [predictions, loading, error, loadPredictions, getPrediction],
  )

  return (
    <AiPredictionsContext.Provider value={value}>
      {children}
    </AiPredictionsContext.Provider>
  )
}

export function useAiPredictions() {
  const ctx = useContext(AiPredictionsContext)
  if (!ctx) {
    throw new Error('useAiPredictions must be used within AiPredictionsProvider')
  }
  return ctx
}
