# medusa

Source: written reference notes (general knowledge); no single external
document.
Retrieved: 2026-11-29

---

## Overview


`medusa` is an online login brute-forcer similar to [[hydra]], built
around service modules and designed for fast, parallel attempts across
many protocols and hosts at once.

**Only use these tools against systems and accounts you own or are
explicitly authorized to test** (your own lab, a CTF, or a written
pentest engagement). Running them against accounts or services you do
not control is unauthorized access in most jurisdictions. Examples
below use placeholder targets such as `192.0.2.10` (a documentation
address) and local files; they are not instructions for targeting a
real service.

## Basic Examples

**Brute-force an SSH login**

```sh
medusa -h 192.0.2.10 -u admin -P wordlist.txt -M ssh
```

**Brute-force the same login list against several hosts**

```sh
medusa -H hosts.txt -u admin -P wordlist.txt -M ftp
```
