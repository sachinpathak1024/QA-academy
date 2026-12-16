{"id":"git","title":"Git and pull requests","icon":"🌿","group":"base","about":"Save your test code, work in branches, solve conflicts and review pull requests."}
@@ lesson git-basics | Commits: saving your work | must | 25
**Git** remembers every version of your files. **GitHub** and **GitLab** are websites that store Git projects and let teams work together.

Think of a game with save points. A **commit** is a save point with a message.

| Command | Meaning |
|---|---|
| `git init` | Start a new project |
| `git clone URL` | Copy a project from a server |
| `git status` | What changed? Use it all the time. |
| `git add file` | Put a change in the box for the next commit |
| `git commit -m "Add cart tests"` | Save the box |
| `git log --oneline` | List of save points |
| `git diff` | Exact changes |

The three places: **working folder** → `add` → **staging area** → `commit` → **history**.

### Good messages
"Add test for coupon used twice" and not "changes" or "fix".

### .gitignore
This file lists what Git must not save: `node_modules/`, `target/`, reports, and above all **passwords and keys**. A secret in Git history stays there even after you delete the file.
@@ lesson git-branches | Branches, merges and conflicts | must | 30
A **branch** is a copy where you can work without disturbing the others. `main` is the official version.

```
git switch -c test/SHOP-104-coupon   # make a branch and go there
# ... edit, add, commit ...
git switch main
git merge test/SHOP-104-coupon       # bring the work back
```

### Conflicts
When two people change the same line, Git asks you to decide:

```
<<<<<<< HEAD
TIMEOUT = 5
=======
TIMEOUT = 10
>>>>>>> feature
```

1. Open the file. Keep the right text, and delete the three marker lines.
2. `git add file`
3. `git commit`

Nothing is broken. A conflict is only a question. Run the tests after you solved it.

### Undo
| Situation | Command |
|---|---|
| Throw away changes in a file | `git restore file` |
| Take a file out of the box | `git restore --staged file` |
| Undo a commit that others already have | `git revert <id>` |
| Put work aside for a moment | `git stash`, later `git stash pop` |
@@ lesson git-pr | Pull requests and the team flow | must | 25
A **pull request** (PR), called a merge request in GitLab, asks: "Please look at my change before it goes into main."

1. `git pull` on main, to start from the newest version
2. Make a branch with the ticket number
3. Commit small steps
4. `git push -u origin your-branch`
5. Open the PR: what, why, how it was tested, link to the ticket
6. CI runs the tests by itself
7. A teammate reviews. You answer and improve.
8. Merge, and delete the branch

### What a tester looks for in a review
- Is there a test for the change, and can it really fail?
- Are limits and error cases handled?
- Are there passwords or fixed waits in the code?
- Does the change do only what the ticket says?

### fetch, pull, merge, rebase
`git fetch` only downloads. `git pull` downloads **and** merges. `merge` keeps both histories. `rebase` puts your commits on top of the newest main and gives a straight line. Never rebase a branch that others also use.
@@ quiz
? What does git add do?
+ Puts a change in the staging area
- Sends the code to GitHub
- Makes a branch
> git commit saves it, and git push sends it.
? You must undo a commit that is already on the shared main branch. What is safe?
- git reset --hard
+ git revert
- Delete the project
> revert adds a new commit that undoes the old one. History stays correct for everyone.
? You committed a password and deleted it in the next commit. Is it safe now?
- Yes
+ No, it is still in the history
> Change the password at once. Then clean the history.
? What is the difference between fetch and pull?
+ fetch only downloads, pull also merges
- There is none
- pull only downloads
> pull = fetch + merge.
@@ questions
Q[junior]: How do you use Git in your daily work?
A: I **pull** the newest main, create a **branch** with the ticket number, **commit** small changes with clear messages, **push**, and open a **pull request**. After review and green **CI** it is merged.
Q[junior]: What is a merge conflict and how do you solve it?
A: Two people changed the **same lines**. I open the file, talk to the other person if needed, keep the **right** version, remove the **markers**, add, commit and **run the tests**.
Q[mid]: What is the difference between merge and rebase?
A: **Merge** joins two histories and keeps both. **Rebase** moves my commits **on top** of the other branch for a **straight** history. I do not rebase **shared** branches.
Q[mid]: What is the difference between git reset and git revert?
A: **Reset** moves the branch back and can **remove** commits, so I use it only for **local** work. **Revert** adds a **new commit** that undoes an old one, so it is safe on **shared** branches.
Q[mid]: What do you check in a pull request for test code?
A: Does each test check **one** clear thing, and can it **fail**? No fixed **sleep**, no **passwords**, stable **locators**, good names, and **independent** tests.
@@ notes
- Flow: pull → branch → commit → push → PR → review + CI → merge.
- `git status` before everything. Small commits, clear messages.
- Conflict: choose the text, delete `<<<<`, `====`, `>>>>`, then add and commit.
- Shared branch: `revert`. Local only: `reset`.
- `fetch` = download. `pull` = download + merge.
- Never commit secrets. They stay in history.
