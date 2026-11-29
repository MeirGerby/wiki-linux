# rsync (as a comparison tool)

Source: written reference notes (general knowledge); no single external
document.
Retrieved: 2026-11-29

---

## Overview


`rsync` synchronizes files between locations, but its dry-run mode
(`-n` / `--dry-run`) is also a convenient way to see which files
differ between two directories, or between a local and a remote copy,
without changing anything.

## Basic Examples

**List what would change, without copying anything**

```sh
rsync -avn source/ dest/
```

**Also show which files on the destination are not on the source**

```sh
rsync -avn --delete source/ dest/
```

**Compare against a remote directory over SSH**

```sh
rsync -avn -e ssh user@host:/remote/dir/ local/dir/
```

**Danger:** drop `-n` only once you have reviewed the planned changes; with `--delete` it then removes destination files not present on the source.
