import { useMemo, useState } from 'react'
import { AudioButton } from './AudioButton'
import type { Phrase, Scene } from '../data/curriculum'

type DrillProps = { scene: Scene; phrase: Phrase; alternatives: Phrase[]; onComplete: (correct: boolean) => void; onBack: () => void }

export function Drill({ scene, phrase, alternatives, onComplete, onBack }: DrillProps) {
  const [selected, setSelected] = useState<string | null>(null)
  const [submitted, setSubmitted] = useState(false)
  const options = useMemo(() => [phrase, ...alternatives.filter((item) => item.id !== phrase.id).slice(0, 3)].sort((a, b) => a.id.localeCompare(b.id)), [phrase, alternatives])
  const correct = selected === phrase.id

  const submit = () => {
    if (!selected) return
    setSubmitted(true)
  }

  return (
    <section className="screen drill-screen" aria-labelledby="drill-title">
      <div className="screen-topline"><button type="button" className="back-link light" onClick={onBack}>← Lesson</button><span>Arcade</span></div>
      <p className="eyebrow">{scene.id} · listen & pick</p>
      <h1 id="drill-title">Hear it.<br />Pick it.</h1>
      <div className="drill-prompt"><p>Which phrase means:</p><strong>{phrase.english}</strong><AudioButton text={phrase.spanish} /></div>
      <div className="answers" aria-label="Answer choices">
        {options.map((option) => {
          const answerState = !submitted ? selected === option.id ? 'selected' : '' : option.id === phrase.id ? 'correct' : option.id === selected ? 'incorrect' : ''
          return <button key={option.id} type="button" className={`answer ${answerState}`} aria-pressed={selected === option.id} disabled={submitted} onClick={() => setSelected(option.id)}><span aria-hidden="true">{answerState === 'correct' ? '✓' : answerState === 'incorrect' ? '×' : selected === option.id ? '•' : '○'}</span>{option.spanish}</button>
        })}
      </div>
      <div className="answer-feedback" aria-live="polite">
        {submitted && <p>{correct ? 'Correct! You understood it.' : `Not quite. “${phrase.spanish}” means “${phrase.english}.”`}</p>}
      </div>
      {!submitted ? <button className="primary-action yellow" type="button" disabled={!selected} onClick={submit}>Check answer</button> : <button className="primary-action" type="button" onClick={() => onComplete(correct)}>{correct ? 'Continue' : 'Practice again'}</button>}
    </section>
  )
}
