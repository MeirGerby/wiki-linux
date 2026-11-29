## [2026-11-08] ingest | Processed all six Markdown sources in raw/

- Created: [[awk]], [[du]], [[find]], [[git-branch]], [[grep]], [[sed]], [[index]]
- Updated:
- Linked: Related command concepts and their raw source files.
- Notes: The repository-referenced `.claude/commands/ingest.md` was not present; followed the ingest and page-format rules in `AGENTS.md` and `CLAUDE.md`. Source file `raw/git branch.md` describes `git-show-branch`.

## [2026-11-16] source capture | Added official git-rev-list documentation

- Created: `raw/rev-list.md`
- Updated: `wiki/log.md`
- Linked:
- Notes: Retrieved the official Git documentation page and converted its rendered content to Markdown text. Existing files under `raw/` were left unchanged.

## [2026-11-16] correction | Repaired raw/rev-list.md formatting

- Created:
- Updated: `raw/rev-list.md`, `wiki/log.md`
- Linked:
- Notes: Rebuilt the Markdown from the official page HTML, preserving section headings, inline code, and fenced code blocks while removing navigation and page chrome.

## [2026-11-16] correction | Repaired raw/rev-list.md formatting

- Created:
- Updated: `raw/rev-list.md`, `wiki/log.md`
- Linked:
- Notes: Rebuilt the Markdown from the official page HTML, retaining documentation headings, inline code, and fenced examples while excluding site navigation. Confirmed the synopsis retains its `<options>`, `<commit>`, and `<path>` placeholders.

## [2026-11-16] learning aid | Created an interactive Linux file-system anatomy chart

- Created: `anatomy.html`
- Updated: `wiki/log.md`
- Linked: Official ASD-STE100 overview and Filesystem Hierarchy Standard from the page.
- Notes: Explained that ASD-STE100 governs technical writing, while FHS describes common file-system hierarchy conventions. Used concise STE-style English; did not create a wiki concept page because this was a learning request.

## [2026-11-18] learning aid update | Added Linux file-system commands to anatomy chart

- Created:
- Updated: `anatomy.html`, `wiki/log.md`
- Linked:
- Notes: Added practical commands for navigation, listing, reading, identifying, searching, and checking files and mounts. Examples are read-only.

## [2026-11-18] learning aid update | Reorganized Linux command guide

- Created:
- Updated: `anatomy.html`, `wiki/log.md`
- Linked:
- Notes: Grouped commands by task, added search and category filters, and made descriptions expandable to reduce visual clutter. Added more file-system inspection examples.

## [2026-11-29] build | Added wiki.html covering all raw and wiki pages

- Created: `wiki.html`, `build-wiki.js`
- Updated: `CLAUDE.md`, `wiki/log.md`
- Linked: `[[...]]` links resolve to page sections inside `wiki.html`.
- Notes: Added the rule that every page in `raw/` and `wiki/` must be in `wiki.html`. `raw/rev-list.md` is included but has no synthesized wiki page yet.

## [2026-11-29] rules | Added the wiki.html rule to AGENTS.md

- Created:
- Updated: `AGENTS.md`, `wiki/log.md`, `wiki.html`
- Linked:
- Notes: Same rule as in `CLAUDE.md`.

## [2026-11-29] ingest | Added the pasted command cheatsheet

- Created: `raw/command-cheatsheet.md`, [[command-cheatsheet]]
- Updated: [[index]], [[awk]], [[du]], [[find]], [[git-branch]], [[grep]], [[sed]], `wiki/log.md`, `wiki.html`
- Linked: [[command-cheatsheet]] both ways with the six command pages.
- Notes: Saved the pasted text as a new raw source; author not stated. Added notes and danger warnings marked as general knowledge; commands were not run. Removed Markdown link syntax from two commands in the wiki page only. Existing raw files were not changed.

## [2026-11-29] publish | Prepared the first commit for GitHub

- Created: `.gitignore`
- Updated: `wiki/log.md`, `wiki.html`
- Linked: https://github.com/MeirGerby/wiki-linux
- Notes: Excluded local `.obsidian/` editor settings from Git.

## [2026-11-29] ingest | Ingested raw/rev-list.md

- Created: [[git-rev-list]], [[git-history-simplification]], [[git-pretty-formats]]
- Updated: [[index]], [[git-branch]], [[du]], `wiki/log.md`, `wiki.html`
- Linked: [[git-rev-list]] both ways with [[git-branch]], [[du]], [[git-history-simplification]], and [[git-pretty-formats]].
- Notes: Key ideas: commit selection is a set operation on reachability; the default path filtering can hide commits that changed a file. Preserved the source's branch-or-tag versus tag conflict for `--simplify-by-decoration`. Marked inferences where the raw text was garbled. Examples were not run. Not yet documented: git log, git bisect, git reflog, git merge-base, git cherry, git cat-file, git diff-tree, packing and repack, partial clone.

## [2026-11-29] publish | Pushed the rev-list ingest to GitHub

- Created:
- Updated: `wiki/log.md`, `wiki.html`
- Linked: https://github.com/MeirGerby/wiki-linux
- Notes: Committed the three new Git pages and their related updates.

## [2026-11-29] ingest | Added overview pages for raw/comprare_files and raw/password_cracking

- Created: `raw/comprare_files/` (README plus diff, cmp, comm, checksum, rsync, meld)
  and `raw/password_cracking/` overview files for all 15 existing empty tool
  folders (README plus cewl, crunch, hash_identifier, hydra, hydra_ftp,
  hydra_http, hydra_ssh, john, maskprocessor, medusa, ncrack, ophcrack,
  patator, rainbowcrack, sashcat)
- Updated: `build-wiki.js`, `wiki.html`, `wiki/log.md`
- Linked: tool pages cross-reference each other by folder name (e.g.
  [[hydra]], [[rainbowcrack]], [[maskprocessor]]); the two category README
  files list their tools.
- Notes: `raw/comprare_files` and `raw/password_cracking/*` were empty
  directories with no source file; wrote original overview-plus-examples
  content rather than ingesting an external document, since there was no
  source to ingest. No wiki/ synthesis pages were created for these yet
  (orphan gap) since the request was scoped to raw/ and wiki.html.
  `raw/password_cracking` carries an authorization/ethics note (these are
  dual-use security tools; examples use placeholder targets such as
  192.0.2.10, a documentation-reserved address, not real hosts). The
  `sashcat` folder name almost certainly means `hashcat`; noted explicitly
  in that page rather than renamed. Redesigned wiki.html: collapsible
  per-folder navigation (so the 15 password-cracking tools group under one
  entry instead of a flat list), tool/category folder-name aliases for
  [[wikilinks]], copy-to-clipboard buttons on code blocks, a mobile nav
  toggle, a back-to-top button, and smoother transitions/typography.
  Existing files in `raw/` were not modified; their checksums are
  unchanged.
