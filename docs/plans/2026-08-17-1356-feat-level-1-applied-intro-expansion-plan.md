---
title: Level 1 Applied Intro Spanish Expansion - Plan
type: feat
date: 2026-08-17
topic: level-1-applied-intro-expansion
artifact_contract: ce-unified-plan/v1
artifact_readiness: implementation-ready
product_contract_source: ce-brainstorm
execution: code
deepened: 2026-08-17
---

# Level 1 Applied Intro Spanish Expansion - Plan

## Goal Capsule

- **Objective:** Expand Starter Quest from its first 50 core words into a complete Level 1 campaign of roughly 300 core words plus reusable phrases, balancing travel readiness with a broad introductory Spanish foundation.
- **Product authority:** This plan owns the Level 1 curriculum expansion, chapter progression, learning and review behavior, capstone, optional offline chapter downloads, and preservation of existing Starter Quest progress. Playable Level 2 and Level 3 curricula are not active scope.
- **Open blockers:** None block planning. Fluent-speaker curriculum review, reviewed prerecorded pronunciation audio, and representative-beginner learning validation remain release dependencies.

---

## Product Contract

### Summary

Level 1 will become an Applied Intro Spanish campaign built from five spiral chapters after Starter Quest.
Travel missions provide immediate utility, everyday-life missions build transferable conversation, and a capstone journey tests whether learners can recombine the language in unfamiliar situations.

### Problem Frame

Starter Quest currently proves the basic game loop across four practical scenes, 50 core words, and 20 phrases.
Its short checkpoints establish recognition but do not yet provide the breadth, varied retrieval, or cross-context reuse expected from a complete introductory course.

The primary learner is an English-speaking beginner preparing for short travel in a Spanish-speaking country.
Level 1 must help that learner parse common language and participate in simple exchanges without reducing the experience to either a phrasebook or a classroom-first grammar sequence.

### Key Decisions

- **Applied Intro Spanish uses a 70/30 travel-to-everyday balance** (session-settled: user-directed — chosen over a traveler-only course or evenly broad classroom survey: immediate usefulness should lead while conversational range grows). Governs R2, R5.
- **Five spiral chapters follow Starter Quest** (session-settled: user-directed — chosen over one continuous trip, situation-only chapters, or skill-only worlds: narrative context and transferable communication abilities should reinforce each other). Governs R1, R3–R5.
- **Normal missions run five to eight minutes with 8–12 questions** (session-settled: user-directed — chosen over shorter lightweight drills or longer class-length lessons: each mission needs enough evidence to teach and assess without becoming burdensome). Governs R6.
- **Authored cores are followed by adaptive review** (session-settled: user-directed — chosen over identical fixed sequences or mostly dynamic selection: deliberate pacing and personalized reinforcement are both required). Governs R7–R8.
- **Every chapter has one dedicated everyday-life mission** (session-settled: user-directed — chosen over weaving all broader content invisibly into travel scenes or separating it into standalone course chapters: social conversation and everyday vocabulary should be visible but connected to the campaign). Governs R3, R5.
- **Level 1 ends in a playable capstone journey** (session-settled: user-directed — chosen over a traditional final exam or rolling mastery alone: readiness should be demonstrated through practical transfer). Governs R10–R11.
- **Offline use is an explicit optional chapter download** (session-settled: user-directed — chosen over automatic per-chapter readiness or downloading all of Level 1: learners should control storage while retaining meaningful offline access). Governs R14–R15.
- **Starter Quest product foundations remain binding** (session-settled: user-approved — chosen over reopening the launch product identity: the expansion inherits phrase-first and listen-first teaching, neutral Latin American Spanish, learner-controlled advancement, and account-free local progress). Governs R9, R12–R13, R16–R18.

<!-- ce-section: work-relationships -->
### How This Work Fits Together

This plan owns completion of Level 1 from the existing Starter Quest prologue.
The broader course sequence is current product direction, not a committed release roadmap.

- **Starter Quest:** Enables the expansion by establishing the first four scenes, existing learner progress, and shared learning loop.
- **Level 1 expansion:** Owns five new chapters, their checkpoints, and the Level 1 capstone.
  - **Level 2:** Depends on completed Level 1 progression and curriculum boundaries; it remains a planned preview rather than playable scope.
  - **Level 3:** Depends on Level 2 and remains contextual future work.

### Requirements

**Curriculum and campaign progression**

- R1. Starter Quest remains the Level 1 prologue, followed by five new chapters without resetting or duplicating prior completion.
- R2. Completed Level 1 contains roughly 300 high-utility core words plus a supporting set of reusable phrases, with approximately 70% of curriculum emphasis serving travel and 30% serving broader everyday communication.
- R3. Each new chapter contains three travel missions, one everyday-life mission, and one mixed checkpoint.
- R4. The five chapters progress through Arrive and Connect, Stay and Navigate, Eat and Choose, Explore and Socialize, and Handle the Unexpected, while allowing final learner-facing titles to be refined during content design.
- R5. Each chapter combines a concrete travel arc with a reusable communication ability, and its everyday mission adds social conversation plus relevant vocabulary for people, routines, places, objects, dates, weather, preferences, and simple plans.

