{"module":"project"}
@@ deep project-plan
### Why a project beats a certificate
A certificate says that you passed an exam. A project shows how you think. In an interview it also changes the situation: instead of questions about everything, they ask about **your** work, where you know each line.

### A plan for seven evenings
| Evening | Do | Result |
|---|---|---|
| 1 | Create the repository, write a one-page test plan | `docs/test-plan.md` |
| 2 | Find and report three bugs in ShopLab | `docs/bugs.md` |
| 3 | Write five API tests | `tests/api/` green |
| 4 | Page objects and the first UI test | Login works |
| 5 | Two more UI tests: cart and checkout | `tests/ui/` green |
| 6 | Workflow file, push, repair until it is green | Green badge |
| 7 | README and AI review, ask a friend to start it | Ready to show |

Commit every evening. A history of 25 small commits shows how you work. One commit "final project" makes people suspicious.

### The test plan on one page
- **Goal**: ShopLab 1.0 can be released.
- **In scope**: login, search, cart, coupons, orders. **Out of scope**: payment with a real bank, mobile app.
- **Risks**: wrong totals (high), foreign orders visible (high), layout (low).
- **Approach**: rules by API tests, three journeys in the browser, exploratory session for coupons.
- **Entry**: build installed, smoke green. **Exit**: all high risks tested, no open critical bug.

### What reviewers look at first
1. The README: can they start it in two minutes?
2. One test file: are names and checks clear?
3. `time.sleep`? Passwords in the code? Absolute XPath? Each one is a minus.
4. Is the pipeline green **today**?

### Small additions with a big effect
A report as an artifact, a table "requirement → test", a bug that your tests found by themselves, and a short section "What I would do next". The last one shows that you know what is missing.
@@ yaad project-plan
- Certificate = exam pass. **Project = kaam ka saboot**. Interviewer tumhare project par poochega, jahan tum expert ho.
- 7 shaam ka plan: plan → bugs → API tests → POM → UI tests → CI → README.
- **Roz commit karo**. Ek hi commit "final" = shak hota hai.
- Reviewer pehle dekhta hai: README, sleep hai?, password hai?, pipeline **green** hai?
- Company ka code ya data **kabhi nahi** daalna.
- Har line samjha sako, tabhi repo mein rakho.

@@ lesson project-readme | A README that makes people say yes | should | 20
Most visitors read only the README. So it's the most important file of your portfolio.

### A template
````markdown
# ShopLab test automation

![tests](https://github.com/YOUR-NAME/shoplab-test-automation/actions/workflows/tests.yml/badge.svg)

API and browser tests for a practice online shop.
Python, pytest, Selenium, GitHub Actions.

## Run it
```
git clone https://github.com/YOUR-NAME/shoplab-test-automation
cd shoplab-test-automation
pip install -r requirements.txt
node shoplab/server.mjs &
pytest -m smoke
```

## What is tested
| Requirement | Test | Level |
|---|---|---|
| Delivery is free from ₹499 | tests/api/test_delivery.py | API |
| A user sees only own orders | tests/api/test_rights.py | API |
| Buy a product | tests/ui/test_checkout.py | Browser |

## Decisions
- Rules are tested by API, because it is faster and more stable.
- I planted bugs in the shop to prove that the tests can fail.

## What is missing
Performance and mobile tests. Next step: run the tests in Firefox.
````

### Rules
- The first three lines must say **what** it is.
- Every command must work when somebody copies it. Test it in a new, empty folder.
- One picture: the green pipeline or the report. Not ten.
- No long text about the history of testing.

### Let a friend try it
Give the link to a friend and say nothing. Watch where they stop. Each question they ask is a missing line in the README. This is a usability test of your own project.

### Where to show it
Pin the repository on your GitHub profile. Put the link in the CV, in LinkedIn under *Featured*, and in your first message to a recruiter.

### Prepare the five questions that always come
1. Why did you choose this tool?
2. What was the most difficult problem?
3. How do you know that your tests are good?
4. What would you do differently?
5. Show me one test and explain it line by line.
@@ yaad project-readme
- Zyada tar log sirf **README** padhte hain. Pehli 3 line mein batao yeh **kya hai**.
- Har command **copy-paste se chalni chahiye**. Naye khaali folder mein test karo.
- Table daalo: **Requirement → Test → Level**.
- "What is missing" likhna kamzori nahi, **samajhdaari** hai.
- GitHub par **pin** karo, CV aur LinkedIn par link do.
- 5 sawaal ready: kyun yeh tool, sabse mushkil problem, test achhe kaise pata, kya alag karoge, ek test samjhao.

@@ quiz
? What does a reviewer of your repository read first?
+ The README
- The longest test
- The commit of the first day
> So it must say what the project is and how to run it.
? Why is one single commit "final project" a bad sign?
- Git does not allow it
+ Nobody can see how you worked, and it looks copied
- It is slower
> Small commits tell the story of your work.
