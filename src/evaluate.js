import { tokenize } from './tokenize.js';

const PRECEDENCE = { '+': 1, '-': 1, '*': 2, '/': 2 };

function apply(op, left, right) {
  switch (op) {
    case '+': return left + right;
    case '-': return left - right;
    case '*': return left * right;
    case '/':
      if (right === 0) throw new RangeError('Division by zero');
      return left / right;
    default: throw new SyntaxError(`Unknown operator ${op}`);
  }
}

export function evaluate(expression) {
  const tokens = tokenize(expression);
  const output = [];
  const operators = [];
  let expectOperand = true;

  for (let idx = 0; idx < tokens.length; idx++) {
    const token = tokens[idx];
    const prev = tokens[idx - 1];

    if (token.type === 'number') {
      if (!expectOperand) throw new SyntaxError('Missing operator before number');
      output.push(token);
      expectOperand = false;
      continue;
    }

    if (token.type === 'operator') {
      if (expectOperand) {
        if (prev && prev.type === 'operator') throw new SyntaxError('Consecutive operators');
        if (token.value !== '-' && token.value !== '+') {
          throw new SyntaxError(`Operator ${token.value} has no left operand`);
        }
        output.push({ type: 'number', value: 0 });
      }
      while (
        operators.length > 0 &&
        operators[operators.length - 1].type === 'operator' &&
        PRECEDENCE[operators[operators.length - 1].value] >= PRECEDENCE[token.value]
      ) {
        output.push(operators.pop());
      }
      operators.push(token);
      expectOperand = true;
      continue;
    }

    if (token.type === 'lparen') {
      if (!expectOperand) throw new SyntaxError('Missing operator before parenthesis');
      operators.push(token);
      expectOperand = true;
      continue;
    }

    if (token.type === 'rparen') {
      if (expectOperand) throw new SyntaxError('Empty or incomplete parenthesis');
      while (operators.length > 0 && operators[operators.length - 1].type !== 'lparen') {
        output.push(operators.pop());
      }
      if (operators.length === 0) throw new SyntaxError('Unmatched closing parenthesis');
      operators.pop();
      expectOperand = false;
    }
  }

  if (expectOperand && tokens.length > 0) throw new SyntaxError('Expression ends with an operator');

  while (operators.length > 0) {
    const op = operators.pop();
    if (op.type === 'lparen') throw new SyntaxError('Unmatched opening parenthesis');
    output.push(op);
  }

  const stack = [];
  for (const token of output) {
    if (token.type === 'number') {
      stack.push(token.value);
      continue;
    }
    const right = stack.pop();
    const left = stack.pop();
    if (left === undefined || right === undefined) throw new SyntaxError('Malformed expression');
    stack.push(apply(token.value, left, right));
  }

  if (stack.length !== 1) throw new SyntaxError('Malformed expression');
  const result = stack[0];
  if (!Number.isFinite(result)) throw new RangeError('Result is not finite');
  return result;
}
