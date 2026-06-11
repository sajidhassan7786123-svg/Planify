import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { storeUserAuth, validateLicenseKey } from '../utils/authStorage'
import './KeyEntry.css'

export default function KeyEntry() {
  const navigate = useNavigate()
  const [step, setStep] = useState('key') // 'key' | 'name' | 'loading'
  const [key, setKey] = useState('')
  const [userName, setUserName] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleKeySubmit() {
    if (!key.trim()) {
      setError('Please enter a license key')
      return
    }

    setLoading(true)
    setError('')

    try {
      const isValid = await validateLicenseKey(key.trim())
      if (!isValid) {
        setError('Invalid license key. Please check and try again.')
        setLoading(false)
        return
      }

      // Key is valid, move to name entry
      setStep('name')
      setLoading(false)
    } catch (err) {
      setError('Error validating key. Please try again.')
      console.error(err)
      setLoading(false)
    }
  }

  function handleNameSubmit() {
    if (!userName.trim()) {
      setError('Please enter your name')
      return
    }

    // Store auth
    storeUserAuth(key.trim(), userName.trim())
    
    // Navigate to goal input
    navigate('/')
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter' && !loading) {
      if (step === 'key') handleKeySubmit()
      else if (step === 'name') handleNameSubmit()
    }
  }

  return (
    <div className="key-entry-page">
      <div className="key-entry-bg-grid" />
      
      <div className="key-entry-container">
        <div className="key-entry-card fade-up">
          {/* Logo */}
          <div className="key-entry-logo">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#4da6ff" strokeWidth="1.5">
              <circle cx="12" cy="12" r="10"/>
              <circle cx="12" cy="12" r="6"/>
              <circle cx="12" cy="12" r="2" fill="#4da6ff"/>
            </svg>
            <h1>PLANIFY</h1>
            <p className="key-entry-subtitle">AI Goal Planner</p>
          </div>

          {step === 'key' && (
            <div className="key-entry-step">
              <h2>Welcome Back</h2>
              <p className="key-entry-description">
                Enter your unique license key to access your personalized plans
              </p>

              <div className="key-entry-form">
                <input
                  type="text"
                  placeholder="Enter your license key (e.g., PLY-XXXXX)"
                  value={key}
                  onChange={(e) => {
                    setKey(e.target.value)
                    setError('')
                  }}
                  onKeyDown={handleKeyDown}
                  disabled={loading}
                  autoFocus
                  className="key-entry-input"
                />

                {error && <div className="key-entry-error">{error}</div>}

                <button
                  onClick={handleKeySubmit}
                  disabled={loading || !key.trim()}
                  className="key-entry-button"
                >
                  {loading ? (
                    <>
                      <span className="spinner-mini" />
                      Validating...
                    </>
                  ) : (
                    'Continue'
                  )}
                </button>
              </div>

              <div className="key-entry-footer">
                <p>Don't have a key? <a href="#">Contact us</a></p>
              </div>
            </div>
          )}

          {step === 'name' && (
            <div className="key-entry-step">
              <h2>What's your name?</h2>
              <p className="key-entry-description">
                We'll use this to personalize your experience
              </p>

              <div className="key-entry-form">
                <input
                  type="text"
                  placeholder="Enter your name"
                  value={userName}
                  onChange={(e) => {
                    setUserName(e.target.value)
                    setError('')
                  }}
                  onKeyDown={handleKeyDown}
                  disabled={loading}
                  autoFocus
                  className="key-entry-input"
                />

                {error && <div className="key-entry-error">{error}</div>}

                <button
                  onClick={handleNameSubmit}
                  disabled={loading || !userName.trim()}
                  className="key-entry-button"
                >
                  Get Started
                </button>

                <button
                  onClick={() => {
                    setStep('key')
                    setKey('')
                    setUserName('')
                    setError('')
                  }}
                  disabled={loading}
                  className="key-entry-button secondary"
                >
                  Back
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
