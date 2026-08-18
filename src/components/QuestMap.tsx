import type { Mission } from '../data/campaign'
import type { Progress } from '../lib/progress'

type QuestMapProps = { missions: Mission[]; progress: Progress; onStart: (mission: Mission) => void }

export function QuestMap({ missions, progress, onStart }: QuestMapProps) {
  return <div className="quest-list" aria-label="Campaign missions">{missions.map((mission, index) => {
    const complete = progress.completedMissionIds.includes(mission.id)
    const available = index <= progress.completedMissionIds.length
    return <button key={mission.id} type="button" className={`quest-card ${available ? 'available' : 'preview'}`} disabled={!available} onClick={() => onStart(mission)}><span className="quest-number">{complete ? '✓' : String(index + 1).padStart(2, '0')}</span><span className="quest-copy"><strong>{mission.title}</strong><small>{complete ? 'Complete · replay anytime' : mission.subtitle}</small></span></button>
  })}</div>
}
