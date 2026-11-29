# Git history simplification

## Definition

When you filter history by path, Git chooses which commits to show and how to connect them. This applies to [[git-rev-list]]. For the paths you give, a commit is TREESAME to a parent if the filtered content is the same, and !TREESAME if it differs. A root commit is compared with an empty tree.

## Mental Model

The default mode tells the shortest story that explains the final content. At a merge, if one parent is TREESAME, Git follows only that parent (only one, even if several match). The other sides are never walked. So a commit that really changed a file can be missing from its history. Other modes keep more of what happened.

## Example

```sh
git rev-list --full-history --simplify-merges HEAD -- file.txt
```

This command is built from the source's options. It keeps the side branches, then removes merges that add nothing to the history of `file.txt`.

The source's example has this graph, filtered for a file `foo`. The top line follows each merge's first parent.

```text
      .-A---M---N---O---P---Q
     /     /   /   /   /   /
    I     B   C   D   E   Y
     \   /   /   /   /   /
      `-------------'   X
```

The default mode reduces it to:

```text
      .-A---N---O
     /     /   /
    I---------D
```

`B` disappears because its merge `M` follows only one TREESAME parent.

## Modes

- Default: the simplest history that explains the final tree.
- `--full-history` without parent rewriting: follows every parent of a merge. It lists the selected commits without showing how they connect.
- `--full-history` with parent rewriting (`--parents` or `--children`): always includes merges, and rewrites their parents to skip commits that are left out.
- `--dense`: includes walked commits that are not TREESAME to any parent.
- `--sparse`: includes all walked commits. Without `--full-history`, merges are still simplified.
- `--simplify-merges`: used with `--full-history`; removes merges that contribute nothing. It must walk the whole history before it returns any result, so it can be hard to use in very large repositories.
- `--show-pulls`: adds each merge that differs from its first parent but is TREESAME to a later parent. These merges "pulled" a change into a branch. This helps when you need to find which merge brought a change in, or made another change disappear. It can be combined with `--simplify-merges`.
- `--ancestry-path[=<commit>]`: in a range, keeps only the given commit, its ancestors, and its descendants. Without a value, it uses the excluded end of the range. You can repeat it.
- `--simplify-by-decoration`: shows the broad shape of history, based on commits that have refs. See Source Conflict.

## When to Use What

- A commit that changed a file is missing: try `--full-history`, with `--simplify-merges` to reduce noise.
- You need the merge that brought in a change: use `--show-pulls`.
- A bug started in commit `D` and you want the affected commits up to `M`: use `--ancestry-path D..M`. A plain `D..M` also includes commits that do not descend from `D`.

## Source Conflict

The source describes `--simplify-by-decoration` in two ways. The option list says it selects commits referred to by some branch or tag. The longer explanation says it omits commits that are not referenced by tags. The longer explanation also keeps commits that change the given paths. The source does not settle the difference between "branch or tag" and "tags".

## Related Concepts

- [[git-rev-list]]

## Sources

- [[raw/rev-list]]
