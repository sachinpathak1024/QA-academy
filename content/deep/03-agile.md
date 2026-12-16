{"module":"agile"}
@@ deep agile-team
### One ticket, seen by each person
The story is "One coupon per order" (SHOP-104).

1. **Product owner** writes: "Customers used SAVE10 twice. We lose money." They put it at the top of the backlog.
2. In the refinement the **tester** asks: "What happens if the customer tries FLAT100 after SAVE10?" The rule becomes clear: one coupon per order, no matter which.
3. The **team lead** explains how to build it and gives it to a developer.
4. The **developer** writes the code and unit tests, and opens a pull request. The lead approves it.
5. The pipeline, which the **DevOps engineer** maintains, puts the build on QA.
6. The **tester** tests it and finds that the small letters "save10" work a second time. A bug goes back to the developer, who fixes it. Retest: green.
7. The **product owner** tries it on staging and says: accepted.
8. **DevOps** releases it. The **QA manager** sees in the report that the sprint had one bug before release, and none after.

When an interviewer asks "explain your project flow", tell exactly such a story with one ticket. It is much better than a list of words.

### Who decides what?
| Question | Who |
|---|---|
| Is this feature important? | Product owner |
| How do we build it? | Team lead and developers |
| Is this a bug or a wish? | Product owner, with facts from you |
| How bad is this bug? | You suggest, the team agrees |
| Can we release? | Product owner, after your recommendation |
| Who goes to another project? | Manager |

Knowing this saves you from a typical beginner problem: you ask the developer if a rule should change, the developer says yes, and the product owner is surprised later.

### The statuses that cause problems
- **Fixed** means that the developer is finished. It does *not* mean that it is on QA. Check the version first.
- **Deferred** means "a real bug, but later". Ask for a reason and a date.
- **Duplicate** must have a link to the other ticket.
- **Reopened** needs a comment: what you still see, and in which version.
@@ yaad agile-team
- **PO** = kya banana hai. **TL** = kaise banana hai. **Dev** = banata hai. **Tester** = check karta hai. **DevOps** = production tak pahunchata hai.
- Story flow: Backlog → Refined → Sprint → Dev → Review → **QA** → UAT → Release → Done.
- Bug flow: New → Triaged → Assigned → Fixed → **Retest** → Closed (ya Reopened).
- "Fixed" ka matlab QA par aa gaya, aisa **nahi** hai. Pehle **version** check karo.
- Interview mein definition nahi, **ek ticket ki kahani** sunao.
@@ deep agile-sprint
### A two-week sprint, day by day
| Day | Team | You, the tester |
|---|---|---|
| 1 | Planning | Ask for test effort, choose the first story to test |
| 2–3 | First stories in development | Write test cases and data, read the acceptance criteria again |
| 4–5 | First story on QA | Test it at once, report bugs the same day |
| 6–7 | More stories | Test, retest, write automated tests for finished stories |
| 8 | Coding should end | Say aloud which stories are in danger |
| 9 | Fixes | Regression, exploratory session |
| 10 | Review and retrospective | Show a story, bring one idea for improvement |

The biggest danger is a small waterfall: developers code until day 9, and you get everything on day 10. Fight it with **small stories** and with the question "Which story can I test first?" on day 1.

### A stand-up update that works
"Yesterday I finished the coupon story and found one bug, SHOP-118. Today I test the address form. I am blocked: I need a test user with a shipped order. Can someone help me after the meeting?"

It has ticket numbers, a plan and a clear request. Bad: "I was testing. Today I continue testing. No blockers."

### Story points, explained simply
Points compare sizes. If the login story is a 2, and the coupon feels twice as big, it is a 5. (The usual numbers are 1, 2, 3, 5, 8, 13. The gaps grow, because big things are hard to estimate.) In **planning poker** everybody shows a number at the same time. If you say 8 and a developer says 2, that is good: one of you knows something that the other does not.

