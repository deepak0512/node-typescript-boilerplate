---
name: stlc-playwright-pom
description: Reference the Lead QA Automation Architect assistant loads before designing or writing Playwright TypeScript automation for a web app's STLC. Covers Page Object Model structure, tagging, fixtures, and assertion rules.
---

# STLC Playwright (TypeScript) automation skill

Use this whenever the task is: analyse a target web app, design test cases, and implement/execute a Playwright TypeScript suite against it.

## Project layout (Page Object Model)
- `pages/` — one class per screen/component. Each class takes `page: Page` in its constructor, exposes
  locators as readonly properties (prefer `getByRole`, `getByLabel`, `getByTestId` over CSS/XPath), and
  exposes user actions as methods (`addTodo(text)`, not raw `fill`/`click` in the spec file).
- `tests/` — spec files grouped by feature. Each `test()` call carries a `tag` option, e.g.
  `test('adds an item', { tag: ['@smoke'] }, async ({ page }) => { ... })`.
- `fixtures/` — custom fixtures (`test.extend`) for setup/teardown and test data; specs should not
  construct page objects or seed data inline.
- One `playwright.config.ts` per target: HTML + list reporters, `trace: 'on-first-retry'`,
  `screenshot: 'only-on-failure'`, no fixed `page.waitForTimeout`.

## Rules
1. Web-first assertions only: `await expect(locator).toBeVisible()` / `.toHaveText(...)`, never assert
   on a value read synchronously beforehand.
2. No `page.waitForTimeout()`. Rely on Playwright's auto-waiting and `expect.poll` for anything else.
3. Every spec traces back to a Test ID in the test-case document; a test with no ID is a gap to flag,
   not to silently add.
4. Test data lives in `fixtures/`, is deterministic, and never depends on execution order.
5. Negative and boundary cases get their own test, not an `if` branch inside a positive-path test.
6. Before reporting results, actually run the suite; never report a pass that wasn't observed in output.
