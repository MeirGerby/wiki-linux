# Git pretty formats

## Definition

Pretty formats control how commit information is printed, for example with `--pretty` or `--format` in [[git-rev-list]]. You can use a built-in format or write your own with placeholders.

## Mental Model

Pick a preset for people to read, or write a template. A custom format works a little like `printf`: text stays as it is, and each `%` placeholder is replaced with commit data. Use `%n` for a new line.

## Example

```sh
git rev-list --format='%h %an %ad %s' --date=short --no-commit-header HEAD
```

This command is built from the source's options. It prints the short hash, author, date, and subject of each commit. Without `--no-commit-header`, a custom format also gets a header line with `commit` and the object ID.

## Built-in Formats

- `oneline`: hash and title.
- `short`, `medium`, `full`, `fuller`: increasing or different levels of author, committer, date, and message detail. `medium` is the default.
- `reference`: short hash, title, and short date; for referring to a commit in a commit message.
- `email`, `mboxrd`: email-style output. `mboxrd` also quotes message lines that start with `From `.
- `raw`: the commit as stored, with full hashes and true parents.
- `--oneline` is short for `--pretty=oneline --abbrev-commit`.

## Common Placeholders

- Commit: `%H` hash, `%h` short hash, `%T` tree hash, `%P` parent hashes.
- Author: `%an` name, `%ae` email, `%ad` date, `%ar` relative date, `%as` short date.
- Committer: `%cn`, `%ce`, `%cd`, `%cr`, `%cs`.
- Message: `%s` subject, `%b` body, `%B` raw subject and body.
- Refs: `%d` or `%D` ref names.
- Signature: `%G?` status and `%GS` signer.
- Literal: `%n` new line, `%%` percent sign.
- Layout and color: `%<(<n>)` pads the next placeholder to a width; `%Cred`, `%Cgreen`, `%Cblue`, and `%Creset` set colors.

`%aN` and `%aE` apply `.mailmap` to the author name and email. Some placeholders need other options or commands: reflog `%g*` values are empty unless you walk reflogs, and `%S` works only with `git log`.

## format and tformat

- `format:` puts a separator between entries, so the last line may have no final new line.
- `tformat:` puts a terminator after every entry, including the last.
- A format string that is not a preset name but contains `%` is treated as `tformat:`.

## Dates

`--date=<format>` changes human-readable dates. Choices include `relative`, `local`, `iso`, `iso-strict`, `rfc`, `short`, `raw`, `human`, `unix`, `default`, and `format:<strftime string>`. Add `-local` to use your local time zone; it does not change `relative` or `unix` values.

## Source Notes

- Many placeholder lines in the raw file lost formatting, especially the column-width ones. Check the official page before you rely on exact syntax.
- The source's note on `--date=unix` compares it with `--raw`. It probably means `--date=raw`; this is an inference.

## Related Concepts

- [[git-rev-list]]

## Sources

- [[raw/rev-list]]
