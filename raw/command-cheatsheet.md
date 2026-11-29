# Command cheatsheet

Source: text pasted by the user; original author not stated.
Retrieved: 2026-11-29

---

### Command History & Shortcuts

* **Run the previous command with sudo**
`sudo !!`
* **Repeat the last command**
`!!`
* **Alias to repeat last command**
`alias r='!!'`
* **Fix typo in the previous command**
`^wrong^correct^`
* **Edit current command line in your editor**
`Ctrl + X` then `Ctrl + E` *(or `fc`)*
* **Search command history interactively**
`Ctrl + R`
* **Show most used commands**
`history | awk '{print $2}' | sort | uniq -c | sort -rn | head -n 10`
* **Reload shell configuration**
`source ~/.bashrc` *(or `source ~/.zshrc`)*

---

### Files, Directories & Archives

* **Create 100 numbered directories**
`mkdir dir{1..100}`
* **Create directory and cd into it**
`mkdir -p dir_name && cd "$_"`
* **Change to the previous directory**
`cd -`
* **Quickly backup a file**
`cp file{,.bak}`
* **List files by modification time**
`ls -lt` *(or `ls -ltr`)*
* **Show only directories**
`ls -d */`
* **Tree view of directory**
`tree`
* **Count files in directory**
`find . -maxdepth 1 -type f | wc -l` *(or `ls -1A | wc -l`)*
* **Find files by name**
`find . -name "*pattern*"`
* **Find files larger than 100MB**
`find . -type f -size +100M`
* **Find and delete empty directories**
`find . -type d -empty -delete`
* **Delete files older than 30 days**
`find . -type f -mtime +30 -delete`
* **Create symlink**
`ln -s /path/to/target link_name`
* **Find broken symlinks**
`find . -xtype l`
* **Copy with progress bar**
`rsync -ah --progress source/ dest/`
* **Empty/truncate a file**
`: > filename` *(or `truncate -s 0 filename`)*
* **Create sparse 10GB file**
`truncate -s 10G sparse_file.img` *(or `dd if=/dev/zero of=sparse_file.img bs=1 count=0 seek=10G`)*
* **Split large file**
`split -b 100M largefile part_`
* **Reassemble split files**
`cat part_* > reassembled_file`
* **Batch rename files**
`rename 's/old/new/' *.txt` *(or `for f in *.txt; do mv "$f" "${f%.txt}.bak"; done`)*
* **Create a tar.gz backup**
`tar -czvf backup.tar.gz folder/`
* **Extract a tar.gz archive**
`tar -xzvf archive.tar.gz`
* **Compress with bzip2**
`bzip2 filename`
* **Extract any archive**
`tar -xf archive_name`

---

### Text Processing, Formatting & Git

* **Show file with line numbers**
`nl filename` *(or `cat -n filename`)*
* **Count lines in a file**
`wc -l filename`
* **Remove duplicate lines**
`sort -u filename` *(or `awk '!seen[$0]++' filename`)*
* **Grep recursively ignoring case**
`grep -ri "pattern" .`
* **Search and replace in files**
`sed -i 's/old/new/g' filename`
* **Monitor file changes**
`tail -f filename`
* **Convert DOS to Unix line endings**
`dos2unix filename`
* **Pretty-print JSON from stdin**
`jq .` *(or `python3 -m json.tool`)*
* **Pretty-print XML**
`xmllint --format file.xml`
* **Pipe output to clipboard**
`cat file.txt | xclip -selection clipboard` *(macOS: `pbcopy`, Wayland: `wl-copy`)*
* **Show current git branch**
`git branch --show-current`
* **Show git status nicely**
`git status -s` *(or `git status -sb`)*

---

### Web Servers & Networking

