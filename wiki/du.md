# du

## Definition

`du` estimates the file space used by files and directories. Its output depends on options controlling traversal, units, and which entries are reported.

## Mental Model

Think of `du` as walking a filesystem subtree and totaling storage attributed to entries. Use it to locate large directories; distinguish apparent file length from allocated storage when interpreting size options and filesystem behavior.

## Example

```sh
du -sh *
```

On GNU/Linux, this reports a human-readable total for each entry in the current directory.

## Related Concepts

- [[find]]
- [[command-cheatsheet]]
- [[git-rev-list]]

## Sources

- [[raw/du]]
