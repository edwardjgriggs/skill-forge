import { z } from 'zod';

export const skillNameSchema = z
  .string()
  .min(2)
  .max(64)
  .regex(/^[a-z0-9][a-z0-9-]*[a-z0-9]$/, 'Name must be lowercase letters, numbers, hyphens. Start and end with alphanumeric character.');

export function validateSkillName(name: string): { valid: boolean; error?: string } {
  const result = skillNameSchema.safeParse(name);
  if (result.success) return { valid: true };
  return { valid: false, error: result.error.issues[0]?.message };
}
