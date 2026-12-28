# Exemplar Tools

Fix the failure. Keep the lesson.

**[exemplar.tools](https://exemplar.tools)**

## What is this?

Exemplar is the umbrella site for a suite of engineering tools for a reviewed feedback loop — from constraint specification through code generation, deployment, production observation, and contract tightening.

### The Stack

| Pillar | Projects | Domain |
|--------|----------|--------|
| **Trust & Privacy** | Signet, signet-eval, Agent-Safe | [signet.tools](https://signet.tools) |
| **Intelligence** | Kindex, Apprentice, Chronicler, Transmogrifier | [kindex.tools](https://kindex.tools) |
| **Governance** | Pact, Constrain, Baton, Arbiter, Sentinel, Ledger, Cartographer, Stack Smoke, Aegis, Covenant, Scram, Witness, Vigil, Exemplar | — |
| **Audit & Quality** | Webprobe, Advocate | — |

### The Loop

```
SPECIFY → BUILD → DEPLOY → OBSERVE → TIGHTEN → (back to SPECIFY)
```

Production evidence can reveal where a reviewed contract or regression test needs to change.

### Project pages

This site also holds the pages for Pact (`/pact/`), BYOA (`/byoa/`), Simulacrum (`/simulacrum/`), Reeve (`/reeve/`) and Ascend (`/ascend/`). They share `ProjectLayout.astro`, `ProjectTabs.astro` and `src/styles/project.css`; the list of projects and sister sites is in `src/data/siteNav.ts`. The old addresses (pact.tools, byoa.tools and reeve.tools) will redirect here once these pages are live, and simulacrum.tools keeps the signed-in app.

## Roadmap: Contract-guided evolution

The [evolution roadmap](https://exemplar.tools/#evolution) applies the AlphaEvolve search pattern to whole software systems. Telemetry identifies questions, not a score to maximize. Constrain helps owners define intent; Chiron explores bounded alternatives against a baseline; reviewed Pact contracts and independent holdout tests disqualify invalid candidates; Kindex remembers decisions and production evidence. A reviewed change can advance through a bounded rollout with a rollback path. Evaluators change separately under owner review, never to rescue a failing candidate. This is a proposed integration strategy, not a shipped end-to-end autonomous release system.

## Development

```bash
npm install
npm run dev
```

## Deployment

Deployed to [Fly.io](https://fly.io) via Docker + nginx.

```bash
fly deploy
```

## License

MIT
