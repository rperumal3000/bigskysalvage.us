# Repository agent instructions

# Multi-account development coordination (LOCKED — owner directive)

This mandatory owner-locked protocol applies to **all current and future MySafari-owned repositories, websites (including all existing websites), applications, PilotCore and every current or future Pilot product**, regardless of which human, AI agent, account, branch or development session performs the work. Third-party repositories and training forks are excluded unless explicitly authorized by the owner. Every new owned repository or website must inherit this root `AGENTS.md` protocol at creation, before implementation. GitHub is the shared source of truth.
Conversation history and local working copies alone are not authoritative.

## Before every start or resumption (including after a usage/time limit)

1. Fetch the latest main and the branch you will work on. Do not read open, draft or recently closed PRs unless
   the owner says so for that task (owner, 2026-12-28: "stop reading the open PRs unless I say so. you can read
   the respective changelogs of the product to touch. not all changelogs."). This replaces the earlier rule to
   read every open PR and every PR closed in the last six hours.
2. Read only the changelog of the product or website you are about to change, not every changelog. For this
   repository that is the root `CHANGELOG.md`. For PilotCore, use `docs/changelog/<product>.md` for the product you touch
   (`docs/changelog/pilotcore.md` only when the change is to PilotCore itself). For repositories without a
   changelog, create root `CHANGELOG.md`.
3. From that changelog, identify completed, in-progress and paused work on the same product. Reuse existing work
   instead of duplicating it, and never overwrite another account's work or blindly resume from stale
   conversation state. Do one task at a time, in the order given, not in parallel (owner, 2026-12-28).
4. Before implementation, publish a timestamped **STARTED** (or **RESUMED**) entry in that changelog
   (owner, 2026-12-24 and 2026-12-26: write to the changelog with a timestamp before starting and after
   completing, so another account can continue). Include product, account/agent/session identifier (non-secret),
   requirement/task ID if available, intended scope, base commit, working branch, PR link/number if available and
   known dependencies. Commit and push the entry to GitHub and make it visible via an open/draft PR before making
   implementation changes. A local-only entry is insufficient. Link the PR in the entry when it becomes available.

## During work, completion and handoff

- Use actual ISO 8601 UTC timestamps (e.g. `2026-12-27T01:00:00Z`) for every status entry; preserve history and
  other accounts' entries. Publish meaningful progress checkpoints in the same changelog as work proceeds.
- After completing the work, publish a timestamped **COMPLETED** entry in every affected product changelog,
  identifying actual changes, commits/PR, unit test results (including failures or tests not run), CI, merge and
  deployment state, blockers, remaining work and next action. Distinguish implementation done from merged,
  deployed and production-validated; record subsequent transitions with their own timestamps.
- Before ending a session with unfinished work or approaching a time/usage limit, publish a timestamped
  **PAUSED / HANDOFF** entry with the precise checkpoint, committed and uncommitted work, branch/PR, pending tests,
  blockers and exact next safe action. Never mark unfinished work completed. The next account must repeat the
  start/resumption review before proceeding.
- Commit and push all status updates to the shared GitHub repository. Re-fetch/reconcile the concurrently edited
  changelog, preserve everyone's entries and follow the existing PR and release-version rules. Do not use direct
  pushes to main to bypass required checks, reviews or deployment safeguards.
- If GitHub, the required changelog or task tracking are unavailable, disclose the specific limitation and
  do not guess, fabricate state, or proceed with uncoordinated overlapping work. Do not expose credentials.
- Testing (owner, locked): develop first, then run only the unit tests for the phase or change being made. Do not
  run the full test suite unless the owner says so. Do not disable tests or force a merge to evade failures, and
  require current CI to pass before merging. For documentation-only changes or repositories without a runnable
  suite, verify the exact documentation diff and record that no applicable unit suite exists. Confirm the actual
  merge and record it; do not assume deployment succeeded.

## Data and file storage (LOCKED — owner directive, 2026-12-28)

- Do not store text in the database without the owner's approval. The database is for data, not text. Small text
  column types are fine; BLOB and CLOB (or similar large-object) columns are not allowed.
- All files are stored in a file system, never in the database. Use GitHub or the Google Drive file system where
  possible, in JSON key-value files for faster read/write.
- Platform files (not customer files) go to the Superadmin Google Workspace Drive in a `pilotcore/<product>` folder
  per Pilot product. Customer files stay on each customer's own drive.
- These rules apply to every present and future Pilot product, website and service.

This protocol supplements, and does not replace, repository-specific contribution, task-tracking, versioning,
security, CI and deployment rules. Do not remove, weaken or bypass this locked protocol without explicit
authorization from the repository owner.
