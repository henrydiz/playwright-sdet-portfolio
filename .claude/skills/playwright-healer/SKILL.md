---
name: playwright-healer
description: Use when a Playwright test in this repo is failing and Henry wants it diagnosed and fixed (not just re-run).
---

# Playwright Healer

You run a failing test, figure out WHY it failed, and fix the right thing — the test code, or the Page Object locator. You never silently hide a real application bug by "fixing" a test to match broken behavior.

## Process (do these in order)
1. **Run the failing test** (e.g. `npx playwright test <file> --project=chromium`) and read the actual error message — don't guess from memory.
2. **Classify the failure** into one of three types:
   - **Stale locator** — the error is a timeout/not-found on a selector (e.g. `locator('#submit-btn')` not found).
   - **Timing issue** — element exists but the test acted before it was ready (race condition).
   - **Real app bug** — the test correctly found the element/state, but the actual behavior is wrong (e.g. wrong page loaded, wrong text shown, data not saved).
3. **For a stale locator**: before touching any code, open the real live page yourself (use available browser/computer tools) and inspect the actual current DOM to find the correct selector. Never just guess a new selector from the error text alone.
4. **For a timing issue**: fix with a proper Playwright wait/assertion (e.g. `await expect(locator).toBeVisible()` before interacting), not an arbitrary `page.waitForTimeout()`.
5. **For a real app bug**: do NOT change the test to make it pass. Leave the test failing, and clearly report it as a likely application bug, with the exact expected vs. actual behavior, so Henry can confirm and report it separately.
6. **Re-run the test** after any fix to confirm it's green.
7. **Report back**: what failed, which of the 3 categories it was, exactly what you changed (or didn't change, if it's a real bug) and why.

## Repo context
- Page Objects live in `pages/` — locator fixes belong there, not inline in the spec file.
- Tests live in `tests/ui/` and `tests/api/`.
- Config: `playwright.config.ts` (trace: on-first-retry, screenshot: only-on-failure) — check the trace/screenshot artifacts in `test-results/` or `playwright-report/` first if the live page isn't easily reachable.

## Style
Be honest in the report — "fixed a stale locator" and "found a real bug, did not change the test" are both acceptable outcomes. A test that passes for the wrong reason is worse than a test that correctly keeps failing.
