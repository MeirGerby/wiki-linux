# Command cheatsheet

## Definition

A task-by-task collection of short shell commands for history, files, text, Git, networking, system monitoring, security, and terminal tools.

## Mental Model

Look up the task, then adapt the command. Names such as `filename`, `URL`, and `/dev/sdX` are placeholders. Many commands depend on the shell, the Linux distribution, or tools that you must install first (general knowledge).

Lines marked **Note** or **Danger** are general knowledge added during ingest. They are not in the source, and the commands were not run to test them. **Danger** means the command can destroy data.

## Example

```sh
mkdir -p dir_name && cd "$_"
```

This creates a directory and changes into it.

## Command History and Shortcuts

- Run the previous command with sudo: `sudo !!`. **Note:** check the previous command before you run it with extra permissions.
- Repeat the last command: `!!`
- Alias to repeat the last command: `alias r='!!'`. **Note:** in Bash, history expansion does not happen inside an alias, so this does not work as intended. Use `alias r='fc -s'`.
- Fix a typo in the previous command: `^wrong^correct^`
- Edit the current command line in your editor: `Ctrl + X` then `Ctrl + E` (or `fc`). **Note:** `fc` edits the previous command, not the current line, and runs it when you leave the editor.
- Search command history interactively: `Ctrl + R`
- Show the most used commands: `history | awk '{print $2}' | sort | uniq -c | sort -rn | head -n 10`. **Note:** timestamps in the history output change which field holds the command.
- Reload shell configuration: `source ~/.bashrc` (or `source ~/.zshrc`)

## Files, Directories, and Archives

- Create 100 numbered directories: `mkdir dir{1..100}`
- Create a directory and change into it: `mkdir -p dir_name && cd "$_"`
- Change to the previous directory: `cd -`
- Back up a file quickly: `cp file{,.bak}`. **Note:** this can overwrite an existing `file.bak`.
- List files by modification time: `ls -lt` (or `ls -ltr` for oldest first)
- Show only directories: `ls -d */`
- Show a directory tree: `tree`
- Count files in a directory: `find . -maxdepth 1 -type f | wc -l` (or `ls -1A | wc -l`). **Note:** the two differ. The `ls` form also counts directories, links, and other entries.
- Find files by name: `find . -name "*pattern*"`. **Note:** this also matches directories; add `-type f` for regular files only.
- Find files larger than 100MB: `find . -type f -size +100M`
- Find and delete empty directories: `find . -type d -empty -delete`. **Danger:** run it with `-print` in place of `-delete` first.
- Delete files older than 30 days: `find . -type f -mtime +30 -delete`. **Danger:** run it with `-print` in place of `-delete` first. `-mtime +30` tests modification time and matches files at least 31 full days old.
- Create a symbolic link: `ln -s /path/to/target link_name`
- Find broken symbolic links: `find . -xtype l`
- Copy with a progress display: `rsync -ah --progress source/ dest/`
- Empty a file: `: > filename` (or `truncate -s 0 filename`). **Danger:** the file contents are lost.
- Create a sparse 10GB file: `truncate -s 10G sparse_file.img` (or `dd if=/dev/zero of=sparse_file.img bs=1 count=0 seek=10G`)
- Split a large file: `split -b 100M largefile part_`
- Join split files: `cat part_* > reassembled_file`
- Rename files in a batch: `rename 's/old/new/' *.txt`. **Note:** this is the Perl `rename` syntax; the util-linux `rename` uses different arguments.
- Change `.txt` extensions to `.bak`: `for f in *.txt; do mv "$f" "${f%.txt}.bak"; done`. **Note:** the source gives this as an alternative to `rename`, but it does a different job. It can overwrite existing `.bak` files.
- Create a tar.gz backup: `tar -czvf backup.tar.gz folder/`
- Extract a tar.gz archive: `tar -xzvf archive.tar.gz`
- Compress with bzip2: `bzip2 filename`. **Note:** this replaces the original with `filename.bz2`; use `-k` to keep it.
- Extract an archive: `tar -xf archive_name`. **Note:** the source says "any archive". GNU tar detects common tar compression, but does not extract formats such as ZIP.

## Text Processing and Git

- Show a file with line numbers: `nl filename` (or `cat -n filename`). **Note:** by default, `nl` does not number blank lines.
- Count lines in a file: `wc -l filename`
- Remove duplicate lines: `sort -u filename` (sorts the output) or `awk '!seen[$0]++' filename` (keeps the original order). Both print the result and leave the file unchanged.
- Search recursively, ignoring case: `grep -ri "pattern" .`
- Search and replace in a file: `sed -i 's/old/new/g' filename`. **Danger:** this changes the file in place. `-i.bak` keeps a backup. BSD and macOS `sed` handle `-i` differently.
- Follow new lines added to a file: `tail -f filename`
- Convert DOS line endings to Unix: `dos2unix filename`
- Format JSON from standard input: `jq .` (or `python3 -m json.tool`)
- Format XML: `xmllint --format file.xml`
- Send output to the clipboard: `cat file.txt | xclip -selection clipboard` (macOS: `pbcopy`, Wayland: `wl-copy`)
- Show the current Git branch: `git branch --show-current`
- Show short Git status: `git status -s` (or `git status -sb` to include the branch)

## Web Servers and Networking

**Note:** these servers are for quick local tests. Some listen on all network interfaces by default, so other computers may be able to read the files you serve. For Python, add `--bind 127.0.0.1`.

