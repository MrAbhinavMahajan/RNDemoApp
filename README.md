# Notes

## Static Code Analysis

1. Prettier — Enforces a universal formatting style so formatting does not differ across developers’ IDEs.
2. ESLint — Lints JS/TS so quality issues are caught before code is merged (`yarn lint`, or `yarn lint:fix` to apply fixes).
3. CommitLint — Enforces Conventional Commits (`type(scope?): subject`) so commit type can drive automated version bumps.
4. Husky — Runs static analysis locally via Git hooks (pre-commit) as soon as you commit, before the branch is pushed.

EditorConfig (`.editorconfig`) keeps line endings and indentation consistent in the IDE.

```bash
yarn lint
yarn typecheck
yarn test
yarn test:coverage
```

## Deployment Strategies

These need store tracks / extra environments. They are documented only — not implemented (no store access).

1. Canary Deployment — Roll out to a small user slice first, then expand if metrics stay healthy.
2. Rolling Deployment — Replace instances/batches gradually so the old version is never fully down at once.
3. Blue Green Deployment — Keep two complete environments; switch traffic to the new one, and switch back to roll back.

## Continuous Integration

Pipeline design follows [CI/CD pipeline for React Native apps](https://medium.com/@paramsingh_66174/ci-cd-pipeline-for-react-native-apps-98246237e29d).

Workflow: [`.github/workflows/pr.yml`](.github/workflows/pr.yml)

Triggers on pull requests against `main`, `develop`, or `preprod`.

1. **CI-I (`install-and-test`)** — On a PR: `yarn ci`, lint, typecheck, Jest with coverage. A coverage comment is posted on the PR so nothing broken is merged.
2. **CI-II (`android-build` / `ios-build`)** — After install-and-test:
   - Android compiles a release APK and AAB (`arm64-v8a` only on PRs) and uploads them as the `android-pr` artifact.
   - iOS is a placeholder ([`.github/workflows/ios-build.yml`](.github/workflows/ios-build.yml)). It succeeds without building; enable the commented steps and switch the runner to `macos-latest` when Apple signing certs exist.

Download Android artifacts from the Actions run. The APK is debug-keystore signed (see `android/app/build.gradle`) so it can be sideloaded; it is not Play-signed.

**Not in this pipeline:** App Center, Play Store, App Store, and TestFlight.

## Semantic Version

`v<Major>.<Minor>.<Patch>-<Pre-ReleaseID>.<Iteration>`

<img width="597" height="340" alt="Screenshot 2026-08-29 at 12 05 58 PM" src="https://github.com/user-attachments/assets/1b1e7430-7a02-4fde-8653-27ec78ef95af" />

Workflow: [`.github/workflows/cd.yml`](.github/workflows/cd.yml)

Triggers on push to `main`, `develop`, or `preprod`.

- `main` → `v<Major>.<Minor>.<Patch>`
- `develop` → prerelease with preid `dev`
- `preprod` → prerelease with preid `preprod`

Bump type on `main` comes from Conventional Commits (messages since the last version tag):

- `feat` → minor
- `BREAKING CHANGE` / `major` → major
- anything else → patch

`bump-policy: last-commit` is intentional: the workflow still bumps when older version commits exist on the branch (common after CD). Using `all` would skip the bump whenever any prior bump commit appears in the examined history. Severity still uses the commit messages since the last tag (the action is not run with `check-last-commit-only`).

On each qualifying push the workflow:

1. Installs JS deps (`yarn ci`) so native tooling can resolve `react-native`.
2. Bumps `package.json` from commit messages.
3. Syncs Android `versionName` / `versionCode` and iOS versions with the pinned `react-native-version` package. (The Xcode “Bundle React Native code and images” shell script avoids nested `\"` escapes so `pbxproj-dom` can parse the project on CI.)
4. Commits with `[skip ci]`, tags `v*`, and creates a **GitHub Release**.
5. Builds the full-ABI Android release APK + AAB and attaches them to that release (`android-release` artifact as well).
6. Runs the iOS placeholder workflow (`publish: true`). No IPA is produced until signing is configured.

This is platform deployment: installable Android binaries on GitHub. It does **not** upload to App Center, Google Play, App Store, or TestFlight.

If `main` has branch protection that blocks the version-bump commit, allow GitHub Actions to push to that branch (or replace `GITHUB_TOKEN` with a PAT that can).
