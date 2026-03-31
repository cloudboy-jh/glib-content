---
title: Command Palette
description: Mode-gated global actions via the `ctrl+/` command palette.
---

Press `ctrl+/` (or `ctrl+_`) to open the global command palette.

The palette is mode-gated: available actions depend on your current mode.

## What appears in the palette

- Mode switches (PROJECTS / DIFF / GIT / PI)
- PI session actions
- git operations
- theme picker

Each row shows action label and keybind on one line.

If an action is unavailable in current context, glib fails gracefully and keeps focus stable.
