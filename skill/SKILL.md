---
name: skill-forge
description: Use when the user wants to create a new agent skill (SKILL.md), scaffold a skill, run /skill-forge, or needs help authoring, validating, or publishing high-quality skills for Claude/Grok/Cursor. The primary interface is the local CLI.
---

# skill-forge

This skill helps you create excellent skills for AI coding agents.

## How to use (preferred)

Use the installed CLI:

```bash
npx skill-forge create my-skill --template ops
npx skill-forge validate my-skill
npx skill-forge doctor
npx skill-forge convert "I keep asking for M365 user offboarding runbooks"
npx skill-forge package my-skill
```

## Installer compatibility

The most common way people share and install skills is:

```bash
npx skills add https://github.com/you/your-skill-repo --skill my-skill
```

See the root README for full examples.

## Recommended workflow

1. Get a short description or the repeated prompt the skill should solve.
2. Pick the best template (base | ops | eng | detection | compliance | meta).
3. `npx skill-forge create ...`
4. Review the generated SKILL.md + references.
5. Run validate + test.
6. Help the user install (direct copy, npx skills add, or their agent-specific method).
7. Test with a real user prompt.

## What makes a great description (frontmatter)

- Specific triggers: "Use when...", "M365 tenant", "KQL / Sigma", "code review", "evidence mapping".
- Mentions platforms when relevant.
- Rich enough for reliable auto-invocation.

## Output quality bar

Match the best skills in the ecosystem:
- Precise operating rules
- Clear numbered workflow
- References/ section
- Safety notes
- Concrete copy-paste examples

See the main README for extraction, publishing, and more templates.
