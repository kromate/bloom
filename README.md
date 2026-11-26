# Bloom

Short daily lessons for African languages, starting with the languages of Nigeria: Yorùbá, Igbo, Hausa and Ibibio, plus Swahili and everyday English.

**Try it:** https://bloom.goalmatic.io

Each lesson takes a few minutes. You hear every word, say it out loud and compare, spell it with a tone-mark keyboard, and finish each week with a conversation. Streaks forgive a missed day. Right answers, combos and finished lessons have their own sounds, built from marimba, thumb piano and talking drum tones.

## Run it locally

You need Node 22.12 or newer.

```sh
npm install
npm run dev
```

Locally the app runs in example mode: it keeps your progress in memory and needs no account. Sign-in, saved progress and AI features only work in the hosted app.

```sh
npm run build          # type-check and build
npm run check:source   # the source checks the release uses
```

## Where things live

| Path | What it holds |
|---|---|
| `src/tracks/` | The language courses: words, sentences, exercises and audio manifests for each week |
| `src/tracks/engine/` | Lesson flow, scoring, combos and clip playback |
| `src/sound/` | Sound effects, made in the browser with Web Audio, with no audio files |
| `src/components/track/` | Lesson screens and the six exercise types |
| `src/pages/` | App pages, such as today's plan, the lesson player, your account and sign-in |
| `index.html` | The landing page, plain HTML so it shows before any JavaScript loads |
| `public/audio/` | Word and sentence clips, one file per week |
| `docs/` | Brand rules, the language curriculum plan and the source review behind it |

## A note on the lessons

The voices are AI-generated (Google Gemini TTS and Chirp 3 HD). Lessons are labelled until a native speaker has checked them. If you speak one of these languages and spot a mistake, please open an issue with the word, what it should be and the lesson it appears in. Corrections from native speakers are the most useful contribution this project can get.

## Licence

The code and lesson content are under the [MIT licence](LICENSE). The fonts in `public/brand/` keep their own SIL Open Font Licence (see the `*-OFL.txt` files next to them). The Bloom name, logo and Pip character identify this app; if you publish a fork, please give it its own name and look.
