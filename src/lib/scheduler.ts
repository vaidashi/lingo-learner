import { findItem, type ActivityType, type Mission, type Question } from '../data/campaign'
import type { Progress } from './progress'

export type ScheduledQuestion = Question & { review: boolean }

const nextActivity = (activity: ActivityType): ActivityType => ({ match: 'listen', listen: 'assemble', assemble: 'quick-reply', 'quick-reply': 'match' } as Record<ActivityType, ActivityType>)[activity]

export const scheduleMission = (mission: Mission, progress: Progress, missionIndex: number): ScheduledQuestion[] => {
  const core = mission.questions.map((question) => ({ ...question, review: false }))
  if (mission.kind === 'checkpoint' || mission.kind === 'capstone' || core.length >= 12) return core
  const due = progress.reviewObligations
    .filter((obligation) => obligation.dueBy >= missionIndex && obligation.createdFor !== mission.id)
    .filter((obligation) => findItem(obligation.itemId))
    .slice(0, 12 - core.length)
  return [...core, ...due.map((obligation, index) => ({
    id: `${mission.id}.review.${index + 1}`,
    itemId: obligation.itemId,
    activity: nextActivity(obligation.variantsSeen.at(-1) ?? 'match'),
    context: 'Try it in a new moment.',
    review: true,
  }))]
}
