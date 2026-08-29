# Notes

## Static Code Analysis

1. Prettier — Enforces a universal formatting style so formatting does not differ across developers’ IDEs.
2. ESLint — Lints (and can auto-fix) JS/TS so quality issues are caught before code is merged.
3. CommitLint — Enforces Conventional Commits (`type(scope?): subject`) so commit type can drive automated version bumps.
4. Husky — Runs static analysis locally via Git hooks (pre-commit) as soon as you commit, before the branch is pushed.

## Deployment Strategies

1. Canary Deployment — Roll out to a small user slice first, then expand if metrics stay healthy.
2. Rolling Deployment — Replace instances/batches gradually so the old version is never fully down at once.
3. Blue Green Deployment — Keep two complete environments; switch traffic to the new one, and switch back to roll back.

## Continuous Integration

1. CI-I — On a PR against develop, preprod/staging, or main/master: lint, tests, and coverage so nothing broken is merged.
2. CI-II — After install-and-test, run iOS and Android builds while the PR is reviewed so native builds stay green.

## Semantic Version

`v<Major>.<Minor>.<Patch>-<Pre-ReleaseID>.<Iteration>`
<img width="597" height="340" alt="Screenshot 2026-08-29 at 12 05 58 PM" src="https://github.com/user-attachments/assets/1b1e7430-7a02-4fde-8653-27ec78ef95af" />
