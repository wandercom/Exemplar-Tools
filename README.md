# Exemplar Tools

The engineering stack that governs itself.

**[exemplar.tools](https://exemplar.tools)**

## What is this?

Exemplar is the umbrella site for a 23-tool open-source engineering stack that forms a closed governance loop — from constraint specification through code generation, deployment, production observation, and contract tightening.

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
