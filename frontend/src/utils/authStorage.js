/**
 * Authentication & Storage Management
 * Handles license key validation, user mapping, and plan storage
 */
import { API_BASE } from './config'

const STORAGE_KEY = 'planify_auth'

/**
 * Get all valid license keys (you'd typically fetch this from backend)
 * For now, we'll create a function to validate
 */
export async function validateLicenseKey(key) {
  try {
    const response = await fetch(`${API_BASE}/api/validate-key`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ key })
    })
    const data = await response.json()
    return data.valid || false
  } catch (error) {
    console.error('Error validating key:', error)
    return false
  }
}

/**
 * Check if user is authenticated (has stored key)
 */
export function isUserAuthenticated() {
  const auth = localStorage.getItem(STORAGE_KEY)
  return auth ? JSON.parse(auth) : null
}

/**
 * Store license key and user name
 */
export function storeUserAuth(licenseKey, userName) {
  const auth = {
    key: licenseKey,
    name: userName,
    createdAt: new Date().toISOString()
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(auth))
}

/**
 * Get current user name
 */
export function getUserName() {
  const auth = isUserAuthenticated()
  return auth?.name || null
}

/**
 * Get current license key
 */
export function getLicenseKey() {
  const auth = isUserAuthenticated()
  return auth?.key || null
}

/**
 * Logout / Clear authentication
 */
export function logout() {
  localStorage.removeItem(STORAGE_KEY)
}

/**
 * Save a generated plan to localStorage
 */
export function savePlan(planData) {
  const key = getLicenseKey()
  if (!key) {
    console.error('No license key found')
    return false
  }

  // Get existing plans
  const plansKey = `planify_plans_${key}`
  let plans = []
  const saved = localStorage.getItem(plansKey)
  if (saved) {
    try {
      plans = JSON.parse(saved)
    } catch (e) {
      console.error('Error parsing saved plans:', e)
    }
  }

  // Create plan entry with metadata
  const planEntry = {
    id: Date.now().toString(),
    ...planData,
    savedAt: new Date().toISOString()
  }

  plans.push(planEntry)
  localStorage.setItem(plansKey, JSON.stringify(plans))

  return planEntry.id
}

/**
 * Get all saved plans for current user
 */
export function getSavedPlans() {
  const key = getLicenseKey()
  if (!key) return []

  const plansKey = `planify_plans_${key}`
  const saved = localStorage.getItem(plansKey)
  
  if (!saved) return []
  
  try {
    return JSON.parse(saved)
  } catch (e) {
    console.error('Error parsing plans:', e)
    return []
  }
}

/**
 * Get a specific plan by ID
 */
export function getPlanById(planId) {
  const plans = getSavedPlans()
  return plans.find(p => p.id === planId)
}

/**
 * Delete a plan
 */
export function deletePlan(planId) {
  const key = getLicenseKey()
  if (!key) return false

  const plansKey = `planify_plans_${key}`
  let plans = getSavedPlans()
  
  plans = plans.filter(p => p.id !== planId)
  localStorage.setItem(plansKey, JSON.stringify(plans))

  return true
}

/**
 * Clear all user data (for logout or testing)
 */
export function clearAllData() {
  const key = getLicenseKey()
  localStorage.removeItem(STORAGE_KEY)
  if (key) {
    localStorage.removeItem(`planify_plans_${key}`)
  }
}
