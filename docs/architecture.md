# Architecture

```
Browser ── http://localhost:4000 ──> app (Node.js, SQLite) ──> lab agent (container without internet)
   └────── http://localhost:4001 ──> shoplab <───────────────── learner commands and tests
```

| Folder | What it does |
|---|---|
| `server/` | HTTP server without external packages. `labs.mjs` checks labs, `board.mjs` is the simulated team, `ops.mjs` the DevOps room, `growth.mjs` career paths, skills, exam, talks and badges, `plan.mjs` the study plans, `grade.mjs` the fixed grading, `mentor.mjs` the optional AI. |
| `web/` | React interface, built with Vite |
| `content/` | Lessons, labs, questions, plans. Only text files. |
| `shoplab/` | The practice shop. `bugs.json` lists the planted bugs. |
| `lab/` | The lab container: `agent.mjs` runs commands, `tools/minici` is the CI runner, `sim/phone_sim.py` is the simulated Appium phone. |
| `compose.yaml` | The complete stack. `ai-8gb.yaml` to `ai-32gb.yaml` add a model from `stack/`, `ai-own.yaml` uses your own Ollama, `gpu.yaml` adds an NVIDIA card. |
| `qa` | A helper command for Ubuntu and WSL. It is optional. |

## Decisions
- **Fixed grading.** AI never decides if a lab is passed, because small models make mistakes.
- **Tests are tested.** For code labs the server runs the learner's test on a healthy shop and again with a planted bug. The second run must fail.
- **One shop copy for each learner and environment.** The address is `/s/<name>/`. The names contain a secret part, so learners do not find each other's copies.
- **Two lab images.** `core` is small. `full` adds browsers and Java.
- **Only one heavy run at a time**, so that a laptop with 8 GB stays usable.

## Security
- Ports are open only on `127.0.0.1`.
- Learner code runs in the container `lab`, as its own Linux user with its own private folder. The container has no internet, a memory limit and a process limit.
- The app has no access to Docker.
- Passwords are stored with scrypt. Session tokens are stored as hashes. API keys are encrypted with the secret of the app.
- The service `keys` makes three random secrets at the first start and keeps them in Docker volumes. The lab container gets only its own token, and only its administrator can read it. Values in `.env` (older installations) are used first.
- The lab container is a good protection against mistakes. It is **not** strong enough to run code of strangers from the internet side by side. For that, give each learner a separate container.

## Plugins
`QA_PLUGINS` is an environment variable of the app: a list of module files with commas. `compose.yaml` does not set it. Add it in your own `compose.override.yaml`, together with a volume or an image that contains the files. Each one exports a default function and gets `{ cfg, db, store, hooks, route, ... }`. It can add routes, replace `hooks.resolveLab(user)` (which lab container a learner uses), and `hooks.canUse(user, req)` (may this learner use the app).

## Tests
```bash
node tests/verify-labs.mjs        # every lab: starting files fail, the solution passes
node tests/matching.mjs           # bug reports in beginner words
node tests/growth.mjs             # career paths, skills, exam, talks, challenges, badges
node tests/flows.mjs              # accounts, security, tickets, DevOps room, plans (about 4 minutes)
node tests/checks.mjs             # wrong answers are refused, unusual right answers are accepted
node tests/restart.mjs            # planted bugs survive a restart of ShopLab
```
Both need a running app. They create test accounts. Remove them with `./qa remove` on a test computer.
