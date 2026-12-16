{"id":"agile","title":"Agile team and DevOps cycle","icon":"🔁","group":"base","about":"Who does what in a team, how a ticket travels, and what happens from idea to production."}
@@ lesson agile-team | The team and the ticket flow | must | 25
| Person | Job |
|---|---|
| **Product owner (PO)** | Decides *what* is built and in which order. Accepts the work in UAT. |
| **QA manager** | Plans people, test strategy and reports for the whole test effort. |
| **Team lead (TL)** | Decides *how*. Triages bugs, assigns work, approves pull requests. |
| **Developer** | Builds and fixes. Writes unit tests. |
| **Tester (you)** | Asks questions early, tests, reports, retests, automates. |
| **DevOps engineer** | Pipelines, environments, releases, monitoring. |

### How a story moves
Backlog → Refined → Sprint → In development → Code review → **QA** → UAT → Release → Done

### How a bug moves
New → Triaged by the lead → Assigned to a developer → Fixed → **Retest** → Closed

In the **Board** page you play the tester. Teammates answer after a few seconds. Switch on **Play every role** to do the work of the lead, the developer or DevOps yourself. Interviewers often ask, "Explain the life cycle of a bug in your project." After this module you can answer from experience.
@@ lesson agile-sprint | A sprint from planning to retrospective | must | 25
A **sprint** is a fixed time, often two weeks, in which the team finishes a small set of stories.

| Meeting | Question it answers | What a tester adds |
|---|---|---|
| **Refinement** | Is the story clear? | "What happens at exactly ₹499?" |
| **Planning** | What can we finish? | Test effort in the estimate |
| **Daily stand-up** | What blocks us? | Yesterday, today, blockers. Under one minute. |
| **Review** | What did we build? | Show the tested feature |
| **Retrospective** | How do we work better? | One thing to keep, one to change |

### Words you need
- **User story**: "As a customer, I want free delivery from ₹499, so that I buy more."
- **Acceptance criteria**: the exact rules that must be true. Often written as **Given, When, Then**.
- **Story points**: size compared with other stories, not hours.
- **Velocity**: points finished per sprint.
- **Burndown chart**: work left, day by day.
- **Definition of Ready**: a story is clear enough to start.
- **Definition of Done**: coded, reviewed, tested, no open critical bugs, accepted.

```
Given a cart with a subtotal of 499
When I open the cart
Then delivery is free
```

**Scrum** works in sprints. **Kanban** has no sprints: work flows all the time, with a limit on tickets per column.
@@ lesson agile-devops | The DevOps cycle, environments and releases | must | 25
**DevOps** means that development and operations work as one team and automate the way to production.

Plan → Code → Build → Test → Release → Deploy → Operate → Monitor → and back to Plan.

### Environments
| Name | Who uses it | Data |
|---|---|---|
| **Dev** | Developers | Fake |
| **QA** | Testers | Test data you control |
| **Staging** | PO for UAT, final checks | Like production, without real personal data |
| **Production** | Customers | Real |

The same build moves through all of them. Never build again for production, or you release something that nobody tested.

### When production breaks
1. **Rollback** first: go back to the last good version. Customers are safe.
2. Find the cause calmly.
3. **Hotfix**: a small urgent fix, tested on staging.
4. Add a regression test and write a short report without blame (a *postmortem*).

Practise this in the **DevOps room**. It has three incidents that wait for you.

### Where testing happens
**Shift left** means testing earlier: questions in refinement, unit tests, checks in every pull request. **Shift right** means also watching production: monitoring, feature flags, small releases to 5% of users (*canary*).
@@ quiz
? Who normally decides the priority of a story?
+ Product owner
- Tester
- DevOps engineer
> The product owner orders the backlog.
? Production is broken after a release. What comes first?
- Write the postmortem
+ Roll back to the last good version
- Find who made the mistake
> Make customers safe first. Then find the cause.
? What does a burndown chart show?
- Number of bugs per developer
+ Work left in the sprint, day by day
- Memory use
> A flat line means that something blocks the team.
? What belongs to a Definition of Done? (choose all)
+ Code is reviewed
+ Acceptance criteria are tested
- The developer is on holiday
> Done means ready for the customer, not only coded.
@@ questions
Q[junior]: Explain the bug life cycle in your project.
A: I report a bug as **New**. The team lead **triages** it and sets the severity. A developer gets it **assigned**, fixes it and opens a pull request. The fix is deployed to **QA**, and I **retest** it with the same steps. If it works I **close** it, if not I **reopen** it. It can also be **rejected**, **duplicate** or **deferred**.
Q[junior]: What do you say in a daily stand-up?
A: Three things in less than **one minute**: what I finished **yesterday**, what I do **today**, and my **blockers**. I name the **ticket** number. Long discussions come after the meeting.
Q[junior]: What is the role of a tester in an Agile team?
A: I join from **refinement**: I ask about unclear **acceptance criteria**. I plan tests while the code is written, test each story inside the **sprint**, **automate** the important checks, and show the result in the **review**.
Q[mid]: What is the difference between Scrum and Kanban?
A: **Scrum** has fixed **sprints**, roles and meetings. **Kanban** has a continuous **flow** and limits the **work in progress**. Scrum suits planned feature work. Kanban suits support work that arrives every day.
Q[mid]: What are the Definition of Ready and the Definition of Done?
A: **Ready**: the story is **clear**, small and testable, so work can start. **Done**: it is coded, **reviewed**, **tested** and accepted. Both are agreed by the **whole team**.
Q[mid,scenario]: Development finishes on the last day of the sprint and you have no time to test. What do you do?
A: I say it **early** in the stand-up, not on the last day. I test the **highest risk** first and say what is **not tested**. The story is not **done**, so it moves to the next sprint. In the **retrospective** I suggest smaller stories and testing from day one.
Q[senior]: What do shift left and shift right mean?
A: **Shift left**: test **earlier**, with reviews, unit tests and checks in each **pull request**. **Shift right**: learn from **production**, with **monitoring**, feature flags and canary releases. Good teams do both.
@@ notes
- PO = what. Lead = how. DevOps = the way to production.
- Story: Backlog → Refined → Sprint → In development → Code review → **QA** → UAT → Release → Done.
- Meetings: refinement, planning, stand-up, review, retrospective.
- **Given / When / Then** = acceptance criteria.
- Environments: dev → QA → staging → production. **Same build** everywhere.
- Incident: **rollback → cause → hotfix → regression test → postmortem**.
- Shift left = earlier. Shift right = watch production.
