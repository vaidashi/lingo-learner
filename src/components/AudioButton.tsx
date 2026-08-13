import { useState } from 'react'
import { speakSpanish } from '../lib/audio'

export function AudioButton({ text }: { text: string }) {
  const [available, setAvailable] = useState(true)

  const play = () => {
    const result = speakSpanish(text)
    setAvailable(result === 'played')
  }

  return (
    <div className="audio-control">
      <button className="audio-button" type="button" onClick={play} aria-label={`Play Spanish audio: ${text}`}>
        <span aria-hidden="true">▶</span> Play audio
      </button>
      {!available && <p className="audio-note" role="status">Audio is unavailable here. Read the phrase aloud, then continue when ready.</p>}
    </div>
  )
}
