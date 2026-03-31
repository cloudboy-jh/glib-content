---
title: DIFF Mode
description: Inspect commit history and open changes with fast keyboard navigation.
---

DIFF mode is list-first. You start in commit history, then drill into rendered diffs.

## Views

### Commit History (default)

- Powered by `selectx` picker.
- Rows show short hash + commit message.
- `enter` opens selected commit diff.
- `l` opens commit preview modal.

### Open Changes

- Shows working tree relative to `HEAD` (`git diff HEAD`).
- Rendered through bento-diffs.
- If clean, glib shows an explicit empty state.

Press `c` to toggle between Commit History and Open Changes.

## Navigation

| Key | Action |
| --- | --- |
| `j` / `k` | Scroll list or diff |
| `ctrl+d` / `ctrl+u` | Page down / page up |
| `n` / `N` | Next / previous file |
| `{` / `}` | Previous / next hunk |
| `esc` | Viewer -> history, history -> PROJECTS |

## DIFF -> PI handoff

Press `i` in the viewer to send current file + diff context into PI.

That makes prompts like bug fixing, refactoring, or test writing grounded in the exact patch under review.
