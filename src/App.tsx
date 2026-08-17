import { useEffect, useMemo, useRef, useState } from 'react'
import { allMissions, capstone, chapters, findItem, findMission, normalMissions, starterQuest, type Mission } from './data/campaign'
import { canPersistProgress, completeMission, loadProgress, recordAnswer, saveMissionSession, saveProgress, type AnswerOutcome, type Progress } from './lib/progress'
import { scheduleMission, type ScheduledQuestion } from './lib/scheduler'
import { AudioButton } from './components/AudioButton'
import { OfflineStatus } from './components/OfflineStatus'

type View = 'map' | 'lesson' | 'mission' | 'results'

const missionOrder = allMissions.map((mission) => mission.id)
const missionIndex = (id: string) => missionOrder.indexOf(id)
const eligibleMissionIndex = (id: string) => {
  const direct = normalMissions.findIndex((mission) => mission.id === id)
  return direct === -1 ? normalMissions.filter((mission) => missionIndex(mission.id) < missionIndex(id)).length : direct
}

const available = (progress: Progress, mission: Mission) => allMissions
  .slice(0, missionIndex(mission.id))
  .filter((entry) => entry.kind !== 'checkpoint')
  .every((entry) => progress.completedMissionIds.includes(entry.id))
const optionsFor = (mission: Mission, itemId: string, questionId: string) => {
  const questionNumber = Number(questionId.split('.').at(-1) ?? 1) - 1
  const options = mission.items
  const current = options.findIndex((item) => item.id === itemId)
  const targetPosition = (questionNumber + Math.floor(questionNumber / options.length)) % options.length
  const start = (current - targetPosition + options.length) % options.length
  return Array.from({ length: options.length }, (_, index) => options[(start + index) % options.length])
}

