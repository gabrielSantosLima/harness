---
title: Skills
description: Catalog, remote runner, per-skill guide and authoring rules.
---

# Skills

A skill is a Markdown file with instructions for a recurring task. Skills live
in the harness repository and are exposed to projects through `.agents/`.

## Catalog

| Skill | Purpose | Project default |
| --- | --- | --- |
| `project-setup` | Configure a repository | Harness only |
| `commit-and-push` | Commit and push safely | Yes |
| `release-summary` | Write a user-facing release summary | Yes |
| `release` | Release through the existing pipeline or propose the harness pipeline | Yes |
| `update-harness` | Refresh, re-render and verify a configured project | Yes |
| `github-pages` | Publish a static site or docs to Pages | Optional |
| `readme` | Create, standardize or translate a README | Optional |
| `logo` | Design a logo, starting with a five-version preview outside the project | Optional |
| `design-system` | Create a design system with three preview directions and `docs/design/DESIGN_SYSTEM.md` | Optional |
| `mock` | Build a standalone HTML/CSS/JS application mock in `docs/mock` | Optional |
| `free-disk-space` | Scan disk usage with diskpeek, reclaim space and compact WSL disks on Windows | Optional |
| `add-skill` | Create a new skill or proposal | Yes |

## How projects consume skills

Skills live at `.agents/skills/<id>/SKILL.md`, the interoperable path of the
Agent Skills standard. Codex, Cline, Gemini CLI, OpenCode, Cursor and GitHub
Copilot discover that folder natively. Claude Code scans `.claude/skills`
instead, so `AGENTS.md` also instructs every agent to read
`.agents/skills/<id>/SKILL.md` on demand. That instruction works for any agent
that can read files.

`AGENTS.md` is the instruction source. `CLAUDE.md` and `GEMINI.md` are generated
bridges that import it, so Claude Code and Gemini CLI load the same rules without
a second copy.

The library reaches `.agents/` as a pinned submodule or as a copy, chosen in the
interview. Both modes produce the same paths, so the agent instructions do not
change. The renderer also writes `.opencode/opencode.json` with the active
skills root, so OpenCode loads the library explicitly in either mode.

`.agents/` is read-only. Changes belong in the harness repository; projects write
proposals to `docs/skill-proposals/<id>.md`.

## Run a skill remotely

To use one skill without configuring the repository, paste:

```text
Use the harness at https://github.com/gabrielSantosLima/harness to run the skill
"<skill-id>" in this repository, without configuring the project.

Task: <what you want the skill to do>

Steps:

1. Clone the harness into a temporary directory outside this repository:
   HARNESS_DIR="$(mktemp -d)/harness"
   git clone --depth 1 https://github.com/gabrielSantosLima/harness.git "$HARNESS_DIR"

2. Read "$HARNESS_DIR/skills/<skill-id>/SKILL.md" and every file it references.

3. Execute the skill against the current repository. Use scripts from the
   temporary clone; do not copy them into the repository.

4. Keep the clone until the skill finishes. Do not add .agents, do not create
   .harness.json, and do not install the skill permanently.

5. Remove the temporary clone when done.

6. Do not commit, push or tag unless I explicitly ask.

Rules:
- Follow the skill exactly, including its boundaries.
- Never modify application files the skill does not own.
- If the skill needs a decision, ask me before acting.
- If the network is blocked, stop and ask me for a local harness path.
```

The canonical copy lives at `skills/PROMPT.md`. On PowerShell, use
`$env:TEMP` instead of `mktemp -d`.

## Skills in detail

Every skill below starts with the prompt that runs it remotely. Use it when the
project is not configured with the harness.

### project-setup

**Configure remotely**

```text
Use the harness at https://github.com/gabrielSantosLima/harness to configure this
repository. Read setup/PROMPT.md from that repository and follow it exactly.
```

The meta-skill. Chooses the mode, detects the repository, interviews, writes the
answers, shows the plan, renders with `--merge` and `--submodule`, verifies and
reports. Never touches application code, never commits and never writes into
`.agents/`.

### commit-and-push

**Run remotely**

```text
Use the harness at https://github.com/gabrielSantosLima/harness to run the skill
"commit-and-push" in this repository, without configuring the project.

Task: commit the current changes and push to the current branch.
```

Reads the policy, inspects the diff, runs the declared checks, stages explicit
paths, writes a Conventional Commit and pushes only when the policy and the user
allow. Never tags or releases.

### release-summary

**Run remotely**

```text
Use the harness at https://github.com/gabrielSantosLima/harness to run the skill
"release-summary" in this repository, without configuring the project.

Task: summarize the latest release for end users.
```

Asks the language every time (Portuguese, English or Spanish), reads commits since
the latest tag, groups them into 4–7 user-facing bullets and drops internal work.
Never invents features.

### release

**Run remotely**

```text
Use the harness at https://github.com/gabrielSantosLima/harness to run the skill
"release" in this repository, without configuring the project.

Task: release the current version through the project's pipeline and verify it.
```

