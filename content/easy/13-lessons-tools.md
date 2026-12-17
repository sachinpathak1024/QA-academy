@@ easy linux-files
Everything starts at / and you walk from there.
- **Look**: `ls`
- **Walk**: `cd`
- **Copy**: `cp`
- **Move or rename**: `mv`
- **Delete**: `rm`, and there is no recycle bin.
- **Tab key**: finishes the name for you.
Example: First `ls *.tmp`, then `rm *.tmp`. Look before you delete.
? What does the path ../reports mean?
+ One folder up, then into reports
- The folder reports on drive C
- A hidden file
> Two dots are the folder above.
@@ easy linux-logs
A log is the diary of the program.
- **Live**: `tail -f app.log`
- **Search**: `grep -i error app.log`
- **More lines**: `-A 3` after, `-B 5` before.
- **Count**: `sort | uniq -c`
- **For the ticket**: error line, time, request ID.
Example: Start tail -f, click in the app, and watch the error appear.
? Which command shows new lines while you click?
+ tail -f app.log
- cat app.log
- ls app.log
> -f means follow.
@@ easy linux-system
Something is down? Ask the questions in order.
- **Running?** `ps`
- **Port open?** `ss`
- **Answering?** `curl`
- **Disk full?** `df -h`
- **Memory?** `free -h`
- **Why?** The log.
Example: Disk at 100% explains many strange errors.
? A command ends with exit code 1. What does it mean?
+ It failed
- It was successful
- It ran once
> Only 0 means success.
@@ easy linux-text
Small tools cut big logs into answers.
- **cut**: takes a column.
- **awk**: columns with conditions and sums.
- **sed**: search and replace.
- **jq**: reads JSON.
Example: `awk -F, '$3 == "failed"' orders.csv` shows only the failed orders.
? Which tool reads JSON best?
+ jq
- cut
- ls
> It understands the structure, for example .items[].name
@@ easy linux-scripts
The same five commands every day? Write them once.
- **Variable**: `x=5`, without spaces.
- **Use it**: `"$x"`, in quotes.
- **Argument**: `$1` is the first one.
- **Exit code**: don't hide a failure.
- **Debug**: `bash -x script.sh`
Example: ./check.sh https://qa.shop.test tells you in two seconds if QA is alive.
? Which line is right in bash?
+ name="Ravi"
- name = "Ravi"
- $name = Ravi
> No spaces around the equals sign, and no $ when you set it.
@@ easy linux-remote
ssh puts your keyboard on another computer.
- **Go in**: `ssh user@server`
- **Copy**: `scp file user@server:/tmp`
- **Public key**: the lock, you may share it.
- **Private key**: your key, never share it.
- **cron**: starts jobs at fixed times.
Example: `0 2 * * 1-5` means Monday to Friday at 02:00.
? Which key do you give to the server?
+ The public key
- The private key
- Both
> The private key stays only with you.
@@ easy git-basics
A commit is a save point in a game.
- **Folder**: you work.
- **add**: you choose what to save.
- **commit**: you save it with a message.
- **status**: shows where you are.
- **Password committed?** Change the password at once.
Example: Message: "Add test for exactly ₹499" and not "changes".
? What comes before git commit?
+ git add
- git push
- git merge
> Add chooses the changes, commit saves them, push sends them.
@@ easy git-branches
A branch is your own desk. The main table stays clean.
- **One task**: one branch.
- **Conflict**: two people changed the same lines.
- **Solve**: choose, remove the marks, test, commit.
- **Back out**: `git merge --abort`
- **Prevent**: small branches, daily pull.
Example: You and Priya both changed line 12. Git asks: whose text stays?
? What does a merge conflict mean?
+ Git needs your decision about the same lines
- The repository is broken
- Your password is wrong
> Nothing is lost. You choose the right text.
@@ easy git-pr
"Please look at my work before it goes into main."
- **Small**: easy to review.
- **Describe**: what, why, how tested.
- **Review**: ask questions, don't give orders.
- **fetch**: only downloads.
- **pull**: downloads and mixes.
Example: "Does this also work with an empty cart?" is a good review comment.
? Which pull request gets the best review?
+ A small one with a clear description
- 3000 lines with the title "final"
- One without any text
> People read small changes carefully and big ones quickly.
@@ easy git-history
Git knows who changed what, when and why.
- **blame**: who changed this line, and why?
- **bisect**: which commit brought the bug?
- **cherry-pick**: copy one commit.
- **tag**: a fixed name for a version.
Example: 200 commits: bisect needs about 8 checks.
? Which command finds the commit that broke a test?
+ git bisect
- git status
- git tag
> It halves the search each time.
@@ easy git-rescue
Almost everything that was committed can come back.
- **reflog**: the diary of all your moves.
- **reset**: for local work only.
- **--hard**: throws away open changes.
- **revert**: for work that is already shared.
- **Detached HEAD**: you look at an old photo. Go back with `git switch main`.
Example: Commit gone after a reset? Find it in git reflog and create a branch from it.
? The wrong commit is already pushed to main. What do you use?
+ git revert
- git reset --hard
- Delete the folder
> Revert adds an undo, and the history of the others stays right.
@@ easy sql-select
You describe what you want, and the database finds it.
- **SELECT**: which columns.
- **FROM**: which table.
- **WHERE**: which rows.
- **GROUP BY**: make groups.
- **HAVING**: which groups.
- **ORDER BY**: how to sort.
Example: `SELECT name, price FROM products WHERE price > 500 ORDER BY price`
? How do you find rows without a phone number?
+ WHERE phone IS NULL
- WHERE phone = NULL
- WHERE phone = 0
> NULL means "unknown", so = never matches it.
@@ easy sql-join
A join puts two tables side by side.
- **INNER**: only rows with a partner.
- **LEFT**: all from the left, partner or not.
- **Missing links**: LEFT JOIN and IS NULL.
- **Doubled sums?** The join repeated the rows.
Example: Users LEFT JOIN orders WHERE orders.id IS NULL: users who never ordered.
? You want all users, also those without orders. Which join?
+ LEFT JOIN from users to orders
- INNER JOIN
- No join is needed
> INNER would drop the users without orders.
@@ easy sql-group
Many rows in, one summary out.
- **SUM, COUNT, AVG**: calculate for each group.
- **CASE WHEN**: if and else in SQL.
- **Percent**: write 100.0, not 100.
- **Dates**: from the first day to before the next first day.
Example: June: `>= '2026-06-01' AND < '2026-07-01'`
? Why is BETWEEN risky with date and time?
+ It can lose most of the last day
- It is very slow
- It works only with text
> The end date alone means midnight, so the rest of that day is missing.
@@ easy sql-sub
A query can use the result of another query.
- **Subquery**: a question inside a question.
- **CTE (WITH)**: give a step a name.
- **Window function**: calculate and keep all rows.
- **Careful**: NOT IN and NULL gives nothing. Use NOT EXISTS.
Example: `WHERE price > (SELECT AVG(price) FROM products)`
? Prices 900, 900, 500. What does DENSE_RANK give?
+ 1, 1, 2
- 1, 1, 3
- 1, 2, 3
> RANK leaves a gap (1, 1, 3), ROW_NUMBER gives 1, 2, 3.
@@ easy sql-testing
The database has its own guards. Test them.
- **Primary key**: each row is unique.
- **Foreign key**: no order without a customer.
- **Unique and not null**: no duplicates, no gaps.
- **Transaction**: all or nothing.
- **Two at once**: who gets the last piece?
Example: Stock 1, two buyers at the same time. The stock must never be -1.
? A transaction has two steps and the second one fails. What must happen?
+ The first step is undone too
- The first step stays
- The table is deleted
> All or nothing. That is the A in ACID.
@@ easy api-http
An API is the waiter between you and the kitchen.
- **GET**: read.
- **POST**: create.
- **PUT and PATCH**: change all, change a part.
- **DELETE**: remove.
- **2xx**: good.
- **4xx or 5xx**: your mistake, or the server's mistake.
Example: You send quantity "abc". 400 is right. 500 is a bug.
? You send wrong data and get a 500. Is it a bug?
+ Yes, the server should answer with a 4xx
- No, wrong data may break the server
- Only on Mondays
> The server must check the input and explain the mistake.
@@ easy api-cases
For each field ask the same short list of questions.
- **Right**: a normal value.
- **Missing or empty**: what happens?
- **Wrong type**: text for a number.
- **Limits**: 0, 1, 10, 11.
- **Rights**: another user, no login.
- **Twice**: the same request again.
Example: Send an extra "role": "admin" at signup. It must be ignored or refused.
? You send the same order twice by mistake. What do you check?
+ How many orders were created
- The colour of the button
- The length of the URL
> Double orders cost real money.
@@ easy api-code
Send, read, check. Three lines.
- **Send**: `r = requests.post(url, json=data, timeout=10)`
- **Read**: `r.status_code`, `r.json()`
- **Check**: `assert r.status_code == 201, r.text`
- **Token**: from a fixture.
- **Timeout**: always set one.
Example: With r.text in the assert, the report shows the reason directly.
? Why do you set a timeout?
+ So the test doesn't hang forever
- To make the server faster
- To hide errors
> requests waits without a limit if you don't set one.
@@ easy api-auth
The server forgets you after each request. The token reminds it.
- **Token**: proof that you are logged in.
- **JWT**: can be read by all, changed by nobody.
- **OAuth**: "Log in with Google".
- **Access token**: short life.
- **Refresh token**: gets a new access token.
Example: Test without a token, with a wrong, an expired and a foreign one.
? May a password be inside a JWT?
+ No, everyone can read the content
- Yes, it is encrypted
- Only for admins
> A normal JWT is signed, not encrypted.
@@ easy api-postman
Postman is your workbench for APIs.
- **Collection**: a folder of requests.
- **Environment**: values for QA or staging.
- **Variable**: `{{baseUrl}}` and not the full address.
- **Test**: a few lines after the response.
- **Newman**: runs it in CI.
Example: Change the environment from QA to staging, and all requests go there.
? Where do you keep the address of the QA system?
+ In an environment variable
- In each request
- In the test name
> One change is enough when the address changes.
@@ easy api-schema
The schema checks the shape. You check the sense.
- **OpenAPI**: the written agreement of the API.
- **Schema**: types and required fields.
- **Mock**: a fake server for errors.
- **GraphQL**: look at "errors", even with 200.
- **Webhook**: they call you.
Example: "price": -5 is a number, so the schema is happy. The shop isn't.
? The schema check is green. What can still be wrong?
+ The values
- Nothing
- The name of the fields
> A schema knows types, not your business rules, unless you add limits.
