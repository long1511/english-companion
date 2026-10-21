---
name: git-commit
description: Update .gitignore with files that should not be tracked, then stage everything (git add .) and create a commit for the english-companion project. Use when the user says "commit", "git commit", "commit code", "lưu code", "commit giúp", "add và commit", or "/git-commit". Optional argument is the commit message.
---

# git-commit

Tidy `.gitignore`, stage all changes, and commit — in one pass.

Running this skill is the user's approval to commit. **Never push** unless the user asks separately.

## 1. Inspect

```bash
git status --porcelain=v1 --untracked-files=all
git diff --stat
git log --oneline -5
```

If there is nothing to commit, say so and stop.

## 2. Update .gitignore

Look at every untracked (`??`) path and decide whether it belongs in the repo. Add a pattern to `.gitignore` (under the matching section, or a new commented section) for anything that should not be tracked, e.g.:

- Dependencies / build output: `node_modules/`, `build/`, `.cache/`, `coverage/`
- Logs and temp files: `*.log`, `*.tmp`, `*.swp`
- Secrets: `.env`, `.env.*`, `*.pem`, `*.key`, credential/token files
- Editor / OS: `.vscode/`, `.idea/`, `.DS_Store`, `Thumbs.db`
- Tool artifacts: `.expect/`, screenshots or recordings from test runs, local Claude settings `.claude/settings.local.json`

Rules:

- **Keep `dist/` tracked** — it is hand-written source served by `server.mjs` (see the note in `.gitignore`).
- Keep `.claude/skills/` tracked — project skills are shared with the team.
- Do not add a pattern that already exists; prefer one directory/glob over many single files.
- If an ignored-worthy file is **already tracked**, run `git rm --cached <path>` so the ignore takes effect, and mention it in the summary.
- If a file looks like a secret (API key, token, password), ignore it and **warn the user** — never commit it.

## 3. Stage

```bash
git add .
git status --short
```

Re-check the staged list. If anything secret or generated slipped through, unstage it (`git restore --staged <path>`), fix `.gitignore`, and stage again.

## 4. Commit

- If the user passed a message as the argument, use it as-is.
- Otherwise write one from the staged diff (`git diff --cached`), Conventional Commits style, English, imperative mood, subject ≤ 72 chars:
  - `feat: add pronunciation drill skill`
  - `fix: handle empty transcript in corrections`
  - `chore: update gitignore`
  - Add a short body (bullet list) when the change touches several areas.
- **Do not** add `Co-Authored-By` or any Claude/AI attribution line (team rule).

```bash
git commit -m "<subject>" -m "<optional body>"
```

If a pre-commit hook fails, fix the reported problem and create a **new** commit attempt — never use `--no-verify` or `--amend` unless the user asks.

## 5. Report

Reply briefly with:

- Patterns added to `.gitignore` (and any files untracked with `git rm --cached`)
- Commit hash + subject (`git log --oneline -1`)
- Any warnings (possible secrets, skipped files)
