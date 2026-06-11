import React, { useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { isUserAuthenticated } from './utils/authStorage'
import KeyEntry from './pages/KeyEntry'
import GoalInput from './pages/GoalInput'
import Questions from './pages/Questions'
import Dashboard from './pages/Dashboard'
import OldPlans from './pages/OldPlans'

// Protected route component
function ProtectedRoute({ children }) {
  const auth = isUserAuthenticated()
  return auth ? children : <Navigate to="/key-entry" replace />
}

export default function App() {
  const [isAuth, setIsAuth] = useState(null) // null = loading, true/false = loaded
  const [isAuthValue, setIsAuthValue] = useState(false)

  useEffect(() => {
    const auth = isUserAuthenticated()
    setIsAuthValue(!!auth)
    setIsAuth(!!auth)
  }, [])

  // Show loading state while checking auth
  if (isAuth === null) {
    return (
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        height: '100vh',
        background: 'linear-gradient(135deg, #0f1117 0%, #1a1d28 100%)'
      }}>
        <div className="spinner" style={{
          width: '40px',
          height: '40px',
          border: '3px solid rgba(77, 166, 255, 0.2)',
          borderTopColor: '#4da6ff',
          borderRadius: '50%',
          animation: 'spin 0.8s linear infinite'
        }} />
      </div>
    )
  }

  return (
    <BrowserRouter>
      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
      <Routes>
        {/* Public routes */}
        <Route path="/key-entry" element={<KeyEntry />} />

        {/* Protected routes */}
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <GoalInput />
            </ProtectedRoute>
          }
        />
        <Route
          path="/questions"
          element={
            <ProtectedRoute>
              <Questions />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/old-plans"
          element={
            <ProtectedRoute>
              <OldPlans />
            </ProtectedRoute>
          }
        />

        {/* Catch all */}
        <Route path="*" element={<Navigate to={isAuthValue ? "/" : "/key-entry"} replace />} />
      </Routes>
    </BrowserRouter>
  )
}
