---
title: Config Files
description: User config and token file locations with persisted fields.
---

## Paths

- Config: `<user-config-dir>/glib/config.json`
- Token: `<user-config-dir>/glib/github_token`

## Persisted fields

- selected theme
- PI model
- PI model provider

Config writes are atomic to avoid partial-state corruption.
