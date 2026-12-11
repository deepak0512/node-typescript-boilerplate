# STLC Test Plan — TodoMVC Demo (Playwright)

## Target
- **Application under test:** https://demo.playwright.dev/todomvc (TodoMVC reference app, as served by Playwright's own docs site)
- **Scope:** End-to-end item lifecycle — add, complete/un-complete, edit, delete, filter (All/Active/Completed), clear completed, and persistence across a reload.

## In scope
- Adding one or more todos, including the empty/whitespace-only negative case
- Item counter text and its singular/plural wording
- Completing, un-completing, and bulk toggle-all
- Editing a todo (commit via Enter, cancel via Escape, commit-empty deletes it)
- Deleting a single todo
- Filtering by All / Active / Completed and "Clear completed"
- State persisting across a page reload (localStorage)
- Empty-list UI state (no footer/toggle-all when there are no todos)

## Out of scope
- Cross-browser matrix (only Chromium is run; the app itself is framework-agnostic across TodoMVC implementations, this plan targets the one instance above)
- Accessibility audit beyond the ARIA labels the app already exposes
- Performance/load testing
- Any backend, since the app persists only to the browser's `localStorage`

## Test strategy
| Type | Approach |
|---|---|
| Functional | Playwright TypeScript specs, one `test()` per behaviour, Page Object Model in `e2e/pages/TodoPage.ts` |
| UI | Web-first assertions on visibility/class/text (`toBeVisible`, `toHaveClass`, `toHaveText`, `toHaveCount`) — never a `waitForTimeout` |
| Negative | Empty/whitespace input, committing an empty edit |
| Boundary | Singular vs. plural item-count wording, empty-list UI state |

## Entry criteria
- `e2e/` Playwright project installs and typechecks cleanly (`npm install`, `npx tsc --noEmit`)
- The target URL is reachable from the execution environment

## Exit criteria
- Every Test ID in `Test_Cases.md` has a corresponding automated spec
- The suite is executed and `Test_Execution_Summary.md` reflects the actual run (not a prediction)
- No flaky selector relies on `waitForTimeout`; filtering assertions use `toHaveCount`/`toHaveText` so Playwright's auto-retry absorbs the app's async hash-route re-render

## Risks and mitigations
| Risk | Mitigation |
|---|---|
| `baseURL` carries a path (`/todomvc`); a bare `goto('/')` resolves against the origin, not that path, and silently lands on a GitHub Pages 404 | `baseURL` is the origin only; `TodoPage.goto()` navigates to the explicit `/todomvc/` path. Caught during framework setup by inspecting a failing test's `error-context.md` page snapshot, not by assuming a flaky environment |
| Filtering appears to use CSS hiding but actually removes/re-adds DOM nodes asynchronously | Assert with `toHaveCount`/`toHaveText` (auto-retrying), not a one-shot `.count()` |
| Demo app content/markup could change upstream | Locators prefer stable `data-testid`/`aria-label`/`role` attributes already present in the app's markup over CSS classes |
