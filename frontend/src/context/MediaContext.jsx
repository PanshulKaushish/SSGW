import React, { createContext, useContext, useEffect, useState } from 'react'

// Change this if your backend runs on a different port
export const API_BASE = 'http://localhost:5000/api'

const MediaContext = createContext({ mediaMap: {}, loading: true })

export function MediaProvider({ children }) {
  const [mediaMap, setMediaMap] = useState({})
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch(`${API_BASE}/media`)
      .then((res) => res.json())
      .then((items) => {
        const map = {}
        items.forEach((item) => {
          map[item.id] = `http://localhost:5000${item.url}`
        })
        setMediaMap(map)
      })
      .catch(() => {
        // Backend not reachable - images will fall back to empty until it's running
        setMediaMap({})
      })
      .finally(() => setLoading(false))
  }, [])

  return (
    <MediaContext.Provider value={{ mediaMap, loading }}>
      {children}
    </MediaContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useMedia() {
  return useContext(MediaContext)
}
