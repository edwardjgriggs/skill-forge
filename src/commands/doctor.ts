import * as p from '@clack/prompts';
import pc from 'picocolors';
import { execSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';

export async function runDoctor() {
  p.intro('skill-forge doctor');

  const results: string[] = [];
  let ok = true;

  // Node
  try {
    const nodeV = process.version;
    results.push(`${pc.green('✓')} Node ${nodeV}`);
  } catch {
    results.push(pc.red('✗ Node not found'));
    ok = false;
  }

  // npx / npm
  try {
    execSync('npm --version', { stdio: 'ignore' });
    results.push(`${pc.green('✓')} npm available`);
  } catch {
    results.push(pc.yellow('! npm not in PATH (recommended)'));
  }

  // Common skill locations
  const grokUser = join(homedir(), '.grok', 'skills');
  const claudeUser = join(homedir(), '.claude', 'skills');

  if (existsSync(grokUser)) {
    results.push(`${pc.green('✓')} Found ~/.grok/skills`);
  } else {
    results.push(`${pc.yellow('!')} ~/.grok/skills not present (will be created on install)`);
  }

  if (existsSync(claudeUser)) {
    results.push(`${pc.green('✓')} Found ~/.claude/skills`);
  }

  // Template dir check (internal)
  const templatesDir = join(import.meta.dirname || '.', '../../templates');
  if (existsSync(templatesDir)) {
    results.push(`${pc.green('✓')} Templates available`);
  } else {
    results.push(pc.red('✗ Templates directory missing'));
    ok = false;
  }

  p.outro(results.join('\n') + `\n\nOverall: ${ok ? pc.green('Healthy') : pc.red('Issues found')}`);
}