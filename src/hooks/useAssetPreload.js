import { useEffect, useState } from 'react'
import { projects } from '../data/site'

const MODEL_URL = '/models/prajjwal-avatar.glb'

function loadImage(url) {
  return new Promise((resolve) => {
    const img = new Image()
    let done = false
    const finish = () => {
      if (done) return
      done = true
      resolve()
    }
    img.onload = async () => {
      if (typeof img.decode === 'function') {
        try { await img.decode() } catch { /* decode failure should not block loader */ }
      }
      finish()
    }
    img.onerror = finish
    img.src = url
    if (img.complete) finish()
  })
}

async function loadModel(url) {
  try {
    const res = await fetch(url, { cache: 'force-cache' })
    if (!res.ok) return
    await res.blob()
  } catch {
    /* missing model should not block the portfolio */
  }
}

async function loadFonts() {
  try {
    if (!document.fonts) return
    await Promise.all([
      document.fonts.load('300 1em "Bodoni Moda"'),
      document.fonts.load('400 1em "Bodoni Moda"'),
      document.fonts.load('400 1em Manrope'),
      document.fonts.load('500 1em Manrope'),
      document.fonts.ready,
    ])
  } catch {
    /* font loading issues should not block the portfolio */
  }
}

export function useAssetPreload() {
  const [progress, setProgress] = useState(0)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    let cancelled = false
    const imageUrls = [...new Set(
      projects.flatMap((p) => [p.image, ...(p.images || [])]).filter(Boolean),
    )]

    const tasks = [
      () => loadFonts(),
      () => import('../components/WorkScene.jsx').then(() => undefined).catch(() => undefined),
      () => loadModel(MODEL_URL),
      ...imageUrls.map((url) => () => loadImage(url)),
    ]

    const total = tasks.length
    let completed = 0

    const markDone = () => {
      completed += 1
      if (cancelled) return
      setProgress(Math.round((completed / total) * 100))
      if (completed >= total) setReady(true)
    }

    tasks.forEach((task) => {
      Promise.resolve()
        .then(task)
        .catch(() => undefined)
        .then(markDone)
    })

    return () => {
      cancelled = true
    }
  }, [])

  return { progress, ready }
}
