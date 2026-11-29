# comm

Source: written reference notes (general knowledge); no single external
document.
Retrieved: 2026-11-29

---

## Overview


`comm` compares two already-sorted files line by line and prints three
columns: lines only in the first file, lines only in the second, and
lines in both. Sort each file first, or the columns will not line up
correctly.

## Basic Examples

**Sort two files, then compare them**

```sh
sort a.txt > a.sorted; sort b.txt > b.sorted; comm a.sorted b.sorted
```

**Show only the lines common to both files**

```sh
comm -12 a.sorted b.sorted
```

**Show only the lines unique to the first file**

```sh
comm -23 a.sorted b.sorted
```
