const DIGIT = /[0-9]/;

export function tokenize(input) {
  const tokens = [];
  let i = 0;

  while (i < input.length) {
    const ch = input[i];

    if (ch === ' ') {
      i += 1;
      continue;
    }

    if (DIGIT.test(ch) || ch === '.') {
      let literal = '';
      let dots = 0;
      while (i < input.length && (DIGIT.test(input[i]) || input[i] === '.')) {
        if (input[i] === '.') {
          dots += 1;
          if (dots > 1) throw new SyntaxError(`Unexpected second decimal point at index ${i}`);
        }
        literal += input[i];
        i += 1;
      }
      if (literal === '.') throw new SyntaxError(`Lone decimal point at index ${i}`);
      tokens.push({ type: 'number', value: Number(literal) });
      continue;
    }

    if ('+-*/'.includes(ch)) {
      tokens.push({ type: 'operator', value: ch });
      i += 1;
      continue;
    }

    if (ch === '(' || ch === ')') {
      tokens.push({ type: ch === '(' ? 'lparen' : 'rparen', value: ch });
      i += 1;
      continue;
    }

    throw new SyntaxError(`Unexpected character ${JSON.stringify(ch)} at index ${i}`);
  }

  return tokens;
}
