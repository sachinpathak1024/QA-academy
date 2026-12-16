{"module":"git"}
@@ deep git-basics
### What happens inside
You can think of a commit as a **photo of the whole project** at one moment, with a message, an author, a time and a link to the photo before. So the history is a chain of photos. The long name, for example `a3f9c21`, is calculated from the content. Nobody can change an old photo without changing its name.

### Why is there a staging area?
Imagine that you corrected a test and at the same time changed a setting only for yourself. With `git add test_cart.py` you put only the test in the box. The setting stays outside. So each commit contains **one idea**, and a reviewer understands it.

### A complete first day
```
git clone https://github.com/team/shop-tests.git
cd shop-tests
git switch -c test/SHOP-104-coupon
# ... write the test ...
git status                      # what changed?
git diff                        # read your own change before others do
git add tests/test_coupon.py
git commit -m "SHOP-104 Test that a coupon works only once"
git push -u origin test/SHOP-104-coupon
```

### A good commit message
A test for it: the sentence "If I apply this commit, it will ..." should make sense. *"... Add a test for an expired coupon"*: good. *"... changes"*: bad. Write the reason if it is not obvious: "Wait for the price, because the list is drawn twice".

### If a password is in a commit
1. Change the password **now**. This is the only real protection.
2. Tell your lead.
3. Then clean the history with help.

Deleting the file in a new commit doesn't help. The old photo still has it, and robots search GitHub for keys within minutes.
@@ yaad git-basics
- **Commit** = game ka save point, poore project ki photo.
- Teen jagah: **working folder → (add) → staging → (commit) → history**.
- `git status` din mein 50 baar chalao, bilkul free hai.
- Message mein likho **kya aur kyun**, "changes" ya "fix" nahi.
- Password commit ho gaya? File delete karna kaafi nahi. **Password turant badlo.**
@@ deep git-branches
### See what a branch is
A branch is only a **name tag** on a commit. `git switch -c test/coupon` puts a new tag on the same photo. When you commit, your tag moves forward, and the tag `main` stays. So a branch costs nothing. Make one for each task.

### Two kinds of merge
**Fast-forward**: nobody changed main since you started. Git only moves the tag, and there is no extra commit. **Merge commit**: both sides have new commits. Git joins them with a commit that has two parents.

### Solve a conflict calmly
```
<<<<<<< HEAD              ← the branch you are on
TIMEOUT = 5
=======
TIMEOUT = 10              ← the branch that comes in
>>>>>>> feature
```
1. `git status` shows the files with conflicts.
2. Ask: *what did each person want?* Perhaps both are right, and you need a third version.
3. Edit the file, delete all three markers, save.
4. Run the tests. A file without markers can still be wrong.
5. `git add file`, `git commit`.

You are lost? `git merge --abort` brings you back to the moment before the merge. Nothing was destroyed.

### How to have fewer conflicts
Small branches that live one or two days. `git pull` each morning. Don't format a whole file again in the same commit as a fix. Tell your team when you move many files.

### Stash, for interruptions
You are in the middle of something, and an urgent fix arrives: `git stash`, do the fix, `git stash pop`. Use it for hours and not for weeks. Forgotten stashes are lost work.
@@ yaad git-branches
- **Branch** = alag copy jahan tum aaram se kaam karo, `main` safe rahe. Har task = nayi branch.
- **Conflict** = do logon ne **same line** badli. Git tootta nahi, bas **poochh raha hai** kaunsi rakhni hai.
- Solve: file kholo → sahi text rakho → `<<<< ==== >>>>` hatao → test chalao → add → commit.
- Ghabra gaye? **`git merge --abort`** se wapas pehle jaisa.
- Chhoti branch, roz `git pull` = kam conflict.
@@ deep git-pr
### A pull request that people like to review
> **SHOP-104: test that a coupon works only once**
>
> **What:** one API test and one browser test for REQ-09.
> **Why:** customers used SAVE10 twice in production (SHOP-98).
> **How tested:** 20 runs locally, all green. With the bug switched on, both tests are red.
> **Look at:** the wait in `cart_page.py`, line 24. I am not sure about it.

Reviewers are people with little time. A small PR (less than 200 lines) gets a real review. One with 2000 lines gets "looks good to me".

### Give feedback without hurting
| Instead of | Write |
|---|---|
| "This is wrong." | "Does this also work when the cart is empty?" |
| "Why didn't you use a fixture?" | "A fixture would save these six lines. What do you think?" |
| (nothing good) | "Nice name for this test!" |

Say how important it is: "**nit:** typing mistake" or "**must:** password in line 12".

### Receive feedback
The comment is about the code and not about you. Answer each one: "Done", or "I kept it, because ...". If you write back and forth three times, talk for five minutes.

### Common team flows
- **GitHub flow**: one main branch, short branches, a merge after the review. Most teams.
- **Git flow**: `develop`, `release` and `hotfix` branches. For products with fixed releases.
- **Trunk-based**: everybody works in tiny steps on main, with feature flags.

