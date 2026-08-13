import { useEffect, useState } from 'react'

type Readiness = 'checking' | 'partial' | 'ready' | 'unavailable'

export function OfflineStatus() {
  const [readiness, setReadiness] = useState<Readiness>('checking')

  const check = async () => {
    if (!('caches' in window)) return setReadiness('unavailable')
    setReadiness('checking')
    try {
      const keys = await caches.keys()
      setReadiness(keys.some((key) => key.includes('workbox') || key.includes('starter')) ? 'ready' : 'partial')
    } catch {
      setReadiness('partial')
    }
  }

  useEffect(() => { void check() }, [])

  const copy = readiness === 'ready' ? 'Offline-ready' : readiness === 'checking' ? 'Checking offline kit…' : readiness === 'unavailable' ? 'Offline check unavailable' : 'Offline kit partial'
  return <div className={`offline-status ${readiness}`} role="status"><span aria-hidden="true">{readiness === 'ready' ? '●' : '○'}</span>{copy}{readiness === 'partial' && <button type="button" onClick={() => void check()}>Retry</button>}</div>
}
