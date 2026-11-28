# calc-core

A dependency-free expression evaluation core for calculators. Pure functions,
no browser globals, no build step, no dependencies. Node 18+ and any browser
that supports ES modules.

The original browser calculator kept its state machine, display and arithmetic
in one file. `calc-core` pulls the arithmetic out into a small, testable library
so the expression logic can be reused, embedded and reasoned about on its own.

## Install

```bash
npm install @[SEU_HANDLE]/calc-core
```

## Usage

```js
import { evaluate, tokenize } from '@[SEU_HANDLE]/calc-core';

evaluate('2+3*4');        // 14
evaluate('(2+3)*4');      // 20
evaluate('-5+8');         // 3
evaluate('((1+2)*(3+4))/2'); // 10.5

tokenize('1+2');
// [
//   { type: 'number', value: 1 },
//   { type: 'operator', value: '+' },
//   { type: 'number', value: 2 },
// ]
```

## API

| Export | Signature | Returns | Throws |
| --- | --- | --- | --- |
| `tokenize` | `(input: string) => Token[]` | `Token[]` | `SyntaxError` on unexpected characters, lone or doubled decimal points |
| `evaluate` | `(expression: string) => number` | finite `number` | `SyntaxError` on malformed expressions; `RangeError` on division by zero or non-finite results |

`Token` is `{ type: 'number' \| 'operator' \| 'lparen' \| 'rparen', value: number \| string }`.
Operators are `+`, `-`, `*`, `/`. Whitespace is ignored. Unary `+` and `-` are
accepted at the start of an expression or immediately after an opening
parenthesis; consecutive binary operators (`2++3`) are rejected as
`SyntaxError`. Floating point follows IEEE-754 (`0.1+0.2` returns
`0.30000000000000004`) — rounding for display is the caller's job.

`evaluate` uses a shunting-yard pass followed by a stack evaluator. Complexity
is O(n) in expression length, with O(n) peak memory for the token and operator
queues. Both exports are pure: same input, same output, no side effects.

## Why a separate core

Browser calculators usually mix three concerns — input state, display state and
arithmetic. That makes chained operations (`2+3*4`) subtly wrong and makes the
arithmetic impossible to test without a DOM. Splitting the parser out fixes
precedence, gives parentheses and unary operators for free, and lets the same
code run in Node, in a worker, or behind an API.

## Browser adapter

`demo/serve.js` serves the original calculator UI wired to this core. The UI
layer stays responsible for keystrokes, display and reset state; the library
owns only the arithmetic.

```bash
npm run demo
```

## Tests

```bash
node --test
npm run lint
```

12 cases covering precedence, parentheses, decimals, unary operators,
whitespace, division by zero and six malformed-input shapes. CI runs the suite
against Node 18, 20 and 22 on every push and pull request.

## Project status

Sole-maintained. Issues and pull requests are triaged weekly. See
[CONTRIBUTING.md](CONTRIBUTING.md) for the test-first workflow and
[CHANGELOG.md](CHANGELOG.md) for release history.
