{"id":"linux","title":"Linux commands","icon":"🐧","group":"base","about":"The commands a tester uses every day: files, logs, processes and small scripts."}
@@ lesson linux-files | Files and folders | must | 25
Most test servers run Linux. You need about 25 commands, not 500.

| Command | Meaning | Example |
|---|---|---|
| `pwd` | Where am I? | `pwd` |
| `ls -la` | List all files, with details | `ls -la logs` |
| `cd` | Change folder. `cd ..` goes up, `cd ~` goes home | `cd logs` |
| `mkdir -p` | Make folders | `mkdir -p reports/june` |
| `touch` | Make an empty file | `touch notes.txt` |
| `cp` / `mv` | Copy / move or rename | `cp a.txt backup/` |
| `rm` | Delete. There is no recycle bin. | `rm old.txt` |
| `cat` / `less` | Show a file / read it page by page (`q` to quit) | `less app.log` |
| `nano` | A simple editor. Ctrl+O saves, Ctrl+X exits. | `nano notes.txt` |

Press **Tab** to complete a name, and the **Up arrow** for the last command. Help: `ls --help`. On a normal Ubuntu you can also use `man ls`.

### Danger
`rm -r folder` deletes a folder with everything inside. Type `ls folder` first, and look at what you would delete.
@@ lesson linux-logs | Reading logs | must | 25
A log is the diary of a program. A bug report with the right log line is worth ten without it.

| Command | Meaning |
|---|---|
| `tail -n 50 app.log` | Last 50 lines |
| `tail -f app.log` | Follow the log live while you click in the app |
| `grep ERROR app.log` | Only lines with ERROR |
| `grep -i -n error app.log` | Ignore capitals, show line numbers |
| `grep -c ERROR app.log` | Count the lines |
| `grep -A 3 ERROR app.log` | Also show 3 lines after each match |
| `wc -l app.log` | Number of lines |

### The pipe
`|` sends the output of one command to the next. This shows the most common errors:

```
grep ERROR app.log | cut -d' ' -f4- | sort | uniq -c | sort -rn | head
```

Read it from left to right: take the error lines, cut off the date, sort, count equal lines, biggest first, show ten.

`>` writes the output to a file and replaces it. `>>` adds to the end.
@@ lesson linux-system | Processes, permissions and network | should | 25
| Command | Meaning |
|---|---|
| `ps aux \| grep node` | Is the program running? |
| `kill 1234` | Ask process 1234 to stop. `kill -9` forces it. |
| `df -h` / `free -h` | Free disk / free memory |
| `curl -i http://...` | Send a request, show the answer with its headers |
| `chmod +x run.sh` | Allow a file to run |
| `echo $PATH` | Show a variable |

### Permissions
`-rwxr-xr--` has three groups: owner, group, others. r = read (4), w = write (2), x = run (1). So `chmod 754 file` gives the owner 7 (rwx), the group 5 (r-x), and others 4 (r--).

### Exit codes
Each command ends with a number. **0 means success**, anything else means a problem. Look at it with `echo $?`. CI uses exactly this: when your tests end with a number other than 0, the pipeline turns red.

### A small script
```
#!/bin/bash
for page in "" cart login; do
  code=$(curl -s -o /dev/null -w '%{http_code}' "$SHOP_URL/$page")
  echo "$page $code"
done
```
@@ quiz
? Which command follows a log file live?
- cat app.log
+ tail -f app.log
- head app.log
> -f means follow.
? What does exit code 0 mean?
+ Success
- Failure
- The file is empty
> CI decides green or red with the exit code.
? What does grep -c ERROR app.log show?
- The lines in colour
+ The number of lines with ERROR
- The last error
> -c means count.
? chmod 755 run.sh gives others which rights?
- Read, write, run
+ Read and run
- Nothing
> 5 = 4 (read) + 1 (run).
@@ questions
Q[junior]: Which Linux commands do you use as a tester?
A: For files **ls**, cd, cp and **cat**. For logs **grep**, **tail -f** and less. For the system ps, **kill**, df and free. **curl** for a quick API check. Then I give an example: I search the log with grep and add the **error line** to my bug report.
Q[junior]: How do you find all errors in a big log file?
A: **`grep -i error app.log`**, and I add **-n** for line numbers or **-A** for the lines after it. To see the most common ones I use a **pipe** to **sort** and **uniq -c**.
Q[mid]: A test server is slow. What do you check?
A: **Memory** with free, **disk** with df (a full disk is common), busy **processes** with top, and the application **log**. Then I tell DevOps what I found, with the **time** of the problem.
Q[mid]: What is an exit code, and why does it matter in CI?
A: The number a command returns. **0** is **success**. The pipeline stops when a step returns **another number**. A script that hides the exit code makes a **failed** test look green.
@@ notes
- Move: `pwd`, `ls -la`, `cd`. Files: `cp`, `mv`, `rm`, `mkdir -p`.
- Logs: `tail -f`, `grep -i -n`, `grep -c`, `less`.
- Count common errors: `grep ERROR f | cut ... | sort | uniq -c | sort -rn`.
- System: `ps aux`, `kill`, `df -h`, `free -h`, `curl -i`.
- Rights: r=4, w=2, x=1. `chmod 755`.
- Exit code **0 = success**. `echo $?`.
