# English Companion — local prototype

Run with Node.js 20 or newer:

```sh
cd /home/bss/Desktop/eng/english-companion
npm run dev
```

Open http://localhost:3000. Server binds to loopback only. No dependencies or API keys required.

Includes 20 conversation prompts, scripted follow-ups, browser speech recognition and speech synthesis when supported, editable transcripts, hints, settings, and local browser history. Speech recognition may use the browser vendor's online service. No audio recordings are stored by this app.

Offline correction now checks a limited set of common English grammar patterns after each submitted turn. It shows the original, a suggested correction, Vietnamese explanations, playback and a separate retry flow. Suggestions and retries are saved with the conversation; progress includes suggestions for review. A no-match result does not certify correctness. Review recognized text before submitting; pronunciation is not assessed.

Run correction checks with `node --test corrections.test.mjs`.

The home page now targets IELTS 6.5 overall as a learning goal, with dedicated Speaking, Listening, Reading and Writing sections. Suggested time allocation is 40% speaking, 40% listening and 20% reading/writing. Speaking reuses conversation practice and corrections. Listening offers two authored passages via browser speech synthesis, answer checking and optional transcripts. Reading offers two authored passages and questions. Writing saves drafts and completed submissions. Study attempts appear in Progress and can be cleared in Settings. These are foundation exercises, not official IELTS exams or band estimates; a full assessment and curriculum are not implemented.

This is a functional prototype, not the complete learning platform: no AI provider, general contextual grammar correction, pronunciation scoring, assessment or spaced repetition is connected yet. History is per browser and can be deleted in Settings. The existing `.openai/hosting.json` is unused by the local server.
