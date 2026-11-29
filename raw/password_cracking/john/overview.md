# John the Ripper

Source: written reference notes (general knowledge); no single external
document.
Retrieved: 2026-11-29

---

## Overview


`john` cracks password hashes offline: given a file of hashes (for
example, extracted from a `shadow` file or a document), it tries
candidate passwords from a wordlist, from built-in rules that mutate
words, or by brute force, and checks each against the hash. Being
offline, it has no network rate limit and its speed depends only on
your hardware and the hash algorithm.

## Basic Examples

**Crack hashes using a wordlist**

```sh
john --wordlist=wordlist.txt hashes.txt
```

**Crack using John's default wordlist and mutation rules**

```sh
john --wordlist=wordlist.txt --rules hashes.txt
```

**Show passwords John has already cracked**

```sh
john --show hashes.txt
```
