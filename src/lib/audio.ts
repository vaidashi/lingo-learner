export type AudioResult = 'played' | 'unavailable'

export const speakSpanish = (text: string): AudioResult => {
  if (!('speechSynthesis' in window) || typeof SpeechSynthesisUtterance === 'undefined') return 'unavailable'
  const utterance = new SpeechSynthesisUtterance(text)
  utterance.lang = 'es-419'
  utterance.rate = 0.86
  window.speechSynthesis.cancel()
  window.speechSynthesis.speak(utterance)
  return 'played'
}
