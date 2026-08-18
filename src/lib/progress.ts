import { starterQuest, type ActivityType } from '../data/campaign'

export type { ActivityType } from '../data/campaign'
export type MasteryStatus = 'new' | 'weak' | 'mastered'
export type AnswerOutcome = 'correct' | 'incorrect' | 'hinted' | 'uncertain'
export type MasteryRecord = { status: MasteryStatus; unassistedActivities: ActivityType[]; attempts: number }
export type ReviewObligation = { itemId: string; createdFor: string; dueBy: number; variantsSeen: ActivityType[] }
export type MissionSession = { missionId: string; cursor: number }
export type Progress = {
  schemaVersion: 2
  currentMissionId: string
  completedMissionIds: string[]
  mastery: Record<string, MasteryRecord>
  reviewObligations: ReviewObligation[]
  sessions: Record<string, MissionSession>
  completedCapstone: boolean
}

type LegacyProgress = {
  version: 1
  currentScene: 'greetings' | 'cafe' | 'directions' | 'shopping'
  completedScenes: Array<'greetings' | 'cafe' | 'directions' | 'shopping'>
  mastery: Record<string, { status: MasteryStatus; unassistedActivities: ActivityType[] }>
}

export type SaveResult = 'saved' | 'unavailable'

const STORAGE_KEY = 'level-1-progress-v2'
const LEGACY_STORAGE_KEY = 'starter-quest-progress-v1'
const legacyMissionIds = ['starter.1', 'starter.2', 'starter.3', 'starter.4'] as const
const legacySceneIndex = { greetings: 0, cafe: 1, directions: 2, shopping: 3 } as const
const legacyItemIds: Record<string, string> = {
  'phrase.hola_como_estas': 'starter.1.item.1', 'phrase.mucho_gusto': 'starter.1.item.2', 'phrase.buenos_dias': 'starter.1.item.1', 'phrase.estoy_bien': 'starter.1.item.3', 'phrase.hasta_luego': 'starter.1.item.4',
  'phrase.un_cafe': 'starter.2.item.1', 'phrase.agua_por_favor': 'starter.2.item.2', 'phrase.la_cuenta': 'starter.2.item.3', 'phrase.para_llevar': 'starter.2.item.4',
  'phrase.donde_bano': 'starter.3.item.1', 'phrase.todo_recto': 'starter.3.item.2', 'phrase.a_la_derecha': 'starter.3.item.3', 'phrase.esta_cerca': 'starter.3.item.4',
  'phrase.cuanto_cuesta': 'starter.4.item.1', 'phrase.acepta_tarjeta': 'starter.4.item.2', 'phrase.busco_esto': 'starter.4.item.3', 'phrase.talla_grande': 'starter.4.item.4',
}
let persistenceLocked = false

export const createInitialProgress = (): Progress => ({ schemaVersion: 2, currentMissionId: starterQuest[0].id, completedMissionIds: [], mastery: {}, reviewObligations: [], sessions: {}, completedCapstone: false })

const isMastery = (value: unknown): value is MasteryRecord => {
  if (!value || typeof value !== 'object') return false
  const candidate = value as MasteryRecord
  return ['new', 'weak', 'mastered'].includes(candidate.status) && Array.isArray(candidate.unassistedActivities) && typeof candidate.attempts === 'number'
}

const isLegacyMastery = (value: unknown): value is Omit<MasteryRecord, 'attempts'> => {
  if (!value || typeof value !== 'object') return false
  const candidate = value as Omit<MasteryRecord, 'attempts'>
  return ['new', 'weak', 'mastered'].includes(candidate.status) && Array.isArray(candidate.unassistedActivities)
}

const isReviewObligation = (value: unknown): value is ReviewObligation => {
  if (!value || typeof value !== 'object') return false
  const candidate = value as ReviewObligation
  return typeof candidate.itemId === 'string' && typeof candidate.createdFor === 'string' && typeof candidate.dueBy === 'number' && Array.isArray(candidate.variantsSeen)
}

const isSession = (value: unknown): value is MissionSession => {
  if (!value || typeof value !== 'object') return false
  const candidate = value as MissionSession
  return typeof candidate.missionId === 'string' && typeof candidate.cursor === 'number'
}

