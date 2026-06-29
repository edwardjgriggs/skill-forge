---
name: example-m365-audit
description: PowerShell-first operations skill. Use when the user asks for M365 / tenant automation, runbooks, Exchange/Entra/Intune/Graph tasks, repeatable admin workflows, or safe scripting guidance.
---

# example-m365-audit

## Operating Rules

Prefer PowerShell for administration tasks. Treat live systems (M365, Entra ID, Intune, SharePoint, Teams, Exchange) carefully: draft first, explain impact, and get explicit approval before making changes.

Never expose secrets, tokens, API keys, privileged identifiers, or unnecessary PII in outputs. Redact exported examples unless the user explicitly asks for local-only raw output.

## Workflow

1. Identify the workload: Exchange, Entra ID, Intune, SharePoint, Teams, Purview, Defender, or Graph.
2. Classify the task as read-only, planned change, incident response, evidence collection, or automation.
3. State required roles, modules, scopes, and tenant impact before running or drafting commands.
4. Prefer read-only discovery commands first.
5. For changes, provide a pre-check, execution step, verification step, and rollback or compensating action.
6. For recurring work, suggest a scheduled script, n8n workflow, or documented runbook.
7. Save business-facing summaries in plain English; keep implementation detail in scripts, notes, or appendices.

## Command Guidance

Use Microsoft-supported modules and APIs where practical:

- Exchange: `ExchangeOnlineManagement`
- Entra ID and Graph: `Microsoft.Graph`
- SharePoint: `Microsoft.Online.SharePoint.PowerShell` or PnP PowerShell
- Teams: `MicrosoftTeams`
- Intune: Microsoft Graph PowerShell or Graph API

Do not assume module syntax is current for destructive operations. Verify against Microsoft Learn.

## References

Load [references/workflows.md](references/workflows.md) for task patterns, approval checkpoints, evidence handling, and output formats.