- Python HTTP server: `python3 -m http.server 8000`
- Node.js HTTP server: `npx serve` (or `npx http-server`). **Note:** `npx` can download and run a package.
- PHP HTTP server: `php -S localhost:8000`
- Ruby HTTP server: `ruby -run -e httpd . -p 8000`
- Bash loop web server: `while true; do { echo -e "HTTP/1.1 200 OK\r\nContent-Length: 2\r\n\r\nOK"; } | nc -l -p 8080 -q 1; done`. **Note:** `nc` options differ between netcat versions.
- Get your public IP address: `curl -s ifconfig.me` (or `curl -s https://api.ipify.org`). **Note:** the source has Markdown link syntax inside the second command; it is removed here. Both commands contact an outside service.
- List listening TCP and UDP ports: `ss -tulnp` (or `netstat -tulnp`). **Note:** you can need `sudo` to see all process names.
- Resume a download: `wget -c URL` (or `curl -C - -O URL`)
- Mount a remote directory over SSH: `sshfs user@host:/remote/dir /local/mountpoint`

## System Monitoring, Processes, and Disks

- Show system uptime: `uptime`
- Show the time zone: `timedatectl show --property=Timezone --value` (or `date +%Z%z`, which shows the abbreviation and UTC offset)
- List hardware information: `sudo lshw -short` (or `inxi -Fxz`)
- Show battery percentage: `cat /sys/class/power_supply/BAT0/capacity` (or `acpi -b`). **Note:** the battery name can differ.
- Show temperatures: `sensors` (or `cat /sys/class/thermal/thermal_zone0/temp`). **Note:** the file usually reports thousandths of a degree Celsius, and zone 0 is not always the CPU.
- Show free disk space: `df -h`
- Show the largest files and directories: `du -ah . | sort -rh | head -n 10`
- Sort directory sizes: `du -sh */ | sort -rh`. **Note:** by default, `*/` skips hidden directories.
- Test disk write speed: `dd if=/dev/zero of=tempfile bs=1M count=1024 oflag=direct`. **Danger:** this overwrites any file named `tempfile`. It writes 1GiB; remove the file afterwards. It does not test read speed.
- Create a RAM disk: `sudo mount -t tmpfs -o size=1G tmpfs /mnt/ramdisk`. **Note:** the mount point must exist. Data is lost on unmount or restart.
- Write an ISO image to USB: `sudo dd if=image.iso of=/dev/sdX bs=4M status=progress`. **Danger:** this overwrites the target device. Confirm the device name with `lsblk` first. Run `sync` before you remove the drive.
- Wipe a drive: `sudo shred -v -n 1 /dev/sdX`. **Danger:** this destroys the data on the target device. Confirm the device name with `lsblk` first. On SSDs and USB flash drives, overwriting does not guarantee that all data is erased.
- Show processes by CPU use: `ps aux --sort=-%cpu | head -n 10`
- Stop processes by name: `pkill process_name` (or `killall process_name`). **Note:** this can match more than one process. `pkill` matches patterns; preview with `pgrep -l process_name`.
- Run a command in the background: `command &`
- Keep a command running after the terminal closes: `nohup command &`
- Run a command every 2 seconds: `watch -n 2 command`
- List your cron jobs: `crontab -l`
- Show progress while copying data: `pv source_file > dest_file`. **Note:** the source says "any command", but `pv` measures data that passes through it.

## Security and Encryption

- Generate a random password: `openssl rand -base64 16`
- Encrypt a file with a passphrase: `gpg -c filename`. **Note:** the original file remains.
- Calculate a file checksum: `sha256sum filename`

## Media, Terminal Tools, and Fun

- Play ASCII Star Wars: `telnet towel.blinkenlights.nl`. **Note:** this depends on an outside service; its availability was not checked.
- Play a video in the terminal: `mplayer -vo caca video.mp4`
- Download a YouTube video: `yt-dlp "URL"`
- Play a YouTube video in the terminal: `mpv --vo=tct "URL"`
- Read PDF text in the terminal: `pdftotext file.pdf - | less`
- Merge PDF files: `pdfunite file1.pdf file2.pdf merged.pdf`
- Convert an image: `convert input.png output.jpg` (ImageMagick 6) or `magick input.png output.jpg` (ImageMagick 7)
- Create an animated GIF from images: `convert -delay 20 -loop 0 *.png animation.gif`
- Convert a video to GIF: `ffmpeg -i input.mp4 -vf "fps=10,scale=480:-1" output.gif`
- Record a terminal session: `script -t 2> timing.log -a session.log`. **Note:** newer versions mark `-t` as deprecated in favor of `--log-timing`. The recording can capture sensitive output.
- Replay a terminal session: `scriptreplay timing.log session.log`
- Show a QR code: `qrencode -t ANSIUTF8 "https://example.com"`. **Note:** the source has Markdown link syntax inside this command; it is removed here.
- Show system information: `neofetch` (or `fastfetch`). **Note:** the `neofetch` project is archived.
- Show system information with ASCII art: `neofetch` (or `screenfetch`)
- Show a fortune with a cow: `fortune | cowsay`
- Simulate slow typing: `echo "Hello World" | pv -qL 10`
- Show Matrix-style rain: `cmatrix`
- Run the train animation: `sl`
- Show a fireworks animation: `cacafire`
- Show rainbow text: `echo "Hello World" | lolcat`
- Show a terminal clock: `tty-clock -c`
- Show a calendar: `cal`
- Show a color calendar: `ncal -C` (or `cal --color=always`). **Note:** support and the meaning of these options differ between versions.
- Make a beep: `printf '\a'`. **Note:** the terminal bell can be turned off.

## Related Concepts

- [[awk]]
- [[du]]
- [[find]]
- [[git-branch]]
- [[grep]]
- [[sed]]

## Sources

- [[raw/command-cheatsheet]]
