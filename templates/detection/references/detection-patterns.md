# Detection Patterns & Templates

## Core Elements (always include)

- Objective (what behavior we are detecting)
- Data source + table + fields
- Logic (KQL / Sigma / pseudocode)
- ATT&CK technique(s)
- False positive analysis
- Validation / test plan
- Response / triage guidance

## KQL Style Notes

- Use meaningful table aliases
- Prefer time filters early
- Add comments for complex logic
- Include example events in comments when possible

## Example Skeleton

```
| where TimeGenerated > ago(1d)
| where ... 
| summarize ...
```

Customize per data source (Defender, Sentinel, etc.).