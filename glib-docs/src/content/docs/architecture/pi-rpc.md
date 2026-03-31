---
title: PI RPC
description: JSONL transport and lifecycle for glib <-> PI communication.
---

glib starts PI as a subprocess:

```bash
pi --mode rpc --cwd <repo>
```

Communication is newline-delimited JSON (`JSONL`) over stdin/stdout.

## Commands sent to PI

- `prompt`
- `abort`
- `steer`
- `new_session`
- `get_state`
- `set_model`

## Events received from PI

- `agent_start`
- `text_delta`
- `tool_execution_start`
- `tool_execution_update`
- `tool_execution_end`
- `agent_end`
- `auto_compaction_start`
- `auto_compaction_end`
- `auto_retry_start`
- `auto_retry_end`
- `extension_ui_request`

## Lifecycle model

- One PI process per repo session.
- Process is killed on repo change or app quit.
- Single stdout reader goroutine handles framing.
- Each message is delimited by `\n` and parsed as strict JSONL.
