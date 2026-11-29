# Comparing files

Source: written reference notes (general knowledge); no single external
document.
Retrieved: 2026-11-29

---

## Overview


This folder collects commands for telling whether two files, or two
directories, are the same or different, and for seeing exactly what
differs. Pick a tool by what you need to know:

- A readable list of changed lines: [[diff]].
- Whether two files are byte-identical, and where the first difference
  is: [[cmp]].
- Which lines are only in one sorted file, or in both: [[comm]].
- Whether a large file (an ISO, an archive) matches a known-good copy,
  without comparing every byte yourself: checksum (`sha256sum`,
  `md5sum`).
- Which files differ between two directories, including one still only
  on your computer: `rsync` in dry-run mode.
- A side-by-side visual view: `meld`.

These are read-only inspection commands. The examples below do not
change any files unless noted.

## Basic Examples

**Compare two text files line by line**

```sh
diff file1.txt file2.txt
```

**Check whether two files are byte-identical**

```sh
cmp file1.bin file2.bin
```
