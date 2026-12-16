{"id":"start","title":"Your first day","icon":"👋","group":"base","about":"Learn how this app works, open a terminal and find your files."}
@@ lesson start-app | How to learn here | must | 15
Welcome. You will learn testing the way people do it at work: you get a **ticket**, you do the task, and someone checks the result.

Your practice product is **ShopLab**, a small online shop. It runs only on your laptop. It has **planted bugs**, and finding them is your job.

### The daily routine
1. Open **Today** and look at your study plan.
2. Read the lesson. It is short.
3. Do the lab. Labs are where you really learn.
4. Open the **Board**, move your tickets, and write a stand-up update.
5. Finish with five flashcards.

### When you are stuck
Every lab has three hints and a full solution. Try for 10 minutes first, then open hint 1. Using hints is fine. If you opened the solution, close it, and do the lab again the next day without help.

> You do not need an AI model to use this app. The mentor is an extra. The hints and solutions are always there.
@@ lesson start-terminal | The terminal, Windows and WSL | must | 20
A **terminal** is a window where you type commands instead of clicking. Testers use it to run tests, read logs and use Git.

### If you use Windows
**WSL** (Windows Subsystem for Linux) is a small Ubuntu system inside Windows. You have two sets of files:

| Where | Path |
|---|---|
| Your Ubuntu home | `/home/yourname` or `~` |
| Your Windows drive C, seen from Ubuntu | `/mnt/c/Users/YourName` |
| Ubuntu files, seen from Windows Explorer | `\\wsl$\Ubuntu\home\yourname` |

Keep projects inside the Ubuntu home. Files on `/mnt/c` work, but they are much slower.

### Copy and paste
In most terminals use **Ctrl+Shift+C** to copy and **Ctrl+Shift+V** to paste. `Ctrl+C` alone means **stop the running command**.

### Two terminals, do not mix them
- Your **own** terminal starts and stops this app: `docker compose up -d` and `docker compose stop`. On Ubuntu and WSL the short form `./qa start` and `./qa stop` works too.
- The **lab** terminal, inside this web page, is a safe practice computer. If you break something there, press **Reset lab**.
@@ quiz
? What does Ctrl+C do in a terminal?
- Copies the text
+ Stops the running command
- Closes the window
> Copy in a terminal is Ctrl+Shift+C.
? You broke files in the lab terminal. What now?
- Install Ubuntu again
+ Press Reset lab
- Call support
> The lab is a separate container. Reset gives you fresh files.
? Where should project files live when you use WSL?
+ In the Ubuntu home folder
- On the Windows desktop
- On a USB stick
> Files on /mnt/c are slow from Ubuntu.
@@ notes
- `docker compose up -d` (start) and `docker compose stop` run in your own terminal.
- The lab terminal is a safe practice computer. **Reset lab** gives fresh files.
- Copy: Ctrl+Shift+C. Paste: Ctrl+Shift+V. Stop a command: Ctrl+C.
- Try 10 minutes, then hint 1, 2, 3, then the solution. Repeat tomorrow without help.
