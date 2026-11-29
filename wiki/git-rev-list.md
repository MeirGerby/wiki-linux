# git rev-list

## Definition

`git rev-list` lists the commits reachable by following parent links from the commits you give it, and excludes those reachable from commits marked with `^`. By default, the output is in reverse chronological order. It can build and traverse commit ancestry graphs, and its options serve commands as different as `git bisect` and `git repack`.

## Mental Model

Think of it as a set operation:

- Collect everything reachable from the included commits.
- Subtract everything reachable from the `^` commits.
- Apply any further limits, such as options or paths.

`git rev-list foo bar ^baz` means "commits reachable from `foo` or `bar`, but not from `baz`".

## Example

```sh
git rev-list @{upstream}..HEAD
```

This lists the commits that are on the current branch but not on its upstream branch.

## Range Notation

- `A..B` is short for `^A B`. For example, `origin..HEAD` is the same as `HEAD ^origin`.
- `A...B` is the symmetric difference, useful for merges. It is the same as `A B --not $(git merge-base --all A B)`.
- `--not` reverses the meaning of `^` for the revisions after it, up to the next `--not`.

## Comparing Two Sides

These work with a symmetric difference such as `A...B`.

- `--left-right`: marks left-side commits with `<` and right-side commits with `>`.
- `--left-only`, `--right-only`: list one side only.
- `--cherry-pick`: omits commits that introduce the same change as a commit on the other side.
- `--cherry-mark`: keeps them, marking equivalent commits `=` and others `+`.
- `--cherry`: same as `--right-only --cherry-mark --no-merges`.
- `--boundary`: also shows excluded boundary commits, prefixed with `-`.
- `--count`: prints only the number of commits. With `--left-right`, it prints one count for each side.

## Choosing Starting Points

- `--all`: all refs in `refs/`, plus `HEAD`.
- `--branches`, `--tags`, `--remotes`: that group of refs, with an optional pattern.
- `--glob=<pattern>`: refs that match a shell glob.
- `--exclude=<pattern>`: removes matches from the next `--all`, `--branches`, `--tags`, `--remotes`, or `--glob`. Put it before that option.
- `--reflog`: objects mentioned by reflogs.
- `--stdin`: also reads revisions from standard input.

## Limiting Commits

Adding more limiting options usually narrows the output, unless an option says otherwise. Limits apply before ordering and formatting options such as `--reverse`.

- Number: `-n <number>` or `--max-count=<number>`; `--skip=<number>`; `--max-count-oldest=<number>` for the last ones that would be shown.
- Date: `--since` or `--after`; `--until` or `--before`. `--since-as-filter` checks every commit in the range instead of stopping at the first older one.
- People: `--author=<pattern>`, `--committer=<pattern>`. Repeating one of these matches any of its patterns.
- Message: `--grep=<pattern>`. Repeated patterns match any one; `--all-match` requires all; `--invert-grep` selects messages that do not match.
- Pattern type: basic regular expressions by default; `-E` extended, `-F` fixed strings, `-P` Perl-compatible (needs support compiled into Git); `-i` ignores case.
- Parents: `--merges` (at least 2), `--no-merges` (at most 1), `--max-parents=0` (root commits), `--min-parents=3` (octopus merges).
- `--first-parent`: follows only the first parent of a merge.
- Paths: `git rev-list HEAD -- Documentation/` lists commits that touched that directory. See [[git-history-simplification]].

## Ordering

- Default: reverse chronological order.
- `--date-order`, `--author-date-order`: no parent appears before all its children are shown; otherwise ordered by commit or author time.
- `--topo-order`: the same parent rule, and it avoids mixing parallel lines of history.
- `--reverse`: reverses the selected commits. It cannot be combined with `--walk-reflogs`.
- `-g` or `--walk-reflogs`: walks reflog entries, newest first, instead of ancestry. Exclusions and ranges cannot be used with it.

## Bisection Helpers

- `--bisect`: outputs one commit roughly halfway between the included and excluded commits. Testing new midpoints repeatedly finds the change that introduced a regression, by binary search. It also uses the bisection refs in `refs/bisect/`.
- `--bisect-vars`: prints the midpoint and counts as shell variable assignments.
- `--bisect-all`: lists all candidates ordered by distance, so you can pick another one if a commit cannot be tested.

## Objects and Repository Size

These object options mainly serve repository packing.

- `--objects`: also lists the objects referenced by the commits. `--objects foo ^bar` means the objects you need if you have `bar` but not `foo`.
- `--filter=<spec>`: omits some objects, for example `blob:none`, `blob:limit=1k`, `tree:<depth>`, or `object:type=<type>`. Explicitly named objects are still printed unless you add `--filter-provided-objects`.
- `--missing=<action>`: controls what happens with missing objects. The default is `error`; other values include `allow-any`, `allow-promisor`, `print`, and `print-info`.
- `--disk-usage` or `--disk-usage=human`: prints the total on-disk bytes of the selected commits or objects. See [[du]] for measuring files and directories.

This source example reports the size of what each ref adds beyond `HEAD`, which can reveal accidentally committed large files:

```sh
git for-each-ref --format='%(refname)' |
while read branch
do
    size=$(git rev-list --disk-usage --objects HEAD..$branch)
    echo "$size $branch"
done |
sort -n
```

## Output

- `--oneline`, `--pretty`, `--format`: see [[git-pretty-formats]].
- `--graph`: draws a text graph. It implies `--topo-order`, rewrites parents, and cannot be combined with `--no-walk`.
- `--parents`, `--children`: also print parents or children, and turn on parent rewriting.
- `--quiet`: prints nothing, so a script can test the exit status to check whether a range is fully connected.
- `-z`: separates records with NUL bytes. It works only with the `--objects`, `--boundary`, and `--missing` output options.

## Source Notes

- In the `--disk-usage` description, the raw file splits the equivalent command over separate lines. It appears to mean piping into `git cat-file --batch-check='%(objectsize:disk)'`. This reading is an inference from the garbled text. The source says `--disk-usage` is much faster.
- The source was retrieved on 2026-11-16. Option support can differ between Git versions (general knowledge).

## Related Concepts

- [[git-branch]]
- [[git-history-simplification]]
- [[git-pretty-formats]]
- [[du]]

## Sources

- [[raw/rev-list]]