### Good acceptance criteria
```
Given a cart with a subtotal of 500 and no coupon
When I apply SAVE10
Then the discount is 50 and the total is 450

Given the coupon SAVE10 is already applied
When I apply SAVE10 again
Then I see "A coupon is already applied" and the discount stays 50
```
They have real numbers, and the second one covers what must *not* happen.
@@ yaad agile-sprint
- **Sprint** = 2 hafte ka chhota project. Meetings: Planning, Daily, Review, Retro (aur beech mein Refinement).
- Stand-up = **Kal kya kiya, aaj kya karunga, kahan atka hoon**. 1 minute, ticket number ke saath.
- **Story points** = size ka andaza, ghante nahi.
- **DoR** = story shuru karne layak hai. **DoD** = story sach mein khatam hai.
- Sabse bada khatra: sab kuch **last day** par testing ko milna. Day 1 se poochho "pehle kaunsi story milegi?"
- Given = pehle ki situation, When = ek action, Then = result.
@@ deep agile-devops
### One change travels to the customer
A developer merges the coupon fix at 11:00. What happens now?

1. **Build** (3 min): the pipeline makes one package, version 1.4.2.
2. **Unit and API tests** (5 min): if one is red, the journey ends here.
3. **Deploy to QA** (2 min) and **smoke test** (4 min).
4. The tester checks the story and runs the regression.
5. The *same package* 1.4.2 goes to **staging**. The product owner accepts it.
6. **Release**: first for 5% of the customers (canary). Error rate and orders per minute look normal, so after one hour it goes to 100%.
7. **Monitor**: dashboards and alarms watch it.

In good teams this takes a few hours. In others it takes three months. The difference is the automation between the steps.

### Why "build once" is so important
If somebody builds again for production, a library can have a new version since yesterday. Then customers get a program that nobody has tested. So the package stays the same, and only the *settings* change: address of the database, keys, language.

### Rollback, hotfix or feature flag?
| Way | When | Time |
|---|---|---|
| **Feature flag off** | The new function is behind a switch | Seconds |
| **Rollback** | The last version was good, and the database did not change | Minutes |
| **Hotfix** | A rollback is impossible, or the bug is old | Hours |

Ask before each release: "How do we go back if it goes wrong?" If nobody has an answer, this is a finding.

### What a tester watches after a release
Number of errors per minute, response time, number of finished orders, and support tickets. If the number of orders falls by half at 14:05 and the release was at 14:00, you don't need a bug report first. Call the team.
@@ yaad agile-devops
- Environments: **Dev → QA → Staging → Production**. Har jagah **wahi same build** jayega.
- Dobara build mat karo: "jo test hua, wahi release hoga".
- Production toota? **Pehle rollback, phir reason, phir hotfix, phir regression test.**
- **Shift left** = jaldi test karo. **Shift right** = production mein bhi nazar rakho.
- **Canary** = pehle 5% users ko do, theek raha to sabko.

@@ lesson agile-triage | Bug triage and working with developers | should | 20
**Triage** is a short meeting, often 15 minutes a day. The lead, the product owner and the tester look at new bugs and decide for each one: *fix now, fix later, or don't fix.*

### What you bring
For each bug: can I repeat it, who is affected, since which version, is there another way for the user? With these four answers a decision takes one minute.

### Typical decisions
| Situation | Decision |
|---|---|
| Payment fails for all cards of one bank | Fix now, the release waits |
| Sorting is wrong on page 2 | Fix in this sprint |
| A layout problem in a browser that 0.2% use | Deferred, with a note |
| "I would like a blue button" | Not a bug. It becomes a story |
| Reported twice | Duplicate, linked |

### Five sentences that keep the peace
- Instead of "You broke the login": "Since build 1.4.2 the login returns 500. Can you look at it with me?"
- Instead of "This is obviously a bug": "REQ-08 says 499 is free. I see ₹49. Which one is right?"
- Instead of "It still doesn't work": "The first case is fixed. The second one, two tabs, still fails. Video is in the ticket."
- If you were wrong: "You are right, I used an old build. I closed it. Thanks for checking."
- If somebody is under pressure: "What do you need from me to find it faster?"

