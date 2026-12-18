@@ note linux
# 📁 Files and folders
- **/** is the root, the start of everything. **~** is your home folder.
- **Absolute path**: from /, for example `/var/log/app.log`. **Relative path**: from where you are.
- `ls -la`: all files, also hidden ones, with details.
- `cd`, `pwd`, `mkdir -p a/b`, `touch file`.
- `cp a b` copy, `mv a b` move or rename, `rm file` delete. `rm -r` deletes a folder. There is no recycle bin.
- `find . -name "*.log"`: search files by name.
fig: linux-files 0
yaad: / = jad, ~ = ghar. rm ke baad wapas nahi aata.
# 📜 Logs
- `cat`: show all. `less`: read a long file page by page. `head -n 20` / `tail -n 20`: first or last lines.
- `tail -f app.log`: watch the log live while you test.
- `grep "ERROR" app.log`: only lines with this word. `-i` ignores capital letters, `-c` counts, `-n` shows line numbers.
- **Pipe** `|`: the output of one command goes into the next one.
- `grep " 500 " access.log | wc -l`: how many 500 errors?
- **Log levels**: DEBUG < INFO < WARN < ERROR < FATAL.
fig: linux-logs 1
> tail -f  +  grep  =  live search in logs
yaad: tail -f se live dekho, grep se chhaano, pipe se jodo.
# ⚙️ Processes and permissions
- `ps aux`: all running programs. `top` or `htop`: live view of CPU and memory.
- `kill PID`: stop a process. `kill -9` forces it.
- `df -h`: free disk space. `free -h`: free memory. `du -sh folder`: size of a folder.
- `ss -tulpn`: which programs listen on which ports.
- **Permissions**: r = 4, w = 2, x = 1 for owner, group and others.
- `chmod 755`: owner can do everything, others can read and run. `chmod 644`: owner can write, others only read.
- **Exit code**: 0 = success, anything else = error. CI uses it to decide red or green.
fig: linux-system 1
fig: linux-system 0
yaad: 7 = 4+2+1 = sab kuch. Exit code 0 = sab theek.
# ✂️ Text tools
- `cut`: take one column. `sort`: put in order. `uniq -c`: count lines that are the same (sort first).
- `awk '{print $1}'`: work with columns. `sed 's/old/new/'`: replace text.
- `jq '.name'`: read JSON.
- `curl -i URL`: send a request and see the answer with headers.
fig: linux-text 0
yaad: sort | uniq -c = kaun kitni baar. jq = JSON ka chashma.
# 🌐 Remote work and scripts
- `ssh user@server`: work on another computer. **SSH keys**: the private key stays with you, the public key goes to the server.
- `scp file user@server:/path`: copy a file to another computer.
- **Script**: commands in a file, starting with `#!/bin/bash`. Run it after `chmod +x`.
- **Variables**: `NAME=value`, use with `$NAME`. **Environment variables** pass settings to programs.
- **cron**: runs a job at a time. Five fields: minute, hour, day, month, weekday.
fig: linux-remote 0
fig: linux-remote 1
> cron: 0 2 * * 1-5  =  2 at night, Monday to Friday
yaad: Private key kabhi share mat karo. Cron ke paanch khaane: minute, ghanta, din, mahina, hafte ka din.