Inspects the repository first. If a release pipeline exists, it explains how it
works, asks only for its real inputs and helps trigger it. If none exists, it
proposes the harness pipeline: a manual release workflow, version tooling,
Conventional Commit notes and optional CI gates and artifacts. It never replaces
an existing pipeline without approval, rewrites a tag or invents a release.

### update-harness

**Run remotely**

```text
Use the harness at https://github.com/gabrielSantosLima/harness to run the skill
"update-harness" in this repository, without configuring the project.

Task: update the harness in this project, re-render, verify and report the diff.
```

Reads `.harness.json` and the skill delivery mode, refreshes the submodule or the
copied skills, runs the renderer with `--merge` and previews the actions first. It
verifies the result and reports the new commit, refreshed skills, skipped files
and any drift. It never commits, pushes or edits application code.

### github-pages

**Run remotely**

```text
Use the harness at https://github.com/gabrielSantosLima/harness to run the skill
"github-pages" in this repository, without configuring the project.

Task: publish the site in this repository to GitHub Pages.
```

Asks what to publish: an existing static site, a static folder, a build output or
generated documentation. Creates `pages.yml`, checks the base path and the
artifact, handles SPA fallbacks and tells the user to set the Pages source to
GitHub Actions.

### readme

**Run remotely**

```text
Use the harness at https://github.com/gabrielSantosLima/harness to run the skill
"readme" in this repository, without configuring the project.

Task: standardize the README using the harness template.
```

Asks for languages, logo, badges and sections, resolves `owner/repo` from the
remote and writes `README.md` plus translations. Uses a centered header, badges
and the language selector. Preserves existing content and never invents features.

### logo

**Run remotely**

```text
Use the harness at https://github.com/gabrielSantosLima/harness to run the skill
"logo" in this repository, without configuring the project.

Task: design a logo for this project, starting with a five-version preview
outside the repository, before creating any SVG.
```

Interactive logo design. It gathers purpose, audience, tone and constraints, and
builds the first deliverable immediately: a self-contained `logo-preview.html`
with five distinct versions, light and dark surfaces, a 16–200 px size strip and
a comparison table. The preview is written to a temporary directory outside the
project, and subagents review the rendered logos before the user sees them, so
image analysis never consumes the main session's budget. It waits for approval
before writing any final SVG. After approval it builds the mark, dark, monochrome,
favicon and optional wordmark variants and validates them at 16–200 px.

### design-system

**Run remotely**

```text
Use the harness at https://github.com/gabrielSantosLima/harness to run the skill
"design-system" in this repository, without configuring the project.

Task: create a design system with three preview directions, then write the chosen
system to docs/design/DESIGN_SYSTEM.md.
```

Asks first whether `docs/design/` should be ignored by git (default: no). It reads
the project, builds an HTML/CSS/JS preview with at least three genuinely different
component directions, and waits for a choice. The final direction becomes
`docs/design/DESIGN_SYSTEM.md` with tokens, components, states, accessibility and
usage rules, plus the living preview.

### mock

**Run remotely**

```text
Use the harness at https://github.com/gabrielSantosLima/harness to run the skill
"mock" in this repository, without configuring the project.

Task: build a standalone HTML/CSS/JS mock of this flow in docs/mock.
```

Asks first whether `docs/mock/` should be ignored by git (default: no). It scopes
the app, screens, states and interactions, then writes a self-contained mock with
`index.html`, `styles.css`, `app.js` and a README. It uses the project design
system when one exists, labels fake data, and keeps every control functional.

### free-disk-space

**Run remotely**

```text
Use the harness at https://github.com/gabrielSantosLima/harness to run the skill
"free-disk-space" in this repository, without configuring the project.

Task: scan this machine with diskpeek and propose a safe cleanup plan.
```

Installs or updates the diskpeek CLI from the latest GitHub release on Windows,
scans the chosen drive or profile, classifies findings as safe, caution or never,
and asks for approval before deleting anything. It prefers official
package-manager commands, reports free space before and after, and can trim and
compact a WSL virtual disk with fstrim and diskpart.

### add-skill

**Run remotely**

```text
Use the harness at https://github.com/gabrielSantosLima/harness to run the skill
"add-skill" in this repository, without configuring the project.

Task: create a new skill from this workflow.
```

Creates a skill in the harness or a proposal in a project. Enforces naming,
frontmatter, agent-agnostic wording, boundaries and registration.

## Writing a skill

```text
skills/<id>/
  SKILL.md
  scripts/       optional
  references/    optional
```

```markdown
---
name: Short display name
description: What it does and when to use it, with words a user is likely to type.
---
```

Checklist:

- [ ] `SKILL.md` inside `skills/<id>/`.
- [ ] `name` and `description` present.
- [ ] English, imperative, numbered steps.
- [ ] No agent-specific tool names; say "ask the user".
- [ ] No absolute paths, secrets or project-specific details.
- [ ] Boundaries for git, release or file writes.
- [ ] Registered in `skills/README.md`.
- [ ] Under ~150 lines, or split into references.

## Next

- [Configuration](../configure/configuration.md)
- [Reference](../reference/reference.md)