### Squash
"Squash and merge" makes one clean commit out of your eight small ones. So the history of main stays readable.
@@ yaad git-pr
- **PR** = "Main mein daalne se pehle mera kaam dekh lo".
- Achha PR: **chhota**, What + Why + How tested, ticket number ke saath.
- Review mein hukum nahi, **sawaal** poochho: "Khali cart par bhi chalega?"
- `fetch` = sirf laao. `pull` = laao + milao.
- **Shared branch ko rebase kabhi mat karo.**

@@ lesson git-history | Finding answers in the history | should | 30
A bug appeared. It was not there two weeks ago. Git knows when it came, and you can find it.

### Who changed this line, and why?
```
git log --oneline -- pages/cart_page.py     # all commits for one file
git blame pages/cart_page.py                # for each line: commit, person, date
git show a3f9c21                            # what did this commit change?
git log -S "TIMEOUT" --oneline              # commits that added or removed this text
git diff v1.4.1 v1.4.2 -- src/cart.js       # changes between two versions
```
*Blame* is an unlucky name. Use it to find the person who can **explain** the line, not the person who is guilty.

### git bisect: find the bad commit quickly
There are 200 commits between "worked" and "broken". Testing each one takes days. Bisect goes to the middle and asks you: good or bad? Then it takes half of the rest. 200 commits need only **8 steps**.

```
git bisect start
git bisect bad                 # this version is broken
git bisect good v1.4.1         # this one was fine
# Git jumps to the middle. Test it, then say:
git bisect good    # or: git bisect bad
# ... after some steps:  "a3f9c21 is the first bad commit"
git bisect reset               # go back
```
If you have a test that shows the bug, Git does everything alone:
```
git bisect run pytest -q tests/test_coupon.py
```
It uses the exit code of the test: 0 is good, 1 is bad. A bug report with "since commit a3f9c21" is a present for the developer.

### Take one commit only: cherry-pick
The fix is on main, but the release branch needs it too:
```
git switch release/1.4
git cherry-pick a3f9c21
```
This copies exactly this one commit. It is typical for hotfixes.

### Tags
`git tag v1.4.2` gives a commit a permanent name. Releases are tagged, so you can always go back to exactly the tested version.
@@ yaad git-history
- `git blame` = yeh line **kisne aur kyun** badli. Galti nikalne ke liye nahi, samajhne ke liye.
- **`git bisect`** = bug kis commit se aaya, aadha-aadha kar ke dhoondho. 200 commits = sirf **8 step**.
- Test hai to automatic: `git bisect run pytest ...`
- **cherry-pick** = sirf **ek commit** utha ke doosri branch mein daalo (hotfix).
- **Tag** = version ka pakka naam, v1.4.2.

@@ lesson git-rescue | When something went wrong | should | 25
Nearly everything in Git can be repaired. Commits are kept for weeks, even if you "deleted" them. So stay calm, and don't delete the folder.

### First aid
| Problem | Help |
|---|---|
| Wrong text in the last commit message (not pushed) | `git commit --amend -m "Better text"` |
| Forgot a file in the last commit (not pushed) | `git add file`, then `git commit --amend --no-edit` |
| Committed on main instead of a branch (not pushed) | `git switch -c my-branch`, then `git switch main`, `git reset --hard origin/main` |
| Last commit was wrong, keep the changes | `git reset --soft HEAD~1` |
| Bad commit is already pushed | `git revert <id>` |
| Changed a file and don't want it | `git restore file` (the change is gone for ever) |
| "Everything is lost" | `git reflog` |

### The three kinds of reset
`git reset` moves the branch tag back. The word after it decides what happens with your work:

- `--soft`: commit gone, changes stay **in the box**
- (nothing, = `--mixed`): commit gone, changes stay **in the folder**
- `--hard`: commit gone, **changes gone**

`--hard` deletes work that was never committed, and no tool brings that back. Run `git status` before it.

### reflog, the black box of the airplane
Git writes down each place where you were:
```
git reflog
a3f9c21 HEAD@{0}: reset: moving to HEAD~3
7be01d4 HEAD@{1}: commit: Add checkout test     ← here is my "lost" work
git switch -c rescued 7be01d4
```

### push --force
It replaces the history on the server. On a shared branch it deletes the work of colleagues. If you really must do it on your **own** branch, use `git push --force-with-lease`. It stops when somebody else has pushed in the meantime.

### "Detached HEAD"
You looked at an old commit and are on no branch. Nothing is broken. `git switch main` brings you back. If you made commits there, give them a branch first: `git switch -c saved`.
@@ yaad git-rescue
- Git mein lagbhag **sab wapas** aa sakta hai. Folder delete mat karo, `git reflog` dekho.
- reset: `--soft` = changes box mein, normal = changes folder mein, **`--hard` = changes khatam**.
- Push ho chuka? **revert**. Push nahi hua? reset / amend.
- `push --force` shared branch par = doosron ka kaam gaya. Apni branch par `--force-with-lease`.
- Detached HEAD = bas purani photo dekh rahe ho. `git switch main` aur wapas.