**Learning, review, and readiness**

- R6. A normal mission targets five to eight minutes and contains 8–12 varied questions across listening, meaning recognition, reading, phrase or sentence assembly, and contextual response.
- R7. Every mission begins with an authored core sequence, and incorrect, hinted, or uncertain material returns adaptively during the current mission or within the next two eligible missions.
- R8. Adaptive review changes wording, context, option order, or activity type when material returns so repetition measures understanding rather than answer-position memory.
- R9. Useful phrases and patterns appear in context before concise grammar explanations, then recur in new combinations with progressively fewer hints.
- R10. Each chapter checkpoint mixes current and earlier material, reports strengths and practice needs, and never blocks advancement behind a mandatory score.
- R11. The Level 1 capstone simulates a travel day across unfamiliar variations using listening, reading, sentence building, and short replies, then produces a skill-area readiness summary and targeted replay suggestions without a pass/fail gate.

```mermaid
flowchart TB
  Starter["Starter Quest prologue"] --> Chapter["Spiral chapter"]
  Chapter --> Travel["Three travel missions"]
  Chapter --> Everyday["One everyday-life mission"]
  Travel --> Checkpoint["Mixed chapter checkpoint"]
  Everyday --> Checkpoint
  Checkpoint --> More{"More chapters?"}
  More -->|yes| Chapter
  More -->|no| Capstone["Playable Level 1 capstone"]
  Capstone --> Readiness["Readiness summary and replay suggestions"]
```

**Language, audio, and access**

- R12. Curriculum language and pronunciation use neutral Latin American Spanish, with major regional alternatives noted only when they materially help a traveler understand or be understood.
- R13. Every introduced word and phrase has fluent-reviewed text, translation, and prerecorded native-speaker pronunciation audio before public release; browser speech synthesis may remain only as a development or non-certifying fallback.
- R14. Learners may begin each available chapter online without downloading it and may explicitly download any chapter's lessons and pronunciation audio for offline use.
- R15. Downloaded chapters expose verified ready, partial, failed, and recoverable states; only verified chapters are promised offline, interrupted downloads can resume or retry, and removing a download does not remove learning progress.

**Continuity and future course boundaries**

- R16. Existing Starter Quest completion, current-scene position, and weak or mastered material history carry into expanded Level 1 through deterministic compatibility behavior.
- R17. Content additions, renames, reordering, or chapter placement changes do not force completed learners to repeat equivalent material or lose review history.
- R18. Progress remains account-free and device-local, with no promise of cross-device recovery after browser data is cleared.
- R19. Level 2 and Level 3 may appear only as planned previews and are not represented as earned-but-locked playable content.

### Key Flows

- F1. **Continue from Starter Quest**
  - **Trigger:** A returning learner opens the expanded product with existing Starter Quest progress.
  - **Steps:** The product carries forward completion and mastery history, places the learner at the appropriate Level 1 position, and offers the first incomplete chapter.
  - **Outcome:** The learner continues without reset or duplicate required work.
  - **Covers:** R1, R16–R17.
- F2. **Complete a normal mission**
  - **Trigger:** A learner starts a travel or everyday-life mission.
  - **Steps:** The learner encounters contextual language, completes the authored question sequence, and receives adaptive review when needed.
  - **Outcome:** Progress, strengths, and material needing review are saved locally.
  - **Covers:** R5–R9, R18.
- F3. **Recover weak material**
  - **Trigger:** A learner answers incorrectly, uses a hint, or indicates uncertainty.
  - **Steps:** The material returns in a changed form within later eligible practice, and support decreases as the learner succeeds independently.
  - **Outcome:** Review tests transferable understanding rather than recall of the earlier screen.
  - **Covers:** R7–R9.
- F4. **Finish a chapter**
  - **Trigger:** A learner completes its four missions.
  - **Steps:** The checkpoint mixes current and earlier language, then reports strengths and recommended review.
  - **Outcome:** The learner may retry suggested practice or continue to the next chapter regardless of score.
  - **Covers:** R3, R10.
- F5. **Download a chapter**
  - **Trigger:** An online learner requests offline access for a chapter.
  - **Steps:** The product shows download and verification progress, resumes or retries interruption, and distinguishes partial from verified readiness.
  - **Outcome:** The verified chapter and its pronunciation audio work offline while learning progress remains independent of download removal.
  - **Covers:** R14–R15.
- F6. **Complete the Level 1 capstone**
  - **Trigger:** A learner reaches the end of the five chapters.
  - **Steps:** The learner navigates an unfamiliar simulated travel day using multiple comprehension and response modes.
  - **Outcome:** A readiness summary identifies demonstrated skills and recommends targeted replay without withholding Level 1 completion.
  - **Covers:** R11.

