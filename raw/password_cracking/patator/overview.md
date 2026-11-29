# patator

Source: written reference notes (general knowledge); no single external
document.
Retrieved: 2026-11-29

---

## Overview


`patator` is a modular online brute-forcer: instead of one tool per
protocol, each protocol is a module (`ssh_login`, `ftp_login`,
`http_fuzz`, and many more) configured with explicit `key=value`
arguments, which makes it flexible for less common or custom login
flows that tools like Hydra do not model directly.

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
patator ssh_login host=192.0.2.10 user=admin password=FILE0 0=wordlist.txt
```

**Stop after the first valid combination is found**

```sh
patator ftp_login host=192.0.2.10 user=admin password=FILE0 0=wordlist.txt -x ignore:mesg="Login incorrect"
```
