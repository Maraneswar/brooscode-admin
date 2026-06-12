import { Routes, Route, Navigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { RootState } from './store'
import DashboardLayout from './components/layout/DashboardLayout'
import LoginPage from './pages/auth/LoginPage'
import ForgotPasswordPage from './pages/auth/ForgotPasswordPage'
import DashboardPage from './pages/dashboard/DashboardPage'
import ListingsPage from './pages/listings/ListingsPage'
import AgentsPage from './pages/agents/AgentsPage'
import UsersPage from './pages/users/UsersPage'
import ViewingRequestsPage from './pages/viewing-requests/ViewingRequestsPage'
import ChatsPage from './pages/chats/ChatsPage'
import FraudPage from './pages/fraud/FraudPage'
import NotificationsPage from './pages/notifications/NotificationsPage'
import AnalyticsPage from './pages/analytics/AnalyticsPage'
import RevenuePage from './pages/revenue/RevenuePage'
import ReportsPage from './pages/reports/ReportsPage'
import SettingsPage from './pages/settings/SettingsPage'
import ProfilePage from './pages/profile/ProfilePage'

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useSelector((s: RootState) => s.auth)
  if (!isAuthenticated) return <Navigate to="/login" replace />
  return <>{children}</>
}

export default function App() {
  return (
    <Routes>
      {/* Auth Routes */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />

      {/* Protected Dashboard Routes */}
      <Route path="/" element={<ProtectedRoute><DashboardLayout /></ProtectedRoute>}>
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="dashboard" element={<DashboardPage />} />
        <Route path="listings" element={<ListingsPage />} />
        <Route path="agents" element={<AgentsPage />} />
        <Route path="users" element={<UsersPage />} />
        <Route path="viewing-requests" element={<ViewingRequestsPage />} />
        <Route path="chats" element={<ChatsPage />} />
        <Route path="fraud" element={<FraudPage />} />
        <Route path="notifications" element={<NotificationsPage />} />
        <Route path="analytics" element={<AnalyticsPage />} />
        <Route path="revenue" element={<RevenuePage />} />
        <Route path="reports" element={<ReportsPage />} />
        <Route path="settings" element={<SettingsPage />} />
        <Route path="profile" element={<ProfilePage />} />
      </Route>

      {/* Catch-all */}
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  )
}
