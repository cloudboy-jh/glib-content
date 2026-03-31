---
title: Auth
description: GitHub Device Flow behavior, token persistence, and auth troubleshooting.
---

glib authenticates with GitHub using OAuth Device Flow so sign-in works cleanly from terminal UIs.

## Scope

Default requested scope is `repo` to support private repository access.

## Client ID resolution

glib resolves client ID in this order:

1. `GLIB_GITHUB_CLIENT_ID` env override
2. built-in release default

## Token storage

- Token path: `<user-config-dir>/glib/github_token`
- Token is reused on startup until invalid/expired/cleared.

## Auth states

`SIGNED_OUT -> PENDING -> AUTHORIZED` (or `EXPIRED`)

## Controls

- `enter` starts sign-in from PROJECTS mode.
- `l` clears local token and returns to signed-out behavior.

## Troubleshooting

| Symptom | Likely cause | Fix |
| --- | --- | --- |
| Device flow expires | Browser step not finished in time | Restart sign-in and complete quickly |
| Missing private repos | Scope/token mismatch | Re-auth and verify `repo` scope |
| Polling errors | Network or API throttling | Retry auth and check connectivity |
