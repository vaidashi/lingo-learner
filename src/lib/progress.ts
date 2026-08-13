import { scenes, type ActivityType, type SceneId } from '../data/curriculum'

export type { ActivityType } from '../data/curriculum'
export type MasteryStatus = 'new' | 'weak' | 'mastered'

export type MasteryRecord = { status: MasteryStatus; unassistedActivities: ActivityType[] }
export type Progress = {
  version: 1
  currentScene: SceneId
  completedScenes: SceneId[]
  mastery: Record<string, MasteryRecord>
}

const STORAGE_KEY = 'starter-quest-progress-v1'

export const createInitialProgress = (): Progress => ({ version: 1, currentScene: 'greetings', completedScenes: [], mastery: {} })

export const recordAnswer = (progress: Progress, itemId: string, correct: boolean, hinted: boolean, activity: ActivityType): Progress => {
  const previous = progress.mastery[itemId] ?? { status: 'new' as const, unassistedActivities: [] }
  let record: MasteryRecord
  if (!correct || hinted) {
    record = { status: 'weak', unassistedActivities: previous.unassistedActivities }
  } else {
    const activities = previous.unassistedActivities.includes(activity) ? previous.unassistedActivities : [...previous.unassistedActivities, activity]
    record = { status: activities.length >= 2 ? 'mastered' : previous.status, unassistedActivities: activities }
  }
  return { ...progress, mastery: { ...progress.mastery, [itemId]: record } }
}

export const completeScene = (progress: Progress, sceneId: SceneId, nextScene: SceneId | undefined): Progress => ({
  ...progress,
  currentScene: nextScene ?? sceneId,
  completedScenes: progress.completedScenes.includes(sceneId) ? progress.completedScenes : [...progress.completedScenes, sceneId],
})

export const loadProgress = (): Progress => {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? 'null') as Partial<Progress> | null
    if (isProgress(parsed)) return parsed
  } catch {
    // A malformed local value should never prevent the game from opening.
  }
  return createInitialProgress()
}

export const saveProgress = (progress: Progress) => localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))

const activityTypes: ActivityType[] = ['match', 'listen', 'assemble', 'quick-reply']
const sceneIds = scenes.map((scene) => scene.id)

const isProgress = (value: Partial<Progress> | null): value is Progress => {
  if (!value || value.version !== 1 || !sceneIds.includes(value.currentScene as SceneId) || !Array.isArray(value.completedScenes) || !value.completedScenes.every((id) => sceneIds.includes(id)) || !value.mastery || typeof value.mastery !== 'object') return false
  return Object.values(value.mastery).every((record) => {
    if (!record || typeof record !== 'object') return false
    const candidate = record as MasteryRecord
    return ['new', 'weak', 'mastered'].includes(candidate.status) && Array.isArray(candidate.unassistedActivities) && candidate.unassistedActivities.every((activity) => activityTypes.includes(activity))
  })
}
