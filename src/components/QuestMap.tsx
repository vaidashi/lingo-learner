import type { Scene } from '../data/curriculum'
import type { Progress } from '../lib/progress'

type QuestMapProps = { scenes: Scene[]; progress: Progress; onStart: (scene: Scene) => void }

export function QuestMap({ scenes, progress, onStart }: QuestMapProps) {
  const currentScene = scenes.find((scene) => scene.id === progress.currentScene) ?? scenes[0]

  return (
    <section className="screen map-screen" aria-labelledby="map-title">
      <p className="eyebrow">Starter quest · 01 / 04</p>
      <h1 id="map-title">Say hello<br />like a local</h1>
      <p className="intro">A practical Spanish campaign for the moments you will actually have.</p>
      <div className="quest-list" aria-label="Campaign scenes">
        {scenes.map((scene) => {
          const complete = progress.completedScenes.includes(scene.id)
          const available = scene.number <= currentScene.number
          return (
            <button key={scene.id} type="button" className={`quest-card ${available ? 'available' : 'preview'}`} disabled={!available} onClick={() => onStart(scene)}>
              <span className="quest-number">{String(scene.number).padStart(2, '0')}</span>
              <span className="quest-copy"><strong>{scene.title}</strong><small>{complete ? 'Complete · replay anytime' : scene.subtitle}</small></span>
              <span className="quest-state" aria-label={complete ? 'Complete' : available ? 'Available' : 'Planned preview'}>{complete ? '✓' : available ? '▶' : '○'}</span>
            </button>
          )
        })}
      </div>
      <p className="course-note">Starter Quest · first 50 Level 1 essentials</p>
      <button className="primary-action" type="button" onClick={() => onStart(currentScene)}>Start quest</button>
      <p className="planned-preview">Level 2 and 3 are planned previews—not locked content.</p>
    </section>
  )
}
