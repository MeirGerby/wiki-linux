# crunch

Source: written reference notes (general knowledge); no single external
document.
Retrieved: 2026-11-29

---

## Overview


`crunch` generates a wordlist of every possible combination for a
given character set and length range. It is exhaustive rather than
targeted: useful for short, fully-specified spaces such as 4-digit
PINs, but the output grows extremely fast with length, so it is
impractical for long or unconstrained passwords.

**Only use these tools against systems and accounts you own or are
explicitly authorized to test** (your own lab, a CTF, or a written
pentest engagement). Running them against accounts or services you do
not control is unauthorized access in most jurisdictions. Examples
below use placeholder targets such as `192.0.2.10` (a documentation
address) and local files; they are not instructions for targeting a
real service.

## Basic Examples

**Generate every lowercase string from 6 to 8 characters**

```sh
crunch 6 8 abcdefghijklmnopqrstuvwxyz -o wordlist.txt
```

**Generate every 4-digit PIN**

```sh
crunch 4 4 0123456789 -o pins.txt
```

**Generate from a pattern: 2 letters then 2 digits**

```sh
crunch 4 4 -t @@%% -o pattern.txt
```
