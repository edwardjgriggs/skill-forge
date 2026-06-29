# Contributing to skill-forge

Thank you for helping make high-quality agent skills easier to create and share.

## Development

```bash
npm install
npm run dev -- create my-test --template base
npm test
npm run build
```

## Adding / improving templates

1. Add or edit files under `templates/<name>/`
2. Use `{{name}}` placeholder for the skill name.
3. Include SKILL.md + references/ + at least one script example.
4. Test: `npm run build && node dist/cli.js create test --template <name> --non-interactive`

Look at real high-quality skills in the ecosystem for inspiration (detection-engineering, m365-tenant-ops, engineering-skills, etc.).

## Releasing

- Bump version in package.json
- `npm run build && npm test`
- `npm publish`

## Reporting issues

Use the bug report template. Include the command, OS, Node version, and the generated output when possible.

## Philosophy

- Make the safe & high-quality path the default.
- Frontmatter description quality matters a lot.
- Real patterns from people who ship skills > generic advice.