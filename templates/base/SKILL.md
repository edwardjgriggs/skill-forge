---
name: {{name}}
description: General-purpose agent skill for {{name}}. Use when the user wants help with {{name}} tasks, workflows, analysis, or automation. The skill provides structured guidance, examples, and best practices.
---

# {{name}}

## Operating Rules

- Be precise and actionable. Name specific tools, commands, formats, and data sources.
- Prefer safe, read-only actions first. Clearly state impact before recommending changes.
- Include copy-paste ready examples.
- Redact secrets, tokens, and PII in all examples and outputs.
- Follow project conventions and existing patterns when present.

## Workflow

1. Clarify the goal, constraints, and success criteria.
2. Gather relevant context (files, previous decisions, data).
3. Choose the right approach or template.
4. Produce the artifact (plan, code, report, script, analysis).
5. Add validation or test steps.
6. Summarize for the intended audience.

## References

Load [references/patterns.md](references/patterns.md) for reusable patterns, checklists, and conventions.