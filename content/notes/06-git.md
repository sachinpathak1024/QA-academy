@@ note git
# 💾 The basics
- **Git**: saves the history of your files, so you can go back and work together.
- **Repository (repo)**: a project with its history.
- **Three places**: working folder → **staging area** (`git add`) → **repository** (`git commit`).
- `git status`: what changed? `git diff`: show the changes.
- `git log --oneline`: list of commits.
- **Commit**: a saved step with a message that says why.
- **.gitignore**: files that Git must not save, for example secrets and reports.
fig: git-basics 0
yaad: add = chuno, commit = save karo, push = bhejo.
# 🌿 Branches and conflicts
- **Branch**: your own line of work. main stays clean.
- `git switch -c feature/login`: make a new branch and go there.
- `git merge`: bring two branches together, with a merge commit.
- `git rebase`: put your commits on top of another branch. Never rebase a branch that others use.
- **Merge conflict**: two branches changed the same lines. A person must choose, remove the marks `<<<< ==== >>>>`, test and commit.
fig: git-branches 0
fig: git-branches 1
yaad: Conflict = dono ne same line badli. Dono padho, sahi rakho, test chalao.
# ☁️ Working with the server
- `git clone URL`: copy a project. `git fetch`: get new commits, but do not merge.
- `git pull`: fetch + merge. `git push`: send your commits.
- **Pull request (PR)**: please review and merge my branch. The pipeline runs, a colleague reviews.
- **Good PR**: small, a clear title, what and why, how to test it.
fig: git-pr 0
fig: git-pr 1
> pull = fetch + merge
yaad: Chhota PR jaldi review hota hai. Seedha main par push mat karo.
# 🕵️ History and rescue
- `git blame file`: who changed each line, and when.
- `git bisect`: find the commit that broke something, by cutting the history in half again and again.
- `git cherry-pick ID`: copy one commit to another branch.
- `git stash`: put unfinished work aside. `git stash pop` brings it back.
- `git revert ID`: a new commit that undoes an old one. Safe for pushed commits.
- `git reset`: moves the branch back. `--soft` keeps changes staged, `--mixed` keeps them in files, `--hard` deletes them. Only for local commits.
- `git reflog`: find commits that seem lost.
fig: git-history 0
fig: git-rescue 1
yaad: Push ho gaya to revert, sirf local hai to reset. Kho gaya? reflog.
