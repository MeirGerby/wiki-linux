# find

## Definition

`find` searches directory hierarchies and evaluates expressions against filesystem entries, allowing selection and actions such as printing matching paths.

## Mental Model

Treat `find` as a traversal followed by a per-entry test: choose a starting point, add predicates such as name or type, and optionally perform an action. The expression order and action matter.

## Example

```sh
find . -type f -name '*.log' -print
```

This prints regular files under the current directory whose names end in `.log`.

## Related Concepts

- [[grep]]
- [[du]]
- [[command-cheatsheet]]

## Sources

- [[raw/find]]