@@ quiz
? Your wrong commit is already on the shared main branch. What do you use?
+ git revert
- git reset --hard and push --force
- Delete the repository
> Revert adds a new commit, and nobody loses work.
? 1000 commits lie between "good" and "bad". How many steps does git bisect need?
- 500
- 100
+ about 10
> Each step cuts the rest in half: 2 to the power of 10 is 1024.
? Which command shows commits that seem to be lost?
- git status
+ git reflog
- git stash
> It lists every place where your HEAD was.
@@ questions
Q[mid]: How do you find the commit that introduced a bug?
A: With **git bisect**. I mark one **good** and one **bad** commit, and Git goes to the **middle** each time. With an automated test, `git bisect run` does it **alone**.
Q[mid]: What is the difference between git fetch and git pull?
A: **Fetch** only **downloads** the new commits, and my files stay the same. **Pull** is fetch plus **merge** (or rebase) into my branch. I use fetch when I want to **look** first.
Q[mid]: What is cherry-pick, and when do you need it?
A: It **copies one** commit to another branch. Typical: a **hotfix** is on main and must also go to the **release** branch, without all other new changes.
@@ why git-1
Tell it as one morning: "I start with `git pull` on main. For SHOP-104 I create `test/SHOP-104-coupon`. I commit in small steps, for example first the page object, then the test. Before I push, I read my own `git diff`. Then I open a pull request. After the review and a green pipeline it is merged, and I delete the branch."

A common follow-up: "What if main changed in the meantime?" → I bring the new main into my branch (merge or rebase), solve conflicts there, and run the tests again.
Yaad: pull → branch → commit → push → PR → review → merge → branch delete.
@@ why git-2
Make clear that a conflict is normal and not a catastrophe. Explain the markers: above `=======` is my branch, below is the other one. The important step is to understand both intentions. Sometimes the right solution is a mix of both. After solving it, run the tests, because Git only checks text and not meaning.
Yaad: Same line, do log. Dono ka matlab samjho, marker hatao, test chalao, commit karo.
@@ why git-3
Draw it. Merge: two lines that come together, with an extra merge commit. The history is true, but it can look wild. Rebase: your commits are written again on top of main. The history is a straight line, but the commits have **new names**.

That is the reason for the golden rule: never rebase a branch that others use. Their copies have the old names, and the next push creates chaos.
Yaad: Merge = dono line jodo, history sach. Rebase = apne commits ko upar rakho, history seedhi. Shared branch par rebase nahi.
@@ why git-4
Reset works like "pretend it never happened": the branch tag goes back. This is fine as long as nobody else has seen the commit. Revert works like an accountant: the wrong entry stays, and a second entry corrects it. On shared branches only the accountant's way is safe.

Mention the three modes of reset (soft, mixed, hard), and that hard also deletes changes in your files.
Yaad: Push nahi hua = reset. Push ho gaya = revert.
@@ why git-5
Have a small list in your head. *Value*: does the test check something important, and did you see it red? *Reliability*: no sleep, own data, any order. *Security*: no passwords or keys. *Readability*: does the name say what is expected? *Scope*: only what the ticket says.

Say that you also praise good things, and that you ask questions and don't give orders. Team behavior is part of this question.
Yaad: Fail ho sakta hai? Sleep to nahi? Password to nahi? Naam saaf hai? Akela chal sakta hai?
@@ why git-6
Calculate it for the interviewer: 1000 commits need only about 10 steps, because each step removes half. The best case is a test that shows the bug: `git bisect start BAD GOOD`, then `git bisect run pytest tests/test_x.py`. Git uses the exit code and prints "... is the first bad commit". At the end `git bisect reset`.
Yaad: Aadha-aadha: 1000 commits = 10 steps. `bisect run` + test = automatic.
@@ why git-7
After `git fetch` you can look with `git log main..origin/main` at what the others did, before it touches your files. `git pull` is comfortable, but it can start a merge in the middle of your work. Many teams set `git pull --rebase` as the normal way, to avoid small useless merge commits.
Yaad: fetch = dekhne ke liye laao. pull = laao aur turant milao.
@@ why git-8
Example: version 1.4 is in production. Main already contains half of 1.5. A critical bug is fixed on main in commit a3f9c21. You can't release main, so you go to `release/1.4`, cherry-pick this one commit, test it, and release 1.4.3.

Danger: the same change now exists twice with different names. And the fix may need another commit that is not there. So always test again on the release branch.
Yaad: Ek hi commit utha ke release branch mein. Hotfix ka sabse common tareeka. Wahan dobara test zaroori.
