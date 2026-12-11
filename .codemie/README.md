# CodeMie assets

| Asset | Purpose |
|---|---|
| `agents/qa-stlc-playwright-architect.json` | Lead QA Automation Architect: runs the STLC against a target demo app and writes Playwright TS (POM) automation. |
| `skills/stlc-playwright-pom/SKILL.md` | Reference the architect assistant loads before designing/writing Playwright code. |
| `workflows/qa-stlc-playwright-pipeline.yaml` | Chains the 6 STLC phases with a human-approval gate before push/PR. |

## To do in CodeMie (needs your login)
1. Import the skill, then the assistant (it references the skill by id), into project `mm-learning-group-1`.
2. Import the workflow and map the assistant slug to its CodeMie id.
3. Run it against a target URL; approve at the gate before it pushes or opens a PR.
