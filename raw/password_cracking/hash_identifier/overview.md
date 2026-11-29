# hash-identifier

Source: written reference notes (general knowledge); no single external
document.
Retrieved: 2026-11-29

---

## Overview


`hash-identifier` (and the newer `hashid`) looks at a hash string's
length and character set and lists which hash algorithms it could be
(MD5, SHA-1, NTLM, bcrypt, and others). It is a best guess based on
format, not a certain answer, since several algorithms share the same
length.

## Basic Examples

**Identify a hash interactively**

```sh
hash-identifier
```

**Identify a hash directly (newer hashid tool)**

```sh
hashid 5f4dcc3b5aa765d61d8327deb882cf99
```
