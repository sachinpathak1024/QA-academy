{"module":"start"}
@@ deep start-app
### What a working day of a tester looks like
At 10:00 the team meets for the stand-up. You say what you tested yesterday and what you will test today. Then you take a ticket, read the rule, and think: *what could go wrong here?* You test, you write down what you see, and you report the problems. In the afternoon a developer says "fixed", and you test that part again. This app copies exactly this day.

### How to read a lesson
Each lesson has three parts:

1. **The short part** at the top. Read it when you are in a hurry.
2. **In detail**: the same idea with reasons and examples. Read it the first time you learn the topic.
3. **Yaad rakho**: a short summary in Hinglish. Read it again the next day and before an interview.

### A simple method that works
- **First day:** read the lesson, then do the lab with your own hands.
- **Second day:** close the lesson, and explain the topic aloud in one minute. If you get stuck, you found the part to read again.
- **One week later:** repeat the lab without hints.

Reading feels like learning, but your memory grows only when you *try to remember*. That is why flashcards, quizzes and labs are more useful than reading the same page three times.

### Keep a learning diary
Write three lines each day: what I learned, what confused me, what I will do tomorrow. After a month you can tell an interviewer real stories from it.
@@ yaad start-app
- Pehle **lesson** padho, phir **lab** khud karo. Sirf padhne se testing nahi aati.
- Atak gaye? 10 minute khud try karo, phir **hint 1** kholo. Hint lena galat nahi hai.
- Solution dekh liya to agle din wahi lab **bina help** ke dobara karo.
- Roz thoda karo: 1 lesson, 1 lab, 5 flashcards. Ek din mein sab karne se sab bhool jaoge.
@@ deep start-terminal
### Why learn the terminal at all?
With the mouse you can do one thing at a time. In the terminal you can say: "take all 200 log files, find the lines with ERROR, and count them" in one line. Servers usually have no screen and no mouse, so the terminal is the only way in. And each pipeline in CI/CD is a list of terminal commands.

### How to read the line in front of your cursor
```
ravi@laptop:~/projects$
```
- `ravi` is the user, and `laptop` is the computer.
- `~/projects` is the folder you are in. `~` is a short name for your home folder.
- `$` means: ready, type your command. You do **not** type the `$` yourself.

### A command has parts
```
ls -l reports
```
`ls` is the command (list), `-l` is an **option** (long form), and `reports` is the **argument** (which folder). Nearly all commands look like this: *what to do*, *how*, *with what*.

### When you see an error
| Message | Meaning | What to do |
|---|---|---|
| `command not found` | Wrong spelling, or the program is not installed | Check the letters |
| `No such file or directory` | You are in another folder, or the name is different | `pwd`, then `ls` |
| `Permission denied` | You may not do this | Check the owner with `ls -l` |
| Nothing happens | The command is still running | Wait, or stop it with `Ctrl+C` |

Read the message slowly. It normally tells you the exact reason. Beginners often close the window in fear, but an error message is help, not a punishment.
@@ yaad start-terminal
- Terminal = type karke computer ko kaam batana. Pattern hamesha same: **command + option + argument**.
- `pwd` = main kahan hoon? `ls` = yahan kya hai? `cd` = doosre folder mein jao.
- **Ctrl+C copy nahi karta**, chalti command ko rokta hai. Copy ke liye **Ctrl+Shift+C**.
- Error aaye to daro mat, message padho. 90% baar spelling ya galat folder hota hai.
- `./qa` wali commands **apne** terminal mein, practice wali commands **lab** terminal mein.
