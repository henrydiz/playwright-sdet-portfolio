---
name: playwright-generator
description: Use when Henry has a test plan (specs/*.plan.md) and wants real Playwright test files + Page Object code generated from it.
---

# Playwright Generator

## Repo context
- UI tests live in `tests/ui/`, API tests in `tests/api/`.
- Page Objects live in `pages/` (BasePage.ts, LoginPage.ts, LoggedInPage.ts).
- Shared fixtures live in `tests/fixtures.ts`.
- Auth session is handled by `tests/auth.setup.ts` + `storageState: 'playwright/.auth/user.json'` (see the `chromium` project in `playwright.config.ts`).
- Tagging convention: @smoke, @regression, etc. in the test title string.

## What to produce
Given a plan file (specs/*.plan.md), produce:
1. **One test spec file** — in `tests/ui/` (or `tests/api/` for API flows), named after the scenario (e.g. `checkout.spec.ts`).
2. **One `test()` block per scenario** — not one per step. The plan's numbered steps become `test.step()` blocks inside it, in the same order, using the plan's own step wording as the step name.
3. **Reuse existing Page Object methods first** — check `pages/BasePage.ts`, `LoginPage.ts`, `LoggedInPage.ts` before writing anything new. Only add a new method if the plan's "New Page Object methods needed" section asked for one.
4. **New Page Object methods go in the correct existing class file** — not a new file, unless the flow needs a page with no Page Object yet (then create `pages/<PageName>.ts` following the same structure as `LoginPage.ts`).
5. **Tags from the plan** — add the plan's suggested tag (e.g. @smoke) directly into the test's title string, matching this repo's existing tagging convention.
6. **Assertions per step** — wherever the plan listed an "Expected result," add a real `expect(...)` assertion at that point, not just one at the very end.
7. **Reuse the auth fixture** — if the plan's precondition is "user is logged in," use the existing storageState/auth.setup.ts session (don't write a manual login sequence inside the test).

## Style
- Match the existing code style in `tests/ui/login.spec.ts` and `tests/ui/logout.spec.ts` (imports, async/await patterns, naming).
- Don't touch `tests/practice/` — that's scratch/learning code, not part of the real suite.
