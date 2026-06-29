import * as p from '@clack/prompts';
import pc from 'picocolors';
import { resolve, join } from 'node:path';
import { existsSync, readFileSync } from 'node:fs';

export async function runValidate(path: string) {
  p.intro('Validating skill...');
  const full = resolve(path);
  const skillPath = join(full, 'SKILL.md');

  if (!existsSync(skillPath)) {
    p.outro(pc.red('No SKILL.md found in ' + full));
    process.exit(1);
  }

  const content = readFileSync(skillPath, 'utf8');
  const hasFrontmatter = content.startsWith('---');
  const hasName = /name:\s*\S+/.test(content);
  const hasDesc = /description:\s*.+/.test(content);

  const issues: string[] = [];
  if (!hasFrontmatter) issues.push('Missing YAML frontmatter (---)');
  if (!hasName) issues.push('Missing "name:" in frontmatter');
  if (!hasDesc) issues.push('Missing "description:" (critical for triggering)');

  // Basic structure checks
  if (!existsSync(join(full, 'references'))) issues.push('Missing references/ directory (recommended)');
  if (!existsSync(join(full, 'scripts'))) issues.push('Missing scripts/ directory (recommended)');

  const readme = join(full, 'README.md');
  if (existsSync(readme)) {
    const r = readFileSync(readme, 'utf8');
    if (!r.includes('skills add') && !r.includes('npx skill')) {
      issues.push('README does not mention installer (npx skills add or npx skill-forge) — add for discoverability');
    }
  }

  if (issues.length) {
    p.outro(pc.red('Issues found:\n') + issues.map(i => '  • ' + i).join('\n'));
    process.exit(1);
  }

  p.outro(pc.green('✓') + ' Valid skill structure. Ready for use / installer (npx skills add compatible).');
}
