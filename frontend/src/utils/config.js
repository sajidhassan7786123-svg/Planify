/**
 * API Configuration
 * In production (Vercel), set VITE_API_URL to your Railway backend URL.
 * In local dev, leave it unset — Vite's dev proxy will handle /api requests.
 */
const raw = import.meta.env.VITE_API_URL || '';
export const API_BASE = raw.replace(/\/$/, ''); // strip trailing slash
