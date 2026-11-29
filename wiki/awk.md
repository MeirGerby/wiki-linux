# awk

## Definition

`awk` is a pattern scanning and processing language for structured text. It reads records (lines by default), splits each record into fields, tests patterns, and runs corresponding actions.

## Mental Model

Think of an awk program as a loop over records: match each record against rules, then process its fields. `$0` is the full record; `$1`, `$2`, and later fields refer to fields split using `FS` (or `-F`). `BEGIN` and `END` actions handle setup and final work.

## Example

```sh
awk -F: '{ print $1 }' /etc/passwd
```

This prints the first colon-separated field from each record.

## Related Concepts

- [[grep]]
- [[sed]]
- [[find]]
- [[command-cheatsheet]]

## Sources

- [[raw/awk]]
