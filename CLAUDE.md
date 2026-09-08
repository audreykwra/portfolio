## Non-Negotiable Style Rules

- Always use Title Case for user-facing titles and labels, especially frontend content such
  as section headings and button text.
- Never use ternary operators.
- Always use curly braces for `if` statements, even for single statements.

```ts
// Correct
if (ready) {
  return;
}

// Incorrect
if (ready) return;

// Incorrect
const status = ready ? 'Ready' : 'Pending';
```

- Comments must explain **why**, not **what**.

```ts
// Correct: Re-check the limit inside the transaction because two downloads can claim the last slot at once.
await claimDownloadSlot(tx, shareId);

// Incorrect: Claim a download slot.
await claimDownloadSlot(tx, shareId);
```

- Do not use shell scripts or platform-specific shell commands. Development tooling must
  work on Windows, macOS, and Linux.
- Do not run Git commands unless explicitly requested.

## Engineering Principles

- Use strict TypeScript and avoid `any`.
- Prefer readable control flow over clever or compact code.
- Keep third-party and vendor-specific logic isolated from core domain logic.
- Keep secrets, credentials, tokens, and sensitive data out of source code, logs, stored
  files, and tests.
- Do not add infrastructure, dependencies, interfaces, or abstractions without a concrete
  need. Reuse existing modules first.
- Keep background jobs idempotent and safe to retry.
- Preserve transaction boundaries for concurrent or security-sensitive database operations.
- Keep changes scoped to the task being implemented.
- Update documentation when APIs, architecture, configuration, or user-visible behavior
  changes.
- Do not claim unfinished or unverified functionality is implemented.