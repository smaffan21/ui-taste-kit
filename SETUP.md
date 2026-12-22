# Setup (instructions for the AI agent)

You are installing ui-taste-kit for the user on this computer. It sets up a process every agent follows for UI work so the results stop looking AI-generated. Do the steps below, report what you did, and do not change anything else on the machine.

## 1. Check requirements

- Node 22 or newer (`node --version`). If it is missing or older, tell the user how to install it (nodejs.org, or `brew install node`, or `winget install OpenJS.NodeJS.LTS`) and continue: the install works on Node 18+, only the browser checks need 22.
- Chrome, Edge or Chromium installed (the design checks drive it headless). Just check and report.

## 2. Keep the kit in a stable place

If this folder is in Downloads or a temporary place, move or clone it to `~/ui-taste-kit` first, so the examples stay available. Updates later are `git pull` there, then step 3 again.

## 3. Run the installer

From the kit folder:

```
node install.mjs --dry-run
node install.mjs
```

It installs for every agent it finds (`~/.claude` for Claude Code, `~/.codex` for Codex). Use `--claude` or `--codex` to force one. It copies the skills in `skills/` into `~/.claude/skills/` and `~/.agents/skills/`, backs up any existing folder with the same name to `~/.ui-taste-kit-backup/`, and adds a marked UI rules block to `~/.claude/CLAUDE.md` and `~/.codex/AGENTS.md`. Running it again replaces only its own block.

Show the user the dry-run output before the real run if any existing skill will be backed up.

## 4. Other agents

- **Cursor:** skills are not loaded from a global folder. Paste the contents of `global/RULES.md` into Cursor Settings, Rules, User Rules, replacing `{{SKILLS}}` with the folder where the skills live (for example `~/ui-taste-kit/skills`). In a project, an agent can also read `skills/ui-playbook/SKILL.md` directly when the rules point to it.
- **Gemini CLI:** append `global/RULES.md` to `~/.gemini/GEMINI.md` with `{{SKILLS}}` replaced the same way.
- **Windsurf, Copilot, any other agent:** put `global/RULES.md` (with the path filled in) in its global or project rules file.
- **ChatGPT or a chat window with no files:** paste `skills/ui-playbook/SKILL.md` and `skills/ui-playbook/references/house-rules.md` at the start of a UI conversation.

## 5. Check it worked

- The skills folder now has `ui-playbook`, `emil-design-eng`, `design-taste-frontend`, `impeccable`, `frontend-design`, `web-design-guidelines`, `ux-copy`, `stop-slop`.
- The global instructions file contains the block between `<!-- ui-taste-kit:start -->` and `<!-- ui-taste-kit:end -->`.
- Tell the user to restart the agent or open a new session.

## 6. Tell the user how to use it

In three or four lines: start any UI task normally ("build a landing page for ..."); the agent will look for an approved design sheet, and if there is none it will study references, build a design sheet and ask them to approve it before building pages. The two finished examples are in `examples/` (open each `design-system` HTML file in a browser).

## Uninstall

`node install.mjs --uninstall` removes the skills it installed and its rules block. Backups stay in `~/.ui-taste-kit-backup/`.
