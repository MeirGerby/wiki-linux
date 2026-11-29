# diff

Source: written reference notes (general knowledge); no single external
document.
Retrieved: 2026-11-29

---

## Overview


`diff` compares two files (or, with `-r`, two directories) and prints
the lines that differ. Plain output shows line ranges and the raw
lines; `-u` (unified) shows a few lines of context around each change,
which is the format most patch tools expect.

## Basic Examples

**Show line-by-line differences**

```sh
diff file1.txt file2.txt
```

**Show a unified diff with 3 lines of context**

```sh
diff -u3 old.conf new.conf
```

**Compare two directories recursively**

```sh
diff -r dir1/ dir2/
```

**Save a diff as a patch file**

```sh
diff -u original.txt updated.txt > changes.patch
```
