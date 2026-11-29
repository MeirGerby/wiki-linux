# hashcat

Source: written reference notes (general knowledge); no single external
document.
Retrieved: 2026-11-29

---

## Overview


**Note:** this folder is named `sashcat`; the actual tool is almost
certainly **hashcat** (the command is `hashcat`), kept as the folder
name was given.

`hashcat` is a hash-cracking tool that uses the GPU (and CPU) for very
high guess rates, supporting dictionary, mask (see [[maskprocessor]]),
combination, and hybrid attacks across hundreds of hash types,
identified by a numeric `-m` mode.

## Basic Examples

**Dictionary attack on MD5 hashes (mode 0, attack 0)**

```sh
hashcat -m 0 -a 0 hashes.txt wordlist.txt
```

**Mask attack on NTLM hashes (mode 1000, attack 3)**

```sh
hashcat -m 1000 -a 3 hashes.txt ?u?l?l?l?l?d?d
```

**Show passwords already cracked for a hash file**

```sh
hashcat -m 0 --show hashes.txt
```
