import { describe, expect, it } from 'vitest'
import { allMissions, capstone, chapters, normalMissions, starterQuest } from './campaign'

describe('Level 1 campaign catalog', () => {
  it('keeps the intended chapter and mission composition', () => {
    expect(chapters).toHaveLength(5)
    expect(starterQuest).toHaveLength(4)
    expect(normalMissions).toHaveLength(24)
    expect(normalMissions.filter((mission) => mission.kind === 'travel')).toHaveLength(15)
    expect(normalMissions.filter((mission) => mission.kind === 'everyday')).toHaveLength(5)
    expect(allMissions.filter((mission) => mission.kind === 'checkpoint')).toHaveLength(5)
    expect(allMissions.at(-1)).toBe(capstone)
  })

  it('gives every normal mission eight varied questions', () => {
    normalMissions.forEach((mission) => {
      expect(mission.questions).toHaveLength(8)
      expect(new Set(mission.questions.map((question) => question.activity)).size).toBe(4)
    })
  })
})
