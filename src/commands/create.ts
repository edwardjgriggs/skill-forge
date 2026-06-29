import * as p from '@clack/prompts';
import pc from 'picocolors';
import { writeFile, mkdir, readFile, readdir } from 'node:fs/promises';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { existsSync } from 'node:fs';
import process from 'node:process';
import { skillNameSchema } from '../utils/validation.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const TEMPLATES_DIR = resolve(__dirname, '../../templates');
const VALID_TEMPLATES = ['base', 'ops', 'eng', 'detection', 'compliance', 'meta'] as const;

export async function runCreate(name?: string, options: Record<string, any> = {}) {
  p.intro(`${pc.bold('skill-forge')} — create production-grade skills`);

  let skillName = name;
  if (!skillName) {
    const res = await p.text({
      message: 'Skill name (lowercase, hyphens ok)',
      placeholder: 'my-awesome-skill',
      validate: (v) => {
        const r = skillNameSchema.safeParse(v);
        return r.success ? undefined : r.error.issues[0].message;
      }
    });
    if (p.isCancel(res)) {
      p.cancel('Cancelled');
      process.exit(0);
    }
    skillName = res as string;
  }

  const parsed = skillNameSchema.safeParse(skillName);
  if (!parsed.success) {
    p.outro(pc.red('Invalid name: ' + parsed.error.issues[0].message));
    process.exit(1);
  }
  skillName = parsed.data;

  let template = (options.template as string) || 'base';
  if (!options.template) {
    const t = await p.select({
      message: 'Choose a template',
      options: [
        { value: 'base', label: 'Base (clean general purpose)' },
        { value: 'ops', label: 'Ops / Runbooks (M365, automation, tenant)' },
        { value: 'eng', label: 'Engineering (code review, architecture, qa)' },
        { value: 'detection', label: 'Detection / Security (KQL, Sigma, ATT&CK)' },
        { value: 'compliance', label: 'Compliance / Evidence mapping' },
        { value: 'meta', label: 'Meta / Agent workflows & self-improving' },
      ],
      initialValue: 'base'
    });
    if (p.isCancel(t)) { p.cancel('Cancelled'); process.exit(0); }
    template = t as string;
  }

  if (!VALID_TEMPLATES.includes(template as any)) {
    p.outro(pc.red(`Unknown template: ${template}`));
    process.exit(1);
  }

  const targetDir = resolve((options.path as string) || process.cwd(), skillName);

  if (existsSync(targetDir)) {
    p.outro(pc.red(`Directory already exists: ${targetDir}`));
    process.exit(1);
  }

  const sourceTemplateDir = join(TEMPLATES_DIR, template);
  if (!existsSync(sourceTemplateDir)) {
    p.outro(pc.red(`Template not found on disk: ${sourceTemplateDir}`));
    process.exit(1);
  }

  // Copy template directory recursively with {{name}} replacement
  await copyTemplate(sourceTemplateDir, targetDir, skillName);

  p.outro(`${pc.green('✓')} Created ${pc.bold(skillName)} at ${targetDir}

Next steps:
  cd ${skillName}
  # Review SKILL.md
  # Install example (Grok):
  #   cp -r . ~/.grok/skills/${skillName}

Use ${pc.cyan('skill-forge validate ' + skillName)} to check.`);
}

async function copyTemplate(src: string, dest: string, name: string) {
  await mkdir(dest, { recursive: true });
  const entries = await readdir(src, { withFileTypes: true });

  for (const entry of entries) {
    const srcPath = join(src, entry.name);
    const destPath = join(dest, entry.name);

    if (entry.isDirectory()) {
      await copyTemplate(srcPath, destPath, name);
    } else {
      let content = await readFile(srcPath, 'utf8');
      content = content.replace(/\{\{name\}\}/g, name);
      await mkdir(dirname(destPath), { recursive: true });
      await writeFile(destPath, content);
    }
  }
}