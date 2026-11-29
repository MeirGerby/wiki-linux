# hydra

Source: written reference notes (general knowledge); no single external
document.
Retrieved: 2026-11-29

---

## Overview


`hydra` is an online login brute-forcer: it tries many username and
password combinations against a live network service (SSH, FTP, HTTP
forms, and dozens of other protocols) until one works or the list is
exhausted. Because each attempt is a real network request, it is
slower than offline cracking and easy to notice in logs, and can lock
out accounts.

**Only use these tools against systems and accounts you own or are
explicitly authorized to test** (your own lab, a CTF, or a written
pentest engagement). Running them against accounts or services you do
not control is unauthorized access in most jurisdictions. Examples
below use placeholder targets such as `192.0.2.10` (a documentation
address) and local files; they are not instructions for targeting a
real service.

## Basic Examples

**Try one username against a password list over SSH**

```sh
hydra -l admin -P wordlist.txt ssh://192.0.2.10
```

**Try a username list against a password list, 4 parallel tasks**

```sh
hydra -L users.txt -P wordlist.txt -t 4 ftp://192.0.2.10
```

See also the protocol-specific notes in [[hydra_ftp]], [[hydra_http]], and [[hydra_ssh]].
