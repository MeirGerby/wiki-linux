# ncrack

Source: written reference notes (general knowledge); no single external
document.
Retrieved: 2026-11-29

---

## Overview


`ncrack`, from the Nmap project, is an online authentication-cracking
tool built for testing large numbers of hosts efficiently, with
network-aware timing controls so large scans do not overwhelm a target
or the tester's own connection.

**Only use these tools against systems and accounts you own or are
explicitly authorized to test** (your own lab, a CTF, or a written
pentest engagement). Running them against accounts or services you do
not control is unauthorized access in most jurisdictions. Examples
below use placeholder targets such as `192.0.2.10` (a documentation
address) and local files; they are not instructions for targeting a
real service.

## Basic Examples

**Brute-force SSH on a single host**

```sh
ncrack -p 22 --user admin -P wordlist.txt 192.0.2.10
```

**Scan a whole subnet for weak FTP logins**

```sh
ncrack -p 21 --user admin -P wordlist.txt 192.0.2.0/24
```
