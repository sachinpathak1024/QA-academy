@@ easy start-app
Read a little, then do it yourself. That is the whole method.
- **Lesson**: read it first, about 20 minutes.
- **Lab**: do it with your own hands.
- **Stuck?** Try for 10 minutes, then open hint 1.
- **Every day**: a little is better than much on Sunday.
Example: One lesson, one lab and five flashcards make a good day.
? You opened the solution of a lab. What is the best next step?
+ Do the same lab again tomorrow without help
- Never open this lab again
- Read the solution ten times
> You learn by doing it yourself. Repeating it a day later shows if it stayed.
@@ easy start-terminal
The terminal is typing instead of clicking.
- **Pattern**: command, option, argument.
- **Where am I?** `pwd`
- **What is here?** `ls`
- **Go there**: `cd folder`
- **Stop it**: Ctrl+C
Example: `ls -l reports` means: show the folder reports as a detailed list.
? What does Ctrl+C do in the terminal?
+ It stops the running command
- It copies the text
- It closes the computer
> Copy is usually Ctrl+Shift+C there.
@@ easy manual-why
Testing finds problems before the customer does.
- **Error**: a person makes a mistake.
- **Defect**: the mistake is now in the code.
- **Failure**: the user sees the problem.
- **QA**: makes the process better.
- **QC**: checks the product.
- **Early is cheap**: a question costs less than a fix.
Example: The developer writes > instead of >=. A customer with exactly ₹499 pays for delivery.
? A customer sees a wrong price on the page. What is this called?
+ A failure
- An error
- A requirement
> The error was in a person's head, the defect is in the code, and the failure is what the user sees.
@@ easy manual-sdlc
SDLC is the life of the software. STLC is the life of the testing inside it.
- **SDLC**: idea, design, code, test, release, care.
- **STLC**: analysis, planning, design, environment, execution, closure.
- **Waterfall**: one phase after the other.
- **V-model**: each phase has its own test level.
- **Agile**: small pieces, tested in each sprint.
Example: In Agile a coupon goes through all six test phases in two weeks.
? When should testing work begin?
+ When the requirements are discussed
- After the coding is finished
- One day before the release
> Questions about the requirements are already testing work, and they are the cheapest.
@@ easy manual-design
You can't test everything, so choose clever values.
- **Equivalence**: make groups, take one value from each.
- **Boundary**: test the edges and their neighbours.
- **Decision table**: several conditions together.
- **State transition**: something changes its status.
- **Error guessing**: use your experience.
Example: Allowed 1 to 10: test 0, 1, 10, 11 and one value such as 5.
? A password needs 8 to 20 characters. Which lengths test the boundaries?
+ 7, 8, 20 and 21
- 8, 12, 15 and 20
- 1, 10 and 100
> The limits and the first values outside them.
@@ easy manual-cases
A good test case works without you.
- **Scenario**: what to test, one line.
- **Test case**: steps, data, expected result.
- **One thing**: each case checks one thing.
- **Exact**: write the message or the number.
- **RTM**: links each requirement to its tests.
Example: Not "works correctly" but "shows: Maximum quantity is 10".
? Which expected result is the best?
+ The total is ₹548 with ₹49 delivery
- The cart works correctly
- No problem is visible
> Another person must be able to say yes or no without asking you.
@@ easy manual-bugs
Your report is good when nobody has to ask you.
- **Title**: what, where, when.
- **Steps**: numbered, with data.
- **Expected and actual**: both.
- **Proof**: screenshot, video or log.
- **Severity**: how big is the damage?
- **Priority**: how soon must it be fixed?
Example: "Cart charges ₹49 delivery when the total is exactly ₹499."
? Which title is the best?
+ Checkout shows error 500 when the coupon field is empty
- Checkout is broken
- Please fix urgently!!!
> It says what happens, where and when.
@@ easy manual-reqs
Most bugs are born in unclear requirements.
- **Ask**: who, when, how many, what if?
- **Danger words**: fast, easy, some, etc.
- **Use examples**: they show the gap.
- **Write it down**: in the ticket, not only in the chat.
Example: "Delivery is free from ₹499. And at exactly ₹499?"
? Which requirement can you test?
+ The page opens in less than 2 seconds for 200 users
- The page must be fast
- The page should feel modern
> It has a number, so the result is a clear yes or no.
@@ easy manual-estimate
Cut the work into pieces and start with the risk.
- **Pieces**: cases, data, execution, retest, regression.
- **Three points**: (best + 4 × normal + worst) ÷ 6.
- **Risk**: chance × damage.
- **Less time?** Say what you leave out.
Example: Best 2, normal 4, worst 12 days gives 5 days.
? Your time is cut in half. What do you do?
+ Test the riskiest parts and name what is not tested
- Promise to finish everything
- Test every part a little faster
> The team can decide well only with honest information.
@@ easy manual-reporting
A report answers three questions in one minute.
- **Where are we?** Done, open, blocked.
- **What is the danger?** The biggest risk first.
- **What do I need?** A decision or help.
- **Always include**: what was not tested.
Example: "Payment is fine. Refunds are not tested, because the test account is missing."
? What belongs at the top of a test report?
+ The most important result or risk
- A list of all test cases
- The names of the testers
> Many people read only the first lines.
@@ easy manual-jira
Jira tells where the work is. Your comment tells what you know.
- **Epic**: a big goal.
- **Story**: one wish of a user.
- **Task and sub-task**: the work.
- **Bug**: linked to its story.
- **Affects version**: where it was found.
- **Fix version**: where it will be fixed.
Example: Retest comment: "Build 1.4.3, steps 1 to 4, Chrome and Firefox. Fixed."
? You found a bug in version 1.4 and it will be repaired in 1.5. What is the fix version?
+ 1.5
- 1.4
- Both
> 1.4 is the affected version.
@@ easy manual-data
A red test has three suspects: product, data, environment.
- **Own data**: each test makes its own.
- **No real customers**: hide or replace their data.
- **Safe emails**: use addresses that end in .test.
- **Check first**: the URL and the version.
Example: Two testers use the same user. One changes the password, and the other reports a login bug.
? Why should tests not share one user?
+ One test can change the data of the other
- Users cost money
- The login becomes slower
> Shared data is a common reason for tests that fail only sometimes.
@@ easy manual-checklists
Remember groups, not a hundred test cases.
- **Function**: does it do its job?
- **Limits**: empty, longest, one too many.
- **Errors**: are the messages clear?
- **Security**: can I see what isn't mine?
- **Usability**: is it easy?
- **Speed and devices**: fast, and on each browser?
Example: Upload: right file, empty file, too big, wrong type, strange name, same file twice.
? What should the login say for a wrong email?
+ The same message as for a wrong password
- This email does not exist
- Your password is too short
> A different message tells a thief which emails exist.
@@ easy manual-pairwise
Test each pair once instead of every combination.
- **Problem**: combinations grow very fast.
- **Idea**: most bugs need only one or two values.
- **Tool**: PICT makes the list.
- **Use case**: one main way and its side ways.
- **Careful**: for risky things such as payment, test more.
Example: 54 combinations can become about 9 tests.
? What does pairwise testing promise?
+ Each pair of values appears together at least once
- Each combination is tested
- Two testers work together
> Two people at one screen is pair testing, which is something else.
@@ easy agile-team
Each person has one main question.
- **Product owner**: what do we build?
- **Team lead**: how do we build it?
- **Developer**: builds it.
- **Tester**: does it work, and what did we forget?
- **DevOps**: brings it to the users.
Example: A story goes: Backlog, Sprint, Development, Review, QA, Release.
? A bug has the status "Fixed". What do you check first?
+ If the fix is in the version on QA
- If the developer is sure
- Nothing, you close it
> The code can be ready and still not be on your test system.
@@ easy agile-sprint
A sprint is a small project, often two weeks long.
- **Planning**: what do we take?
- **Daily**: yesterday, today, blockers.
- **Refinement**: make the next stories clear.
- **Review**: show the result.
- **Retro**: what do we do better?
Example: On day 1 ask: "Which story can I test first?"
? What do story points show?
+ The relative size of a story
- The exact hours
- The number of bugs
> They compare stories with each other.
@@ easy agile-devops
The same build travels through all environments.
- **Dev**: developers try things.
- **QA**: you test.
- **Staging**: almost like the real one.
- **Production**: real customers.
- **Broken?** Rollback first, then look for the reason.
Example: Build 1.4.2 was tested on QA. Exactly this build goes live, not a new one.
? Production is broken after a release. What comes first?
+ Go back to the last good version
- Find the guilty person
- Write new test cases
> First help the customers. The reason can wait a few minutes.
@@ easy agile-triage
Triage decides for each bug: now, later or never.
- **Bring**: impact, steps, since when, is there another way?
- **Speak about the build**: not about the person.
- **Help**: make the search area smaller.
- **Your mistake?** Say it openly.
Example: "Since build 1.4.2 the login returns 500. Can we look together?"
? Which sentence helps most?
+ It fails only in Firefox, and since build 1.4.2
- You broke the login again
- It doesn't work for me
> Facts make the search shorter and keep the mood good.
@@ easy agile-incident
Put out the fire first. Look for the match later.
- **Repeat**: when exactly does it fail?
- **Rollback**: make the customers safe.
- **Verify**: is it really good again?
- **Tell**: a short message to everyone.
- **Root cause**: ask "why?" five times.
- **Prevent**: add a test.
Example: "It fails only with a saved card" can save the team an hour.
? What is a postmortem for?
+ To improve the system so it doesn't happen again
- To find out who must pay
- To count the bugs
> It names causes and improvements, not guilty people.
@@ easy agile-estimation
Fifteen minutes of talking before coding saves days.
- **Three amigos**: business, developer, tester.
- **Q1**: unit tests.
- **Q2**: examples and stories.
- **Q3**: exploratory and acceptance.
- **Q4**: performance and security.
- **Done**: includes the automated tests.
Example: The tester asks: "Two coupons at once?" Nobody had thought of it.
? When do the three amigos meet?
+ Before the coding starts
- After the release
- Only when there is a bug
> The goal is the same understanding before anyone writes code.
