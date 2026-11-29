# hydra (FTP)

Source: written reference notes (general knowledge); no single external
document.
Retrieved: 2026-11-29

---

## Overview


This is [[hydra]] used against the `ftp` service module. FTP sends
credentials in plain text, so this is also commonly used in
authorized testing to confirm that an FTP server is reachable and
whether default or weak credentials work.

**Only use these tools against systems and accounts you own or are
explicitly authorized to test** (your own lab, a CTF, or a written
pentest engagement). Running them against accounts or services you do
not control is unauthorized access in most jurisdictions. Examples
below use placeholder targets such as `192.0.2.10` (a documentation
address) and local files; they are not instructions for targeting a
real service.

## Basic Examples

**Brute-force an FTP login**

```sh
hydra -l admin -P wordlist.txt ftp://192.0.2.10
```

**Try the common anonymous/anonymous FTP login**

```sh
hydra -l anonymous -p anonymous ftp://192.0.2.10
```
