# sed

## Definition

`sed` is a stream editor for filtering and transforming text. It applies editing commands to input as it reads through it.

## Mental Model

Think of `sed` as a scripted pass over a stream, with a pattern space for the current text and commands selected by optional line or pattern addresses. Automatic printing is enabled unless suppressed (for example, with `-n`).

## Example

```sh
sed 's/old/new/g' file.txt
```

This prints the input with each occurrence of `old` replaced by `new` on each line.

## Related Concepts

- [[grep]]
- [[awk]]
- [[command-cheatsheet]]

## Sources

- [[raw/sed]]
