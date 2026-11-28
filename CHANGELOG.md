# Changelog

All notable changes to this project are documented here. Format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and versions follow
[Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.1.0]

### Added
- Parentheses support with nesting and unmatched-paren detection
- Unary `+` / `-` handling
- `SyntaxError` / `RangeError` taxonomy so callers can distinguish bad input
  from arithmetic failures (division by zero, non-finite results)
- CI matrix across Node 18, 20 and 22

### Changed
- Replaced the original single-pass accumulator with a shunting-yard
  parser, which fixes chained-operator edge cases such as `2+3*4`

## [1.0.0]

### Added
- `tokenize()` — dependency-free tokenizer for digits, decimals and `+ - * /`
- `evaluate()` — pure expression evaluator
- 12-case test suite runnable with `node --test`
- README and issue templates
