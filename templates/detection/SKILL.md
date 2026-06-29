---
name: {{name}}
description: Detection engineering skill. Use when creating, reviewing or tuning KQL, Sigma rules, mapping to MITRE ATT&CK, writing detection documentation, or planning validation tests.
---

# {{name}}

## Operating Rules

Build detections around observable behavior, not tool names alone. Prefer precise telemetry, defensible logic, clear exclusions, and an explicit validation plan.

Do not claim coverage without naming the data source, fields, expected event shape, and test method. If telemetry is unknown, state assumptions and ask for sample logs or schema.

## Workflow

1. Define the behavior, threat objective, and ATT&CK technique if known.
2. Identify required telemetry, tables, fields, and collection prerequisites.
3. Draft the detection logic in the target format: KQL, Sigma, pseudo-logic, or rule documentation.
4. Add false-positive analysis and tuning options.
5. Add validation steps using benign simulation, known test data, or historical hunting.
6. Add response guidance: triage questions, enrichment, escalation criteria, and containment considerations.
7. Produce a concise business-facing summary when the output is for managers, auditors, or recruiters.

## Output Standards

For every detection, include:

- Objective
- Data sources
- Logic
- ATT&CK mapping
- False positives
- Tuning notes
- Severity and confidence
- Validation plan
- Response notes

## References

Load [references/detection-patterns.md](references/detection-patterns.md) for detection templates, KQL style, tuning rules, and documentation examples.