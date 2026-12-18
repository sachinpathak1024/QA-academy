@@ note agile
# 👥 Agile and Scrum
- **Agile**: build in small pieces, show them often, and change the plan with feedback.
- **Scrum**: a way to work in Agile with **sprints** of 1 to 4 weeks.
- **Kanban**: work flows on a board, with a limit for open work in each column. No fixed sprints.
## Roles in Scrum
1. **Product owner**: decides what is most important. Owns the backlog and the priority.
2. **Scrum master**: helps the team and removes what blocks it.
3. **Developers**: build and test the product. Testers belong to them.
fig: agile-team 0
yaad: Scrum = sprint ka dabba, Kanban = kaam ki line. PO = kya pehle, SM = rukawat hatao.
# 📅 The sprint
1. **Sprint planning**: the team chooses a goal and the stories.
2. **Daily stand-up**: 15 minutes: done, next, blocked.
3. **Sprint review**: show the working product to the stakeholders.
4. **Retrospective**: what went well, what not, and one thing to change.
- **Backlog refinement**: read the next stories together and clear the questions.
- **Story points**: a size for effort, risk and unclear things together. Not hours.
- **Velocity**: points that the team finishes in one sprint, on average.
- **Burndown chart**: the work that is left, day by day.
fig: agile-sprint 0
yaad: Planning → Daily → Review (product) → Retro (kaam karne ka tareeka).
# 🚦 Ready and done
- **User story**: As a [user] I want [something], so that [benefit].
- **INVEST**: a good story is Independent, Negotiable, Valuable, Estimable, Small, Testable.
- **Definition of Ready (DoR)**: the story is clear enough to start: rules, design, data are known.
- **Definition of Done (DoD)**: really finished: code, review, tests, documentation.
- **Three amigos**: business, developer and tester talk about a story before the code is written.
- **Shift left**: test earlier, from the requirement. **Shift right**: learn from production, for example monitoring.
fig: agile-sprint 1
> Ready = we can start. Done = nothing is left.
yaad: DoR = shuru kar sakte hain? DoD = sach mein khatam? Teen amigos code se pehle baat karte hain.
# 🔁 DevOps and environments
- **DevOps**: development and operations work as one team. Small changes go live often and safely.
- **DevOps cycle**: plan → code → build → test → release → deploy → operate → monitor.
## Environments
1. **Dev**: the computer or system of the developer.
2. **QA / test**: testers work here.
3. **Staging**: nearly the same as production.
4. **Production**: real users and real data.
- The **same build** moves through all of them. We do not build again for each one.
fig: agile-devops 0
fig: agile-devops 1
yaad: Ek hi build, char jagah: Dev → QA → Staging → Production.
# 🚨 Triage and incidents
- **Bug triage**: the team looks at new bugs, checks them and gives a priority. Answers: fix now, fix later (deferred), or not a bug (rejected).
- **Bug life cycle**: New → Assigned → In progress → Fixed → Retest → Closed. Also Reopened, Rejected, Duplicate, Deferred.
- **Incident**: production is broken. First stop the damage, then search the cause.
- **Rollback**: go back to the last good version. **Hotfix**: a quick small fix.
- **Postmortem**: what happened, why, and what we change. Without blame.
fig: agile-incident 0
fig: agile-team 1
yaad: Incident mein pehle aag bujhao (rollback), phir kaaran dhoondho, phir postmortem bina blame.
# 🧭 Testing quadrants
- **Q1** (tech, supports the team): unit and component tests.
- **Q2** (business, supports the team): functional tests, story tests, prototypes.
- **Q3** (business, judges the product): exploratory, usability, user acceptance tests.
- **Q4** (tech, judges the product): performance, load, security tests.
fig: agile-estimation 1
yaad: Quadrants batate hain: kaun sa test team ki madad karta hai, kaun sa product ko parakhta hai.
