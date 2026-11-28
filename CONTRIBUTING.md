# Contributing

Thanks for taking the time. The core is intentionally small and dependency-free;
please keep it that way.

## Getting started

```bash
git clone https://github.com/[SEU_HANDLE]/calc-core.git
cd calc-core
node --test
```

No install step, no dependencies, no build step. Node 18 or newer.

## Pull requests

1. Open an issue first describing the edge case or behaviour you want to change.
2. Add a test in `test/` that fails before your fix and passes after it.
3. Run `node --test` and `npm run lint`.
4. Keep `src/` free of dependencies and browser globals — the same core is used
   by the browser demo and by Node consumers.
5. Update `CHANGELOG.md` under an `Unreleased` heading.

## Reporting bugs

Include the exact expression, the result you got and the result you expected.
Expression edge cases (unary operators, nested parentheses, floating point,
division by zero) are the most useful reports.
