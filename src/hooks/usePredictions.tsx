import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import type { ScorePrediction } from '../types/worldcup'

const STORAGE_KEY = 'wc2026-score-predictions'

interface PredictionsContextValue {
  predictions: Record<string, ScorePrediction>
  getPrediction: (gameId: string) => ScorePrediction | undefined
  savePrediction: (gameId: string, homeScore: number, awayScore: number) => void
  clearPrediction: (gameId: string) => void
}

const PredictionsContext = createContext<PredictionsContextValue | null>(null)

function loadPredictions(): Record<string, ScorePrediction> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return {}
    return JSON.parse(raw) as Record<string, ScorePrediction>
  } catch {
    return {}
  }
}

export function PredictionsProvider({ children }: { children: ReactNode }) {
  const [predictions, setPredictions] = useState<Record<string, ScorePrediction>>(
    loadPredictions,
  )

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(predictions))
  }, [predictions])

  const getPrediction = useCallback(
    (gameId: string) => predictions[gameId],
    [predictions],
  )

  const savePrediction = useCallback(
    (gameId: string, homeScore: number, awayScore: number) => {
      setPredictions((prev) => ({
        ...prev,
        [gameId]: {
          gameId,
          homeScore,
          awayScore,
          updatedAt: new Date().toISOString(),
        },
      }))
    },
    [],
  )

  const clearPrediction = useCallback((gameId: string) => {
    setPredictions((prev) => {
      const next = { ...prev }
      delete next[gameId]
      return next
    })
  }, [])

  const value = useMemo(
    () => ({
      predictions,
      getPrediction,
      savePrediction,
      clearPrediction,
    }),
    [predictions, getPrediction, savePrediction, clearPrediction],
  )

  return (
    <PredictionsContext.Provider value={value}>
      {children}
    </PredictionsContext.Provider>
  )
}

export function usePredictions() {
  const ctx = useContext(PredictionsContext)
  if (!ctx) {
    throw new Error('usePredictions must be used within PredictionsProvider')
  }
  return ctx
}
