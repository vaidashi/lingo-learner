# Spanish Starter Quest

A phone-first, 8-bit Spanish learning game for English-speaking travelers.
The first campaign contains four practical scenes—greetings, café, directions, and shopping—with roughly 50 core words and 20 reusable phrases.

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

- Progress is saved only in this browser using local storage; there is no account or cross-device sync.
- The app uses the browser's Spanish text-to-speech voice for immediate replay. Before public release, every phrase needs reviewed prerecorded native-speaker audio and fluent-speaker validation of vocabulary, scripts, translations, and regional notes.
- The PWA precaches the generated app shell. The offline label remains partial until the browser exposes a usable cache; it intentionally never promises that cleared browser data can be recovered.