export default function App() {
  const [progress, setProgress] = useState<Progress>(loadProgress)
  const [view, setView] = useState<View>('map')
  const [activeMissionId, setActiveMissionId] = useState(progress.currentMissionId)
  const [questionIndex, setQuestionIndex] = useState(0)
  const [selected, setSelected] = useState<string | null>(null)
  const [built, setBuilt] = useState<number[]>([])
  const [hinted, setHinted] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [outcome, setOutcome] = useState<AnswerOutcome>('incorrect')
  const [correctAnswerCount, setCorrectAnswerCount] = useState(0)
  const [sessionSchedule, setSessionSchedule] = useState<ScheduledQuestion[]>([])
  const missionScreenRef = useRef<HTMLElement>(null)

  const mission = findMission(activeMissionId) ?? starterQuest[0]
  const generatedSchedule = useMemo(() => scheduleMission(mission, progress, eligibleMissionIndex(mission.id)), [mission, progress])
  const scheduled = sessionSchedule.length ? sessionSchedule : generatedSchedule
  const question = scheduled[questionIndex]
  const item = findItem(question?.itemId) ?? mission.items[0]
  const options = optionsFor(mission, item.id, question?.id ?? '0')
  const tokens = item.spanish.split(' ')

  useEffect(() => { if (canPersistProgress()) saveProgress(progress) }, [progress])
  useEffect(() => { missionScreenRef.current?.scrollTo?.({ top: 0 }) }, [questionIndex, view])

  const resetQuestion = () => {
    setSelected(null)
    setBuilt([])
    setHinted(false)
    setSubmitted(false)
    setOutcome('incorrect')
  }

  const startMission = (next: Mission) => {
    setActiveMissionId(next.id)
    const saved = progress.sessions[next.id]
    const nextSchedule = scheduleMission(next, progress, eligibleMissionIndex(next.id))
    setSessionSchedule(nextSchedule)
    setQuestionIndex(Math.min(saved?.cursor ?? 0, Math.max(nextSchedule.length - 1, 0)))
    setProgress((current) => ({ ...current, currentMissionId: next.id }))
    setCorrectAnswerCount(0)
    resetQuestion()
    setView('lesson')
  }

  const check = () => {
    const correct = question.activity === 'assemble' ? built.map((index) => tokens[index]).join(' ') === item.spanish : selected === item.id
    setOutcome(correct ? hinted ? 'hinted' : 'correct' : 'incorrect')
    setSubmitted(true)
  }

  const markUncertain = () => {
    setOutcome('uncertain')
    setSubmitted(true)
  }

  const continueQuestion = () => {
    const updated = recordAnswer(progress, item.id, outcome, question.activity, mission.id, eligibleMissionIndex(mission.id))
    if (outcome === 'correct') setCorrectAnswerCount((count) => count + 1)
    const nextIndex = questionIndex + 1
    if (nextIndex < scheduled.length) {
      setProgress(saveMissionSession(updated, { missionId: mission.id, cursor: nextIndex }))
      setQuestionIndex(nextIndex)
      resetQuestion()
      return
    }
    const nextId = missionOrder[missionIndex(mission.id) + 1]
    setProgress(completeMission(updated, mission.id, nextId))
    setView('results')
  }

  if (view === 'map') {
    const renderMission = (entry: Mission) => {
      const done = progress.completedMissionIds.includes(entry.id)
      const canStart = available(progress, entry)
      return <button key={entry.id} type="button" className={`quest-card ${canStart ? 'available' : 'preview'}`} disabled={!canStart} onClick={() => startMission(entry)}><span className="quest-number">{done ? '✓' : canStart ? '▶' : '○'}</span><span className="quest-copy"><strong>{entry.title}</strong><small>{done ? 'Complete · replay anytime' : entry.subtitle}</small></span><span className="quest-state">{entry.kind === 'checkpoint' ? 'Mix' : entry.kind === 'everyday' ? 'Life' : 'Go'}</span></button>
    }
    return <main className="app-shell view-map" aria-label="Spanish Starter Quest"><div className="phone-frame"><div className="status-bar"><span>9:41</span><span aria-hidden="true">▭ ▰</span></div><section className="screen map-screen" aria-labelledby="map-title"><p className="eyebrow">LEVEL 1 · APPLIED INTRO</p><h1 id="map-title">Spanish<br />Starter Quest</h1><p className="intro">Practical travel Spanish with everyday conversation you can reuse.</p><h2 className="map-section-title">Starter Quest · Prologue</h2><div className="quest-list">{starterQuest.map(renderMission)}</div>{chapters.map((chapter) => <div key={chapter.id}><h2 className="map-section-title">{chapter.number}. {chapter.title}</h2><p className="map-section-note">{chapter.subtitle}</p><div className="quest-list">{chapter.missions.map(renderMission)}</div></div>)}<h2 className="map-section-title">Level 1 capstone</h2><div className="quest-list">{renderMission(capstone)}</div><p className="planned-preview">Level 2 and 3 are planned previews—not locked content.</p></section><div className="utility-bar"><OfflineStatus /></div></div></main>
  }

  if (view === 'lesson') {
    return <main className="app-shell view-lesson" aria-label="Spanish Starter Quest"><div className="phone-frame"><div className="status-bar"><span>9:41</span><span aria-hidden="true">▭ ▰</span></div><section className="screen lesson-screen" aria-labelledby="lesson-title"><div className="screen-topline"><button type="button" className="back-link" onClick={() => setView('map')}>← Map</button><span>{mission.kind === 'prologue' ? 'Starter Quest' : mission.kind}</span></div><p className="eyebrow dark">{mission.skill}</p><h1 id="lesson-title">{mission.title}</h1><p className="intro">{mission.subtitle}</p><div className="phrase-card"><p className="eyebrow">Listen first</p><h2>{mission.items[0].spanish}</h2><p>{mission.items[0].english}</p><AudioButton text={mission.items[0].spanish} /></div><details className="phrase-list"><summary>Mission phrases ({mission.items.length})</summary>{mission.items.map((entry) => <div className="phrase-list-item" key={entry.id}><strong>{entry.spanish}</strong><small>{entry.english}</small><AudioButton text={entry.spanish} /></div>)}</details><button className="primary-action blue" type="button" onClick={() => setView('mission')}>Start mission · {scheduled.length} questions</button></section><div className="utility-bar"><OfflineStatus /></div></div></main>
  }

  if (view === 'results') {
    const next = allMissions[missionIndex(mission.id) + 1]
    const weak = mission.items.filter((entry) => progress.mastery[entry.id]?.status === 'weak')
    return <main className="app-shell view-results" aria-label="Spanish Starter Quest"><div className="phone-frame"><div className="status-bar"><span>9:41</span><span aria-hidden="true">▭ ▰</span></div><section className="screen results-screen" aria-labelledby="results-title"><p className="eyebrow gold">{mission.kind === 'capstone' ? 'Level 1 journey complete' : mission.kind === 'checkpoint' ? 'Checkpoint complete' : 'Mission complete'}</p><h1 id="results-title">{mission.kind === 'capstone' ? 'Ready for a real\ntravel day.' : 'You used\nSpanish.'}</h1><p className="intro">{weak.length ? `Practice queued: ${weak.map((entry) => entry.english).join(', ')}.` : 'A useful win you can use today.'}</p><div className="score-card"><span>{correctAnswerCount} / {scheduled.length}</span><div><strong>{mission.kind === 'capstone' ? 'Readiness summary' : 'Mission complete'}</strong><small>{weak.length ? 'Practice returns in a new form' : 'Keep building momentum'}</small></div></div><div className="result-actions"><button type="button" className="secondary-action" onClick={() => startMission(mission)}>Replay mission</button>{next ? <button type="button" className="primary-action" onClick={() => startMission(next)}>Continue</button> : <button type="button" className="primary-action" onClick={() => setView('map')}>Quest map</button>}</div><button type="button" className="back-link light map-return" onClick={() => setView('map')}>Return to quest map</button></section><div className="utility-bar"><OfflineStatus /></div></div></main>
  }

  const canCheck = question.activity === 'assemble' ? built.length === tokens.length : Boolean(selected)
  return <main className="app-shell view-mission" aria-label="Spanish Starter Quest"><div className="phone-frame"><div className="status-bar"><span>9:41</span><span aria-hidden="true">▭ ▰</span></div><section ref={missionScreenRef} className="screen drill-screen" aria-labelledby="drill-title"><div className="screen-topline"><button type="button" className="back-link light" onClick={() => setView('map')}>← Save & map</button><span>{questionIndex + 1} / {scheduled.length}</span></div><p className="eyebrow">{question.review ? 'ADAPTIVE REVIEW' : mission.skill} · {question.activity}</p><h1 id="drill-title">{question.activity === 'assemble' ? 'Build it.' : question.activity === 'listen' ? 'Listen. Pick.' : 'Choose your\nSpanish.'}</h1><div className="drill-prompt"><p>{question.context}</p>{question.activity === 'listen' && <AudioButton text={item.spanish} />}{question.activity === 'assemble' && <strong>{item.english}</strong>}</div>{question.activity === 'assemble' ? <><p className="assembly-answer" aria-live="polite">{built.length ? built.map((index) => tokens[index]).join(' ') : 'Choose the Spanish words in order.'}</p><div className="answers" aria-label="Spanish words">{tokens.map((token, index) => <button key={`${token}-${index}`} type="button" className={`answer ${built.includes(index) ? 'selected' : ''}`} disabled={built.includes(index) || submitted} onClick={() => setBuilt((current) => [...current, index])}><span aria-hidden="true">{built.includes(index) ? '✓' : '○'}</span>{token}</button>)}</div>{built.length > 0 && !submitted && <button className="undo-action" type="button" onClick={() => setBuilt((current) => current.slice(0, -1))}>Undo last word</button>}</> : <div className="answers" aria-label="Answer choices">{options.map((option) => { const state = !submitted ? selected === option.id ? 'selected' : '' : option.id === item.id ? 'correct' : option.id === selected ? 'incorrect' : ''; const label = question.activity === 'listen' ? option.english : option.spanish; return <button key={option.id} type="button" className={`answer ${state}`} disabled={submitted} aria-pressed={selected === option.id} onClick={() => setSelected(option.id)}><span aria-hidden="true">{state === 'correct' ? '✓' : state === 'incorrect' ? '×' : selected === option.id ? '•' : '○'}</span>{label}</button> })}</div>}<div className="answer-feedback" aria-live="polite">{submitted && <p>{outcome === 'correct' ? 'Correct! You understood it.' : outcome === 'hinted' ? `Hint used. “${item.spanish}” means “${item.english}.”` : outcome === 'uncertain' ? `Good call. “${item.spanish}” means “${item.english}.”` : `Not quite. “${item.spanish}” means “${item.english}.”`}</p>}</div>{!submitted ? <div className="result-actions"><button type="button" className="secondary-action" onClick={() => setHinted(true)}>{hinted ? item.spanish : 'Show hint'}</button><button type="button" className="secondary-action" onClick={markUncertain}>Not sure</button><button className="primary-action yellow" type="button" disabled={!canCheck} onClick={check}>Check answer</button></div> : <button className="primary-action" type="button" onClick={continueQuestion}>Continue</button>}</section><div className="utility-bar"><OfflineStatus /></div></div></main>
}
