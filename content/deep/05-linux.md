{"module":"linux"}
@@ deep linux-files
### The folder tree
Linux has no drives such as C: or D:. Everything hangs below one root, `/`.

| Folder | What is inside |
|---|---|
| `/home/ravi` | Your files. Short name: `~` |
| `/etc` | Settings of programs |
| `/var/log` | Logs. Testers look here often |
| `/tmp` | Temporary files, deleted later |
| `/usr/bin` | Installed programs |

### Absolute and relative paths
`/home/ravi/logs/app.log` starts with `/`, so it means the same file from everywhere. `logs/app.log` starts from the folder you are in. `.` is this folder, and `..` is one folder up. If a script works for you but not in the pipeline, a relative path is often the reason: the pipeline starts in another folder.

### Wildcards: many files in one command
| Pattern | Finds |
|---|---|
| `*.log` | All names that end with .log |
| `app-?.log` | app-1.log, but not app-12.log |
| `test_{cart,login}.py` | Exactly these two |

Always test the pattern with `ls` before you use it with `rm`: first `ls *.tmp`, then `rm *.tmp`.

### Finding files
```
find . -name "*.log"              # by name, also in subfolders
find . -name "*.log" -mtime -1    # changed in the last 24 hours
find . -type f -size +50M         # bigger than 50 MB
```

### An example from daily work
The nightly tests wrote 40 screenshots, and you want to send only the failed ones:
```
mkdir -p ~/send
cp reports/*FAILED*.png ~/send/
ls -la ~/send
```
Three commands, five seconds. With the mouse this takes minutes.
@@ yaad linux-files
- Linux mein C: D: nahi, sab kuch **`/`** ke neeche hai. `~` = tumhara ghar.
- `/` se shuru = **pura address**. Bina `/` = yahan se rasta. `..` = ek folder upar.
- **`rm` ka koi recycle bin nahi.** Pehle `ls *.tmp`, phir `rm *.tmp`.
- `cp` = copy, `mv` = move **aur rename** dono.
- Tab dabao, naam khud poora hoga. Up arrow = pichli command.
@@ deep linux-logs
### How a log line is built
```
2026-06-12 14:05:33 ERROR [order-service] req=7f3a payment timeout after 30s user=1
```
Time, **level**, part of the system, request number, message. The levels from quiet to loud: DEBUG, INFO, WARN, ERROR, FATAL.

The request number (also called correlation ID or trace ID) is precious. With `grep 7f3a *.log` you see the whole way of this one request through all services.

### Work with the log while you test
1. Open a terminal: `tail -f app.log | grep --line-buffered -E "ERROR|WARN"`
2. Click in the app.
3. Look at what appears in the same second.

Very often the page looks fine, and the log shows an error. That is a bug too.

### More useful searches
```
grep -v INFO app.log                  # everything except INFO
grep -E "ERROR|FATAL" app.log         # one of two words
grep -B 5 "FATAL" app.log             # 5 lines before: the cause is often above
grep -rn "payment timeout" logs/      # in all files of a folder
zgrep ERROR app.log.2.gz              # in packed old logs
sed -n '/14:05/,/14:10/p' app.log     # only these five minutes
```

### Understand the pipe by building it
Start with one command and add one step at a time: first `grep ERROR app.log`, look; then `| cut -d' ' -f4-`, look; then `| sort`, and so on. `uniq -c` counts only *neighbours* that are equal, and so `sort` must come before it.

### What to put into the bug report
The ERROR line, five lines around it, the exact time and the request number. Not the whole file of 80 MB.
@@ yaad linux-logs
- Log = program ki **diary**. Level: DEBUG < INFO < WARN < **ERROR** < FATAL.
- `tail -f` = **live** dekho jab tum app mein click kar rahe ho.
- `grep ERROR` = sirf error. `-i` capital ignore, `-n` line number, `-c` ginti, `-A 3` baad ki 3 line, `-B 5` pehle ki 5.
- Pipe `|` = ek command ka output doosre ko do. **sort ke baad hi uniq -c**.
- Bug report mein: error line + time + request ID. Poori file mat bhejo.
@@ deep linux-system
### "The test server does not answer": a path through the problem
1. **Is the machine there?** `ping server` or `ssh server`
2. **Is the program running?** `ps aux | grep shop` or `systemctl status shop`
3. **Is the port open?** `ss -ltnp | grep 4001` shows who listens
4. **Does it answer locally?** `curl -i http://localhost:4001/api/health`
5. **Is the disk full?** `df -h`. 100% is a classic reason
6. **Is the memory full?** `free -h`, and `top` shows the biggest programs
7. **What does it say?** `tail -n 100 /var/log/shop.log`

