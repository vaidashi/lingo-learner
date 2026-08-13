---
title: Spanish Starter Quest - Plan
type: feat
date: 2026-08-11
topic: spanish-starter-quest
artifact_contract: ce-unified-plan/v1
artifact_readiness: implementation-ready
product_contract_source: ce-brainstorm
execution: code
---

# Spanish Starter Quest - Plan

## Goal Capsule

- **Objective:** Launch a phone-first, 8-bit Spanish learning game that teaches English-speaking beginners a useful first set of everyday words and phrases through one complete campaign.
- **Product authority:** This plan owns Starter Quest, its learning loop, launch progression, audio and offline behavior, and the directional mockup review.
- **Open blockers:** None block planning.
- **Deferred inputs:** Fluent-speaker validation and recorded pronunciation assets are required before public release; implementation may use the curated in-repository starter content and browser audio fallback.

---

## Product Contract

### Summary

Starter Quest is a phone-first Spanish learning game built around a four-scene everyday campaign.
It teaches the first portion of a larger Level 1 curriculum through contextual dialogue, native-quality audio, arcade drills, and reduced-hint replay.

### Problem Frame

English-speaking beginners need practical Spanish comprehension without committing first to a long classroom-style course.
The first release must prove that a small amount of language can become memorable and usable when vocabulary, listening, and short exchanges appear inside one coherent game loop.

### Key Decisions

- **Story campaign plus arcade drills** (session-settled: user-approved — chosen over a standalone adventure map, arcade collection, or linear story: context and replayability both matter). Governs R6–R9.
- **Starter Quest launches as a complete vertical slice** (session-settled: user-directed — chosen over a shallow 300-word launch: one polished learning loop provides more value than broad but thin coverage). Governs R1–R3.
- **Starter Quest remains a prologue to Level 1** (session-settled: user-directed — chosen over labeling 50 words as Level 1: the product must not imply Compact A1 mastery prematurely). Governs R4–R5.
- **Phrase-first, listen-first learning** (session-settled: user-directed — chosen over grammar lectures, memorization-only lessons, and speech scoring: practical comprehension and short exchanges lead). Governs R10–R13.
- **Neutral Latin American Spanish leads** (session-settled: user-directed — chosen over Spain-first or equal regional tracks: it offers broad usefulness with controlled scope). Governs R11.
- **Offline and account-free launch** (session-settled: user-directed — chosen over cloud sync and required accounts: instant use matters more than cross-device persistence in the first release). Governs R14–R17.
- **Learner-controlled advancement** (session-settled: user-directed — chosen over hard mastery gates: learners may continue while weak material returns later). Governs R8–R9.
- **Three directional mockups before final design** (session-settled: user-directed — chosen over one low-fidelity flow or a full high-fidelity campaign: comparison should precede polish). Governs R18–R19.

<!-- ce-section: work-relationships -->
### How This Work Fits Together

Starter Quest is the active work unit and the first content segment of a larger curriculum.
The surrounding course path is current product direction, not active delivery scope.

- **Starter Quest:** Owns the launch campaign and the extensible progression defined by R2, R4, and R5.
  - **Level 1 expansion:** Depends on Starter Quest progress carrying forward per R4–R5.
  - **Level 2:** Depends on Level 1 and follows the cumulative target in R4.
  - **Level 3:** Depends on Level 2 and follows the cumulative target in R4.
- **Directional mockup review:** Enables final visual design and must occur before high-fidelity refinement.
  - **Final visual system:** Depends on one Paper direction being selected and can proceed independently of later curriculum authoring.

### Requirements

**Launch curriculum**

- R1. The launch product presents its playable content as Starter Quest rather than as completed Level 1.
- R2. Starter Quest contains approximately 50 core words and 20 reusable phrases across greeting, café, directions, and shopping scenes. Content is selected for immediate communicative utility, common usage, cross-scene reuse, beginner listenability, and usefulness beyond its scripted scene.
- R3. Starter Quest delivers all four scenes as one complete campaign rather than as disconnected sample activities.
- R4. Starter Quest content forms the first portion of an eventual ~300-word Level 1, followed by ~600-word Level 2 and ~1,000-word Level 3 cumulative targets.
- R5. Future course levels may appear only as clearly labeled planned previews, not as earned-but-locked content or committed release promises. Stable, versioned identities for words, phrases, lessons, and scenes plus deterministic migration mappings preserve completed work and weak-material history when later curriculum is added, renamed, split, or reordered.