### Acceptance Examples

- AE1. **Covers R1, R16–R17.** Given a learner completed Starter Quest before the expansion, when they open expanded Level 1, then their completion and weak-material history remain intact and the first new chapter is available.
- AE2. **Covers R6–R8.** Given a learner misses a listening question, when that language returns, then it uses a different wording, context, option order, or activity type rather than repeating the same answer arrangement.
- AE3. **Covers R3, R5.** Given a learner enters any chapter, when they inspect its mission path, then it includes three travel missions, one everyday-life mission, and a mixed checkpoint tied to one reusable communication ability.
- AE4. **Covers R9.** Given a new grammar pattern, when it first appears, then the learner encounters it in a useful exchange before seeing a concise explanation and later recombines it with different vocabulary.
- AE5. **Covers R10.** Given a learner performs poorly on a chapter checkpoint, when results appear, then they receive specific replay suggestions and may still continue.
- AE6. **Covers R11.** Given a learner memorized earlier answer sequences without understanding them, when they attempt the capstone, then unfamiliar variations require them to interpret and recombine the learned language.
- AE7. **Covers R14–R15.** Given a chapter download is interrupted, when the learner returns online, then the chapter remains visibly partial and offers resume or retry instead of claiming offline readiness.
- AE8. **Covers R15.** Given a learner removes a downloaded chapter, when they later revisit the campaign, then mission and mastery progress remain while offline access is no longer promised.
- AE9. **Covers R12–R13.** Given any introduced item in a public release, when its audio is played, then the learner hears fluent-reviewed native-speaker pronunciation and can inspect any material regional note.
- AE10. **Covers R19.** Given the learner reaches the end of Level 1, when they inspect later levels, then Level 2 and Level 3 remain labeled planned previews rather than playable locked rewards.

### Success Criteria

- Level 1 delivers Starter Quest plus five chapters, twenty new missions, five checkpoints, and the capstone while satisfying the curriculum balance in R2.
- Representative English-speaking beginners can use unfamiliar capstone variations to demonstrate listening, reading, sentence construction, and short contextual replies rather than answer-position recall.
- A delayed follow-up with representative beginners shows useful comprehension and reuse of sampled language after initial practice; the validation method and target threshold are defined before public release.
- Existing Starter Quest progress survives the expansion behavior defined by R16–R17.
- Optional chapter downloads provide the truthful readiness, recovery, audio, and progress separation required by R14–R15.
- Fluent review and prerecorded pronunciation satisfy R12–R13 before the expanded curriculum is described as release-ready.

### Scope Boundaries

**Deferred for later**

- Playable Level 2 and Level 3 curricula.
- Accounts, cloud sync, cross-device transfer, and recoverable profiles.
- Microphone recording, automated pronunciation comparison, and speech scoring.
- Automatic full-Level-1 offline download; offline coverage is learner-selected per chapter.

**Outside this product's identity**

- Grammar-first classroom sequencing detached from practical scenes.
- Memorization-only drills that repeat identical answer arrangements as the main learning method.
- Equal regional Spanish tracks at Level 1.

### Dependencies and Assumptions

- The approximate 300-word target guides curriculum breadth but does not justify low-utility filler; travel usefulness, frequency, reuse, and beginner listenability take priority.
- Fluent Spanish review is required for curriculum wording, translations, regional notes, and every recorded pronunciation asset.
- Representative-beginner validation must test comprehension and delayed reuse before public release rather than treating content completion as proof of learning.
- Current curriculum and progress structures cover four fixed scenes and a version-one local progress format, so planning must account for backward-compatible expansion.
- Current audio uses browser speech synthesis and current offline support covers the application shell and text, so reviewed downloadable chapter audio is new product capability.

### Outstanding Questions

**Resolve Before Planning**

- None.

**Deferred to Implementation or Content Design**

- Final word, phrase, dialogue, and pronunciation inventory within each chapter, subject to R2, R4–R5, and R12–R13.
- Exact readiness-summary thresholds and final content inventory, subject to the learner-visible behavior in R2 and R7–R11.
- Final reviewed recording files and their delivery revision, subject to R12–R15.

### Sources and Grounding

- `docs/plans/2026-08-11-001-feat-spanish-starter-quest-plan.md` establishes Starter Quest as the first portion of an eventual Level 1 and defines the inherited product foundations.
- `src/data/curriculum.ts` confirms the current four-scene, 50-word, 20-phrase curriculum and fixed scene identities.
- `src/lib/progress.ts` confirms device-local version-one progress and the existing mastery history that expansion must preserve.
- `src/lib/audio.ts` and `README.md` confirm browser speech synthesis is current behavior and reviewed prerecorded audio remains a release requirement.
- `vite.config.ts` and `src/components/OfflineStatus.tsx` confirm current offline support is app-shell and text oriented rather than downloadable chapter audio.

