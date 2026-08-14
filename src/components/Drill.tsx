import { useMemo, useState } from 'react'
import { AudioButton } from './AudioButton'
import type { Phrase, Scene } from '../data/curriculum'

type DrillProps = { scene: Scene; phrase: Phrase; alternatives: Phrase[]; questionNumber: number; questionTotal: number; onComplete: (correct: boolean) => void; onBack: () => void }

const drillLabel = (scene: Scene) => ({ match: 'Match it', listen: 'Listen & pick', assemble: 'Build the phrase', 'quick-reply': 'Quick reply' })[scene.drillType]

export function Drill({ scene, phrase, alternatives, questionNumber, questionTotal, onComplete, onBack }: DrillProps) {
  const [selected, setSelected] = useState<string | null>(null)
  const [built, setBuilt] = useState<string[]>([])
  const [submitted, setSubmitted] = useState(false)
  const options = useMemo(() => {
    const candidates = alternatives.filter((item) => item.scene === phrase.scene && item.id !== phrase.id)
    const start = (questionNumber - 1) % candidates.length
    const distractors = Array.from({ length: Math.min(3, candidates.length) }, (_, offset) => candidates[(start + offset) % candidates.length])
    return [phrase, ...distractors].sort((a, b) => a.id.localeCompare(b.id))
  }, [phrase, alternatives, questionNumber])
  const tokens = useMemo(() => phrase.spanish.split(' '), [phrase])
  const tokenChoices = useMemo(() => tokens.map((token, index) => ({ token, index })).sort((a, b) => b.index - a.index), [tokens])
  const correct = scene.drillType === 'assemble' ? built.map((item) => item.replace(/^\d+:/, '')).join(' ') === phrase.spanish : selected === phrase.id
  const canSubmit = scene.drillType === 'assemble' ? built.length === tokens.length : Boolean(selected)

  const submit = () => { if (canSubmit) setSubmitted(true) }
  const chooseToken = (token: string, index: number) => { if (!submitted) setBuilt((current) => [...current, `${index}:${token}`]) }
  const undoToken = () => { if (!submitted) setBuilt((current) => current.slice(0, -1)) }
  const builtTokens = built.map((item) => item.replace(/^\d+:/, ''))
  const used = new Set(built.map((item) => Number(item.split(':')[0])))
  const prompt = scene.drillType === 'quick-reply' ? `Local: ${phrase.prompt}. How do you reply?` : scene.drillType === 'assemble' ? `Build: ${phrase.english}` : scene.drillType === 'listen' ? 'Listen, then choose the meaning:' : `Which phrase means: ${phrase.english}`

  return (
    <section className="screen drill-screen" aria-labelledby="drill-title">
      <div className="screen-topline"><button type="button" className="back-link light" onClick={onBack}>← Lesson</button><span>Arcade</span></div>
      <p className="eyebrow">{scene.id} · {drillLabel(scene)} · {questionNumber} / {questionTotal}</p>
      <h1 id="drill-title">{scene.drillType === 'assemble' ? 'Build it.' : 'Hear it.\nPick it.'}</h1>
      <div className="drill-prompt"><p>{prompt}</p>{scene.drillType === 'listen' && <AudioButton text={phrase.spanish} />}{scene.drillType === 'quick-reply' && <strong>{phrase.english}</strong>}</div>
      {scene.drillType === 'assemble' ? (
        <>
          <p className="assembly-answer" aria-live="polite">{builtTokens.length ? builtTokens.join(' ') : 'Choose the Spanish words in order.'}</p>
          {built.length > 0 && <button className="undo-action" type="button" onClick={undoToken}>Undo last word</button>}
          <div className="answers" aria-label="Spanish words">
            {tokenChoices.map(({ token, index }) => <button key={`${token}-${index}`} type="button" className={`answer ${used.has(index) ? 'selected' : ''}`} disabled={used.has(index) || submitted} onClick={() => chooseToken(token, index)}><span aria-hidden="true">{used.has(index) ? '✓' : '○'}</span>{token}</button>)}
          </div>
        </>
      ) : (
        <div className="answers" aria-label="Answer choices">
          {options.map((option) => {
            const answerState = !submitted ? selected === option.id ? 'selected' : '' : option.id === phrase.id ? 'correct' : option.id === selected ? 'incorrect' : ''
            const label = scene.drillType === 'listen' ? option.english : option.spanish
            return <button key={option.id} type="button" className={`answer ${answerState}`} aria-pressed={selected === option.id} disabled={submitted} onClick={() => setSelected(option.id)}><span aria-hidden="true">{answerState === 'correct' ? '✓' : answerState === 'incorrect' ? '×' : selected === option.id ? '•' : '○'}</span>{label}</button>
          })}
        </div>
      )}
      <div className="answer-feedback" aria-live="polite">
        {submitted && <p>{correct ? 'Correct! You understood it.' : `Not quite. “${phrase.spanish}” means “${phrase.english}.”`}</p>}
      </div>
      {!submitted ? <button className="primary-action yellow" type="button" disabled={!canSubmit} onClick={submit}>Check answer</button> : <button className="primary-action" type="button" onClick={() => onComplete(correct)}>Continue</button>}
    </section>
  )
}