**Learning loop**

- R6. Each scene moves through contextual dialogue, guided listening, an arcade drill, reduced-hint replay, and a result state.
- R7. Arcade drills exercise word matching, listen-and-pick comprehension, phrase assembly, and quick replies using language introduced by the scene.
- R8. A word or phrase becomes weak after an incorrect or hint-assisted response and becomes mastered after two unassisted correct responses in distinct activities. Weak material recurs within the next two eligible drills or in the terminal campaign review, while mastered material receives less assistance.
- R9. After a scene attempt, the learner may retry for stronger mastery or continue without a hard score gate.
- R10. Grammar appears as short explanations after a useful pattern has appeared in context.

```mermaid
flowchart TB
  Home["Home and course path"] --> Story["Everyday story scene"]
  Story --> Listen["Hear words and phrases"]
  Listen --> Drill["Arcade skill drill"]
  Drill --> Replay["Replay with fewer hints"]
  Replay --> Result["Results and weak-word review"]
  Result -->|continue| Next["Next scene"]
  Result -->|retry| Drill
  Next --> Planned["Future levels may appear as planned previews"]
```

**Language and audio**

- R11. Instruction, vocabulary, and pronunciation use neutral Latin American Spanish while noting major Spain vocabulary or pronunciation differences when useful.
- R12. Every introduced word and phrase has native-quality pronunciation audio with replay available at the point of use.
- R13. 8-bit music and sound effects support game feedback without masking spoken Spanish or becoming required to understand an activity.

**Access and progress**

- R14. The experience is phone-first and remains usable on larger browser layouts.
- R15. Starter Quest shows campaign-readiness progress and advertises offline readiness only after all required lessons and pronunciation audio are stored and verified in the supported browser or installed-web-app runtime. An interrupted or evicted asset set remains visibly partial, resumes when possible, and offers an actionable retry or recovery path; ready assets may be played while online, but the campaign is not labeled offline-ready until verification completes.
- R16. Progress saves locally without an account and does not promise device transfer or recovery after browser data is cleared.
- R17. Learners can complete brief drills or longer scene runs, leave between activities, and resume their saved campaign state.

**Visual direction and quality**

- R18. Paper review compares three directional mockups, each containing Home or Map, Story Scene, Arcade Drill, and Results, before one direction advances to high-fidelity refinement.
- R19. Every direction and the shipped product preserve readable learning text, visible audio controls, touch-friendly and keyboard-operable interaction, programmatic labels and instructions, non-color and non-audio answer cues, announced result and progress feedback, and an 8-bit identity.
- R20. Spanish vocabulary, scripts, translations, and pronunciation assets receive fluent-speaker review before release.

### Key Flows

- F0. **Initial campaign readiness**
  - **Trigger:** A new or returning online learner opens a device that does not have a verified campaign asset set.
  - **Steps:** The product shows readiness progress, permits online play for fully available assets, verifies required lesson and audio assets, and resumes or retries any interrupted download.
  - **Outcome:** Offline-ready status appears only after the complete campaign asset set is verified; eviction or failure leaves a clear partial state and recovery action.
  - **Covers:** R15.
- F1. **First learning session**
  - **Trigger:** A new learner opens Starter Quest.
  - **Steps:** The learner starts without an account, enters the first scene, hears the target language, completes a drill, replays the exchange with fewer hints, and reaches results.
  - **Outcome:** Campaign progress and weak-word state save locally.
  - **Covers:** R1, R6–R9, R12, R16.
- F2. **Continue after difficulty**
  - **Trigger:** A learner finishes a scene with missed words.
  - **Steps:** Results identify material needing practice and offer retry or continue.
  - **Outcome:** Continuing unlocks the next available scene while weak material returns within two eligible drills or the terminal campaign review.
  - **Covers:** R8–R9.
- F3. **Offline return**
  - **Trigger:** A returning learner opens the previously loaded campaign without internet access.
  - **Steps:** The learner resumes saved progress, plays a lesson, and replays pronunciation audio.
  - **Outcome:** New progress remains stored on the device.
  - **Covers:** R15–R17.
- F4. **Curriculum expansion**
  - **Trigger:** New Level 1 content becomes available after launch.
  - **Steps:** Stable content identities and deterministic migration mappings carry Starter Quest completion and weak-material history into the expanded course.
  - **Outcome:** The learner continues toward the cumulative Level 1 target without reset or duplicate lessons.
  - **Covers:** R4–R5.
