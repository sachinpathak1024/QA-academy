{"id":"manual","title":"Manual testing","icon":"🔍","group":"base","about":"The base of everything: how software is built, how to design test cases, and how to report bugs."}
@@ lesson manual-why | What testing is, and why it matters | must | 20
**Testing** means checking a product to find problems before the customer does, and giving the team honest information about its quality.

Think of a new car. The factory checks the brakes before you drive, not after an accident.

### Three words people mix up
- **Error**: a human mistake. A developer writes `>` instead of `>=`.
- **Defect** (bug): the wrong code that this mistake leaves behind.
- **Failure**: what the user sees. Delivery costs ₹49 when it should be free.

### QA, QC and testing
- **Quality assurance (QA)** improves the *process*, so fewer bugs are made.
- **Quality control (QC)** checks the *product*.
- **Testing** is one part of quality control.

### The seven testing principles (ISTQB)
1. Testing shows that defects are present, not that there are none.
2. Testing everything is impossible. Choose by risk.
3. Test early. A bug found in the requirements is cheap to fix.
4. Defects cluster: a few modules hold most bugs.
5. Tests wear out. Repeating the same tests finds fewer new bugs.
6. Testing depends on context. A game and a bank app need different tests.
7. "No bugs" does not mean "useful". The product must also solve the user's problem.

**Verification** asks "Are we building it right?" (reviews, documents). **Validation** asks "Are we building the right thing?" (running the product).
@@ lesson manual-sdlc | SDLC, STLC and Agile models | must | 20
The **SDLC** (software development life cycle) is how software is made: requirements, design, coding, testing, release, maintenance.

The **STLC** (software testing life cycle) is how testing is done inside it:

| Phase | What you do | What you produce |
|---|---|---|
| 1. Requirement analysis | Read the rules, ask questions | Question list, traceability matrix |
| 2. Test planning | Decide scope, people, time, risks | Test plan |
| 3. Test case design | Write test cases and test data | Test cases |
| 4. Environment setup | Prepare the QA environment | Smoke test result |
| 5. Test execution | Run tests, report bugs | Results, bug reports |
| 6. Test closure | Look at results and lessons | Test summary report |

**Entry criteria** say when a phase may start ("the build passed the smoke test"). **Exit criteria** say when it is finished ("no open critical bugs").

### Models
- **Waterfall**: one phase after another. Changes are expensive.
- **V-model**: each development phase has a matching test level.
- **Agile**: small pieces, every 1 to 4 weeks, with testing inside each piece. Most companies use this.
@@ lesson manual-design | Test design techniques | must | 35
You can't test every value. These techniques help you choose a few good ones.

### 1. Equivalence partitioning
Split values into groups that should behave the same. Test one from each group. The cart takes 1 to 10 pieces (REQ-07), so the groups are: below 1, 1 to 10, above 10. Test 0, 5 and 15.

### 2. Boundary value analysis
Bugs like the edges. Test each limit and the value next to it: **0, 1, 10, 11**. Developers often write `<` instead of `<=`, and only the exact edge shows it.

### 3. Decision table
Use it when several conditions work together.

| Rule | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| Subtotal 500 or more | yes | yes | no | no |
| Coupon SAVE10 valid | yes | no | yes | no |
| **Discount given** | **yes** | no | no | no |

### 4. State transition
Use it when something has a status. An order goes Placed → Shipped → Delivered. Test the allowed moves, and also the forbidden ones: can you cancel a Shipped order?

### 5. Error guessing
Use your experience: empty fields, spaces, very long text, emoji, double click, the Back button, two tabs.

### Positive and negative tests
A **positive** test uses valid data. A **negative** test uses wrong data and expects a clear error. Beginners forget the negative ones, and most bugs hide there.
@@ lesson manual-cases | Writing test cases, scenarios and a test plan | must | 25
A **test scenario** is one line: "Check that a customer can use a coupon." A **test case** gives the exact steps and the expected result.

