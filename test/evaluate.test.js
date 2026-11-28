import test from 'node:test';
import assert from 'node:assert/strict';
import { evaluate, tokenize } from '../src/index.js';

test('single number', () => assert.equal(evaluate('42'), 42));
test('addition and subtraction', () => assert.equal(evaluate('10-3+2'), 9));
test('operator precedence', () => assert.equal(evaluate('2+3*4'), 14));
test('parentheses', () => assert.equal(evaluate('(2+3)*4'), 20));
test('nested parentheses', () => assert.equal(evaluate('((1+2)*(3+4))/2'), 10.5));
test('decimals', () => assert.equal(evaluate('0.1+0.2'), 0.30000000000000004));
test('unary minus', () => assert.equal(evaluate('-5+8'), 3));
test('leading plus', () => assert.equal(evaluate('+3*2'), 6));
test('whitespace is ignored', () => assert.equal(evaluate(' 2 +  3 * 4 '), 14));

test('division by zero throws RangeError', () => {
  assert.throws(() => evaluate('8/0'), RangeError);
});
test('malformed input throws SyntaxError', () => {
  assert.throws(() => evaluate('2++3'), SyntaxError);
  assert.throws(() => evaluate('(2+3'), SyntaxError);
  assert.throws(() => evaluate('2+3)'), SyntaxError);
  assert.throws(() => evaluate('1..2'), SyntaxError);
  assert.throws(() => evaluate('2$3'), SyntaxError);
  assert.throws(() => evaluate(''), SyntaxError);
});

test('tokenizer shape', () => {
  assert.deepEqual(tokenize('1+2'), [
    { type: 'number', value: 1 },
    { type: 'operator', value: '+' },
    { type: 'number', value: 2 },
  ]);
});
