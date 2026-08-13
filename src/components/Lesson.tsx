import { AudioButton } from './AudioButton'
import type { Phrase, Scene, VocabularyItem } from '../data/curriculum'

type LessonProps = { scene: Scene; phrase: Phrase; phrases: Phrase[]; vocabulary: VocabularyItem[]; onDrill: () => void; onMap: () => void }

export function Lesson({ scene, phrase, phrases, vocabulary, onDrill, onMap }: LessonProps) {
  return (
    <section className="screen lesson-screen" aria-labelledby="lesson-title">
      <div className="screen-topline"><button type="button" className="back-link" onClick={onMap}>← Map</button><span>{scene.number} / 4</span></div>
      <p className="eyebrow dark">{scene.id} · story scene</p>
      <h1 id="lesson-title">{scene.title}</h1>
      <div className="dialogue" aria-label={`${scene.title} dialogue`}>
        {scene.dialogue.map((line) => <div key={`${line.speaker}-${line.spanish}`} className="dialogue-line"><span>{line.speaker}</span><strong>{line.spanish}</strong><small>{line.english}</small></div>)}
      </div>
      <div className="phrase-card">
        <p className="eyebrow">Listen & repeat</p>
        <h2>{phrase.spanish}</h2>
        <p>{phrase.english}</p>
        <AudioButton text={phrase.spanish} />
      </div>
      <details className="phrase-list">
        <summary>Scene phrasebook ({phrases.length})</summary>
        {phrases.map((item) => <div key={item.id} className="phrase-list-item"><strong>{item.spanish}</strong><small>{item.english}</small><AudioButton text={item.spanish} /></div>)}
      </details>
      <details className="phrase-list">
        <summary>Travel word kit ({vocabulary.length})</summary>
        {vocabulary.map((item) => <div key={item.id} className="phrase-list-item"><strong>{item.spanish}</strong><small>{item.english}</small><AudioButton text={item.spanish} /></div>)}
      </details>
      <button className="primary-action blue" type="button" onClick={onDrill}>Start arcade drill</button>
    </section>
  )
}
