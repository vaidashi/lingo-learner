export type AudioResult = 'played' | 'unavailable'

export const speakSpanish = (text: string): AudioResult => {
  if (!('speechSynthesis' in window) || typeof SpeechSynthesisUtterance === 'undefined') return 'unavailable'
  const voices = window.speechSynthesis.getVoices()
  const spanishVoice = voices.find((voice) => voice.lang.toLowerCase().startsWith('es'))
  if (voices.length > 0 && !spanishVoice) return 'unavailable'
  const utterance = new SpeechSynthesisUtterance(text)
  utterance.lang = 'es-419'
  if (spanishVoice) utterance.voice = spanishVoice
  utterance.rate = 0.86
  window.speechSynthesis.cancel()
  window.speechSynthesis.speak(utterance)
  return 'played'
}