### Help the developer to find the cause
You don't have to repair the code, but you can make the search area smaller. Is it only in one browser? Then it is probably the front end. Is the API answer already wrong? Then it is the server. Did it work in version 1.4.1? Then it is in the changes since then. Such information makes developers *want* to work with you.
@@ yaad agile-triage
- **Triage** = naye bugs par jaldi faisla: abhi fix, baad mein, ya nahi.
- Le kar jao: repeat hota hai? kaun affected? kab se? doosra rasta hai?
- "Tumne toda" mat bolo. Bolo: "**Build 1.4.2 se login 500 de raha hai, saath mein dekhein?**"
- Galti tumhari ho to seedha maano. Respect badhta hai.
- Search area chhota karo: ek browser = frontend, API hi galat = backend.

@@ lesson agile-incident | A production incident from alarm to postmortem | should | 25
### The evening of 12 June
**19:02** The release 1.5 goes live. **19:09** An alarm: errors went from 0.1% to 18%. **19:11** Support writes: "Customers can't pay."

What does a good team do?

**19:12** One person becomes the **incident lead**. They don't repair. They keep the order: who does what, what do we know, when is the next update.

**19:14** The tester repeats the problem: payment fails only when a coupon is in the cart. This takes two minutes and saves an hour, because now everybody looks at the right place.

**19:17** Decision: **rollback** to 1.4.9. Nobody searches for the cause yet.

**19:22** The old version runs. The tester checks: login, pay without coupon, pay with coupon. Green. Error rate 0.1%.

**19:25** Message to support: "Payment works again since 19:22. Orders between 19:02 and 19:22 may have failed."

**The next day** the team finds the cause, writes a test that fails, repairs the code, and the test is green. 1.5.1 goes to staging, then out to 5%, then to everyone.

### The postmortem, without blame
| Question | Answer in our example |
|---|---|
| What happened? | Payments with coupons failed for 20 minutes |
| Who was affected? | About 340 customers |
| Why did it happen? | The new coupon field was empty in old carts |
| Why did we not find it? | All test carts were *new*. No test used an old cart |
| What do we change? | Test data with old carts; smoke test on staging pays with a coupon |

Note the fourth line. It doesn't say "because the tester forgot it". It names a hole in the *system*, and so it can be repaired. A common method is **5 Whys**: ask "why?" until you find something that you can change.

### How to use this in an interview
"Tell me about a production problem" comes in almost each interview. Tell it in this order: what happened, what I did in the first ten minutes, how we made customers safe, the cause, and what is better today. Practise it in the **DevOps room** first.
@@ yaad agile-incident
- Order yaad rakho: **Alarm → Repeat → Rollback → Verify → Batao → Root cause → Test → Fix**.
- Pehle aag bujhao, baad mein pata karo kisne lagayi.
- Tester ka hero moment: **kis condition mein** fail hota hai, yeh jaldi batana.
- **Postmortem** mein insaan ka naam nahi, **system ki kami** likhte hain.
- **5 Whys** = "kyun?" 5 baar poochho, asli wajah mil jayegi.

@@ lesson agile-estimation | Agile testing in practice: the quadrants and three amigos | good | 20
### Three amigos
Before a story starts, three people talk for 15 minutes: the **business** (what do we want?), the **developer** (how do we build it?) and the **tester** (what could go wrong?). They write three to six examples. Many bugs die in this meeting. If your team doesn't have it, invite two people for one story and show the result.

### The four quadrants
| | Helps the team while building | Judges the finished product |
|---|---|---|
| **Business view** | Q2: examples, story tests, prototypes | Q3: exploratory testing, usability, UAT |
| **Technical view** | Q1: unit and component tests | Q4: performance, security, load |

Use it as a map. If all your tests are in Q3, problems come late. If nothing is in Q4, the first load test happens in production.

