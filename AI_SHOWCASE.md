# AI-Powered Workflow Story: an AI agent, a JetBrains IDE, and one booth game

Sky Combine was built almost entirely by an AI software engineer (Devin, by Cognition AI), and its final polish pass was done inside **WebStorm 2026.3** — with the AI driving the IDE the way a human developer would: opening the project, reading inlay hints, editing in the editor, running tests in the integrated terminal, committing the result.

This file is the write-up for the *Best AI-Powered Workflow Story* bonus prize.

## The workflow

1. **Generation before polish.** The first pass of the game — five drills, scoring engine, leaderboard, service worker — was generated as TypeScript/Vite source with unit tests guarding the scoring math. AI generation is fast, but it has a known failure mode: code that *works* yet carries small dishonesties a compiler won't catch — a `@ts-expect-error` suppression here, an outdated dependency there.

2. **The IDE pass as the quality gate.** The final pass deliberately moved the work into WebStorm, because a JetBrains IDE is the cheapest way to make an AI-written codebase face the same scrutiny a senior human reviewer would apply:
   - WebStorm's **TypeScript service and inlay hints** immediately surfaced that `vite.config.ts` imported `node:fs` behind a `@ts-expect-error` — a suppression the AI had written because no node types were installed. The fix was the honest one: add `@types/node`, delete the suppression.
   - **Dependency analysis** flagged the test toolchain: vitest 3 pulled in a `tinypool` version with two critical advisories. Upgrading to vitest 5 inside the IDE and re-running the suite in the integrated terminal brought `npm audit` to zero — 15 of 15 tests still passing.
   - The `.idea/` project configuration is committed to this repository, as the hackathon rules suggest, so any judge can open the project in WebStorm and see it exactly as it was developed.

3. **Verification stayed human-independent.** Every claim in the submission is backed by something checkable: the unit tests in CI, the live offline-capable deployment, the commit history, and the demo video.

## What the AI workflow actually gained from the JetBrains tool

The honest answer: **a second opinion with teeth**. An AI generator and an AI reviewer share the same blind spots; a static-analysis engine with twenty years of TypeScript knowledge does not. WebStorm caught or motivated every fix in the final commit — the sort of fixes (type honesty, dependency hygiene) that separate a demo from a maintainable project. The IDE also made the AI's work *inspectable*: judges don't have to take the video's word for anything, they can open the project and the tooling speaks for itself.

## Reflection

The pairing that worked: AI for breadth (five drills, procedural audio, adaptive rendering, offline caching — far more surface area than a solo hacker usually attempts), JetBrains IDE for depth (type strictness, inspection-driven fixes, dependency hygiene). Neither alone would have produced this in the time available. The AI never touched a workaround it couldn't justify to the compiler afterward — and that discipline came from doing the final pass where the compiler's opinion is always on screen.

*Tools used: WebStorm 2026.3 (JetBrains), Vite 6, TypeScript 5, Three.js, Vitest 5. All code, art, sound and copy in this repository are original.*
