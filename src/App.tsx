import { useEffect, useRef, useState } from 'react'
import { Drill } from './components/Drill'
import { Lesson } from './components/Lesson'
import { OfflineStatus } from './components/OfflineStatus'
import { QuestMap } from './components/QuestMap'
import { Results } from './components/Results'
import { findPhrase, scenes } from './data/curriculum'
import { completeScene, loadProgress, recordAnswer, saveProgress, type Progress } from './lib/progress'

type View = 'map' | 'lesson' | 'drill' | 'results'

export default function App() {
  const [progress, setProgress] = useState<Progress>(loadProgress)
  const [view, setView] = useState<View>('map')
  const [lastCorrect, setLastCorrect] = useState(true)
  const focusTarget = useRef<HTMLDivElement>(null)
  const scene = scenes.find((item) => item.id === progress.currentScene) ?? scenes[0]
  const phrase = findPhrase(scene.phraseIds[0])!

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
    setView('lesson')
  }

  const finishDrill = (correct: boolean) => {
    setLastCorrect(correct)
    setProgress((current) => recordAnswer(current, phrase.id, correct, false, 'listen'))
    setView('results')
  }

  const continueQuest = () => {
    const index = scenes.findIndex((item) => item.id === scene.id)
    const nextScene = scenes[index + 1]
    setProgress((current) => completeScene(current, scene.id, nextScene?.id))
    if (nextScene) setView('lesson')
    else setView('map')
  }

  const screen = view === 'map'
    ? <QuestMap scenes={scenes} progress={progress} onStart={begin} />
    : view === 'lesson'
      ? <Lesson scene={scene} phrase={phrase} onDrill={() => setView('drill')} onMap={() => setView('map')} />
      : view === 'drill'
        ? <Drill scene={scene} phrase={phrase} alternatives={scenes.flatMap((item) => item.phraseIds).map(findPhrase).filter((item): item is NonNullable<typeof item> => Boolean(item))} onComplete={finishDrill} onBack={() => setView('lesson')} />
        : <Results scene={scene} campaignDone={scene.id === 'shopping'} weak={!lastCorrect} onContinue={continueQuest} onRetry={() => setView('lesson')} onMap={() => setView('map')} />

  return (
    <main className={`app-shell view-${view}`} aria-label="Spanish Starter Quest">
      <div className="phone-frame">
        <div className="status-bar"><span>9:41</span><span aria-hidden="true">▭ ▰</span></div>
        <div ref={focusTarget} tabIndex={-1} className="focus-target">{screen}</div>
        <OfflineStatus />
      </div>
    </main>
  )
}