- F5. **Visual direction selection**
  - **Trigger:** Requirements are ready for design exploration.
  - **Steps:** Three Paper directions show the four required surfaces and are reviewed for learning clarity, 8-bit identity, and flow coherence.
  - **Outcome:** One direction is selected before high-fidelity refinement.
  - **Covers:** R18–R19.

### Acceptance Examples

- AE1. **Covers R1–R3.** Given a new learner, when they inspect available content, then Starter Quest appears as the complete playable campaign and is not represented as completed Level 1.
- AE2. **Covers R6–R8.** Given a word introduced in a café dialogue, when the learner reaches its arcade drill and reduced-hint replay, then the same meaning and audio appear in increasingly independent contexts.
- AE3. **Covers R8–R9.** Given a learner gives an incorrect or hint-assisted response, when they choose to continue, then the next available scene opens and the weak material returns within the next two eligible drills or the terminal campaign review.
- AE4. **Covers R12.** Given any introduced word or phrase, when the learner activates replay, then its Spanish pronunciation plays again without leaving the activity.
- AE5. **Covers R15–R17.** Given Starter Quest verifies all required campaign and audio assets and marks the device offline-ready, when connectivity is lost, then campaign content, audio, and local progress remain usable; if required assets are later evicted, the next online visit shows the partial state and a recovery action.
- AE6. **Covers R4–R5.** Given a learner completed Starter Quest before a Level 1 expansion, when content is renamed, split, or reordered, then versioned identities and deterministic mappings retain prior completion and weak-material history without forced repetition.
- AE7. **Covers R18–R19.** Given three Paper directions are ready, when they are reviewed, then each includes the four required surfaces and one direction is selected before high-fidelity work begins.
- AE8. **Covers R5.** Given future levels appear on Home or Map, when a learner inspects them, then each is labeled as a planned preview and is not presented as earned-but-locked or release-committed content.
- AE9. **Covers R19.** Given a learner uses keyboard or assistive technology, when they operate drills, audio, results, and progress controls, then all actions have programmatic labels and instructions, answer state is not conveyed by audio or color alone, and result and progress changes are announced.
- AE10. **Covers R2.** Given a candidate word or phrase has little immediate travel utility, cross-scene reuse, or usefulness outside one script, when the launch content list is approved, then it is replaced by a stronger candidate even if the numerical target was already met.

### Success Criteria

- Starter Quest satisfies the complete-campaign contract in R1–R3 without requiring an account.
- Learners practice the content defined by R2 through listening, recognition, phrase assembly, and contextual response.
- Pronunciation, verified offline readiness, interrupted-load recovery, and eviction recovery satisfy R12 and R15.
- Learner-controlled advancement, bounded weak-material recurrence, mastery-state transitions, and terminal review satisfy R8–R9.
- One of three Paper directions is approved for learning clarity, accessibility, 8-bit identity, and consistency across the four required surfaces.
- The shipped flow satisfies the keyboard, assistive-technology, non-color, and non-audio accessibility behavior in R19.

### Scope Boundaries

**Deferred for later**

- Remaining Level 1 content beyond Starter Quest.
- Level 2 and Level 3 playable curriculum.
- Accounts, cloud sync, cross-device progress, and recoverable profiles.
- Microphone recording, pronunciation comparison, and speech scoring.
- Final high-fidelity visual design beyond the directional Paper review.

**Outside the launch product**

- Classroom-first grammar sequencing.
- Memorization-only vocabulary drills without contextual scenes.
- Equal regional Spanish tracks at course start.

### Dependencies and Assumptions

- Starter Quest requires an approved content list and four scene scripts that satisfy R2 before content completion.
- A fluent Spanish reviewer must validate wording, translations, regional notes, and pronunciation quality.
- Offline availability begins only after the supported runtime verifies the complete campaign asset set on that device, as required by R15; implementation planning must select the browser-storage and caching strategy that can provide the specified readiness and recovery behavior.
- Device-local progress carries the loss and transfer limits defined by R16.

### Outstanding Questions

**Resolve Before Planning**

- None.

**Deferred to Planning or Design**

- The starter curriculum is seeded in `src/data/curriculum.ts` and remains editable as content review improves it.
- The roadside-signage direction shown in the approved Paper mockups advances to implementation.

---

## Planning Contract

