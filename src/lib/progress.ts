import type { SceneId } from '../data/curriculum'

export type ActivityType = 'match' | 'listen' | 'assemble' | 'quick-reply'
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
    if (parsed?.version === 1 && parsed.currentScene && Array.isArray(parsed.completedScenes) && parsed.mastery) return parsed as Progress
  } catch {
    // A malformed local value should never prevent the game from opening.
  }
  return createInitialProgress()
}

export const saveProgress = (progress: Progress) => localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