| Field | Example |
|---|---|
| ID | TC-CART-04 |
| Title | Cart refuses 11 pieces of one product |
| Requirement | REQ-07 |
| Precondition | Steel Bottle is in the cart |
| Steps | 1. Open the cart. 2. Type 11 in Quantity. 3. Press Enter. |
| Test data | 11 |
| Expected result | Message "Maximum quantity is 10". The quantity does not change. |
| Priority | High |

### Rules for good test cases
- One test case checks one thing.
- Another person can run it without asking you.
- The expected result is exact. "Works correctly" is not a result.

### Requirement traceability matrix (RTM)
A table that links every requirement to its test cases and bugs. It answers the manager's question: "Is everything tested?"

### Test plan
A short document for the whole test effort. The international standard **ISO/IEC/IEEE 29119** describes it. Main parts: scope, what is *not* tested, approach, environment, people, schedule, entry and exit criteria, risks. You can write one in the **Documents** page of this app.
@@ lesson manual-bugs | Bug reports, severity and priority | must | 25
A bug report has one goal: the developer can repeat the problem without asking you.

### A good report
- **Title**: what goes wrong, and where. "Cart accepts 11 pieces of one product" and not "Cart problem".
- **Steps**: numbered, starting from a clear point.
- **Expected**: with the rule, for example REQ-07.
- **Actual**: the exact value or message.
- **Environment**: QA, version 1.4.0, Chrome, Windows 11.
- **Proof**: screenshot, video or log.

### Severity and priority
- **Severity**: how badly it hurts the product. The tester suggests it.
- **Priority**: how soon it must be fixed. The product owner or lead decides.

| | High priority | Low priority |
|---|---|---|
| **High severity** | Payment fails for everyone | Crash in a feature that 2 people use once a year |
| **Low severity** | Company name misspelled on the home page | Small spacing problem on the help page |

### Bug life cycle
New → Triaged → Assigned → Fixed → Retest → Closed. Side paths: Reopened, Rejected, Duplicate, Deferred. You will use all of them on the Board.

