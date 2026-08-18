import { describe, expect, it } from 'vitest'
import { findMission } from '../data/campaign'
import { createInitialProgress, recordAnswer } from './progress'
import { scheduleMission } from './scheduler'

describe('mission scheduler', () => {
  it('returns an uncertain item in each of the next two normal missions with a changed activity', () => {
    const first = findMission('starter.1')!
    const next = findMission('starter.2')!
    const later = findMission('starter.3')!
    const item = first.items[0]
    const progress = recordAnswer(createInitialProgress(), item.id, 'uncertain', 'match', first.id, 0)

    const nextQuestions = scheduleMission(next, progress, 1)
    const laterQuestions = scheduleMission(later, progress, 2)
    const review = nextQuestions.find((question) => question.review)

    expect(review).toMatchObject({ itemId: item.id, activity: 'listen' })
    expect(laterQuestions.some((question) => question.review && question.itemId === item.id)).toBe(true)
  })

  it('does not add adaptive review to a checkpoint', () => {
    const progress = recordAnswer(createInitialProgress(), 'starter.1.item.1', 'incorrect', 'match', 'starter.1', 0)
    const checkpoint = findMission('arrive-connect.checkpoint')!

    expect(scheduleMission(checkpoint, progress, 8)).toHaveLength(checkpoint.questions.length)
  })

  it('keeps the second review opportunity after a checkpoint', () => {
    const source = findMission('arrive-connect.3')!
    const firstEligible = findMission('arrive-connect.4')!
    const secondEligible = findMission('stay-navigate.1')!
    const progress = recordAnswer(createInitialProgress(), source.items[0].id, 'incorrect', 'match', source.id, 6)

    expect(scheduleMission(firstEligible, progress, 7).some((question) => question.review)).toBe(true)
    expect(scheduleMission(secondEligible, progress, 8).some((question) => question.review)).toBe(true)
  })
})
