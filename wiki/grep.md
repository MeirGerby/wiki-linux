# grep

## Definition

`grep` searches input lines for patterns and prints matching lines. GNU grep supports several regular-expression modes and options such as line numbers and recursive search.

## Mental Model

Think of `grep` as a line filter: each input line is tested against a pattern, and selected lines are emitted. Its regular-expression syntax is distinct from shell filename globbing.

## Example

```sh
grep -n 'error' app.log
```

This prints matching lines with their line numbers.

## Related Concepts

- [[sed]]
- [[awk]]
- [[find]]
- [[command-cheatsheet]]

## Sources

- [[raw/grep]]
