import * as p from '@clack/prompts';
import pc from 'picocolors';
import { runCreate } from './create.js';

export async function runConvert(prompt?: string, options: any = {}) {
  p.intro('skill-forge convert (prompt → skill)');

  let description = prompt;
  if (!description) {
    const res = await p.text({ message: 'Describe the skill you want (or the repeated prompt it should handle)' });
    if (p.isCancel(res)) { p.cancel('Cancelled'); process.exit(0); }
    description = res as string;
  }

  // Very simple heuristic for template
  const lower = (description || '').toLowerCase();
  let template = options.template || 'base';
  if (lower.includes('m365') || lower.includes('tenant') || lower.includes('runbook')) template = 'ops';
  if (lower.includes('kql') || lower.includes('detection') || lower.includes('sigma') || lower.includes('att&ck')) template = 'detection';
  if (lower.includes('compliance') || lower.includes('nist') || lower.includes('evidence')) template = 'compliance';
  if (lower.includes('agent') || lower.includes('meta') || lower.includes('self')) template = 'meta';

  // Derive a reasonable name
  const name = (description || 'new-skill').toLowerCase().replace(/[^a-z0-9 ]/g, '').trim().replace(/ /g, '-').slice(0, 40) || 'new-skill';

  p.log.info(`Using template: ${template}`);
  await runCreate(name, { template, nonInteractive: true, path: options.path });
}