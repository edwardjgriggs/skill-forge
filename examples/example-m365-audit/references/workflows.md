# Ops / M365 Workflow Patterns

## Common Patterns

- Discovery → Impact assessment → Draft → Approval → Execute → Verify → Document
- Use read-only first (Get-*, Search-*, Export-*)
- For bulk changes: test with -WhatIf or small batches first

## Safety Checklist

- [ ] Required permissions documented
- [ ] Pre-check command provided
- [ ] Rollback plan described
- [ ] Evidence / log location specified

## PowerShell Tips

- Use Microsoft.Graph for modern workloads when possible.
- Prefer functions and modules over one-off scripts for reuse.
- Output objects, not just strings, for downstream automation.