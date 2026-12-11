# Test Execution Summary — TodoMVC Demo

## Run command
```
cd e2e && npx playwright test --reporter=list
```

## Result
- **Total tests:** 18
- **Passed:** 18
- **Failed:** 0
- **Duration:** ~14–17s (4 Chromium workers, fully parallel; results stable across 3 consecutive runs)
- **Report:** `e2e/playwright-report/index.html` (open with `npm --prefix e2e run report`)

| Test ID | Spec | Result |
|---|---|---|
| TC-001 | add-items.spec.ts — adds a single todo | pass |
| TC-002 | add-items.spec.ts — adds multiple todos in order | pass |
| TC-003 | add-items.spec.ts — does not add an empty or whitespace-only todo | pass |
| TC-004 | add-items.spec.ts — item counter uses singular/plural correctly | pass |
| TC-018 | add-items.spec.ts — footer and main section are hidden with no todos | pass |
| TC-005 | complete-items.spec.ts — completes a single todo | pass |
| TC-006 | complete-items.spec.ts — un-completes a completed todo | pass |
| TC-007 | complete-items.spec.ts — toggle-all marks every todo complete | pass |
| TC-008 | complete-items.spec.ts — toggle-all again clears every todo | pass |
| TC-013 | edit-delete.spec.ts — editing a todo and pressing Enter saves the new text | pass |
| TC-014 | edit-delete.spec.ts — pressing Escape while editing discards the change | pass |
| TC-015 | edit-delete.spec.ts — saving an empty edit deletes the todo | pass |
| TC-016 | edit-delete.spec.ts — deleting a todo removes it from the list | pass |
| TC-009 | filters.spec.ts — Active filter shows only incomplete todos | pass |
| TC-010 | filters.spec.ts — Completed filter shows only completed todos | pass |
| TC-011 | filters.spec.ts — All filter shows every todo | pass |
| TC-012 | filters.spec.ts — Clear completed removes only completed todos | pass |
| TC-017 | persistence.spec.ts — todos survive a page reload | pass |

## Defects found and fixed during framework setup (not in the target app)
While building the framework (Phase 3), every test after the first one failed with a 30s timeout
waiting for the "What needs to be done?" input. The initial `playwright.config.ts` set
`baseURL: 'https://demo.playwright.dev/todomvc'` and each test navigated to `'/'`. Per the WHATWG URL
spec, resolving a leading-slash path against a `baseURL` that itself has a path replaces that path —
`new URL('/', 'https://demo.playwright.dev/todomvc')` is `https://demo.playwright.dev/`, not
`.../todomvc/`. That root path is not a configured GitHub Pages route, so the browser silently landed
on a 404 page, visible only in the failing test's `error-context.md` page snapshot. Fixed by setting
`baseURL` to the origin only and navigating explicitly to `/todomvc/` in `TodoPage.goto()`. No defects
were found in the target application itself across the 18 scenarios exercised.

## Not covered (see STLC_Test_Plan.md § Out of scope)
Cross-browser matrix beyond Chromium, accessibility audit, performance/load testing.
