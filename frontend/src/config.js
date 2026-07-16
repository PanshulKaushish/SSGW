// Central place for backend connection settings.
// Set VITE_API_BASE_URL and VITE_UPLOADS_BASE_URL in a .env file (see .env.example)
// so the frontend can point at a deployed backend on any host/port instead of
// being hardcoded to http://localhost:5000.

export const API_BASE =
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api'

// Base URL used to resolve relative image/media paths returned by the API
// (e.g. "/uploads/foo.jpg" -> `${UPLOADS_BASE}/uploads/foo.jpg`).
export const UPLOADS_BASE =
  import.meta.env.VITE_UPLOADS_BASE_URL || API_BASE.replace(/\/api\/?$/, '')
