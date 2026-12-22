#!/usr/bin/env node
// ui-taste-kit installer. Copies the skills into each agent's global skills folder and adds the
// UI rules block to each agent's global instructions file. Safe to run again: it replaces its own
// block and backs up any skill folder it overwrites.
//
//   node install.mjs                 install for every agent found on this machine
//   node install.mjs --claude        Claude Code only   (--codex for Codex only)
//   node install.mjs --dry-run       show what would change
//   node install.mjs --uninstall     remove the skills and the rules block
import { existsSync, mkdirSync, readFileSync, writeFileSync, readdirSync, cpSync, rmSync, renameSync, chmodSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { homedir } from 'node:os';
import { fileURLToPath } from 'node:url';

const KIT = dirname(fileURLToPath(import.meta.url));
const HOME = homedir();
const args = new Set(process.argv.slice(2));
const dry = args.has('--dry-run');
const uninstall = args.has('--uninstall');
const START = '<!-- ui-taste-kit:start -->';
const END = '<!-- ui-taste-kit:end -->';

const agents = [
  { id: 'claude', name: 'Claude Code', home: join(HOME, '.claude'), skills: join(HOME, '.claude', 'skills'), rules: join(HOME, '.claude', 'CLAUDE.md') },
  { id: 'codex', name: 'Codex', home: join(HOME, '.codex'), skills: join(HOME, '.agents', 'skills'), rules: join(HOME, '.codex', 'AGENTS.md') },
];
const picked = agents.filter((a) => args.has('--' + a.id));
const targets = picked.length ? picked : agents.filter((a) => existsSync(a.home));

const skills = readdirSync(join(KIT, 'skills'), { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name);
const rulesText = readFileSync(join(KIT, 'global', 'RULES.md'), 'utf8').trim();
const blockFor = (a) => `${START}\n${rulesText.replaceAll('{{SKILLS}}', a.skills.replace(/\\/g, '/')).replaceAll('{{KIT}}', KIT.replace(/\\/g, '/'))}\n${END}`;
const stamp = new Date().toISOString().slice(0, 19).replace(/[:T]/g, '-');
const backupRoot = join(HOME, '.ui-taste-kit-backup', stamp);
const log = (s) => console.log((dry ? '[dry run] ' : '') + s);

const major = Number(process.versions.node.split('.')[0]);
if (major < 22) console.warn(`Note: Node ${process.versions.node} found. The browser checks in the skills need Node 22 or newer.`);
if (!targets.length) {
  console.log('No Claude Code (~/.claude) or Codex (~/.codex) folder found. Use --claude or --codex to install anyway.');
  console.log('For Cursor or another agent, see SETUP.md ("Other agents").');
}

for (const a of targets) {
  console.log(`\n${a.name}`);
  for (const s of skills) {
    const dest = join(a.skills, s);
    if (uninstall) {
      if (existsSync(join(dest, '.ui-taste-kit'))) { log(`  remove skill ${dest}`); if (!dry) rmSync(dest, { recursive: true, force: true }); }
      else if (existsSync(dest)) log(`  leave ${dest} (not installed by the kit)`);
      continue;
    }
    if (existsSync(dest) && existsSync(join(dest, '.ui-taste-kit'))) {
      log(`  update ${s}`);
      if (!dry) rmSync(dest, { recursive: true, force: true });
    } else if (existsSync(dest)) {
      const bak = join(backupRoot, a.id, s);
      log(`  back up existing ${s} to ${bak}`);
      if (!dry) { mkdirSync(dirname(bak), { recursive: true }); renameSync(dest, bak); }
    }
    log(`  install skill ${s} -> ${dest}`);
    if (!dry) {
      mkdirSync(a.skills, { recursive: true });
      cpSync(join(KIT, 'skills', s), dest, { recursive: true });
      writeFileSync(join(dest, '.ui-taste-kit'), 'Installed by ui-taste-kit. Reinstalling replaces this folder without a backup.\n');
      if (s === 'ui-unslopper') writeFileSync(join(dest, 'KIT_PATH'), KIT.replace(/\\/g, '/') + '\n');
    }
  }
  // Earlier versions of the kit installed the playbook as ui-playbook; remove that copy.
  const oldSkill = join(a.skills, 'ui-playbook');
  if (existsSync(join(oldSkill, '.ui-taste-kit'))) { log(`  remove old ui-playbook (now ui-unslopper)`); if (!dry) rmSync(oldSkill, { recursive: true, force: true }); }
  if (!dry && !uninstall && process.platform !== 'win32') {
    const launcher = join(a.skills, 'impeccable', 'scripts', 'impeccable');
    if (existsSync(launcher)) chmodSync(launcher, 0o755);
  }

  const old = existsSync(a.rules) ? readFileSync(a.rules, 'utf8') : '';
  const re = new RegExp(`${START}[\\s\\S]*?${END}`);
  let next;
  if (uninstall) next = old.replace(re, '').replace(/\n{3,}$/, '\n');
  else if (re.test(old)) next = old.replace(re, blockFor(a));
  else next = (old.trim() ? old.replace(/\s*$/, '\n\n') : '') + blockFor(a) + '\n';
  if (next !== old) {
    log(`  ${uninstall ? 'remove rules block from' : 'write rules block to'} ${a.rules}`);
    if (!dry) { mkdirSync(dirname(a.rules), { recursive: true }); writeFileSync(a.rules, next); }
  } else {
    log(`  rules block already current in ${a.rules}`);
  }
}

if (!uninstall) {
  console.log(`\nDone. Skills: ${skills.join(', ')}.`);
  console.log('Restart the agent (or start a new session) so it loads the skills.');
  console.log('Cursor and other agents: paste global/RULES.md into their global rules, as SETUP.md explains.');
}
