# Setup (instructions for the AI agent)

You are installing ui-taste-kit for the user on this computer. It sets up a process every agent follows for UI work so the results stop looking AI-generated. Do the steps below, report what you did, and do not change anything else on the machine.

## 1. Check requirements

- Node 22 or newer (`node --version`). If it is missing or older, tell the user how to install it (nodejs.org, or `brew install node`, or `winget install OpenJS.NodeJS.LTS`) and continue: the install works on Node 18+, only the browser checks need 22.
- Chrome, Edge or Chromium installed (the design checks drive it headless). Just check and report.

## 2. Keep the kit in a stable place

If this folder is in Downloads or a temporary place, move or clone it to `~/ui-taste-kit` first, so the library stays available. Updates later are `git pull` there, then step 3 again.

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
- New sessions load the skills by themselves. In this session, read `ui-playbook/SKILL.md` from the installed skills folder directly for step 6.

## 6. Start on their app

Installing is only the first part. Then:

1. Tell the user in two lines what is installed and what happens next.
2. Ask which app or project to set up first, and where it is (a folder path or a repo). If the current folder is already an app, offer that one.
3. Read the installed `ui-playbook` skill and run it on that project from step 0. In order: understand the app (`design/APP.md`), build the references folder from the kit's `library/` and new captures (`design/references/` with a gallery for the user to pick from), write the analysis, set the direction, decide the motion rules, build the design sheet and the components in the project's own stack, check everything with the design skills, then ask the user to approve the sheet.
4. Keep them posted with one line per step. Stop and ask at the two points that need them: picking references in the gallery, and approving the sheet.

If they would rather start later, tell them how: open any app with their agent and say "set up the UI with the kit" or just ask for a UI change; the global rules send the agent through the same steps.

## Uninstall

`node install.mjs --uninstall` removes the skills it installed and its rules block. Backups stay in `~/.ui-taste-kit-backup/`.
