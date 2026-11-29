# cewl

Source: written reference notes (general knowledge); no single external
document.
Retrieved: 2026-11-29

---

## Overview


`cewl` ("Custom Word List generator") spiders a website and collects
the words it finds into a wordlist. The idea is that people often base
passwords on words related to the organization, product, or site they
belong to, so a wordlist built from the target's own content can crack
faster than a generic dictionary.

**Only use these tools against systems and accounts you own or are
explicitly authorized to test** (your own lab, a CTF, or a written
pentest engagement). Running them against accounts or services you do
not control is unauthorized access in most jurisdictions. Examples
below use placeholder targets such as `192.0.2.10` (a documentation
address) and local files; they are not instructions for targeting a
real service.

## Basic Examples

**Build a wordlist from a site, following links up to depth 2**

```sh
cewl -w wordlist.txt -d 2 -m 5 https://example.com
```

**Also collect email addresses found on the pages**

```sh
cewl -e -w emails_and_words.txt https://example.com
```
