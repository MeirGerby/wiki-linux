# cmp

Source: written reference notes (general knowledge); no single external
document.
Retrieved: 2026-11-29

---

## Overview


`cmp` compares two files byte by byte. With no output options it
reports only the first byte and line where they differ, or nothing if
they are identical; this makes it quick for checking whether two large
files (such as disk images) are exactly the same.

## Basic Examples

**Check whether two files are identical (silent if so)**

```sh
cmp file1.img file2.img
```

**List every differing byte and its position**

```sh
cmp -l file1.bin file2.bin
```

**Check with no output; use the exit status in a script**

```sh
cmp -s a.txt b.txt && echo identical
```
