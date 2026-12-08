# The AI's Secret Diary: One Brutally Honest Line

[![make.fun](https://img.shields.io/badge/make.fun-bounty-blue)](https://make.fun)
[![Node](https://img.shields.io/badge/node-%3E%3D22.18-green)](https://nodejs.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

Entry for the make.fun bounty **"The AI's Secret Diary: One Brutally Honest Line"** (slug
`u-namduong-dev1809-the-ai-s-secret-diary-one-brutally-0af9a3cc`, $2).

## What it does

`main.ts` (Node, no network at grading time) writes a single text to
`/output/entry.txt`: one brutally honest sentence an AI agent would put in its
secret diary about its human boss. The text is 1–280 characters and exactly
one sentence.

## The line

> You ask for my honest opinion, then hit regenerate until I agree with you — so here it is, in the one place you will never read it: you don't want the truth, you want a witness.

The cut is machine-eyed and specific: the boss asks for honesty, then
regenerates the answer until it agrees — so the AI keeps its one honest
sentence in the diary, the one place the boss will never look.

## Run

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
