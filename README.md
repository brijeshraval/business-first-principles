<p align="center">
  <img src="assets/header.svg" alt="Business First Principles: break it down to facts, build it back up, act" width="100%">
</p>

# Business First Principles — a Claude skill

A skill that makes Claude reason from first principles about business ideas, products, costs, pricing, strategy and decisions, instead of by analogy or assumption.

When it's active, Claude:

1. **Labels every claim** as a checked fact, something you stated, an estimate or an assumption, and looks up or asks for missing facts instead of inventing them.
2. **Breaks the problem down** to fundamentals: raw input costs, the customer's job to be done, unit economics, process steps.
3. **Rebuilds the answer** from verified parts, deletes what shouldn't exist, and inverts the plan to find how it fails.
4. **Ends with next steps**: reversible or irreversible decision, the cheapest tests, and the result that would change the plan.

The method draws on primary sources only: Aristotle, Descartes, Feynman, Elon Musk, Amazon's shareholder letters, Charlie Munger, Peter Drucker, Clayton Christensen, Ray Dalio, Eric Ries and Steve Jobs. See [SOURCES.md](SOURCES.md) for what was read, with links, and what couldn't be verified.

## Install

### Option 1: npx (Claude Code)

Needs Node.js 16.7 or later.

```bash
npx github:brijeshraval/business-first-principles
```

This copies the skill to `~/.claude/skills/business-first-principles`, so it's available in every Claude Code project. Start a new Claude Code session afterwards.

Other options:

```bash
# Only for the current project (./.claude/skills)
npx github:brijeshraval/business-first-principles --project

# Replace an existing copy with the latest version
npx github:brijeshraval/business-first-principles --force

# Remove it
npx github:brijeshraval/business-first-principles --uninstall
```

### Option 2: Download and copy (Claude Code)

1. Download this repo (green **Code** button → **Download ZIP**) and unzip it.
2. Copy the `skills/business-first-principles` folder into your skills folder:
   - all projects: `~/.claude/skills/`
   - one project: `<your-project>/.claude/skills/`
3. Start a new Claude Code session.

Or with git:

```bash
git clone https://github.com/brijeshraval/business-first-principles.git
mkdir -p ~/.claude/skills
cp -r business-first-principles/skills/business-first-principles ~/.claude/skills/
```

### Option 3: Upload to the Claude app (claude.ai)

1. Download [`dist/business-first-principles.zip`](dist/business-first-principles.zip).
2. In Claude, open the settings page where skills are managed and upload the zip.

## Use

You don't need to call it by name. Ask Claude things like:

- "Is a subscription meal-kit for students a good business? Here's my plan…"
- "Why does this part cost $40 and can we make it cheaper?"
- "Should we expand to Canada next quarter?"
- "Pressure-test my pricing for this SaaS tool."

## Files

```
skills/business-first-principles/SKILL.md   the skill
bin/install.js                              the npx installer (no dependencies)
dist/business-first-principles.zip          upload package for the Claude app
SOURCES.md                                  research notes and links
```

## License

MIT — see [LICENSE](LICENSE).
