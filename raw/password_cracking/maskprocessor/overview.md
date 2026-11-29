# maskprocessor

Source: written reference notes (general knowledge); no single external
document.
Retrieved: 2026-11-29

---

## Overview


`maskprocessor` (`mp64`) generates candidate passwords from a mask
that describes each character position: `?l` lowercase, `?u`
uppercase, `?d` digit, `?s` symbol. This is far more efficient than
plain brute force when you know or can guess a password's shape (for
example, "one capital letter, then letters, then two digits"), and its
output is usually piped into a cracker such as John or hashcat rather
than saved in full.

## Basic Examples

**Generate candidates: 1 uppercase, 3 lowercase, 2 digits**

```sh
mp64 ?u?l?l?l?d?d -o masklist.txt
```

**Pipe candidates straight into John instead of saving them**

```sh
mp64 ?u?l?l?l?l?d?d | john --stdin hashes.txt
```