Starter Quest will be a static, client-side React application built with Vite and TypeScript.
It will use browser-native storage and audio capabilities, so the first release stays account-free and deployable as static files.

### Key Technical Decisions

- KTD1. **Use a Vite React TypeScript single-page app.** A small static application keeps the product account-free, easy to run locally, and compatible with static hosting; a server-backed application is deferred because it would add identity, persistence, and operational scope the product explicitly excludes.
- KTD2. **Keep curriculum content as typed, versioned local data.** `src/data/curriculum.ts` will define stable IDs such as `greeting.hola` and `cafe.un_cafe_por_favor`, scene membership, translations, and activity content; hard-coded content inside components was rejected because it cannot safely grow into later course levels or preserve learning history.
- KTD3. **Persist learning state in localStorage with a versioned envelope.** The envelope stores progress, weak/mastered history, and activity completions under one app key and migrates older shapes deterministically; a remote database was rejected because the launch must work without accounts or cloud sync.
- KTD4. **Use `speechSynthesis` for immediate Spanish audio with a non-trapping fallback state.** It provides on-device replay without external services; unavailable audio exposes retry and text-supported practice that does not count as unassisted listening mastery. Prerecorded fluent-speaker assets replace this adapter before public release, because browser voices cannot by themselves certify R12 or R20.
- KTD5. **Make offline readiness explicit and truthful.** `vite-plugin-pwa` generates and registers a Vite-compatible service worker that precaches the built application shell; the UI only calls the campaign ready after a cache verification pass. A generic browser offline badge was rejected because it cannot communicate partial, interrupted, or evicted data.
- KTD6. **Implement the approved roadside-signage visual system directly.** Pixel display typography, route-card hierarchy, strong action colors, and compact mobile frames are used across map, lesson, drill, and results; the app does not attempt to reproduce Paper nodes at runtime.

### Architecture

```mermaid
flowchart TB
  Data["Typed curriculum data"] --> App["React application state"]
  Store["Versioned localStorage progress"] <--> App
  App --> Map["Quest map"]
  App --> Lesson["Dialogue and listening"]
  App --> Drill["Arcade drills"]
  App --> Results["Results and review"]
  App --> Audio["Speech synthesis adapter"]
  SW["Service worker cache"] --> App
```

### Content and State Model

- `CurriculumItem`: stable `id`, `spanish`, `english`, optional regional note, scene, and content version.
- `Scene`: stable `id`, title, theme, dialogue, item IDs, phrase IDs, and a deterministic drill sequence.
- `ProgressEnvelope`: schema version, current scene, completed scene IDs, activity attempts, item mastery records, and readiness status.
- `MasteryRecord`: incorrect or hint-assisted answers mark an item weak; two unassisted correct answers in different activity types mark it mastered.
- `OfflineReadiness`: `checking`, `partial`, `ready`, or `unavailable`; cache errors expose a retry action instead of claiming readiness.
- Each screen has a labelled `main` landmark and a unique heading. Route-like screen transitions move focus to that heading, while in-place answer feedback preserves focus and uses concise live announcements.
- Drill options expose selected, correct, incorrect, disabled, and retryable states through text/icon cues and programmatic state in addition to color or sound.

### Sequencing

1. Establish application shell, typed curriculum, state persistence, and visual tokens.
2. Build the map, story/listening lesson, drill variants, and results transitions around the shared state model.
3. Add audio, cache/readiness behavior, accessibility feedback, and responsive styling.
4. Prove state transitions, drill behavior, and visible flow with unit and browser tests.

---

## Implementation Units

### U1. Application foundation, curriculum, and local progress

- **Goal:** Scaffold the Vite React app and create the typed content/state foundation for all four Starter Quest scenes.
- **Files:** `package.json`, `vite.config.ts`, `tsconfig.json`, `src/main.tsx`, `src/App.tsx`, `src/data/curriculum.ts`, `src/lib/progress.ts`, `src/lib/progress.test.ts`, `src/styles.css`.
- **Patterns:** Use literal, versioned item and scene IDs; keep the content list separate from React components; validate persisted state before use and replace invalid/corrupt data with a safe initial state.
- **Test scenarios:** Initial state opens on greetings; an older supported progress envelope migrates; corrupt local data does not crash the app; weak and mastered transitions satisfy the defined recurrence rules.
- **Verification:** `npm test` and `npm run build` pass.

### U2. Campaign map and lesson activity flow

