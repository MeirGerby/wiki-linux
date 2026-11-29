# hydra (HTTP)

Source: written reference notes (general knowledge); no single external
document.
Retrieved: 2026-11-29

---

## Overview


This is [[hydra]] used against a web login form, with the
`http-post-form` (or `http-get-form`) module. It needs the form's
field names and a string that appears only on a failed login, so Hydra
can tell a wrong guess from a correct one.

**Only use these tools against systems and accounts you own or are
explicitly authorized to test** (your own lab, a CTF, or a written
pentest engagement). Running them against accounts or services you do
not control is unauthorized access in most jurisdictions. Examples
below use placeholder targets such as `192.0.2.10` (a documentation
address) and local files; they are not instructions for targeting a
real service.

## Basic Examples

**Brute-force a POST login form**

```sh
hydra -l admin -P wordlist.txt 192.0.2.10 http-post-form "/login:user=^USER^&pass=^PASS^:Invalid login"
```

**Brute-force a login that uses HTTP Basic Auth**

```sh
hydra -l admin -P wordlist.txt 192.0.2.10 http-get /admin/
```
