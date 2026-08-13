import { useEffect, useState } from 'react'

type Readiness = 'checking' | 'partial' | 'text-ready' | 'unavailable'

export function OfflineStatus() {
  const [readiness, setReadiness] = useState<Readiness>('checking')

  const check = async () => {
    if (!('caches' in window)) return setReadiness('unavailable')
    setReadiness('checking')
    try {
      const keys = await caches.keys()
      const cached = await Promise.all(keys.map(async (key) => (await caches.open(key)).match(location.href) ?? (await caches.open(key)).match(new URL('/', location.origin).toString())))
      setReadiness(cached.some(Boolean) ? 'text-ready' : 'partial')
    } catch {
      setReadiness('partial')
    }
  }

  useEffect(() => { void check() }, [])

  const copy = readiness === 'text-ready' ? 'Offline text cached; voice varies' : readiness === 'checking' ? 'Checking offline kit…' : readiness === 'unavailable' ? 'Offline check unavailable' : 'Offline kit partial'
  return <div className={`offline-status ${readiness}`} role="status"><span aria-hidden="true">{readiness === 'text-ready' ? '●' : '○'}</span>{copy}{(readiness === 'partial' || readiness === 'unavailable') && <button type="button" onClick={() => void check()}>Retry</button>}</div>
}
