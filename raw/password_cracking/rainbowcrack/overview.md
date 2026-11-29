# RainbowCrack

Source: written reference notes (general knowledge); no single external
document.
Retrieved: 2026-11-29

---

## Overview


RainbowCrack cracks hashes using precomputed "rainbow tables": large
files that trade disk space for speed, built once with `rtgen` and
then reused instantly with `rcrack` instead of recomputing hashes for
every attempt. It only works for the exact hash algorithm, charset,
and length range a table was built for, and tables for common
parameters can be very large.

## Basic Examples

**Generate a rainbow table for lowercase, 1-7 character MD5 passwords**

```sh
rtgen md5 loweralpha 1 7 0 3800 33554432 0
```

**Crack hashes using the generated tables**

```sh
rcrack *.rt -f hashes.txt
```
