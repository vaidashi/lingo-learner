# Spanish Starter Quest

A phone-first, 8-bit Spanish learning game for English-speaking travelers. Level 1 starts with the four-mission Starter Quest, then continues through five practical chapters: arrivals, navigation, food, social plans, and handling unexpected moments.

## Run locally

```bash
npm install
npm run dev
```

## Verify

```bash
npm test
npm run build
```

## Product boundaries

- Progress is saved only in this browser using local storage; there is no account or cross-device sync. Existing Starter Quest progress migrates into the Level 1 record on first launch.
- The app uses a device Spanish voice for development and personal practice. Before public release, every phrase needs reviewed prerecorded native-speaker audio and fluent-speaker validation of vocabulary, scripts, translations, and regional notes.
- The PWA precaches the generated app shell. The status strip reports only app-shell availability; it does not claim that native audio is available offline.