### BDD and its tools
**Behavior-driven development** writes examples as Given/When/Then *before* coding. Tools such as Cucumber (Java), behave or pytest-bdd (Python) can run these sentences as tests. The big value is the **conversation**. If only the testers write feature files after coding, and nobody from the business reads them, you have more work and no gain.

### When to automate inside a sprint
- API tests: in the same sprint, often while the screen is still being built.
- UI tests: for the main journey, when the screen is stable, at the latest in the next sprint.
- Put automation work in the **Definition of Done**. Otherwise it is always "later".

### Signs of a healthy team
The tester is in the refinement. Bugs are repaired in days, not collected for months. A red pipeline stops everybody. Developers run tests themselves. If you see the opposite, choose *one* point for the next retrospective. Small steps win.
@@ yaad agile-estimation
- **Three amigos** = Business + Developer + Tester, coding se **pehle** 15 minute ki baat.
- Quadrants: Q1 unit, Q2 examples, Q3 exploratory/UAT, Q4 performance/security.
- **BDD** ki asli value **baat-cheet** hai, tool nahi.
- Automation ko **Definition of Done** mein daalo, warna "baad mein" kabhi nahi aata.
- Quality sirf tester ki nahi, **poori team** ki zimmedari hai.

@@ quiz
? What is the first goal in a production incident?
- Find the person who made the mistake
+ Make the customers safe, often with a rollback
- Write the postmortem
> The cause can wait until the system works again.
? What belongs in a good postmortem?
+ The hole in the process that let the bug through
- The name of the guilty developer
- Only the time of the failure
> You can repair a process. Blame repairs nothing.
? Who takes part in the "three amigos" meeting?
+ Business, developer and tester
- Three testers
- Customer, manager and support
> Three views on one story before the work starts.
@@ questions
Q[junior]: What is bug triage?
A: A short **meeting** in which the lead, the product owner and the tester decide for each new bug: fix **now**, **later** or not at all. I bring the **impact** and how to **repeat** it.
Q[mid,scenario]: Tell me about a production issue that you handled.
A: I say what **happened** and who was **affected**, how I **reproduced** it quickly, that we did a **rollback** first, and what the **root cause** was. I end with the **improvement**: a new test or a changed process.
Q[mid]: What are story points, and how does a tester use them?
A: They show the **relative size** of a story, not hours. In **planning poker** I add the **test effort**, such as data, devices and regression. A big **difference** between our numbers starts a useful discussion.
Q[senior]: How do you bring quality into a team that tests only at the end?
A: I join the **refinement** with examples, ask for **small** stories, put tests in the **Definition of Done**, and let the **pipeline** run them on each pull request. I change **one** thing at a time and show the result with numbers.
@@ why agile-1
Use one real or practice bug and walk through the statuses: "In my project I found that delivery was charged at exactly ₹499. I created it as **New** with steps. The lead **triaged** it and **assigned** it to a developer. After the fix it was **Fixed**, and after the deployment to QA it was ready for **Retest**. I used the same steps, then tried 498 and 500, and **closed** it."

Then name the side paths: Reopened (still there), Rejected (not a bug), Duplicate, Deferred (later). Add that the names differ from company to company, because each Jira has its own workflow.
Yaad: New → Triaged → Assigned → Fixed → Retest → Closed. Side: Reopened, Rejected, Duplicate, Deferred.
@@ why agile-2
The stand-up is for the team, not a report for the boss. Good: "Yesterday: SHOP-104 tested, one bug open. Today: address form. Blocker: I need a user with a shipped order." Details and discussions come after the meeting with only the people who need them.

Say blockers early. A blocker that you mention on day 8 is a problem. On day 3 it is only a task.
Yaad: Kal, Aaj, Blocker. Ticket number ke saath, 1 minute se kam.
@@ why agile-3
In old projects a tester got the finished product at the end. In Agile you work during the whole sprint: you help to write acceptance criteria, prepare data while developers code, test each story as soon as it is ready, automate it, and show it in the review.