---

## Planning Contract

### Product Contract Preservation

Product Contract unchanged.

### Key Technical Decisions

- KTD1. **Split campaign content from runtime infrastructure.** Keep Starter Quest as a stable prologue; use a small campaign index for routeable IDs and lazy loaders, chapter payloads for missions/questions, an audio registry for item assets, and a pack-manifest assembler for download URLs. This removes current `Scene`-specific branches without coupling content to cache behavior. Governs R1–R6, R9–R11, R16–R17.
- KTD2. **Prefer validated current progress and use legacy data as read-only migration input.** A valid Level 1 record wins; only its absence allows a validated v1 payload to migrate in memory, write-and-readback at the new key, and remain recoverable from the legacy source. Unknown future schemas remain untouched. Governs R1, R16–R18.
- KTD3. **Use persisted review obligations and pure mission selection.** The application controller records evidence; the scheduler derives a bounded session from immutable catalog and progress inputs. An obligation has a current-or-next-two eligible-mission window, priority, and a changed variant, so repetition cannot depend on answer position. Governs R6–R10.
- KTD4. **Separate playable progress from readiness evidence.** Mission completion unlocks the campaign path. Checkpoint and capstone results report skill strengths plus target replays, but do not gate progression. Governs R3, R10–R11.
- KTD5. **Use an injected service worker and revisioned range-capable media caches.** A chapter is offline-ready only after a download coordinator verifies every URL in its exact manifest revision. The service worker owns CacheFirst range delivery from complete media, while the coordinator owns install, verification, retry, and removal state in a named cache. Governs R14–R15, R18.
- KTD6. **Resolve audio asynchronously by curriculum item ID before using browser speech.** The resolver returns a reviewed recording, a known unavailable/unreviewed state, or an explicitly enabled development fallback. Playback resolves separately from release certification; browser synthesis never counts as native-audio readiness. Governs R12–R13.
- KTD7. **Persist mission sessions and answer evidence separately.** A session stores confirmed question-instance outcomes and its bounded sequence. Back or reload resumes confirmed work without duplicate evidence; an unconfirmed choice is discarded. Governs R6–R10, R16–R18.

### High-Level Technical Design

```mermaid
flowchart TB
  Index[Campaign index] --> Map[Campaign map]
  Index --> Loader[Chapter payload loader]
  Loader --> Controller[Campaign session controller]
  ProgressRepo[Progress repository] --> Controller
  Controller --> Scheduler[Pure mission scheduler]
  Scheduler --> Mission[Authored core + review variants]
  Mission --> Controller
  Controller --> Evidence[Mastery + review obligations]
  Evidence --> ProgressRepo
  Index --> AudioRegistry[Audio registry]
  AudioRegistry --> Audio[Audio source resolver]
  Loader --> Manifest[Pack-manifest assembler]
  Manifest --> Download[Download coordinator]
  Download --> Cache[Revisioned Cache Storage]
  Cache --> Readiness[Derived chapter readiness]
  Readiness --> Map
  Audio --> Mission
```

The campaign index owns navigation and lazy loading. Chapter payloads own authored language content. The session controller commits evidence and completion after a question, while the scheduler only derives the next bounded session. Availability derives from completed mission paths; checkpoint and capstone recommendations have no edge into availability.

### Assumptions

- The implementation ships the content, audio registry, and download machinery before reviewed native recordings are supplied. Until that asset review is complete, the app labels browser speech as a development fallback and does not claim public-release audio readiness.
- The Level 1 build stays account-free and static. Cache Storage and browser-local persistence are sufficient for optional chapter packs; no backend or external storage service is added.
- Content authors can supply the final reviewed recording files at stable paths defined by the audio registry without changing curriculum IDs.

### System-Wide Impact

- A new content hierarchy replaces the current four-scene assumptions in `src/App.tsx`, `src/components/QuestMap.tsx`, `src/components/Results.tsx`, and the lesson/drill/replay flow.
- Progress becomes a migration boundary. New state must preserve the old scene completion, current position, and every existing phrase mastery record before the new catalog is read; only an explicit reset can reduce that evidence.
- Offline readiness becomes chapter-specific. The persistent download manifest and Cache Storage use distinct namespaces from learning data; browser cache eviction is detected by an exact cache scan.
- Browser speech remains available only as a clear fallback. The production path is driven by item-level audio metadata and asset availability.

### Risks and Dependencies

