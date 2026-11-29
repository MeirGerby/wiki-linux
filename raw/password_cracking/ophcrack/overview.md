# ophcrack

Source: written reference notes (general knowledge); no single external
document.
Retrieved: 2026-11-29

---

## Overview


`ophcrack` recovers Windows passwords from captured LM or NTLM hashes
using precomputed rainbow tables (see [[rainbowcrack]] for the
underlying technique). It is primarily a graphical tool; its main
command-line use is loading a table set and a hash file for an
unattended run.

## Basic Examples

**Launch the graphical tool**

```sh
ophcrack
```

**Run from the command line with a table directory and hash file**

```sh
ophcrack -g -d /path/to/tables -f hashes.txt
```