With this order you can tell DevOps "the program runs, but the disk is full" and not only "the server is down".

### Read an answer of curl
```
curl -s -o /dev/null -w "%{http_code} %{time_total}s\n" http://localhost:4001/
200 0.043s
```
`-s` is silent, `-o /dev/null` throws the body away, and `-w` prints the code and the time.

### Signals
`kill 1234` sends TERM: "please finish". The program can save its data. `kill -9` sends KILL: it stops at once and can lose data. Try the friendly way first.

### Environment variables
Settings from outside the code. `export SHOP_URL=http://qa.shop.test` is valid in this terminal and for the programs that you start from it. `SHOP_URL=... pytest` is valid for one command only. This is how the same tests run on QA and on staging without a change in the code.

### Exit codes in scripts
`command1 && command2` runs the second only if the first was successful. `command1 || command2` runs the second only if the first failed. Write `set -e` at the top of a script, so it stops at the first error and does not continue with wrong data.
@@ yaad linux-system
- Server down? Order: **ping → ps → port → curl → df → free → log**.
- `chmod`: r=4, w=2, x=1. **755** = malik sab, baaki padh + chala sakte.
- `kill` = pyaar se roko. `kill -9` = zabardasti, data ja sakta hai.
- **Exit code 0 = success**, kuch aur = fail. CI isi se red/green hota hai.
- `&&` = pehla pass to doosra. `||` = pehla fail to doosra.

@@ lesson linux-text | Cutting and changing text: awk, sed, cut, jq | should | 30
Test results, logs and data files are all text. With four small tools you can answer most questions about them without opening Excel.

### cut and awk: take a column
```
cut -d',' -f2 users.csv                # column 2, separated by commas
awk -F',' '{print $1, $3}' users.csv   # columns 1 and 3
```
`awk` can also decide and calculate:
```
awk -F',' '$4 > 500 {print $1}' orders.csv          # only rows with more than 500
awk -F',' '{sum += $4} END {print sum}' orders.csv  # add up a column
awk '$9 >= 500 {n++} END {print n+0}' access.log    # count server errors
```
Read it like this: for each line, if the **condition** is true, do what is in the **braces**. `END` runs once after the last line. `NR` is the line number, so `NR > 1` skips the header.

### sed: search and replace
```
sed 's/qa.shop/staging.shop/g' config.txt      # show the result
sed -i 's/qa.shop/staging.shop/g' config.txt   # change the file
sed -n '10,20p' app.log                        # only lines 10 to 20
```
Run it without `-i` first, and look. `-i` changes the file without a question.

### jq: read JSON
```
curl -s $SHOP_URL/api/products | jq '.items[].name'
curl -s $SHOP_URL/api/products | jq '.items[] | select(.price < 200) | .name'
curl -s $SHOP_URL/api/products | jq '.total'
```
`.items[]` means: each element of the list "items".

### xargs: turn lines into arguments
```
grep -l "time.sleep" tests/*.py | xargs wc -l
```
`grep -l` prints only file names, and `xargs` gives these names to the next command. So you get the length of all test files that contain a sleep.

### Which tool?
One column: `cut`. A column with a condition or a sum: `awk`. Replace text: `sed`. JSON: `jq`. If your command gets longer than one line on the screen, write a small Python script instead.
@@ yaad linux-text
- **cut** = column nikalo. **awk** = column + condition + total. **sed** = find & replace. **jq** = JSON padho.
- awk formula: `'condition {kaam}'`. `$1` = pehla column, `NR>1` = header chhodo, `END` = ant mein ek baar.
- `sed -i` file ko **seedha badal** deta hai. Pehle bina `-i` ke dekho.
- jq: `.items[].name` = list ke har item ka naam.

@@ lesson linux-scripts | Shell scripts for testers | should | 30
If you type the same five commands every morning, put them in a file.

### A useful script: is QA healthy?
```bash
#!/bin/bash
# Usage: ./health.sh http://qa.shop.test
set -u
base="${1:?Usage: ./health.sh URL}"
failed=0

check() {                       # a function: name, path, wanted code
  local code
  code=$(curl -s -o /dev/null -w '%{http_code}' --max-time 5 "$base$2")
  if [ "$code" = "$3" ]; then
    echo "ok    $1"
  else
    echo "FAIL  $1: got $code, expected $3"
    failed=$((failed + 1))
  fi
}

check "home page"      "/"                   200
check "products"       "/api/products"       200
check "missing item"   "/api/products/9999"  404
check "orders, no login" "/api/orders"       401

echo "$failed problem(s)"
[ "$failed" -eq 0 ]             # the exit code of the script
```

