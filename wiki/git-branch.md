# git branch and show-branch

## Definition

A Git branch is a movable reference to a commit. The source manual is specifically `git-show-branch`, a command that displays branches and their commits to compare their histories.

## Mental Model

Think of branch names as labels pointing into the commit graph. `git show-branch` gives a compact view of selected branch histories and their relationships; it does not create or switch branches.

## Example

```sh
git show-branch --all
```

This asks Git to display the branch histories it can find, including remote-tracking branches.

## Related Concepts

- [[grep]]
- [[command-cheatsheet]]
- [[git-rev-list]]

## Sources

- [[raw/git branch]]
