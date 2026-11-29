# Checksums (sha256sum, md5sum)

Source: written reference notes (general knowledge); no single external
document.
Retrieved: 2026-11-29

---

## Overview


A checksum command hashes a file and prints a short fixed-length value.
Two files with the same hash are, for practical purposes, identical;
this is the usual way to confirm a download matches the original
without comparing every byte. `sha256sum` is preferred for integrity
checks; `md5sum` is faster but weaker and unsuitable where someone
could deliberately forge a match.

## Basic Examples

**Print the SHA-256 checksum of a file**

```sh
sha256sum image.iso
```

**Verify a file against a published .sha256 file**

```sh
sha256sum -c image.iso.sha256
```

**Compare two files by their checksums**

```sh
diff <(sha256sum file1.iso | cut -d" " -f1) <(sha256sum file2.iso | cut -d" " -f1)
```
