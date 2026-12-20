#!/usr/bin/env node
// Installs the business-first-principles skill into a Claude skills folder.
// Usage:
//   npx github:OWNER/REPO               -> ~/.claude/skills/business-first-principles
//   npx github:OWNER/REPO --project     -> ./.claude/skills/business-first-principles
//   npx github:OWNER/REPO --dir <path>  -> <path>/business-first-principles
//   add --force to replace an existing copy, --uninstall to remove it.

"use strict";

const fs = require("fs");
const os = require("os");
const path = require("path");

const SKILL_NAME = "business-first-principles";
const source = path.join(__dirname, "..", "skills", SKILL_NAME);

function usage() {
  console.log(`Install the "${SKILL_NAME}" Claude skill.

Options:
  --project        install into ./.claude/skills (this project only)
  --dir <path>     install into <path> instead
  --force          replace an existing copy
  --uninstall      remove the installed copy
  -h, --help       show this help

Default target: ~/.claude/skills (all your Claude Code projects).`);
}

const args = process.argv.slice(2);
if (args.includes("-h") || args.includes("--help")) {
  usage();
  process.exit(0);
}

let baseDir = path.join(os.homedir(), ".claude", "skills");
if (args.includes("--project")) baseDir = path.join(process.cwd(), ".claude", "skills");
const dirIndex = args.indexOf("--dir");
if (dirIndex !== -1) {
  const value = args[dirIndex + 1];
  if (!value || value.startsWith("--")) {
    console.error("--dir needs a path.");
    process.exit(1);
  }
  baseDir = path.resolve(value);
}

const target = path.join(baseDir, SKILL_NAME);

if (args.includes("--uninstall")) {
  if (fs.existsSync(target)) {
    fs.rmSync(target, { recursive: true, force: true });
    console.log(`Removed ${target}`);
  } else {
    console.log(`Nothing to remove at ${target}`);
  }
  process.exit(0);
}

if (!fs.existsSync(path.join(source, "SKILL.md"))) {
  console.error(`Skill files not found at ${source}.`);
  process.exit(1);
}

if (fs.existsSync(target) && !args.includes("--force")) {
  console.error(`${target} already exists. Run again with --force to replace it.`);
  process.exit(1);
}

fs.mkdirSync(baseDir, { recursive: true });
fs.rmSync(target, { recursive: true, force: true });
fs.cpSync(source, target, { recursive: true });

console.log(`Installed "${SKILL_NAME}" to ${target}`);
console.log("Start a new Claude Code session to pick it up.");