* **Spin up a local HTTP server**
`python3 -m http.server 8000`
* **Quick HTTP server in Node.js**
`npx serve` *(or `npx http-server`)*
* **Quick HTTP server in PHP**
`php -S localhost:8000`
* **Quick HTTP server in Ruby**
`ruby -run -e httpd . -p 8000`
* **One-liner web server in bash**
`while true; do { echo -e "HTTP/1.1 200 OK\r\nContent-Length: 2\r\n\r\nOK"; } | nc -l -p 8080 -q 1; done`
* **Get your public IP address**
`curl -s ifconfig.me` *(or `curl -s [https://api.ipify.org](https://api.ipify.org)`)*
* **List open network ports**
`ss -tulnp` *(or `netstat -tulnp`)*
* **Download file with resume**
`wget -c URL` *(or `curl -C - -O URL`)*
* **Mount remote directory over SSH**
`sshfs user@host:/remote/dir /local/mountpoint`

---

### System Monitoring, Processes & Disks

* **Check system uptime**
`uptime`
* **Show current timezone**
`timedatectl show --property=Timezone --value` *(or `date +%Z%z`)*
* **List hardware info**
`sudo lshw -short` *(or `inxi -Fxz`)*
* **Check battery percentage**
`cat /sys/class/power_supply/BAT0/capacity` *(or `acpi -b`)*
* **Monitor CPU temperature**
`sensors` *(or `cat /sys/class/thermal/thermal_zone0/temp`)*
* **Show disk usage in human-readable format**
`df -h`
* **Find largest files/ directories in current directory**
`du -ah . | sort -rh | head -n 10`
* **Show directory sizes sorted**
`du -sh */ | sort -rh`
* **Disk speed test**
`dd if=/dev/zero of=tempfile bs=1M count=1024 oflag=direct`
* **Create RAM disk**
`sudo mount -t tmpfs -o size=1G tmpfs /mnt/ramdisk`
* **Burn ISO to USB**
`sudo dd if=image.iso of=/dev/sdX bs=4M status=progress`
* **Securely wipe drive**
`sudo shred -v -n 1 /dev/sdX`
* **View processes sorted by CPU**
`ps aux --sort=-%cpu | head -n 10`
* **Kill process by name**
`pkill process_name` *(or `killall process_name`)*
* **Run command in background**
`command &`
* **Run detached from terminal**
`nohup command &`
* **Watch command output refresh every 2 seconds**
`watch -n 2 command`
* **List cron jobs**
`crontab -l`
* **Progress bar for any command**
`pv source_file > dest_file`

---

### Security & Encryption

* **Generate random password**
`openssl rand -base64 16`
* **Encrypt file with gpg**
`gpg -c filename`
* **Check file checksum**
`sha256sum filename`

---

### Media, Terminal Tools & Fun

* **Play ASCII Star Wars**
`telnet towel.blinkenlights.nl`
* **Play a video in terminal**
`mplayer -vo caca video.mp4`
* **Download YouTube video**
`yt-dlp "URL"`
* **Play YouTube video in terminal**
`mpv --vo=tct "URL"`
* **View PDF in terminal**
`pdftotext file.pdf - | less`
* **Merge multiple PDFs**
`pdfunite file1.pdf file2.pdf merged.pdf`
* **Convert image to different format**
`convert input.png output.jpg` *(or `magick input.png output.jpg`)*
* **Create animated GIF from images**
`convert -delay 20 -loop 0 *.png animation.gif`
* **Convert video to GIF**
`ffmpeg -i input.mp4 -vf "fps=10,scale=480:-1" output.gif`
* **Record terminal session**
`script -t 2> timing.log -a session.log`
* **Replay terminal session**
`scriptreplay timing.log session.log`
* **Generate QR code**
`qrencode -t ANSIUTF8 "[https://example.com](https://example.com)"`
* **Display system information beautifully**
`neofetch` *(or `fastfetch`)*
* **Display system info with ASCII art**
`neofetch` *(or `screenfetch`)*
* **Display fortune and cow**
`fortune | cowsay`
* **Simulate slow typing**
`echo "Hello World" | pv -qL 10`
* **Matrix digital rain**
`cmatrix`
* **Run the train animation**
`sl`
* **Fireworks animation**
`cacafire`
* **Rainbow text**
`echo "Hello World" | lolcat`
* **Display clock in terminal**
`tty-clock -c`
* **Show calendar**
`cal`
* **Show colorful calendar**
`ncal -C` *(or `cal --color=always`)*
* **Play beep**
`printf '\a'`
