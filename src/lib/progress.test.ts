import { beforeEach, describe, expect, it } from 'vitest'
import { canPersistProgress, createInitialProgress, loadProgress, migrateLegacyProgress, recordAnswer, saveProgress } from './progress'

describe('Level 1 progress', () => {
  beforeEach(() => localStorage.clear())
  it('records weak answers and masters two unassisted activity successes', () => {
    let progress = createInitialProgress()
    progress = recordAnswer(progress, 'starter.1.item.1', 'incorrect', 'match', 'starter.1', 0)
    expect(progress.mastery['starter.1.item.1'].status).toBe('weak')
    expect(progress.reviewObligations).toHaveLength(1)

    progress = recordAnswer(progress, 'starter.1.item.1', 'correct', 'match', 'starter.1', 0)
    progress = recordAnswer(progress, 'starter.1.item.1', 'correct', 'quick-reply', 'starter.1', 0)
    expect(progress.mastery['starter.1.item.1'].status).toBe('mastered')
  })

  it('records each failed activity so review can use a different form next time', () => {
    let progress = recordAnswer(createInitialProgress(), 'starter.1.item.1', 'incorrect', 'match', 'starter.1', 0)
    progress = recordAnswer(progress, 'starter.1.item.1', 'incorrect', 'listen', 'starter.1', 0)

    expect(progress.reviewObligations[0].variantsSeen).toEqual(['match', 'listen'])
  })

  it('maps complete legacy scenes and their mastery into the starter prologue', () => {
    const migrated = migrateLegacyProgress({ version: 1, currentScene: 'shopping', completedScenes: ['greetings', 'cafe', 'directions'], mastery: { 'phrase.hola_como_estas': { status: 'weak', unassistedActivities: ['match'] } } })
    expect(migrated.currentMissionId).toBe('starter.4')
    expect(migrated.completedMissionIds).toEqual(['starter.1', 'starter.2', 'starter.3'])
    expect(migrated.mastery['starter.1.item.1'].status).toBe('weak')
  })

  it('replaces malformed legacy progress with a safe campaign start', () => {
    localStorage.setItem('starter-quest-progress-v1', JSON.stringify({ version: 1, currentScene: 'not-a-scene', completedScenes: [], mastery: { broken: {} } }))
    expect(loadProgress()).toEqual(createInitialProgress())
  })

  it('starts writable fresh progress for a malformed current schema', () => {
    localStorage.setItem('level-1-progress-v2', JSON.stringify({ schemaVersion: 2, currentMissionId: 4 }))

    expect(loadProgress()).toEqual(createInitialProgress())
    expect(canPersistProgress()).toBe(true)
  })

  it('preserves a future progress schema without writing over it', () => {
    const future = JSON.stringify({ schemaVersion: 3, missions: ['future-only'] })
    localStorage.setItem('level-1-progress-v2', future)

    expect(loadProgress()).toEqual(createInitialProgress())
    expect(canPersistProgress()).toBe(false)
    expect(saveProgress(createInitialProgress())).toBe('unavailable')
    expect(localStorage.getItem('level-1-progress-v2')).toBe(future)
  })
})
