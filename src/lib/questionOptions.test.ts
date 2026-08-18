import { describe, expect, it } from 'vitest'
import { findMission } from '../data/campaign'
import { answerOptionsFor } from './questionOptions'

describe('answer options', () => {
  it('uses the reviewed phrase source mission instead of the active mission', () => {
    const activeMission = findMission('starter.3')!
    const reviewedItemId = 'starter.2.item.1'
    const options = answerOptionsFor(activeMission, reviewedItemId, 'starter.3.review.1', true)

    expect(options.map((item) => item.id)).toContain(reviewedItemId)
    expect(options.map((item) => item.english)).toContain('A coffee, please.')
    expect(options.map((item) => item.english)).not.toContain('Straight ahead.')
  })

  it('keeps a checkpoint question in its active mixed mission', () => {
    const checkpoint = findMission('stay-navigate.checkpoint')!
    const options = answerOptionsFor(checkpoint, 'arrive-connect.4.item.4', 'stay-navigate.checkpoint.question.3', false)

    expect(options.map((item) => item.id)).toContain('arrive-connect.4.item.4')
    expect(options.map((item) => item.english)).toContain('We are students.')
  })
})
