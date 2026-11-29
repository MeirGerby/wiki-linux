# meld

Source: written reference notes (general knowledge); no single external
document.
Retrieved: 2026-11-29

---

## Overview


`meld` is a graphical diff and merge tool. It shows two or three files,
or two directories, side by side with differences highlighted, and
lets you edit and merge changes interactively. It needs a graphical
session; it will not run over a plain SSH terminal without X
forwarding or a similar setup.

## Basic Examples

**Compare two files visually**

```sh
meld file1.txt file2.txt
```

**Compare three files (useful for merge conflicts)**

```sh
meld base.txt mine.txt theirs.txt
```

**Compare two directories visually**

```sh
meld dir1/ dir2/
```
