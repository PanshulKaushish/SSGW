import React, { createContext, useContext, useEffect, useState } from 'react'
import { API_BASE, UPLOADS_BASE } from '../config'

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
          map[item.id] = `${UPLOADS_BASE}${item.url}`
        })
        setMediaMap(map)
      })
      .catch(() => {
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

export function useMedia() {
  return useContext(MediaContext)
}
