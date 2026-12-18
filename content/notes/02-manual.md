@@ note manual
# 🎯 What is software testing?
- **Testing**: checking a product to find where it is different from what users need, before the users find it.
- **Goal**: give information about quality and risk. Testing can show that bugs exist, but never that there are none.
- **QA (quality assurance)**: improve the way of working, so that fewer bugs are made.
- **QC (quality control)**: check the product and find bugs. Testing is a part of QC.
## Error, defect, failure
1. **Error**: a person makes a mistake, for example reads a rule wrongly.
2. **Defect (bug)**: the mistake is now in the code or the document.
3. **Failure**: the product does something wrong while it runs, and someone sees it.
fig: manual-why 0
## Verification and validation
- **Verification**: are we building the product right? Reviews, compare with the specification.
- **Validation**: are we building the right product? Does it really help the user?
> Error (person) → Defect (code) → Failure (user sees it)
yaad: Insaan ki galti = error, code mein = defect, user ko dikhi = failure.
# 📜 Seven principles of testing
1. **Testing shows the presence of defects**, not their absence.
2. **Exhaustive testing is impossible**: we choose tests by risk.
3. **Early testing saves time and money**: a bug found in the requirement costs least.
4. **Defects cluster together**: a few modules hold most bugs.
5. **Pesticide paradox**: the same tests again and again stop finding new bugs. Change them.
6. **Testing depends on context**: a bank app is tested differently from a game.
7. **Absence-of-errors fallacy**: a product without bugs is still useless if it is the wrong product.
fig: manual-why 3
yaad: Jaldi test karo, risk se chuno, tests badalte raho. Bug-free par galat product = bekaar.
# 🔁 SDLC and STLC
- **SDLC** (software development life cycle): requirements → design → coding → testing → release → maintenance.
- **STLC** (software testing life cycle): the steps of testing inside it.
## The six STLC phases
1. **Requirement analysis**: read the rules, ask questions. Output: question list, first traceability matrix.
2. **Test planning**: scope, people, time, tools, risks. Output: test plan.
3. **Test case design**: write cases and prepare data. Output: reviewed test cases.
4. **Environment setup**: prepare the test system. Output: a green smoke test.
5. **Test execution**: run tests, report bugs, retest. Output: results and bug reports.
6. **Test closure**: summary and lessons. Output: test summary report.
- **Entry criteria**: when a phase may start, for example "the build passed the smoke test".
- **Exit criteria**: when it is finished, for example "no open critical bugs".
fig: manual-sdlc 0
yaad: STLC = R P D E E C: Requirement, Planning, Design, Environment, Execution, Closure.
# 🏗️ Development models
- **Waterfall**: one phase after the other. Testing comes late, changes are expensive. Fits when rules never change.
- **V-model**: each development phase has a matching test level. Tests are planned early.
- **Agile**: small pieces every 1 to 4 weeks, with testing inside each piece. Most companies work like this.
## V-model pairs
- Requirements ↔ **acceptance testing**
- System design ↔ **system testing**
- Module design ↔ **integration testing**
- Code ↔ **unit testing**
fig: manual-sdlc 1
yaad: Waterfall = ek baar bada kaam, V-model = har step ka test pair, Agile = chhote tukde baar baar.
# ✂️ Test design techniques
- **Equivalence partitioning**: split the input into groups that behave the same. One value from each group is enough.
- **Boundary value analysis**: test the edges, because most mistakes are made there. Range 1–10: test 0, 1, 10, 11.
- **Decision table**: all combinations of conditions and their result. Good for business rules.
- **State transition**: which state may follow which. Test the allowed and the forbidden arrows.
- **Use case testing**: follow the steps of a real user from start to end.
- **Error guessing**: use experience: empty fields, double clicks, special characters.
- **Pairwise testing**: each pair of values appears at least once. Far fewer tests, the same risk for pairs.
fig: manual-design 0
fig: manual-design 1
> Groups first (equivalence), then edges (boundary)
yaad: Group se ek value, kinare zaroor. Rules ke liye decision table, states ke liye arrows.
# 📋 Test documents
- **Test scenario**: what to test, in one line. "Check the login."
- **Test case**: how to test: ID, title, preconditions, steps, test data, expected result, actual result, status.
- **Test plan**: for one project: scope, approach, people, schedule, environment, risks, entry and exit criteria.
- **Test strategy**: the general way of testing for a company or product. Changes seldom.
- **Traceability matrix (RTM)**: a table that links each requirement to its test cases. An empty row = an untested requirement.
- **Test summary report**: what was tested, results, open bugs and a recommendation.
fig: manual-cases 0
fig: manual-cases 1
yaad: Scenario = kya, test case = kaise, plan = kaun-kya-kab, RTM = koi requirement chhooti to nahi?
# 🐞 Bugs and bug reports
## A good bug report has
1. **Title**: what, where, when. "Login: error 500 when the email has a capital letter".
2. **Steps**: short and exact, so anyone can repeat them.
3. **Test data**, **expected result** and **actual result**.
4. **Environment**: version, browser, device, test system.
5. **Severity** and **proof**: screenshot, video, log.
## Severity and priority
- **Severity**: how much damage? The tester suggests it.
- **Priority**: how soon must it be fixed? The product owner decides it.
- **Low severity, high priority**: the company name is wrong on the home page.
- **High severity, low priority**: a crash in a report that two people open once a year.
fig: manual-bugs 0
> One report = one bug
yaad: Severity = kitna nuksaan, priority = kitni jaldi. Title padh ke hi bug samajh aana chahiye.
# 🔍 Requirements, risk and estimation
- **Requirement review**: ask for each rule: who, what, limits, errors, special cases. Questions are the cheapest tests.
- **Acceptance criteria**: the rules a story must meet to be accepted.
- **Risk** = **chance** × **damage**. Test the high-risk parts first and most.
## Estimation methods
- **Work breakdown**: split into tasks (prepare data, test, retest, automate) and add them.
- **Three-point estimate**: (optimistic + 4 × most likely + pessimistic) ÷ 6.
- **Experience**: compare with a similar old story.
fig: manual-estimate 0
> Estimate = (O + 4M + P) ÷ 6
yaad: Risk = chance × nuksaan. Estimate todo tukdon mein, phir jodo.
# 📊 Metrics and reporting
- **Test coverage**: how many requirements have tests.
- **Pass rate**: passed tests ÷ run tests.
- **Defect density**: bugs per module or per size of code.
- **Defect leakage**: bugs found after the release ÷ all bugs. Lower is better.
- **Defect removal efficiency**: bugs found before release ÷ all bugs.
- A good **report** says: what we tested, what we did not test, what is still broken, and our recommendation.
fig: manual-reporting 1
> Leakage = bugs after release ÷ all bugs × 100
yaad: Number ke saath matlab bhi batao. Report = kya test hua, kya nahi, kya toota, kya salah.
# 🎫 Jira, test data and checklists
- **Epic**: a big goal. **Story**: one wish of a user. **Task**: one piece of work. **Bug**: something is wrong. **Sub-task**: a piece of a story.
- **Test data**: create it yourself, keep it apart from real customer data, and clean it up.
- **Checklist**: a short list of things to check, for example for a form: empty, too long, special characters, copy-paste, keyboard only.
- **A red test**: check in this order: test data → environment → the test itself → the product.
fig: manual-jira 0
fig: manual-data 0
yaad: Epic > Story > Task. Test laal ho to pehle data aur environment dekho, phir product ko blame karo.