- **Goal:** Present a phone-first quest map and guide the learner through contextual dialogue, listening, phrase learning, and scene results.
- **Files:** `src/components/QuestMap.tsx`, `src/components/Lesson.tsx`, `src/components/Results.tsx`, `src/components/CampaignFlow.test.tsx`, `src/App.tsx`.
- **Patterns:** Render route-card progression from scene data, keep controls as semantic buttons, and centralize screen transitions in application state.
- **Test scenarios:** A new learner starts the greeting scene; finishing an activity reaches results; retry returns to the current scene; continue unlocks the next scene without a score gate; planned future levels remain clearly labeled previews.
- **Verification:** `npm test` and manual mobile-width browser flow pass.

### U3. Arcade drills, mastery feedback, and Spanish audio

- **Goal:** Provide matching, listen-and-pick, phrase assembly, and quick-reply drills with audio replay and accessible feedback.
- **Files:** `src/components/Drill.tsx`, `src/components/AudioButton.tsx`, `src/lib/audio.ts`, `src/components/Drill.test.tsx`, `src/styles.css`.
- **Patterns:** Use button groups and text feedback in addition to color/sound; route responses through one progress updater; let the audio adapter report unavailable voices rather than silently failing.
- **Test scenarios:** Correct and incorrect answers update mastery as expected; hint-assisted answers become weak; selected/correct/incorrect options expose text and programmatic state beyond color; answer feedback is announced; audio control has a programmatic label; keyboard can choose and submit answers; unavailable audio never traps continuation and text-supported practice does not receive unassisted listening credit.
- **Verification:** `npm test` and browser keyboard smoke test pass.

### U4. Offline readiness, visual polish, and release proof

- **Goal:** Cache the app shell, show truthful readiness/retry states, apply the approved 8-bit visual system, and verify the complete campaign flow.
- **Files:** `vite.config.ts`, `src/main.tsx`, `src/lib/offline.ts`, `src/components/OfflineStatus.tsx`, `src/lib/offline.test.ts`, `src/styles.css`, `README.md`.
- **Patterns:** Use `vite-plugin-pwa` registration and its generated precache manifest for built shell assets; check expected cache entries before reporting ready, and preserve an online-playable partial state.
- **Test scenarios:** A successful verification becomes ready; missing cache entries remain partial and expose retry; cached shell responds when offline; text and controls remain usable at mobile and larger widths; focus moves to the new screen heading after lesson-to-drill, drill-to-replay, and replay-to-results transitions.
- **Verification:** `npm test`, `npm run build`, and browser smoke tests pass.

---

## Verification Contract

| Gate | Applies to | Evidence |
| --- | --- | --- |
| Unit tests | U1-U4 | `npm test` covers persistence, activity state, drills, and offline readiness. |
| Production build | U1-U4 | `npm run build` emits a clean static production bundle. |
| Browser flow | U2-U4 | A mobile-width browser run completes all four scenes, final campaign completion, one café drill, results retry/continue, and audio replay. |
| Accessibility smoke test | U2-U4 | Keyboard reaches every interactive control; labels and live feedback are present; feedback is not color-only. |
| Content validation boundary | U1-U3 | Fluent-speaker review of Spanish copy and prerecorded pronunciation assets is required before a public release. |

---

## Definition of Done

- The repository contains a runnable Vite React application implementing the complete four-scene Starter Quest campaign.
- The campaign includes roughly 50 core items and 20 reusable phrases across greetings, café, directions, and shopping.
- Map, lesson, drills, results, local progress, weak/mastered recurrence, audio replay, and truthful offline-readiness states work together.
- The approved roadside-signage visual direction appears consistently on mobile and larger browser layouts.
- Automated tests, a production build, and browser smoke tests pass.
- The README documents local run, test, build, audio limitations, and the fluent-review boundary for public release.

## Deferred / Open Questions

### From 2026-08-11 review

- **Launch may not prove learning** — Success Criteria (P1, product-lens + adversarial, confidence 100)

  The product could meet every listed launch criterion while beginners fail to understand or reuse the Spanish afterward. Choose a representative-beginner comprehension and delayed recall or reuse validation method before implementation planning is complete.

- **Audience demand remains untested** — Problem Frame (P2, product-lens, confidence 75)

  The game can be well built yet miss learners' actual needs or preferred practice format because the plan contains no evidence from representative learners. Choose a target test group and a small pre-build validation method.
