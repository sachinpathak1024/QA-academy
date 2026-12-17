@@ easy manual-1
Severity is the damage. Priority is the hurry.
- **Severity**: how badly the product is hurt. The tester suggests it.
- **Priority**: how soon it must be fixed. The business decides it.
- **They can differ**: big damage in a place nobody visits can wait.
Example: The company name is wrong on the home page. Low severity, high priority.
@@ easy manual-2
Verification reads. Validation runs.
- **Verification**: check documents, designs and code without running them. "Are we building it right?"
- **Validation**: run the product and use it. "Are we building the right thing?"
- **Order**: verification comes first, because mistakes on paper are cheap.
Example: Reviewing the coupon rule is verification. Using a coupon in the cart is validation.
@@ easy manual-3
Bugs live at the edges, so test the edges.
- **The edge**: the smallest and the largest allowed value.
- **The neighbour**: the first value outside the limit.
- **Why it works**: developers mix up < and <=.
- **Add one**: a normal value from the middle.
Example: Allowed is 1 to 10. Test 0, 1, 10, 11, and also 5.
@@ easy manual-4
A good report lets the developer repeat the bug without asking you.
- **Title**: what is wrong, where and when.
- **Environment**: version, browser, device, user.
- **Steps**: numbered, with the exact data.
- **Expected and actual**: both, with the requirement number.
- **Proof**: screenshot, video or log, and the severity.
Example: "Cart charges ₹49 delivery when the total is exactly ₹499."
@@ easy manual-5
Smoke is wide, sanity is narrow, regression is everything old.
- **Smoke**: is this new build good enough to test at all?
- **Sanity**: does the one changed area work?
- **Regression**: do the old features still work?
Example: New build: open login, cart and checkout (smoke). Coupon was fixed: check coupons (sanity). Before release: run the old tests (regression).
@@ easy manual-6
Retesting checks the fix. Regression checks everything around it.
- **Retesting**: the same failed test again, on the new build.
- **Regression**: tests that passed before, to find new damage.
- **Order**: retest first, then regression.
- **Automation**: mostly for regression, because it repeats.
Example: Login is fixed. Log in again (retest). Then check signup and password reset (regression).
@@ easy manual-7
Compare the two machines, not the two people.
- **Repeat it**: run your own steps again first.
- **Compare**: version, browser, environment and data.
- **Show proof**: add a video or a log to the ticket.
- **Talk**: a five-minute call is faster than ten comments.
- **Rule unclear?** Ask the product owner.
Example: "It fails on QA with build 1.4.2 and user Ravi. Which build do you have?"
@@ easy manual-8
Test the riskiest things first, and say what you left out.
- **List the risks**: damage multiplied by the chance of failure.
- **Start with money and access**: login, payment, orders.
- **Then the changes**: whatever was touched in this build.
- **Tell the lead**: what is not tested, and what could happen.
Example: "Payment and login are tested. The profile page is not. The risk is low."
@@ easy manual-9
No document does not mean no information.
- **Look around**: the old version, designs, similar products.
- **Ask people**: product owner, support, developers.
- **Explore**: use the product and take notes.
- **Write assumptions**: and let the team confirm them.
Example: "I assume that a coupon works only once per customer. Is that right?"
@@ easy manual-10
Entry says when to start. Exit says when to stop.
- **Entry criteria**: smoke test passed, test data ready, environment ready.
- **Exit criteria**: important cases run, no critical bug open, report written.
- **Why**: without them everyone has a different idea of "finished".
Example: The smoke test is red, so the entry criteria are not met. The build goes back.
@@ easy manual-11
First help the customers, then look for the reason.
- **Repeat it**: find out who is affected and since when.
- **Make it safe**: test the rollback or the hotfix.
- **Find the gap**: missing test, wrong data or different environment?
- **Close the gap**: add a regression test.
- **No blame**: talk about the process, not a person.
Example: "We never tested a cart of exactly ₹499. Now a test does it on each build."
@@ easy manual-12
Go in groups, then you forget nothing.
- **Happy path**: right email and right password.
- **Wrong data**: wrong password, unknown user, empty fields, spaces.
- **Security**: lockout after many tries, script or SQL text, Back after logout.
- **Comfort**: remember me, forgot password, show password.
- **Everyone**: keyboard only, screen reader, small phone.
Example: A wrong email and a wrong password must show the same message, or a thief learns which emails exist.
@@ easy manual-13
They test your order of thinking, not your knowledge of pens.
- **Ask first**: who uses it, where, and for what?
- **Function**: does it do its main job?
- **Limits and errors**: too much, too little, wrong use.
- **Safety and comfort**: what if the power fails? Is it easy to use?
Example: Lift: the right floor, one person too many, two buttons at once, a power cut.
@@ easy manual-14
The tester gives the facts. The business decides.
- **Coverage**: were all important requirements tested?
- **Open bugs**: how many, and how severe?
- **Regression**: are the old features fine?
- **Risks left**: what was not tested?
Example: "I recommend the release. One medium bug is open in the invoice print, and there is a workaround."
@@ easy manual-15
A good metric helps the product. A bad one makes people cheat.
- **Useful**: bugs that customers found, requirement coverage, time to fix, flaky rate.
- **Misleading**: bugs per tester, number of test cases.
- **Why misleading**: people work for the number, not for quality.
Example: One payment bug is worth more than 40 spelling bugs.
@@ easy manual-16
A scenario says what to test. A test case says how.
- **Scenario**: one line, no steps.
- **Test case**: precondition, steps, data and expected result.
- **Number**: one scenario has several test cases.
Example: Scenario: "Use a coupon." Cases: valid coupon, expired coupon, coupon used twice.
@@ easy manual-17
The RTM is a map from each requirement to its tests and bugs.
- **Finds gaps**: an empty row means that nobody tests this rule.
- **Helps with changes**: you see which tests to update.
- **Answers the manager**: "Is everything covered?"
Example: REQ-07 → TC-12, TC-13 → BUG-41.
@@ easy manual-18
A person makes an error, the code gets a defect, the user sees a failure.
- **Error**: the human mistake.
- **Defect**: the wrong code, also called a bug.
- **Failure**: the wrong behaviour when the code runs.
- **Hidden defects**: without the right data nobody sees a failure.
Example: The developer writes > instead of >= (defect). A customer with exactly ₹499 pays delivery (failure).
@@ easy manual-19
Cut the work into small pieces, then add them up.
- **Pieces**: analysis, cases, data, execution, bug reports.
- **Often forgotten**: retest and regression.
- **Unclear work**: (best + 4 × normal + worst) ÷ 6.
- **Say it aloud**: your assumptions and risks.
Example: Best 2, normal 4, worst 12 days: (2 + 16 + 12) ÷ 6 = 5 days.
@@ easy manual-20
Leakage is the share of bugs that customers found.
- **Formula**: bugs in production ÷ all bugs × 100.
- **Look back**: why did we miss each one?
- **Add a test**: so the same bug can't come back.
- **Ask earlier**: many leaks start with an unclear requirement.
Example: 5 bugs from customers and 95 from testing: 5 ÷ 100 = 5%.
@@ easy manual-21
Don't close it. Collect clues.
- **Write down**: time, user, data, version, logs.
- **Change one thing**: other data, other browser, faster clicks.
- **Check the surroundings**: environment, slow network, parallel users.
- **Keep the ticket**: note how often it happened.
Example: "Seen 2 of 20 times, only with a slow network. Log is attached."
@@ easy manual-22
Follow the money: it must be right everywhere, exactly once.
- **Basic**: success, refused card, cancelled payment.
- **Interruptions**: closed browser, lost network, double click.
- **Compare**: cart, payment page, email and database.
- **Back again**: full and partial refund.
- **Safety**: use only test cards from the provider.
Example: The network dies after "Pay". Is there one payment, one order, or only a payment?
@@ easy manual-23
A strategy is a few pages that everybody reads, not a book.
- **Start**: users and biggest risks.
- **Levels**: what is tested in unit, API, UI and by hand.
- **Needs**: environments, data, people, tools.
- **Gates**: what must be green before a release.
- **Reports**: who gets which information, and when.
Example: "Payment is the biggest risk, so it has tests on all levels and a manual check for each release."
@@ easy agile-1
A bug travels from New to Closed, and the tester is at both ends.
- **New**: the tester reports it.
- **Triaged and assigned**: the lead decides who and when.
- **Fixed**: the code is ready and goes to QA.
- **Retest**: the tester repeats the same steps.
- **Closed or reopened**: works or still broken.
- **Side exits**: rejected, duplicate, deferred.
Example: "Fixed" is not "on QA". Check the build number before you retest.
@@ easy agile-2
Yesterday, today, blockers. Under one minute.
- **Yesterday**: what you finished, with the ticket number.
- **Today**: what you will do.
- **Blocker**: what stops you, and whose help you need.
- **Not here**: long discussions. Do them after the meeting.
Example: "SHOP-12 is tested and closed. Today SHOP-15. I need test cards from Priya."
@@ easy agile-3
The tester works from the first day of a story, not the last.
- **Refinement**: ask about unclear rules.
- **During coding**: prepare cases and data.
- **In the sprint**: test each story when it arrives.
- **Automation**: add the important checks.
- **Review**: help to show what works.
Example: One question in refinement, "Is ₹500 included?", saves a bug later.
@@ easy agile-4
Scrum works in fixed rounds. Kanban flows all the time.
- **Scrum**: sprints, roles, fixed meetings.
- **Kanban**: no sprints, and a limit on open work.
- **Choose Scrum**: for planned features.
- **Choose Kanban**: for support work that arrives daily.
Example: Kanban limit of 3 in "Testing": a fourth ticket waits until one is finished.
@@ easy agile-5
Ready means "we can start". Done means "really finished".
- **Definition of Ready**: clear, small and testable.
- **Definition of Done**: coded, reviewed, tested, accepted.
- **Who decides**: the whole team together.
Example: The code is written but not tested. The story is not done.
@@ easy agile-6
Say it early, test the risk, don't call it done.
- **Warn early**: in the stand-up, not on the last evening.
- **Risk first**: test what would hurt most.
- **Be open**: name what is not tested.
- **Not done**: the story moves to the next sprint.
- **Improve**: ask for smaller stories in the retro.
Example: "I can finish login today. The export needs one more day."
@@ easy agile-7
Left is before the release. Right is after it.
- **Shift left**: reviews, unit tests, checks in each pull request.
- **Shift right**: monitoring, feature flags, canary releases.
- **Together**: prevent early and learn from real users.
Example: Left: a question in refinement. Right: an alarm when payments fail more than usual.
@@ easy agile-8
Triage is a short meeting: now, later or never.
- **Who**: lead, product owner, tester.
- **The tester brings**: impact, steps, how often it happens.
- **Result**: priority, owner and target version.
Example: "This hits all iPhone users at checkout" gets a fix today.
@@ easy agile-9
Tell it like a short story with a good end.
- **What**: what broke, and who was affected.
- **Action**: how you repeated it quickly.
- **Rescue**: rollback first, fix later.
- **Cause**: the real reason.
- **Lesson**: the new test or the changed process.
Example: Only tell something you really did. In practice projects, say that it was practice.
@@ easy agile-10
Points show how big, not how long.
- **Relative**: this story is twice as big as that one.
- **Planning poker**: everyone shows a card at the same time.
- **Tester's part**: add data, devices and regression.
- **Big difference?** Good. Somebody knows something. Talk.
Example: Developer says 2, tester says 8, because the change touches all payment types.
@@ easy agile-11
Change one thing at a time and show that it helped.
- **Earlier**: join refinement with examples.
- **Smaller**: ask for small stories.
- **Agreed**: testing is part of the Definition of Done.
- **Automatic**: the pipeline tests each pull request.
- **Measured**: show the numbers before and after.
Example: First only this: two questions from the tester for each story.
@@ easy types-1
Group the types, then nobody expects 28 names.
- **Functional**: smoke, sanity, regression, integration, system, end-to-end, acceptance.
- **Non-functional**: performance, security, usability, accessibility, compatibility.
- **By code knowledge**: black, white and grey box.
- **Finish**: one example from your own work.
Example: One coupon: right discount (functional), 500 users at once (load), someone else's coupon (security).
@@ easy types-2
Load is a normal busy day. Stress is too much.
- **Load**: the number of users that you expect.
- **Stress**: more and more, until it breaks.
- **Stress asks**: where does it break, how, and does it recover?
Example: Expected 500 users: load test with 500, stress test with 1000 and more.
@@ easy types-3
Exploratory has a goal. Ad hoc has none.
- **Exploratory**: a charter, a time limit and notes.
- **Ad hoc**: free clicking, no plan, no documents.
- **Both**: use experience, and both find real bugs.
Example: "Explore the cart with strange quantities for 45 minutes" is exploratory.
@@ easy types-4
Choose by risk, and throw out what is useless.
- **Critical**: login, payment, orders.
- **Changed**: what this release touches.
- **Weak spots**: areas with many old bugs.
- **Popular**: what most customers use.
- **Remove**: tests that check nothing new.
Example: The coupon had five bugs last month, so it stays in the suite.
@@ easy types-5
Many small tests at the bottom, few big ones at the top.
- **Unit**: many, very fast, show the exact place.
- **API**: fewer, check rules and rights.
- **End-to-end**: only the main journeys.
- **Why**: higher tests are slower and break more easily.
Example: 20 discount rules belong in unit tests. One coupon purchase belongs in the browser.
@@ easy types-6
Put the mouse away and try to buy something.
- **Keyboard**: can you reach everything and see where you are?
- **Tool**: run axe for quick findings.
- **Screen reader**: listen if names make sense.
- **Standard**: report against WCAG 2.2, level AA.
- **Remember**: tools find only a part.
Example: Report: "The Pay button can't be reached with Tab. Keyboard users can't buy."
@@ easy types-7
Four simple checks find serious holes.
- **Change the ID**: can you open someone else's order?
- **Type script text**: does the page run it or show it?
- **Use the old token**: does it work after logout?
- **Read the errors**: do they show paths, SQL or versions?
- **Permission**: test only where you are allowed.
Example: /orders/101 is yours. /orders/102 must be refused.
@@ easy types-8
Find out what is special about Monday, then copy it.
- **Monitoring**: which page, what time, how many users?
- **Other jobs**: do reports or backups start at that time?
- **Copy it**: same traffic on a test system.
- **Watch**: p95, database and memory.
- **Compare**: with a normal Wednesday.
Example: A weekly report starts at 9:00 and blocks the orders table.
@@ easy types-9
Same tool, different crowd.
- **Load**: the expected crowd.
- **Spike**: a sudden crowd.
- **Soak**: a normal crowd for many hours.
- **Soak finds**: memory leaks and full disks.
Example: 500 users all day is load. 50 to 5000 in one minute is spike.
@@ easy types-10
Functional: what it does. Non-functional: how well it does it.
- **Functional**: rules, buttons, calculations.
- **Non-functional**: speed, security, comfort, accessibility.
- **Both needed**: a right answer after 30 seconds is still bad.
Example: The discount is 10% (functional). It appears in under one second (non-functional).
@@ easy types-11
Outside, inside, or a bit of both.
- **Black box**: no code, only requirements. Finds missing features.
- **White box**: with code and coverage. Finds untested lines.
- **Grey box**: test like a user, look into database and logs.
Example: Place an order (black), then check the row in the database (grey).
@@ easy types-12
A stub is called. A driver calls.
- **Both**: fake parts, because the real one is not ready.
- **Stub**: stands below your module and gives answers.
- **Driver**: stands above your module and starts it.
Example: The payment service is missing: use a stub. The screen is missing: use a driver.
@@ easy types-13
Everybody comes in the same second, so test that second.
- **Spike**: a sudden jump of users.
- **Last piece**: sold only once, never below zero.
- **Start time**: the right minute and the right time zone.
- **Too many**: a friendly waiting page.
- **Plan B**: monitoring, rollback and support ready.
Example: Stock is 1 and 100 people click "Buy". Exactly one order is right.
@@ easy types-14
Take the busiest hour and do one small calculation.
- **Formula**: visits per hour × minutes per visit ÷ 60.
- **Source**: analytics or server logs.
- **Reserve**: add some room for growth.
Example: 3600 visits × 2 minutes ÷ 60 = 120 users at the same time.
@@ easy linux-1
Name commands by job, and give one example.
- **Files**: ls, cd, cp, cat.
- **Logs**: grep, tail -f, less.
- **System**: ps, kill, df, free.
- **API**: curl.
Example: "I find the error line with grep and paste it into my bug report."
@@ easy linux-2
grep finds the lines. sort and uniq count them.
- **Find**: `grep -i error app.log` ignores capital letters.
- **Where**: add `-n` for the line number.
- **What came next**: add `-A 3` for three more lines.
- **Most common**: pipe to `sort | uniq -c | sort -rn`.
Example: A live view while you click: `tail -f app.log`.
@@ easy linux-3
Check memory, disk, processes, log. In this order.
- **Memory**: `free -h`
- **Disk**: `df -h`. A full disk is very common.
- **Processes**: `top` shows who is busy.
- **Log**: what happened at that time?
- **Report**: tell DevOps the exact time.
Example: "Disk is 100% full since 14:05. The log folder has 40 GB."
@@ easy linux-4
0 is good. Every other number is a failure.
- **What**: a number that each command returns at the end.
- **In CI**: the pipeline turns red when it is not 0.
- **Danger**: a script that hides it makes failed tests look green.
- **See it**: `echo $?` directly after the command.
Example: A last line `echo done` returns 0, even when the tests before it failed.
@@ easy linux-5
Process, port, request, log.
- **Process**: `ps aux | grep shop`. Is it running?
- **Port**: `ss -ltn`. Is it listening?
- **Request**: `curl -i localhost:8080`. Does it answer?
- **No answer?** Read the log and check the disk.
Example: The process runs but curl gets 500. The program is up, but broken inside.
@@ easy linux-6
Read is 4, write is 2, execute is 1. Add them.
- **Three numbers**: owner, group, others.
- **755**: the owner does everything, others read and run.
- **644**: the owner writes, others only read.
- **Use**: 755 for scripts, 644 for normal files.
Example: 7 = 4 + 2 + 1, 5 = 4 + 1, 6 = 4 + 2.
@@ easy linux-7
Look at the status column, not at the whole line.
- **Command**: `awk '$9 == 500' access.log | wc -l`
- **$9**: the status code in the usual log format.
- **wc -l**: counts the lines.
- **Careful**: grep can also match an answer of 500 bytes.
Example: Check one line with `head -1 access.log` first, to see which column is the status.
@@ easy git-1
Pull, branch, commit, push, pull request.
- **Pull**: start from the newest main.
- **Branch**: one task, one branch.
- **Commit**: small steps with clear messages.
- **Push and PR**: ask for a review.
- **Merge**: after green CI.
Example: Branch `SHOP-12-coupon-tests`, message "Add tests for expired coupons".
@@ easy git-2
Two people changed the same lines, and Git asks you which to keep.
- **Open**: find the marks `<<<<`, `====`, `>>>>`.
- **Decide**: keep the right text. Ask the other person if unsure.
- **Clean**: delete the marks.
- **Check**: run the tests, then add and commit.
- **Panic?** `git merge --abort` goes back.
Example: You changed the timeout to 10, your colleague to 20. Talk, then keep one.
@@ easy git-3
Merge keeps both histories. Rebase makes one straight line.
- **Merge**: safe, adds a merge commit.
- **Rebase**: moves your commits on top, so they get new IDs.
- **Rule**: never rebase a branch that others use.
Example: Rebase your own small branch before the pull request. Merge shared branches.
@@ easy git-4
Reset goes back in time. Revert adds an undo.
- **Reset**: removes commits from your branch. Only for local work.
- **Revert**: a new commit that undoes an old one. Safe for everyone.
- **Careful**: `--hard` also deletes your open changes.
Example: Already pushed? Use revert. Not pushed yet? Reset is fine.
@@ easy git-5
Ask one question: can this test fail?
- **One thing**: each test checks one clear rule.
- **No sleep**: wait for a condition.
- **No passwords**: they belong in secrets.
- **Stable locators**: no long paths.
- **Independent**: runs alone and in any order.
Example: A test without an assert is always green. Ask for a check.
@@ easy git-6
Bisect halves the search until one commit is left.
- **Start**: mark one bad and one good commit.
- **Git jumps**: to the middle, and you test.
- **Repeat**: say good or bad each time.
- **Automatic**: `git bisect run pytest tests/test_cart.py`
Example: 200 commits need only about 8 checks.
@@ easy git-7
Fetch looks. Pull changes.
- **Fetch**: downloads new commits, your files stay the same.
- **Pull**: fetch plus merge (or rebase).
- **Use fetch**: when you want to look before you mix.
Example: `git fetch`, then `git log main..origin/main` shows what is new.
@@ easy git-8
Take one commit to another branch, and nothing else.
- **What**: copies a single commit.
- **When**: a hotfix must also go to the release branch.
- **Command**: `git cherry-pick <commit>`
- **Note**: the copy gets a new ID.
Example: The payment fix goes to release 1.4. The 20 new features stay on main.
@@ easy sql-1
The screen can lie. The database shows what was saved.
- **Compare**: screen and stored data.
- **Prepare**: find or create test data.
- **Hunt**: duplicates, missing links, wrong totals.
Example: The page says "Order placed". One SELECT shows if the order really exists, and only once.
@@ easy sql-2
WHERE filters rows. HAVING filters groups.
- **WHERE**: before grouping, row by row.
- **HAVING**: after GROUP BY, with COUNT or SUM.
- **Together**: WHERE first, then GROUP BY, then HAVING.
Example: WHERE status = 'paid' … GROUP BY user_id HAVING COUNT(*) > 5
@@ easy sql-3
Group the same values and keep the groups bigger than one.
- **GROUP BY**: put equal emails together.
- **COUNT(*)**: how many in each group.
- **HAVING > 1**: only the duplicates.
Example: `SELECT email, COUNT(*) FROM users GROUP BY email HAVING COUNT(*) > 1`
@@ easy sql-4
The join type decides what happens to rows without a partner.
- **INNER**: only rows with a partner.
- **LEFT**: all rows of the left table.
- **RIGHT**: all rows of the right table.
- **FULL**: all rows of both.
Example: Users without orders: LEFT JOIN orders, then WHERE orders.id IS NULL.
@@ easy sql-5
Find the biggest price below the biggest price.
- **Inner query**: gives the highest price.
- **Outer query**: the highest price below it.
- **Other way**: DISTINCT, ORDER BY … DESC LIMIT 1 OFFSET 1.
- **Equal prices**: that is why you need DISTINCT.
Example: Prices 900, 900, 500: the right answer is 500.
@@ easy sql-6
DELETE takes rows, TRUNCATE empties, DROP destroys.
- **DELETE**: chosen rows, with WHERE.
- **TRUNCATE**: all rows, very fast, the table stays.
- **DROP**: the table itself is gone.
- **Safety**: run a SELECT with the same WHERE first.
Example: A drawer: take out one sock, empty it, or throw away the drawer.
@@ easy sql-7
They differ only when two values are equal.
- **ROW_NUMBER**: always different: 1, 2, 3.
- **RANK**: the same number, then a gap: 1, 1, 3.
- **DENSE_RANK**: the same number, no gap: 1, 1, 2.
Example: For the second highest salary use DENSE_RANK = 2.
@@ easy sql-8
ACID means: your money doesn't disappear in the middle.
- **Atomic**: all steps or none.
- **Consistent**: the rules stay true.
- **Isolated**: parallel users don't disturb each other.
- **Durable**: saved is saved, also after a crash.
Example: ₹100 leaves account A, then the power fails. It must be back in A.
@@ easy sql-9
Group, add, sort, take the first.
- **GROUP BY user_id**: one row for each customer.
- **SUM(total)**: their money.
- **ORDER BY … DESC**: biggest first.
- **LIMIT 1**: only the winner.
- **Mention it**: two customers can have the same sum.
Example: `SELECT user_id, SUM(total) AS money FROM orders GROUP BY user_id ORDER BY money DESC LIMIT 1`
@@ easy sql-10
Go from the total to the day to the one wrong row.
- **Own query**: written from the requirement, not copied.
- **Compare**: total, then per day, then per order.
- **Join**: does it count rows twice?
- **NULL**: are empty values missing?
- **Dates**: last day of the month and time zone?
Example: Only 30 June differs. The report ends at 00:00 and loses the last day.
