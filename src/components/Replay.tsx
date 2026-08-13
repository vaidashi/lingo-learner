import { useState } from 'react'
import { AudioButton } from './AudioButton'
import type { Phrase, Scene } from '../data/curriculum'

type ReplayProps = { scene: Scene; phrase: Phrase; onFinish: (hinted: boolean) => void }

export function Replay({ scene, phrase, onFinish }: ReplayProps) {
  const [revealed, setRevealed] = useState(false)

  return <section className="screen replay-screen" aria-labelledby="replay-title">
    <p className="eyebrow">{scene.id} · replay</p>
    <h1 id="replay-title">Say it from memory.</h1>
    <p className="intro">{phrase.english}</p>
    {revealed ? <div className="phrase-card"><h2>{phrase.spanish}</h2><AudioButton text={phrase.spanish} /></div> : <button className="secondary-action" type="button" onClick={() => setRevealed(true)}>Reveal phrase + audio</button>}
    <button className="primary-action" type="button" onClick={() => onFinish(revealed)}>{revealed ? 'Finish scene' : 'I said it from memory'}</button>
  </section>
}
