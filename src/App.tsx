import { BrowserRouter, Route, Routes } from 'react-router-dom'
import ErrorMessage from './components/ErrorMessage'
import Layout from './components/Layout'
import LoadingSpinner from './components/LoadingSpinner'
import { PredictionsProvider } from './hooks/usePredictions'
import { AiPredictionsProvider } from './hooks/useAiPredictions'
import { WorldCupProvider, useWorldCup } from './hooks/useWorldCup'
import AiPredictionsPage from './pages/AiPredictionsPage'
import GroupsPage from './pages/GroupsPage'
import HomePage from './pages/HomePage'
import MatchDetailPage from './pages/MatchDetailPage'
import MatchesPage from './pages/MatchesPage'
import PlayersPage from './pages/PlayersPage'
import PredictionsPage from './pages/PredictionsPage'
import CookiesPolicyPage from './pages/CookiesPolicyPage'
import PrivacyPolicyPage from './pages/PrivacyPolicyPage'
import TermsOfUsePage from './pages/TermsOfUsePage'
import TeamDetailPage from './pages/TeamDetailPage'
import TeamsPage from './pages/TeamsPage'

function AppContent() {
  const { loading, error, refetch } = useWorldCup()

  if (loading) return <LoadingSpinner />
  if (error) {
    return (
      <ErrorMessage
        message={`${error}. The data source may be temporarily unavailable — try again in a moment.`}
        onRetry={refetch}
      />
    )
  }

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="groups" element={<GroupsPage />} />
        <Route path="teams" element={<TeamsPage />} />
        <Route path="teams/:teamId" element={<TeamDetailPage />} />
        <Route path="matches" element={<MatchesPage />} />
        <Route path="matches/:matchId" element={<MatchDetailPage />} />
        <Route path="predictions" element={<PredictionsPage />} />
        <Route path="ai-predictions" element={<AiPredictionsPage />} />
        <Route path="players" element={<PlayersPage />} />
        <Route path="privacy" element={<PrivacyPolicyPage />} />
        <Route path="terms" element={<TermsOfUsePage />} />
        <Route path="cookies" element={<CookiesPolicyPage />} />
      </Route>
    </Routes>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <WorldCupProvider>
        <PredictionsProvider>
          <AiPredictionsProvider>
            <AppContent />
          </AiPredictionsProvider>
        </PredictionsProvider>
      </WorldCupProvider>
    </BrowserRouter>
  )
}
