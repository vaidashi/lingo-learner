import { describe, expect, it } from 'vitest'
import { createInitialProgress, recordAnswer } from './progress'

describe('recordAnswer', () => {
  it('marks incorrect answers as weak and masters two unassisted activity successes', () => {
    let progress = createInitialProgress()
    progress = recordAnswer(progress, 'greeting.hola', false, false, 'match')
    expect(progress.mastery['greeting.hola'].status).toBe('weak')

    progress = recordAnswer(progress, 'greeting.hola', true, false, 'match')
    progress = recordAnswer(progress, 'greeting.hola', true, false, 'quick-reply')
    expect(progress.mastery['greeting.hola'].status).toBe('mastered')
  })

  it('does not count a hint-assisted answer toward mastery', () => {
    let progress = createInitialProgress()
    progress = recordAnswer(progress, 'greeting.hola', true, true, 'match')
    expect(progress.mastery['greeting.hola'].status).toBe('weak')
  })
})
