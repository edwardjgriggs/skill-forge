import * as p from '@clack/prompts';
import pc from 'picocolors';
import { resolve, join } from 'node:path';
import { existsSync, readFileSync } from 'node:fs';

export async function runPackage(path: string) {
  p.intro('skill-forge package (installer prep)');

  const full = resolve(path);
  const skillMd = join(full, 'SKILL.md');

  if (!existsSync(skillMd)) {
    p.outro(pc.red('No SKILL.md found'));
    process.exit(1);
  }

  const content = readFileSync(skillMd, 'utf8');
  const nameMatch = content.match(/^name:\s*(\S+)/m);
  const skillName = nameMatch ? nameMatch[1] : 'your-skill';

  p.log.success(`Detected skill name: ${skillName}`);

  p.outro(`
To publish this skill for easy install via the popular installer:

1. Put the skill folder (or the whole repo) on GitHub.
2. Users run:
   ${pc.cyan(`npx skills add https://github.com/you/your-repo --skill ${skillName}`)}

For multi-skill repos, place skills under a skills/ directory and document the names in README.

This command prepared nothing on disk (the generated skill is already compatible). Extend to write an installer manifest if needed.
`);
}