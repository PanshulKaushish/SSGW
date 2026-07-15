import React from 'react'
import { useMedia } from '../context/MediaContext'

/**
 * Renders an <img> whose source comes from the backend media library.
 * Usage: <Media id={44} alt="Logo" className="logo" />
 */
function Media({ id, alt = '', className = '', ...rest }) {
  const { mediaMap, loading } = useMedia()
  const src = mediaMap[id]

  if (loading) {
    return <div className={`media-placeholder ${className}`} aria-label="Loading image" />
  }

  if (!src) {
    return <div className={`media-placeholder ${className}`} aria-label="Image not found" />
  }

  return <img src={src} alt={alt} className={className} {...rest} />
}

export default Media
