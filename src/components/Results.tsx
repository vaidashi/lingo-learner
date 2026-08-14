import type { Scene } from '../data/curriculum'

type ResultsProps = { scene: Scene; campaignDone: boolean; correctAnswers: number; totalAnswers: number; weak: boolean; onContinue: () => void; onRetry: () => void; onMap: () => void }

export function Results({ scene, campaignDone, correctAnswers, totalAnswers, weak, onContinue, onRetry, onMap }: ResultsProps) {
  return (
    <section className="screen results-screen" aria-labelledby="results-title">
      <p className="eyebrow gold">{campaignDone ? 'Campaign complete' : 'Mission complete'}</p>
      <h1 id="results-title">{campaignDone ? 'You can travel\nin Spanish.' : 'You spoke\nSpanish.'}</h1>
      <p className="intro">{weak ? 'This phrase will return soon for another try.' : 'A small win you can use today.'}</p>
      <div className="score-card"><span>{correctAnswers} / {totalAnswers}</span><div><strong>Checkpoint score</strong><small>{weak ? 'Practice queued' : 'New phrase remembered'}</small></div></div>
      <div className="streak-card"><p>Quest progress</p><strong>{scene.number} / 4</strong><div className="meter"><span style={{ width: `${scene.number * 25}%` }} /></div></div>
      <div className="result-actions">
        <button type="button" className="secondary-action" onClick={onRetry}>Retry scene</button>
        <button type="button" className="primary-action" onClick={onContinue}>{campaignDone ? 'Quest map' : 'Next mission'}</button>
      </div>
      {campaignDone && <button type="button" className="back-link light map-return" onClick={onMap}>Return to quest map</button>}
    </section>
  )
}