A strong sentence: "I don't only find bugs, I help to prevent them, because I ask questions before coding starts."
Yaad: Agile tester = pehle din se shamil. Bug dhoondhna hi nahi, bug **rokna** bhi.
@@ why agile-4
Scrum: fixed sprints, fixed roles (product owner, Scrum master, team), fixed meetings, and the content of a sprint should not change. Kanban: no sprints, tickets come at any time, and the important rule is the **WIP limit**, for example "at most three tickets in QA". If the column is full, developers help to empty it and don't start something new.

Support and operations teams like Kanban, because nobody can plan incidents. Many teams mix both and call it Scrumban.
Yaad: Scrum = sprint mein kaam. Kanban = lagataar flow, WIP limit ke saath.
@@ why agile-5
Definition of Ready protects the start: clear text, acceptance criteria, small enough, design available, data known. Definition of Done protects the end: code reviewed, unit tests, tested on QA, no critical bug, automated test added, accepted by the product owner.

Don't mix up Definition of Done and acceptance criteria. The definition is the same for **all** stories. Acceptance criteria belong to **one** story.
Yaad: DoR = shuru karne layak. DoD = sach mein khatam. DoD sab stories ke liye same, acceptance criteria har story ka alag.
@@ why agile-6
Show three things: early warning, focus by risk, and honesty. "On day 7 I see that the story is late, and I say it in the stand-up. On the last day I test the main journey and the limits, and I write in the ticket what is not tested. The team decides: the story moves to the next sprint, or the product owner accepts the risk."

Then show that you think about the cause: smaller stories, developers give you the first part earlier, API tests before the screen is ready. Never say "I close it, because the sprint ends".
Yaad: Pehle batao, risk ke hisaab se test karo, jo nahi hua woh likho. Retro mein solution do.
@@ why agile-7
Imagine the project as a line from left (idea) to right (production). Shift left examples: questions in refinement, static code checks, unit tests, API tests in each pull request. Shift right examples: canary release, feature flags, monitoring, A/B tests, reading support tickets.

They belong together. Left prevents bugs, right finds what nobody could imagine before: real traffic, real data, real phones.
Yaad: Left = jaldi pakdo. Right = production se seekho. Dono chahiye.
@@ why agile-8
Not each bug must be fixed, and that is fine. What matters is that somebody decided it *on purpose*. In the triage you give facts: steps, number of affected users, since which version, another way for the user. The product owner decides the priority, and the lead knows the effort.

A bug that stays "New" for three months is a sign that nobody does triage.
Yaad: Triage = har naye bug ka faisla: abhi, baad mein, ya nahi. Tester facts deta hai.
@@ why agile-9
If you have no real experience yet, use the incidents from the DevOps room and say so honestly: "In my practice project ...". The structure counts: alarm, reproduce, rollback, check, inform, root cause, improvement.

The best detail is the condition that you found, for example: "Payment failed only when a coupon was in the cart. With this information the team found the cause in minutes."
Yaad: Kahani ka order: kya hua → maine 10 minute mein kya kiya → rollback → root cause → ab kya behtar hai.
@@ why agile-10
A story with a one-line code change can still be a 5 if it must be tested on six phones. Developers often don't see this, so your number has value. If you always agree with the first number, you are not needed in the meeting.

Velocity (points per sprint) helps to plan the next sprint. It must not be used to compare two teams, because each team has its own scale.
Yaad: Points = size, ghante nahi. Testing ka kaam bhi gino.
@@ why agile-11
Don't begin with tools. Begin with one story and work differently: three amigos with examples, tests ready before the code, testing on the same day. Show the numbers afterwards: two days instead of six, one bug instead of seven. Success convinces people more than a presentation.

Next steps could be: tests on each pull request, a red pipeline is everybody's problem, developers write API tests, and the tester helps with data and ideas. Expect months, not weeks.
Yaad: Ek story se shuru karo, result number mein dikhao, phir agla kadam. Ek baar mein sab mat badlo.
