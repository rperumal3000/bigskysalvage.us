# Repository agent instructions

# Multi-account development coordination (LOCKED — owner directive)

This mandatory owner-locked protocol applies to **all current and future MySafari-owned repositories, websites (including all existing websites), applications, PilotCore and every current or future Pilot product**, regardless of which human, AI agent, account, branch or development session performs the work. Third-party repositories and training forks are excluded unless explicitly authorized by the owner. Every new owned repository or website must inherit this root `AGENTS.md` protocol at creation, before implementation. GitHub is the shared source of truth.
Conversation history and local working copies alone are not authoritative.

## Before every start or resumption (including after a usage/time limit)

1. Fetch the latest main and relevant branches. Read all current open/draft PRs, their relevant changes, review
   and CI status, regardless of author. Read all PRs closed or merged in the rolling six hours immediately
   preceding the current UTC time (including closed-unmerged PRs); paginate as needed and inspect actual closure
   timestamps, not just the last updated time. Read relevant merged changes and reconcile them with the latest code.
2. Read the current root `CHANGELOG.md` or existing repository changelog and all affected website/product/module changelogs, including active PR branches. For PilotCore, use `docs/changelog/<product>.md`, `docs/changelog/pilotcore.md` for shared changes, and root `CHANGELOG.md` for release context. For repositories without a changelog, create root `CHANGELOG.md`; use existing product-specific paths/format when present. Record shared changes in each affected product's respective log.
3. Identify completed, in-progress and remaining work, owners, dependencies, conflicts and failed tests. Reuse
   existing work instead of duplicating it. Coordinate with the active PR/owner before touching overlapping scope;
   never overwrite another account's work or blindly resume from stale conversation state.
4. Before implementation, publish a timestamped **STARTED** (or **RESUMED**) entry in each applicable changelog.
   Include product, account/agent/session identifier (non-secret), requirement/task ID if available, intended scope,
   base commit, working branch, PR link/number if available, known dependencies and overlap. Commit and push the
   entry to GitHub and make it visible via an open/draft PR before making implementation changes. A local-only
   entry is insufficient. Link the PR in the entry when it becomes available.

## During work, completion and handoff

- Use actual ISO 8601 UTC timestamps (e.g. `2026-12-27T01:00:00Z`) for every status entry; preserve history and
  other accounts' entries. Publish meaningful progress checkpoints in the same changelog(s) as work proceeds.
- After completing the work, publish a timestamped **COMPLETED** entry in every affected product changelog,
  identifying actual changes, commits/PR, unit and integration test results (including failures or tests not run),
  CI, merge and deployment state, blockers, remaining work and next action. Distinguish implementation done from
  merged, deployed and production-validated; record subsequent transitions with their own timestamps.
- Before ending a session with unfinished work or approaching a time/usage limit, publish a timestamped
  **PAUSED / HANDOFF** entry with the precise checkpoint, committed and uncommitted work, branch/PR, pending tests,
  blockers and exact next safe action. Never mark unfinished work completed. The next account must repeat the
  start/resumption review before proceeding.
- Commit and push all status updates to the shared GitHub repository. Re-fetch/reconcile concurrently edited
  changelogs, preserve everyone's entries and follow the existing PR and release-version rules. Do not use direct
  pushes to main to bypass required checks, reviews or deployment safeguards.
- If GitHub, the required changelogs or task tracking are unavailable, disclose the specific limitation and
  do not guess, fabricate state, or proceed with uncoordinated overlapping work. Do not expose credentials.
- This protocol supplements, and does not replace, repository-specific contribution, task-tracking, versioning, security, CI and deployment rules. Run the existing unit/integration tests appropriate to the change; require current CI and reviews to pass before merging. Do not disable tests or force a merge to evade failures. For documentation-only repositories without a runnable suite, verify the exact documentation diff and record that no applicable unit suite exists. Confirm the actual merge and record the merge timestamp and SHA in the changelog; do not assume deployment succeeded.

Do not remove, weaken or bypass this locked protocol without explicit authorization from the repository owner.