| Risk or dependency | Mitigation |
| --- | --- |
| Reviewed native recordings are not present in the repository. | Make release readiness explicit in the registry and UI; block the public-release claim until fluent review and assets are complete. |
| A schema replacement silently resets returning users. | Validate state in the order current, future-version, legacy, malformed. Read back every migration write and preserve the legacy source for recovery. |
| Caching an incomplete pack produces a false offline promise. | Stage a revisioned pack, verify each complete readable asset, then atomically promote metadata. Recheck before offline launch and handle range requests from cached complete media responses. |
| Removal races with a download or retry. | Give every pack operation a generation token. Removal marks intent first, so stale work cannot recreate a ready record. |
| Twenty missions can repeat answer-position cues. | Author variants per learning objective and use scheduler tests that assert changed activity, context, or option ordering. |
| Large content modules inflate initial load. | Keep the map catalog small and load chapter lessons/audio manifests on demand; verify that downloading remains opt-in. |

### Sources and Research

- `src/App.tsx`, `src/data/curriculum.ts`, and `src/lib/progress.ts` show a fixed four-scene loop, a narrow one-review proof of concept, and version-one storage that would otherwise reset on expansion.
- `src/components/Drill.tsx`, `src/components/QuestMap.tsx`, `src/components/Results.tsx`, `src/components/OfflineStatus.tsx`, and `src/lib/audio.ts` identify the interaction, availability, offline, and speech seams that need replacement or extension.
- `src/lib/progress.test.ts`, `src/components/Drill.test.tsx`, and `src/components/CampaignFlow.test.tsx` establish Vitest and Testing Library as the existing verification pattern.
- Institutional learnings search found no `docs/solutions/` corpus or `CONCEPTS.md` to apply.
- The [Workbox guide](https://developer.chrome.com/docs/workbox/serving-cached-audio-and-video) requires a range-request strategy for cached media. The [Vite PWA Workbox guide](https://vite-pwa-org.netlify.app/workbox/) supports the injected-worker boundary needed for named chapter caches.
- The [Cache API](https://developer.mozilla.org/en-US/docs/Web/API/Cache), [media playback API](https://developer.mozilla.org/en-US/docs/Web/API/HTMLMediaElement/play), and [Web Storage API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API) establish successful-response checks, asynchronous playback/error handling, and non-fatal device-local write behavior.

---

## Implementation Units

### U1. Create the Level 1 campaign catalog and chapter content boundary

- **Goal:** Replace the fixed four-scene data shape with a stable, typed prologue-plus-chapter catalog that can represent the five confirmed chapters, their mission roles, checkpoint material, and capstone prompts.
- **Requirements:** R1–R6, R9, R12, R19; F1–F2; AE3–AE4, AE10.
- **Dependencies:** None.
- **Files:** `src/data/curriculum.ts`, `src/data/campaign.ts`, `src/data/chapters/arrive-and-connect.ts`, `src/data/chapters/stay-and-navigate.ts`, `src/data/chapters/eat-and-choose.ts`, `src/data/chapters/explore-and-socialize.ts`, `src/data/chapters/handle-the-unexpected.ts`, `src/data/capstone.ts`, `src/data/campaign.test.ts`.
- **Approach:**
  1. Keep the four Starter Quest scenes as a prologue with their current item IDs.
  2. Define a compact campaign index plus lazily loaded chapter modules with stable chapter, mission, item, pattern, and question IDs.
  3. Author three travel missions, one everyday mission, and one mixed checkpoint per chapter, each with 8–12 multi-form questions and a concise phrase-first pattern note.
  4. Include an unfamiliar-variation capstone that reuses known language across a travel day without exposing a pass/fail state.
- **Patterns to follow:** Preserve the current typed data exports in `src/data/curriculum.ts`; use its Spanish/English/prompt fields as the compatibility source for prologue items.
- **Test scenarios:**
  - Covers AE3. Each chapter exposes exactly three travel missions, one everyday mission, and one mixed checkpoint with a communication ability.
  - Starter Quest item IDs remain available in the catalog after Level 1 content loads.
  - A normal mission contains 8–12 authored questions spanning listening, recognition, assembly, and contextual response.
  - Covers AE4. A new pattern first appears in a usable exchange and later appears with different vocabulary and reduced support.
  - The campaign contains exactly five chapters, twenty normal missions, five checkpoints, and one capstone; checkpoints do not count as normal missions.
  - The capstone contains unfamiliar variations and leaves Level 2 and Level 3 as non-playable previews.
- **Verification:** Catalog validation rejects duplicate IDs, invalid mission roles, missing audio references, and an invalid travel/everyday composition.

### U2. Migrate progress and add chapter-aware campaign state

- **Goal:** Move from v1 scene progress to a durable local Level 1 progress shape without resetting existing learners or coupling chapter completion to checkpoint scores.
- **Requirements:** R1, R7–R8, R10–R11, R16–R18; F1–F4; AE1, AE5, AE8.
- **Dependencies:** U1.
- **Files:** `src/lib/progress.ts`, `src/lib/progress.test.ts`, `src/data/campaign.ts`.
- **Approach:**
  1. Classify storage as absent, malformed, validated current, unknown future, or validated legacy before any write.
  2. Prefer validated current progress. Otherwise map validated legacy completion, current position, and all mastery records into version-two state; use a deterministic alias map if an item ID must change.
  3. Validate the candidate in memory, write it under the new key, read it back, and retain the legacy key as recovery input for this release.
  4. Store mission completion, resumable session state, chapter availability, strengths, practice recommendations, and review obligations separately so a low checkpoint score never blocks the next path.
  5. Treat local-storage write failure as recoverable during gameplay, and preserve an unknown future schema rather than overwriting it with a fresh campaign.
- **Patterns to follow:** Retain the pure-object update style of `recordAnswer` and `completeScene` while replacing their scene-specific return types.
- **Test scenarios:**
  - Covers AE1. A complete v1 learner migrates with all completed prologue scenes, mastery entries, and first new chapter availability intact.
  - A partially complete v1 learner resumes at the equivalent prologue position without duplicate required work.
  - Legacy IDs mapped through an alias retain their weak or mastered history.
  - Malformed legacy and v2 payloads open a safe fresh campaign without throwing.
  - A future schema remains byte-for-byte untouched, and a storage quota failure returns a non-fatal save result.
  - A failed migration write or readback leaves the legacy source recoverable and does not create a completion marker.
  - Repeated startup after a successful migration uses the current record and does not apply migration again.
  - A confirmed answer persists once through exit and reload, while an answer chosen but not confirmed leaves no evidence.
  - Retrying or reopening a completed mission preserves availability and recommendations without adding duplicate evidence.
  - Covers AE5. A weak checkpoint result records recommendations while the following chapter remains available.
  - Covers AE8. Removing a download record cannot remove mission completion or mastery evidence.
- **Verification:** Migration fixtures prove deterministic output for valid v1 data, valid v2 data, malformed storage, and repeated loading after migration.

### U3. Implement authored-core sessions and adaptive review scheduling

- **Goal:** Build a pure scheduler that presents authored mission questions first and returns weak, hinted, or uncertain material in a changed form during the current or next two eligible missions.
- **Requirements:** R6–R10; F2–F4; AE2, AE5.
- **Dependencies:** U1, U2.
- **Files:** `src/lib/scheduler.ts`, `src/lib/scheduler.test.ts`, `src/lib/progress.ts`, `src/data/campaign.ts`.
- **Approach:**
  1. Record answer outcome, independent support use, activity type, and a due-window obligation for any item needing review.
  2. Define eligible missions as the active normal mission and the next two available normal missions; checkpoints, capstone, replay, and incomplete sessions do not consume the due window.
  3. Reserve 8–10 authored core questions and up to two review slots per normal mission. Present the core first, then fit due reviews without exceeding twelve questions; when no slot remains, carry the obligation to the next eligible mission.
  4. Choose a review variant that changes at least one of wording/context/activity/option order.
  5. Expire or reschedule obligations only after a fresh response is recorded; record repeated weakness as a recommendation rather than an unbounded immediate loop.
  6. Produce checkpoint and capstone summaries from the same evidence store rather than a separate score-only branch.
- **Patterns to follow:** Keep scheduling deterministic and side-effect free like existing progress helpers so it can be exercised without React.
- **Test scenarios:**
  - Covers AE2. A missed listening item returns before the third eligible mission in a changed activity, context, or option order.
  - A hinted item creates a review obligation even when the final answer is correct.
  - An independent correct response records new evidence without duplicating an activity record.
  - Unrelated future missions do not consume an obligation that is not yet eligible.
  - An answer-position-only repeat is rejected when a different variant is available.
  - A weak item on the first or final core question uses a current review slot only when capacity remains, otherwise appears within the following two eligible normal missions.
  - Checkpoints, capstone, replay, and a re-entered incomplete session do not advance an obligation's due-window counter.
  - Checkpoint and capstone summaries list strengths and practice targets without an advancement gate.
- **Verification:** Scheduler tests cover current-mission insertion, next-two-mission timing, variant selection, exhaustion, and repeated weak outcomes.

### U4. Rebuild the learning flow around mission sessions and readiness summaries

- **Goal:** Replace the fixed lesson/drill/replay/result path with a mission-aware flow, chapter map, non-gating checkpoints, capstone results, and clear Level 2/3 previews.
- **Requirements:** R1, R3–R11, R19; F1–F4, F6; AE1, AE3–AE6, AE10.
- **Dependencies:** U1–U3.
- **Files:** `src/App.tsx`, `src/components/QuestMap.tsx`, `src/components/Lesson.tsx`, `src/components/Drill.tsx`, `src/components/Replay.tsx`, `src/components/Results.tsx`, `src/components/Capstone.tsx`, `src/components/CampaignFlow.test.tsx`, `src/components/QuestMap.test.tsx`, `src/components/Results.test.tsx`, `src/components/Drill.test.tsx`.
- **Approach:**
  1. Drive screens from a selected persisted mission session instead of deriving three checkpoint phrases from a scene.
  2. Render prologue, chapters, mission roles, download status, and planned later levels in a campaign map that uses progress availability rather than scene numbering.
  3. Give every question a clean selection/reset lifecycle, an explicit submit/continue behavior, and learner-visible hint and not-sure actions that emit one evidence outcome before navigation.
  4. Discard unconfirmed choices on Back or reload; resume confirmed questions from the stored session without duplicating evidence or leaking feedback state.
  5. Make a checkpoint available only after its chapter's normal missions finish, then show strengths and suggested replay while always exposing the next available mission after a checkpoint attempt.
  6. Mark capstone completion and preserve its suggestions without turning it into a pass/fail lock.
- **Patterns to follow:** Keep the current focus-management effect in `src/App.tsx` and the accessible button/`aria-live` feedback pattern in `src/components/Drill.tsx`.
- **Test scenarios:**
  - A returning v1 learner sees the completed Starter Quest and can start the first new chapter.
  - A mission presents 8–12 questions with a fresh selectable state for each question.
  - Correct selections remain marked correct after confirmation, and no prior selection is carried into the next question.
  - Correct-but-hinted and uncertain outcomes each create one persisted review obligation and return later in a changed form.
  - Choice and assembly questions reset after Back, retry, variant reuse, and rapid Continue without carrying selected, disabled, feedback, or submit state forward.
  - Exit after a confirmed answer resumes the same session at the correct next question; exit before confirmation drops only the pending selection.
  - Covers AE5. A low checkpoint result presents practice recommendations and a continue action.
  - Covers AE6. The capstone accepts unfamiliar variants and produces a skill-area readiness summary rather than pass/fail copy.
  - Covers AE10. Later-level previews are visible but cannot be started as earned locked content.
- **Verification:** The full Testing Library flow covers prologue continuation, adaptive return, checkpoint continuation, capstone summary, and replay entry.

### U5. Add native-audio resolution with an honest fallback state

- **Goal:** Make each language item resolve a reviewed recorded asset when available, while keeping browser speech explicitly non-certifying during development.
- **Requirements:** R12–R13; AE9.
- **Dependencies:** U1.
- **Files:** `src/lib/audio.ts`, `src/lib/audio.test.ts`, `src/components/AudioButton.tsx`, `src/components/AudioButton.test.tsx`, `src/data/audio.ts`, `public/audio/.gitkeep`.
- **Approach:**
  1. Define item-level audio metadata with locale, review status, recording URL, and optional material regional note.
  2. Prefer a recorded asset, expose loading/playing/error outcomes only after the media promise resolves, and permit speech synthesis only through a development fallback flag.
  3. Pass audio IDs rather than raw phrase text through lessons, drills, replay, and capstone screens.
  4. Clean up the active media source when tracks change and keep missing or unreviewed assets visible to maintainers without presenting them as native-listening evidence to learners.
- **Patterns to follow:** Extend `speakSpanish` only behind a source resolver; retain its feature detection and cleanup before any fallback playback.
- **Test scenarios:**
  - Covers AE9. A reviewed recorded item plays its registered asset and exposes its regional note when present.
  - An unavailable recording does not claim listening readiness.
  - Development fallback calls browser speech only when explicitly allowed.
  - Repeated playback cleans up the earlier source before starting the new one, and an intentional aborted play does not show an error.
- **Verification:** Audio tests mock HTML media and speech synthesis to prove source precedence, error state, and fallback policy.

### U6. Implement opt-in chapter pack downloads and truthful offline status

- **Goal:** Let learners download, verify, resume, retry, remove, and inspect chapter packs without coupling cache state to progress.
- **Requirements:** R14–R15, R18; F5; AE7–AE8.
- **Dependencies:** U1, U2, U5.
- **Files:** `src/lib/downloads.ts`, `src/lib/downloads.test.ts`, `src/components/ChapterDownload.tsx`, `src/components/ChapterDownload.test.tsx`, `src/components/OfflineStatus.tsx`, `src/App.tsx`, `src/service-worker.ts`, `vite.config.ts`.
- **Approach:**
  1. Define each chapter-pack manifest from its lazily loaded lesson payload and reviewed audio URLs.
  2. Move the PWA configuration to an injected service worker that keeps app-shell precaching separate from named chapter media caches and supports CacheFirst range requests from complete cached media.
  3. Stage each manifest revision under a scoped job namespace, cache only successful readable full responses, and verify all declared URLs before promoting its ready metadata.
  4. Rehydrate partial or failed downloads into resume/retry actions; treat stale in-flight work as interrupted and requeue only missing or invalid assets.
  5. Model pack state as not-downloaded, downloading, resumable, failed, complete, and removing. Use a generation token so explicit removal wins over a concurrent download, then remove and verify absence of only that chapter revision namespace.
  6. Keep online mission availability independent from every pack state, then replace shell-cache copy with app readiness plus selected chapter readiness so status text never promises unverified voice access.
- **Patterns to follow:** Keep Cache Storage feature detection and recoverable error behavior from `src/components/OfflineStatus.tsx`, but make the download coordinator the readiness authority.
- **Test scenarios:**
  - Covers AE7. A failed asset leaves a chapter partial, records recoverable state, and offers retry without ready copy.
  - A successful pack verifies every manifest URL and revision before exposing offline-ready state, including a range request to cached media.
  - A resumed pack skips already verified assets and completes remaining entries after an interrupted app session.
  - Covers AE8. Removing a pack clears only its cache namespace and leaves progress unchanged.
  - Unsupported Cache Storage, one evicted asset, an unreadable response, or a range fragment alone yield a non-ready state with no false promise.
  - Removal during a resolving download leaves no ready metadata or scoped cache entries from the removed generation.
  - An undownloaded chapter stays playable online, while a complete metadata record with one missing cache entry becomes partial on reload.
- **Verification:** Mock Cache Storage tests cover complete, partial, failed, retry, resume, and removal states; component tests cover the learner-facing labels and actions.

### U7. Update presentation styles, accessibility semantics, and release-facing documentation

- **Goal:** Present a readable long-form campaign within the existing 8-bit visual language while documenting the audio and validation gates for a public release.
- **Requirements:** R1–R3, R10–R15, R19; AE5, AE7, AE9–AE10.
- **Dependencies:** U4–U6.
- **Files:** `src/index.css`, `README.md`, `src/components/QuestMap.tsx`, `src/components/Results.tsx`, `src/components/OfflineStatus.tsx`.
- **Approach:**
  1. Add responsive map, mission, summary, and pack-status layouts that prevent persistent utility UI from obscuring campaign controls or copy.
  2. Preserve focus order, disabled-state meaning, concise screen-reader labels, and live feedback for answer, download, and readiness changes.
  3. Document reviewed recording inventory and representative-beginner delayed-recall validation as release requirements rather than capabilities the fallback has fulfilled.
- **Patterns to follow:** Retain the current mobile phone frame and button-first interaction language; use `role="status"` only for transient status updates.
- **Test scenarios:**
  - The bottom utility status cannot cover the final campaign action on a narrow viewport.
  - Mission, checkpoint, capstone, and download screens expose named headings and usable keyboard actions.
  - Documentation distinguishes implemented fallback behavior from public-release audio and validation requirements.
- **Verification:** Browser smoke coverage checks small-viewport navigation, keyboard traversal, map-to-capstone flow, and download-state visibility.

---

## Verification Contract

| Gate | Scope | Completion signal |
| --- | --- | --- |
| Type and production build | All units | `npm run build` completes without TypeScript or Vite errors. |
| Unit and component suite | U1–U7 | `npm test` covers catalog validation, v1 migration, scheduler obligations, question state reset, audio resolution, and cache states. |
| Returning-learner integration | U2–U4 | A seeded v1 learner continues from Starter Quest without lost completion or mastery history. |
| Browser QA | U4, U6–U7 | Desktop and narrow viewport flows can select every answer, hint or mark uncertainty, submit, resume/retry, download/retry/remove a chapter, and reach capstone results without obscured controls. |
| Offline media smoke | U5–U6 | A browser test downloads and verifies a chapter, disables network, opens a lesson, starts its recorded audio including a range request, then removes the pack and observes non-ready copy. |
| Content integrity | U1, U5 | Catalog checks reject missing translations, duplicate IDs, invalid question variants, and reviewed-audio entries without a recording asset. |
| Release validation | U1, U5, U7 | A fluent reviewer approves all exposed Spanish/English/audio; representative beginners complete a delayed-recall comprehension and reuse study before public-release claims are made. |

---

## Definition of Done

- Starter Quest remains intact as the Level 1 prologue, and five chapter paths plus the capstone are playable from the campaign map.
- Every normal mission delivers 8–12 authored, varied questions; review obligations return weak, hinted, or uncertain material within the stated window in a changed form.
- Each confirmed question emits one evidence record. Back, reload, retry, and rapid Continue cannot duplicate evidence or leak selection, feedback, or disabled state into the next question.
- Existing v1 local progress migrates deterministically with completion, position, and mastery evidence preserved.
- Checkpoints and capstone show strengths and recommended replay without gating the next available work.
- Audio resolves through item metadata; browser speech is visibly a development fallback, and the release gate remains unmet until reviewed recordings are supplied.
- Chapter downloads report only verified cache manifests as offline ready, can resume/retry/remove, and never alter learning progress.
- Level 2 and Level 3 remain planned previews only.
- `npm test` and `npm run build` pass, browser QA covers the primary learner paths, and no abandoned experimental code remains in the diff.