### The parts
| Part | Meaning |
|---|---|
| `#!/bin/bash` | Which program runs this file |
| `set -u` | Stop when a variable has no value (protects from typing mistakes) |
| `$1`, `$2` | Arguments. Inside a function: arguments of the function |
| `${1:?text}` | Stop with this text if the argument is missing |
| `$( ... )` | Run a command and take its output |
| `[ a = b ]` | Compare text. For numbers: `-eq -ne -gt -lt` |
| `"$x"` | Always with quotes, or names with spaces break it |

### Loops
```bash
for f in reports/*.xml; do
  echo "$f: $(grep -c '<failure' "$f") failures"
done

while read -r email; do
  echo "create $email"
done < emails.txt
```

### Frequent mistakes
- `x = 5` with spaces. Right: `x=5`.
- `[ $n -gt 3]` without a space before `]`.
- Forgotten `chmod +x`. Or start it with `bash health.sh`.
- The last command decides the exit code. A friendly `echo "done"` at the end makes the pipeline green, even when a check failed.

Run `bash -n script.sh` to find syntax errors, and `bash -x script.sh` to see each step.
@@ yaad linux-scripts
- Roz same 5 commands? **Script** banao.
- `x=5` likho, `x = 5` **galat** (space nahi). `"$x"` hamesha quotes mein.
- `$1` = pehla argument. `$(command)` = command ka output.
- Number compare: `-eq -gt -lt`. Text compare: `=`.
- Ant ka `echo "done"` exit code ko 0 bana deta hai, aur **fail bhi green** dikhta hai. Savdhaan.
- Debug: `bash -x script.sh` har step dikhata hai.

@@ lesson linux-remote | Servers, SSH and scheduled jobs | good | 25
### Go to another computer
```
ssh ravi@qa-server                     # log in
ssh ravi@qa-server "df -h"             # run one command and come back
scp ravi@qa-server:/var/log/app.log .  # copy a file to this folder
scp report.html ravi@qa-server:/tmp/   # copy a file to the server
```

### Keys instead of passwords
`ssh-keygen -t ed25519` makes two files. The **public** key (`.pub`) may go to each server and to GitHub. The **private** key never leaves your computer. It is like a lock and its key: you can give the lock to everybody.

When you connect for the first time, SSH asks if you trust the server. Later, if it warns that "the host identification has changed", don't just delete the warning. Ask DevOps if the server was built again.

### Keep a program running
If you close the window, your command stops. Three ways out:
- `nohup ./long-test.sh > out.log 2>&1 &` runs it in the background.
- `tmux` keeps a session that you can leave (Ctrl+B, then D) and enter again (`tmux attach`).
- Best: let the CI server do it.

`2>&1` means "send the errors (channel 2) to the same place as the normal output (channel 1)".

### Jobs by the clock: cron
```
# minute hour day month weekday
0 2 * * 1-5  /home/qa/run-regression.sh >> /home/qa/night.log 2>&1
```
This runs at 02:00 from Monday to Friday. `*` means "each". Edit the list with `crontab -e`, show it with `crontab -l`. GitHub Actions and Jenkins use the same five fields.

Two traps: cron has nearly no environment variables, so write full paths. And the time can be UTC: 02:00 UTC is 07:30 in India.

### Good manners on a shared server
Look before you stop something: is it the program of a colleague? Don't fill the disk with videos. Don't change settings by hand, because the next deployment will delete them, and nobody knows why it worked.
@@ yaad linux-remote
- `ssh user@server` = doosre computer mein ghuso. `scp` = file copy karo.
- **Public key** = taala (sabko do). **Private key** = chaabi (kisi ko mat do).
- cron: **minute hour day month weekday**. `0 2 * * 1-5` = Mon-Fri raat 2 baje.
- Cron mein **full path** likho, aur time zone check karo (UTC!).
- Shared server par kisi aur ka process mat maaro, pehle poochho.

