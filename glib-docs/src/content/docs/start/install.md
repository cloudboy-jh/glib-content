---
title: Install
description: Install glib from source today and verify first launch.
---

## Prerequisites

- Go 1.25+
- git
- GitHub account (for repository auth and private repo access)

## Install from source

```bash
go install github.com/cloudboy-jh/glib/cmd/glib@latest
```

Use this once the module is published and tagged.

## Run from repository

```bash
git clone https://github.com/cloudboy-jh/glib.git
cd glib
go run ./cmd/glib
```

## Planned distribution

GoReleaser and Homebrew formula distribution are planned.

## Verify installation

Run:

```bash
glib
```

Expected result: you land in PROJECTS mode and get an auth prompt if you are not signed in.