const isProgress = (value: unknown): value is Progress => {
  if (!value || typeof value !== 'object') return false
  const candidate = value as Progress
  return candidate.schemaVersion === 2 && typeof candidate.currentMissionId === 'string' && Array.isArray(candidate.completedMissionIds) && candidate.completedMissionIds.every((id) => typeof id === 'string') && candidate.mastery && Object.values(candidate.mastery).every(isMastery) && Array.isArray(candidate.reviewObligations) && candidate.reviewObligations.every(isReviewObligation) && candidate.sessions && typeof candidate.sessions === 'object' && Object.values(candidate.sessions).every(isSession) && typeof candidate.completedCapstone === 'boolean'
}

const isLegacy = (value: unknown): value is LegacyProgress => {
  if (!value || typeof value !== 'object') return false
  const candidate = value as LegacyProgress
  return candidate.version === 1 && candidate.currentScene in legacySceneIndex && Array.isArray(candidate.completedScenes) && candidate.completedScenes.every((scene) => scene in legacySceneIndex) && candidate.mastery && typeof candidate.mastery === 'object'
}

const parse = (value: string | null): unknown => { try { return value ? JSON.parse(value) : null } catch { return null } }

export const migrateLegacyProgress = (legacy: LegacyProgress): Progress => {
  const completedMissionIds = legacy.completedScenes.map((scene) => legacyMissionIds[legacySceneIndex[scene]])
  const currentMissionId = legacyMissionIds[legacySceneIndex[legacy.currentScene]]
  const mastery = Object.fromEntries(Object.entries(legacy.mastery).flatMap(([id, record]) => {
    const targetId = legacyItemIds[id]
    return targetId && isLegacyMastery(record) ? [[targetId, { ...record, attempts: 0 }]] : []
  }))
  return { ...createInitialProgress(), currentMissionId, completedMissionIds, mastery }
}

export const loadProgress = (): Progress => {
  if (typeof localStorage === 'undefined') return createInitialProgress()
  const current = parse(localStorage.getItem(STORAGE_KEY))
  if (isProgress(current)) return current
  if (current && typeof current === 'object' && 'schemaVersion' in current) {
    if ((current as { schemaVersion?: unknown }).schemaVersion !== 2) persistenceLocked = true
    return createInitialProgress()
  }
  const legacy = parse(localStorage.getItem(LEGACY_STORAGE_KEY))
  if (!isLegacy(legacy)) return createInitialProgress()
  const migrated = migrateLegacyProgress(legacy)
  if (saveProgress(migrated) === 'saved' && isProgress(parse(localStorage.getItem(STORAGE_KEY)))) return migrated
  return migrated
}

export const canPersistProgress = () => !persistenceLocked

export const saveProgress = (progress: Progress): SaveResult => {
  if (!canPersistProgress()) return 'unavailable'
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(progress)); return 'saved' } catch { return 'unavailable' }
}

export const recordAnswer = (progress: Progress, itemId: string, outcome: AnswerOutcome, activity: ActivityType, missionId: string, missionIndex: number): Progress => {
  const previous = progress.mastery[itemId] ?? { status: 'new' as const, unassistedActivities: [], attempts: 0 }
  const successful = outcome === 'correct'
  const unassistedActivities = successful && !previous.unassistedActivities.includes(activity) ? [...previous.unassistedActivities, activity] : previous.unassistedActivities
  const status: MasteryStatus = successful && unassistedActivities.length >= 2 ? 'mastered' : successful ? previous.status : 'weak'
  const existing = progress.reviewObligations.find((obligation) => obligation.itemId === itemId)
  const reviewObligations = !successful
    ? [...progress.reviewObligations.filter((obligation) => obligation.itemId !== itemId), { itemId, createdFor: missionId, dueBy: missionIndex + 2, variantsSeen: existing ? [...new Set([...existing.variantsSeen, activity])] : [activity] }]
    : progress.reviewObligations.filter((obligation) => obligation.itemId !== itemId)
  return { ...progress, mastery: { ...progress.mastery, [itemId]: { status, unassistedActivities, attempts: previous.attempts + 1 } }, reviewObligations }
}

export const saveMissionSession = (progress: Progress, session: MissionSession): Progress => ({ ...progress, sessions: { ...progress.sessions, [session.missionId]: session } })

export const completeMission = (progress: Progress, missionId: string, nextMissionId?: string): Progress => ({ ...progress, currentMissionId: nextMissionId ?? missionId, completedMissionIds: progress.completedMissionIds.includes(missionId) ? progress.completedMissionIds : [...progress.completedMissionIds, missionId], sessions: Object.fromEntries(Object.entries(progress.sessions).filter(([id]) => id !== missionId)), completedCapstone: progress.completedCapstone || missionId === 'level-1-capstone' })
