import { findMissionForItem, type Mission } from '../data/campaign'

export const answerOptionsFor = (activeMission: Mission, itemId: string, questionId: string, isReview: boolean) => {
  const sourceMission = isReview ? findMissionForItem(itemId) ?? activeMission : activeMission
  const questionNumber = Number(questionId.split('.').at(-1) ?? 1) - 1
  const options = sourceMission.items
  const correctIndex = options.findIndex((item) => item.id === itemId)
  const targetPosition = (questionNumber + Math.floor(questionNumber / options.length)) % options.length
  const start = (correctIndex - targetPosition + options.length) % options.length

  return Array.from({ length: options.length }, (_, index) => options[(start + index) % options.length])
}
