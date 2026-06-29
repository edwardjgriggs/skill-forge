# Engineering Patterns

## Review Checklist

- [ ] Correctness & edge cases
- [ ] Security (input, authz, secrets)
- [ ] Performance & scalability
- [ ] Maintainability & readability
- [ ] Test coverage & quality
- [ ] Observability & error handling

## Common Anti-Patterns

- Over-engineering for hypothetical scale
- Magic numbers / strings without constants
- Missing error handling at boundaries
- Tight coupling to external services without abstraction

## Output Standards

When producing code or designs, include:
- Assumptions
- Trade-offs
- How to test / validate
- Rollback considerations (for infra / data changes)