import { useEffect, useRef, useState } from 'react'
import fallbackPoster from '../assets/production/icons/qpic_small_logo.jpg'

const players = new Set()
let nextPlayerOrder = 0

function syncPlayback() {
  const activePlayer = [...players]
    .filter((player) => player.visible && player.ready)
    .sort((a, b) => b.priority - a.priority || b.ratio - a.ratio || a.order - b.order)[0]

  players.forEach((player) => {
    if (player !== activePlayer && !player.video.paused) {
      player.video.pause()
    }
  })

  if (activePlayer && activePlayer.video.paused) {
    activePlayer.video.play().catch((error) => {
      if (error.name !== 'AbortError') {
        console.error('Unable to play portfolio video.', error)
      }
    })
  }
}

export default function PortfolioVideo({
  src,
  poster,
  className,
  priority = 1,
  muted = true,
  loop = true,
  playsInline = true,
  ...videoProps
}) {
  const videoRef = useRef(null)
  const [shouldLoad, setShouldLoad] = useState(false)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return undefined

    const player = {
      video,
      priority,
      ratio: 0,
      visible: false,
      ready: false,
      order: nextPlayerOrder++,
    }
    players.add(player)

    const loadObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true)
          loadObserver.disconnect()
        }
      },
      { rootMargin: '300px' }
    )
    const visibilityObserver = new IntersectionObserver(
      ([entry]) => {
        player.visible = entry.isIntersecting && entry.intersectionRatio > 0
        player.ratio = entry.intersectionRatio
        syncPlayback()
      },
      { threshold: [0, 0.1, 0.5, 1] }
    )

    loadObserver.observe(video)
    visibilityObserver.observe(video)

    return () => {
      loadObserver.disconnect()
      visibilityObserver.disconnect()
      video.pause()
      players.delete(player)
      syncPlayback()
    }
  }, [priority, src])

  return (
    <video
      {...videoProps}
      ref={videoRef}
      className={className}
      src={shouldLoad ? src : undefined}
      poster={poster || fallbackPoster}
      muted={muted}
      loop={loop}
      playsInline={playsInline}
      preload={shouldLoad ? 'metadata' : 'none'}
      onCanPlay={(event) => {
        const player = [...players].find((item) => item.video === event.currentTarget)
        if (player) {
          player.ready = true
          syncPlayback()
        }
        videoProps.onCanPlay?.(event)
      }}
      onError={(event) => {
        console.error(`Unable to load portfolio video: ${src}`, event.currentTarget.error)
        videoProps.onError?.(event)
      }}
    />
  )
}
