# CodeMie assets

| Demo step | Assistant (agents/) | Status |
|---|---|---|
| 1 Gaps | ba-assistant-deepak-jaiswal | exported |
| 2 Stories | sdlc-requirement-planner, jira-sprint-story-builder-agile-potl | exported |
| 3 Plan + PR | nodejs-sdlc-implementation-agent (plan mode) | exported |
| 4 Design | sdlc-design-assistant | new, not yet imported |
| 5 Code | nodejs-sdlc-implementation-agent | exported |
| 6 Review | nodejs-pr-security-reviewer | exported |
| 7 Test | qa-automation-orchestrator | exported |
| 8 Deploy | sdlc-deployment-assistant | new, not yet imported |
| 9 Docs | sdlc-documentation-assistant | new, not yet imported |

`workflows/sdlc-hitl-pipeline.yaml` chains them with a human approval gate after each step.

## To do in CodeMie (needs your login)
1. Create the 3 new assistants in project mm-learning-group-1 from the JSON in `agents/`; attach your Jira, Confluence and Git integrations.
2. Create the workflow from the YAML and map assistant slugs to IDs.
3. Run it against this repo and keep each gate's approval as evidence.
