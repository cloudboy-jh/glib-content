---
title: Roadmap
description: Delivery milestones and quality gates for glib.
---

## Completed

- Repo-first mode shell (PROJECTS, DIFF, GIT, PI)
- Persistent PI sessions scoped to repositories
- Diff rendering integration via bento-diffs
- Workspace backend toggle foundations

## Near-term priorities

- Auth UX hardening and better failure recovery
- Repo picker improvements for speed and clarity
- Smoke tests for core mode transitions

## Quality and reliability

- Raise coverage on state machine and mode routing
- Add ANSI snapshot checks for diff and PI rendering
- Harden PI lifecycle around crash/restart edges

## 1.0 release gate

- Stable mode transitions with no focus leaks
- Reliable private repo access via device flow auth
- Deterministic resize/theme behavior
- No duplicate chrome/footer artifacts across views

## Post-1.0

- Multi-account auth
- Branch and PR diff entry points
- PI-assisted commit message flows
- Inline diff rendering for PI tool completions
