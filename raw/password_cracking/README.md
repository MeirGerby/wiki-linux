# Password cracking tools

Source: written reference notes (general knowledge); no single external
document.
Retrieved: 2026-11-29

---

## Overview


This folder gives a short overview of common password- and hash-related
security tools, grouped by what they do:

- Build a wordlist: [[cewl]] (from a website's own text), [[crunch]]
  (every combination of a character set), [[maskprocessor]] (patterns
  such as "capital letter, 5 lowercase, 2 digits").
- Guess a login over the network (online/live cracking): [[hydra]],
  [[hydra_ftp]], [[hydra_http]], [[hydra_ssh]], [[medusa]], [[ncrack]],
  [[patator]].
- Recover a password from a captured hash (offline cracking):
  [[john]], [[sashcat]] (hashcat), [[rainbowcrack]], [[ophcrack]].
- Identify what kind of hash you have: [[hash_identifier]].

**Only use these tools against systems and accounts you own or are
explicitly authorized to test** (your own lab, a CTF, or a written
pentest engagement). Running them against accounts or services you do
not control is unauthorized access in most jurisdictions. Examples
below use placeholder targets such as `192.0.2.10` (a documentation
address) and local files; they are not instructions for targeting a
real service.

## How the Categories Relate

**Typical offline workflow: build a wordlist, then crack a hash file**

```sh
crunch 6 8 abcdefghijklmnopqrstuvwxyz -o wordlist.txt
john --wordlist=wordlist.txt hashes.txt
```