### If the developer says "not a bug"
Stay calm. Show the requirement, show the steps, and ask the product owner if the requirement is not clear. Discuss the product, never the person.
@@ quiz
? The cart allows 1 to 10 pieces. Which values are the best boundary tests?
- 1, 5, 10
+ 0, 1, 10, 11
- 5, 6, 7, 8
> Boundary values sit on the limits and directly next to them.
? A developer types < instead of <=. What is the wrong line of code called?
- Failure
+ Defect
- Error
> The human mistake is the error. The wrong code is the defect. The user sees the failure.
? The company logo is misspelled on the home page. What fits best?
+ Low severity, high priority
- High severity, low priority
- High severity, high priority
> Nothing is broken, but everybody sees it.
? When is a test case expected result good?
- "Should work properly"
+ "Message 'Maximum quantity is 10' is shown"
- "No problem"
> Exact results can be checked by anyone.
? Which document links requirements to test cases?
- Test plan
+ Traceability matrix
- Burndown chart
> The RTM shows what is covered and what is not.
? Which checks are static testing? (choose all)
+ Reviewing a requirement
- Clicking through the checkout
+ Reading code in a pull request
> Static testing does not run the program.
@@ questions
Q[junior]: What is the difference between severity and priority?
A: **Severity** is the **impact** on the product. **Priority** is how **soon** it must be fixed. A crash in a rarely used report is high severity and low priority. A wrong company name on the home page is low severity and high priority.
Q[junior]: What is the difference between verification and validation?
A: **Verification** checks documents and code **without running** the product: are we building it right? **Validation** checks the **running** product: are we building the right thing?
Q[junior]: Explain boundary value analysis with an example.
A: We test values at the **edges**, because most mistakes happen there. If a field takes **1 to 10**, I test **0, 1, 10 and 11**. I combine it with **equivalence partitioning**, so I also test one normal value, such as 5.
Q[junior]: What do you write in a bug report?
A: A clear **title**, the **environment** and version, **steps** to repeat, the **expected** result with the requirement number, the **actual** result, **severity**, and proof such as a **screenshot** or log.
Q[junior]: What is the difference between smoke, sanity and regression testing?
A: **Smoke** is a quick, wide check that a new **build** is good enough to test. **Sanity** is a quick, narrow check of one **changed** area. **Regression** checks that **old** features still work after a change.
Q[junior]: What is the difference between retesting and regression testing?
A: **Retesting** repeats the **failed** test to check the **fix**. **Regression** runs tests that **passed** before, to check that the fix did not **break** something else.
Q[mid]: A developer rejects your bug and says it works on their machine. What do you do?
A: I first **repeat** the steps and compare **environment**, version, browser and **data**. I add a **video** or logs to the ticket. Then I offer a short **call** to look at it together. If the question is about the rule itself, I ask the **product owner**.
Q[mid]: There is not enough time to test everything. What do you do?
A: I use **risk-based** testing. I list features by **impact** and chance of failure, test the **critical** paths first, such as login and payment, and cover **changed** areas. I tell the lead clearly what was **not tested** and what the risk is.
Q[mid]: How do you test when there are no requirements?
A: I look for other **sources**: the old version, similar products, designs, and people such as the **product owner** and support. I do **exploratory** testing, write down my **assumptions**, and ask the team to confirm them.
Q[mid]: What are entry and exit criteria?
A: **Entry criteria** must be true **before** testing starts, for example: the build passed the **smoke** test and test data is ready. **Exit criteria** say when testing can **stop**, for example: all high priority cases were run and there are no open **critical** bugs.
Q[mid,scenario]: A critical bug was found in production. Testing missed it. What do you do?
A: First I help to make **customers safe**: repeat the bug, find who is affected, and test the **rollback** or **hotfix**. After that I find out why we **missed** it: no test case, wrong data, or a different environment. I add a **regression** test. I talk about the **process**, not about who is guilty.
Q[mid,scenario]: Write test scenarios for a login page.
A: **Valid** login; wrong password; unknown user; **empty** fields; spaces before and after; capital letters in the email; **lockout** after many tries; **remember me**; forgot password; Back button after **logout**; two browsers at once; SQL and script text in the fields for **security**; keyboard only and screen reader for **accessibility**.
Q[mid,scenario]: How would you test a pen, a lift or an ATM?
A: I first ask about the **user** and the **purpose**. Then I go through the groups: **functional** (a lift goes to the chosen floor), **limits** (maximum weight, plus one person), **negative** (two buttons at once), **usability**, **performance**, **safety** (power cut, emergency call). The order of thinking matters more than the number of ideas.
Q[senior]: How do you decide if a product is ready for release?
A: I compare with the **exit criteria**: coverage of **requirements**, open bugs by **severity**, regression results, and performance and security checks. I write a short **summary** with the **remaining risks**. The decision belongs to the **business**. My job is honest information.
Q[senior]: Which test metrics do you use, and which can mislead?
A: Useful: **escaped defects**, requirement **coverage**, time to fix, and **flaky** test rate. Misleading: the **number** of test cases or bugs per person, because people start to work for the number and not for **quality**.
@@ notes
- **Error** → **defect** → **failure**. QA = process. QC = product.
- **STLC**: analysis, planning, design, environment, execution, closure.
- Techniques: equivalence partitioning, **boundary values** (limit and next to it), decision table, state transition, error guessing.
- Test case: ID, requirement, precondition, steps, data, **exact expected result**.
- **Severity** = impact (tester). **Priority** = urgency (product owner).
- Bug flow: New → Triaged → Assigned → Fixed → Retest → Closed. Also Reopened, Rejected, Duplicate, Deferred.
- Retest = the fix. Regression = everything around it.
- Documents: test plan (ISO/IEC/IEEE 29119), RTM, test cases, bug reports, summary report.
