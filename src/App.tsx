import { useEffect, useRef, useState } from 'react'
import { Drill } from './components/Drill'
import { Lesson } from './components/Lesson'
import { OfflineStatus } from './components/OfflineStatus'
import { QuestMap } from './components/QuestMap'
import { Replay } from './components/Replay'
import { Results } from './components/Results'
import { findPhrase, phrases, scenes, vocabulary } from './data/curriculum'
import { completeScene, loadProgress, recordAnswer, saveProgress, type Progress } from './lib/progress'

type View = 'map' | 'lesson' | 'drill' | 'replay' | 'results'

export default function App() {
  const [progress, setProgress] = useState<Progress>(loadProgress)
  const [view, setView] = useState<View>('map')
  const [lastCorrect, setLastCorrect] = useState(true)
  const [lastHinted, setLastHinted] = useState(false)
  const [drillIndex, setDrillIndex] = useState(0)
  const [correctAnswers, setCorrectAnswers] = useState(0)
  const focusTarget = useRef<HTMLDivElement>(null)
  const scene = scenes.find((item) => item.id === progress.currentScene) ?? scenes[0]
  const scheduledReview = drillIndex === 0 ? phrases.find((item) => item.scene !== scene.id && progress.mastery[item.id]?.status === 'weak') : undefined
  const checkpointPhrases = scene.phraseIds.slice(0, 3).map((id) => findPhrase(id)!)
  const phrase = scheduledReview ?? checkpointPhrases[drillIndex]

  useEffect(() => { saveProgress(progress) }, [progress])
  useEffect(() => {
    if (view !== 'map') {
      const heading = focusTarget.current?.querySelector<HTMLElement>('h1')
      if (heading) {
        heading.tabIndex = -1
        heading.focus()
      }
    }
  }, [view, scene.id])

  const begin = (nextScene = scene) => {
    setProgress((current) => ({ ...current, currentScene: nextScene.id }))
    setDrillIndex(0)
    setCorrectAnswers(0)
    setView('lesson')
  }

  const finishDrill = (correct: boolean) => {
    setLastCorrect(correct)
    setLastHinted(false)
    setProgress((current) => recordAnswer(current, phrase.id, correct, false, scene.drillType))
    if (correct) setCorrectAnswers((current) => current + 1)
    if (drillIndex < checkpointPhrases.length - 1) setDrillIndex((current) => current + 1)
    else setView('replay')
  }

  const finishReplay = (hinted: boolean) => {
    setLastHinted(hinted)
    if (hinted) setProgress((current) => recordAnswer(current, phrase.id, true, true, scene.drillType))
    if (!hinted && lastCorrect && scheduledReview && scene.id === 'shopping') setProgress((current) => recordAnswer(current, phrase.id, true, false, 'match'))
    setView('results')
  }

  const continueQuest = () => {
    const index = scenes.findIndex((item) => item.id === scene.id)
    const nextScene = scenes[index + 1]
    setProgress((current) => completeScene(current, scene.id, nextScene?.id))
    if (nextScene) {
      setDrillIndex(0)
      setCorrectAnswers(0)
      setView('lesson')
    }
    else setView('map')
  }

  const screen = view === 'map'
    ? <QuestMap scenes={scenes} progress={progress} onStart={begin} />
    : view === 'lesson'
      ? <Lesson scene={scene} phrase={phrase} phrases={phrases.filter((item) => item.scene === scene.id)} vocabulary={vocabulary.filter((item) => item.scene === scene.id)} onDrill={() => setView('drill')} onMap={() => setView('map')} />
      : view === 'drill'
        ? <Drill key={`${scene.id}-${phrase.id}-${drillIndex}`} scene={scene} phrase={phrase} alternatives={phrases} questionNumber={drillIndex + 1} questionTotal={checkpointPhrases.length} onComplete={finishDrill} onBack={() => setView('lesson')} />
        : view === 'replay'
          ? <Replay scene={scene} phrase={phrase} onFinish={finishReplay} />
          : <Results scene={scene} campaignDone={scene.id === 'shopping'} correctAnswers={correctAnswers} totalAnswers={checkpointPhrases.length} weak={!lastCorrect || lastHinted} onContinue={continueQuest} onRetry={() => begin(scene)} onMap={() => setView('map')} />

  return (
    <main className={`app-shell view-${view}`} aria-label="Spanish Starter Quest">
      <div className="phone-frame">
        <div className="status-bar"><span>9:41</span><span aria-hidden="true">▭ ▰</span></div>
        <div ref={focusTarget} tabIndex={-1} className="focus-target">{screen}</div>
        <div className="utility-bar"><OfflineStatus /></div>
      </div>
    </main>
  )
}
