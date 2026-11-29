# hydra (SSH)

Source: written reference notes (general knowledge); no single external
document.
Retrieved: 2026-11-29

---

## Overview


This is [[hydra]] used against the `ssh` service module. SSH servers
commonly rate-limit or lock out repeated failed logins, so this is
slow and noisy compared to offline cracking, and is typically used
only to confirm weak or default credentials during authorized testing.

**Only use these tools against systems and accounts you own or are
explicitly authorized to test** (your own lab, a CTF, or a written
pentest engagement). Running them against accounts or services you do
not control is unauthorized access in most jurisdictions. Examples
below use placeholder targets such as `192.0.2.10` (a documentation
address) and local files; they are not instructions for targeting a
real service.

## Basic Examples

**Brute-force an SSH login with 4 parallel connections**

```sh
hydra -l admin -P wordlist.txt -t 4 ssh://192.0.2.10
```

**Try a specific non-default SSH port**

```sh
hydra -l admin -P wordlist.txt -s 2222 ssh://192.0.2.10
```
