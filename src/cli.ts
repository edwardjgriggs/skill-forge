#!/usr/bin/env node
import { cac } from 'cac';
import { runCreate } from './commands/create.js';
import { runValidate } from './commands/validate.js';

const cli = cac('skill-forge');

cli
  .command('create [name]', 'Create a new agent skill from a template')
  .option('--template <t>', 'Template: base | ops | eng | detection | compliance | meta')
  .option('--path <dir>', 'Output directory (defaults to current)')
  .option('--non-interactive', 'Skip prompts (requires --template and name)')
  .action(async (name?: string, options: Record<string, any> = {}) => {
    await runCreate(name, options);
  });

cli
  .command('validate <path>', 'Validate a skill directory (frontmatter, structure, basic installer readiness)')
  .action(async (path: string) => {
    await runValidate(path);
  });

cli
  .command('doctor', 'Check environment, Node, common skill paths, and template availability')
  .action(async () => {
    const { runDoctor } = await import('./commands/doctor.js');
    await runDoctor();
  });

cli
  .command('test <path>', 'Run basic validation + execute example scripts (placeholder for richer harness)')
  .action(async (path: string) => {
    const { runTest } = await import('./commands/test.js');
    await runTest(path);
  });

cli
  .command('convert [prompt]', 'Convert a description or prompt into a full skill (prompt-to-skill)')
  .option('--template <t>', 'Preferred template')
  .action(async (prompt?: string, options: any = {}) => {
    const { runConvert } = await import('./commands/convert.js');
    await runConvert(prompt, options);
  });

cli
  .command('package <path>', 'Prepare a generated skill for common installers (npx skills add etc.) and print instructions')
  .action(async (path: string) => {
    const { runPackage } = await import('./commands/package.js');
    await runPackage(path);
  });

cli.help();
cli.version('0.1.0');
cli.parse();