@@ quiz
? What does `awk -F',' '$3 > 500 {print $1}' orders.csv` do?
+ It prints column 1 of all rows in which column 3 is above 500
- It prints the first 500 rows
- It changes column 3 to 500
> Condition first, action in the braces.
? A script ends with `echo "finished"`. The test before it failed. Which exit code does the script return?
+ 0, because the last command was successful
- 1, because a test failed
- The number of failed tests
> Keep the exit code of the test, or use `set -e`.
? Which key may you copy to a server?
- The private key
+ The public key
- Both
> The private key never leaves your computer.
@@ questions
Q[mid]: How do you check if a web application is running on a server?
A: I check the **process** with ps, the **port** with ss, and then I send a request with **curl** and look at the **status code**. If it does not answer, I read the **log** and check the **disk** with df.
Q[mid]: What do chmod 755 and 644 mean?
A: The three numbers are **owner**, **group** and **others**, with read **4**, write **2** and execute **1**. 755: the owner can do everything, others can read and **run**. 644 is for normal files: the owner writes, others only **read**.
Q[mid,coding]: How do you count the number of 500 errors in an access log?
A: With **awk**: `awk '$9 == 500' access.log | wc -l`, because the **status code** is column **9** in the usual format. `grep " 500 "` is quicker to type, but it can also match the **size** of an answer.
@@ why linux-1
Group them by purpose, and give one real use for each group. "When a test fails on the server, I open the log with `tail -f`, filter it with `grep -i error`, and check with `curl` if the API answers. If everything is slow, I look at `df -h` and `top`."

A story with five commands is more convincing than a list of thirty. A typical follow-up question: "How do you see the last 100 lines?" → `tail -n 100 file`.
Yaad: Files: ls cd cp mv rm. Logs: grep tail less. System: ps kill df free. Web: curl.
@@ why linux-2
Show the way from simple to clever: `grep -i error app.log` finds the lines. `-c` counts them. `-A 3 -B 3` shows the context. Then group them: `grep ERROR app.log | cut -d' ' -f4- | sort | uniq -c | sort -rn | head`. In a file with 10,000 errors you often find only three different ones.

Never open a file of 2 GB in an editor. `less` opens it at once, because it reads only the part that you see.
Yaad: grep → cut → sort → uniq -c → sort -rn. 10,000 errors mein asal mein 3 hi alag hote hain.
@@ why linux-3
Say the four resources: **CPU, memory, disk, network**. `top` for the CPU and memory, `free -h`, `df -h`, and `ping` or `curl` with the time for the network. Then the log of the application.

A typical real cause: old test reports or videos filled the disk. The database can't write, and each page gets slow or fails. Write down what you found, with numbers and time, before anybody restarts the server. After a restart the proof is gone.
Yaad: CPU, Memory, Disk, Network, phir log. Restart se pehle saboot likh lo.
@@ why linux-4
Show it: `pytest; echo $?` prints 0 if all tests pass and 1 if one fails. Jenkins and GitHub Actions do nothing more intelligent than look at this number.

Two classic mistakes: `pytest || true`, so the result is always 0 and the pipeline is always green; and `pytest | tee log.txt`, where the exit code comes from `tee` and not from pytest. `set -o pipefail` repairs the second one.
Yaad: 0 = pass, baaki sab = fail. `|| true` likha to pipeline hamesha jhoothi green.
@@ why linux-5
Give the checks in a clear order, from near to far: process, port, local request, request from outside. If `curl localhost` works on the server, but not from your laptop, the problem is the network or the firewall, and not the application. This one sentence impresses people, because it shows that you can make the search area smaller.
Yaad: Process → port → curl andar se → curl bahar se. Andar chala, bahar nahi = firewall/network.
@@ why linux-6
Calculate aloud: 7 = 4+2+1 (read, write, execute), 5 = 4+1 (read, execute), 6 = 4+2 (read, write). Scripts need x to run, so they get 755. A private SSH key must be 600, or SSH refuses to use it.

Never use 777 to "repair" a permission problem. It lets everybody change the file. Ask who needs which right.
Yaad: r=4 w=2 x=1 jodo. Script 755, file 644, private key 600, aur 777 kabhi nahi.
@@ why linux-7
The usual line looks like this: `1.2.3.4 - - [12/Jun/2026:14:05:33 +0530] "GET /cart HTTP/1.1" 500 1234`. If you split it at spaces, the status is field 9.

Add value with the next question: which pages fail? `awk '$9 == 500 {print $7}' access.log | sort | uniq -c | sort -rn | head`. Now you can tell the team "90% of the errors come from /checkout".
Yaad: awk '$9 == 500'. Agla step: kaunsa page sabse zyada fail ho raha hai, $7 ko count karo.
