{"module":"manual"}
@@ deep manual-why
### One bug, followed from start to end
The rule says: "Delivery is free from ₹499."

1. The developer thinks "more than 499" instead of "499 or more". This is the **error**, in a person's head.
2. They write `subtotal > 499`. This is the **defect**, in the code. Nobody sees it yet.
3. A customer buys a bottle for exactly ₹499 and pays ₹49 for delivery. This is the **failure**.

If no customer ever buys for exactly ₹499, the defect stays hidden for years. So "we have no complaints" does not mean "we have no bugs".

### Why an early bug is cheap
Found in the requirement meeting, this bug costs one question. Found by the developer, it costs five minutes. Found by the tester, it costs a ticket, a fix, a new build and a retest. Found by customers, it costs refunds, support calls and trust. The code change is the same each time: one character. Only the *moment* is different.

### QA, QC and testing in one company
- QA: "From now on, each story gets a review with examples before coding." The process changes, so fewer bugs are born.
- QC: "We check each build before it goes to customers."
- Testing: "I put exactly ₹499 in the cart and look at the delivery."

### What a tester gives to the team
Not "permission to release" but **information**: what works, what is broken, what was not tested, and how risky that is. The business then decides. A tester who says "I tested the payment with all three cards, but not with a slow network" is more useful than one who says "testing done".

### Principles you will use in interviews
- *Exhaustive testing is impossible.* A password of 8 to 20 characters has more combinations than you can type in your life. So you choose values with test design techniques.
- *Pesticide paradox.* If you run the same 50 tests for a year, they find nothing new. Change the data, and add exploratory sessions.
- *Defects cluster.* If the coupon page had five bugs last month, look there first this month.
@@ yaad manual-why
- **Error** = insaan ki galti. **Defect** = code mein galti. **Failure** = user ko jo dikha.
- Formula: *Galti (error) → code mein bug (defect) → customer ko problem (failure)*.
- **Verification** = kya hum sahi tarike se bana rahe hain? (document check). **Validation** = kya hum sahi cheez bana rahe hain? (product chala ke check).
- QA = **process** sudharna, QC = **product** check karna, Testing = QC ka ek hissa.
- Bug jitna **jaldi** mile utna **sasta**. Requirement mein mila to 1 sawaal, production mein mila to paisa aur trust dono gaye.
- Tester "release karo" nahi bolta. Tester **sahi information** deta hai.
@@ deep manual-sdlc
### SDLC with one real feature
The shop wants a coupon.

| Phase | What happens for the coupon | What the tester does |
|---|---|---|
| Requirements | "SAVE10 gives 10% off from ₹500" | Asks: is ₹500 included? Can it be used twice? Does it have an end date? |
| Design | Screens and database tables | Checks that error messages are planned |
| Coding | Developer writes the code | Writes test cases and prepares data at the same time |
| Testing | Build arrives on QA | Smoke test, then the coupon tests, then regression |
| Release | New version goes live | Quick check in production |
| Maintenance | A customer finds a problem | Repeats it, writes a report, adds a test |

### STLC: what each phase needs to start and to finish
**Requirement analysis** starts when the requirement document is ready. It ends when all questions are answered and the RTM has a first version. **Test planning** ends when the lead agrees with the plan. **Test design** ends when another person reviewed the cases. **Environment setup** can run at the same time as design. **Execution** starts only when the smoke test is green. **Closure** ends with a report and a short meeting about what to do better.

### Why the models are different
In **Waterfall** you test once, at the end, for months. If the requirement was misunderstood, you learn it very late. It still makes sense when rules never change, for example in some government or medical projects.

In the **V-model** each phase on the left side has a test level on the right side: requirements ↔ acceptance testing, system design ↔ system testing, module design ↔ integration testing, code ↔ unit testing. The tests are *planned* early, even if they run later.

In **Agile** the six STLC phases still exist, but they all happen for one small story inside two weeks.

### Common interview trap
"What is the difference between SDLC and STLC?" SDLC covers the *whole product* from idea to maintenance. STLC covers only the *testing work*, and it runs inside the SDLC, not after it.
@@ yaad manual-sdlc
- **SDLC** = poora software banane ka safar. **STLC** = sirf testing ka safar, SDLC ke **andar**.
- STLC yaad karo: **R-P-D-E-E-C** = Requirement, Planning, Design, Environment, Execution, Closure.
- **Entry criteria** = kab shuru karein. **Exit criteria** = kab rukein.
- Waterfall = ek ke baad ek, wapas jana mehnga. V-model = har phase ka apna test. Agile = chhote tukde, har 2 hafte.
- Agile mein STLC khatam nahi hota, bas **har story** ke liye chhota ho jata hai.
@@ deep manual-design
### Working through one field completely
Rule REQ-02: a password has 8 to 20 characters.

**Step 1, groups (equivalence partitioning):** too short (0 to 7), right (8 to 20), too long (21 and more). One value from each group: 4, 12 and 30 characters.

**Step 2, edges (boundary values):** 7, 8, 20, 21. Some teams also test the value inside the edge (9 and 19). This is called *three-value* boundary analysis. Use it for risky fields such as money.

**Step 3, hidden groups:** The length is not the only property. What about only spaces, emoji, Hindi letters, or a password copied with a space at the end? Each is a new group.

Result: about ten tests instead of millions, and you can *explain* why each one exists. This explanation is what an interviewer wants to hear.

### A decision table, step by step
1. Write the conditions: subtotal at least 500? coupon valid? coupon not expired?
2. Count the combinations: three yes/no conditions make 2 × 2 × 2 = 8 columns.
3. Write the result for each column.
4. Join columns where one condition does not matter. If the coupon is expired, the subtotal is not important. Now only a few columns stay.
5. Each column is one test case.

### A state table
| From \ Action | Pay | Ship | Cancel | Deliver |
|---|---|---|---|---|
| Placed | not possible | Shipped | Cancelled | not possible |
| Shipped | not possible | not possible | **must be refused** | Delivered |
| Delivered | not possible | not possible | **must be refused** | not possible |

The words "must be refused" are tests that beginners forget. In ShopLab one of the planted bugs is exactly there.

### Which technique when?
| You see | Use |
|---|---|
| A number, date or length with limits | Equivalence groups and boundaries |
| Several conditions that work together | Decision table |
| A status that changes | State transition |
| Many settings with many values | Pairwise |
| Nothing written | Error guessing and exploration |
@@ yaad manual-design
- **Equivalence** = groups banao, har group se **ek** value lo. Biryani ka ek chamach chakh ke poori handi ka pata chalta hai.
- **Boundary** = kinaare test karo: 1 se 10 ho to **0, 1, 10, 11**. Bugs kinaare par hi baithte hain.
- **Decision table** = jab 2-3 shartein saath mein kaam karein (coupon + amount).
- **State transition** = jab status badle. Jo **allowed nahi** hai woh bhi try karo (shipped order cancel).
- **Error guessing** = apna experience: khali field, space, emoji, double click, Back button.
- Negative test bhoolna = sabse badi beginner galti.
@@ deep manual-cases
### From one requirement to test cases
REQ-07 says: "The cart takes 1 to 10 pieces of each product. A product that is out of stock can't be added."

First write scenarios: change the quantity inside the limits; go below and above the limits; add the same product several times until the sum is above 10; try a product without stock. Only then write test cases. Beginners start with the first click and lose the big picture.

### A weak and a strong test case
| | Weak | Strong |
|---|---|---|
| Title | Check cart | Cart refuses 11 pieces of one product |
| Precondition | (empty) | One Steel Bottle is in the cart, quantity 1 |
| Steps | Enter a wrong quantity | 1. Open the cart. 2. Type 11 in Quantity. 3. Press Enter. |
| Expected | Error is shown | Message "Maximum quantity is 10". Quantity stays 1. Total stays ₹499. |

In the weak case two testers would do two different things. In the strong case the result is always the same, so it can also be automated later.

### How much detail?
It depends on the reader. For a new tester or an audit, write every step. For an experienced team in Agile, a checklist with data and expected results is often enough. Too much detail has a price: when the button changes its name, you must correct 80 cases.

### How an RTM helps in real life
| Requirement | Test cases | Result | Bugs |
|---|---|---|---|
| REQ-07 | TC-CART-01 to 05 | 4 passed, 1 failed | SHOP-118 |
| REQ-08 | TC-DEL-01, 02 | passed | |
| REQ-15 | none | | |

In ten seconds you see that nobody tests the Hindi menu (REQ-15). When REQ-08 changes, you also see at once which two cases to update. Reading from requirement to test is *forward* traceability. Reading from test to requirement is *backward* traceability, and it finds tests that belong to nothing.

### A test plan on one page
1. **Goal**: release 1.5 with the new coupon.
2. **In scope**: cart, coupon, checkout.
3. **Not in scope**: phone app, because it did not change.
4. **How**: manual for the new feature, automated regression for the rest.
5. **Where**: QA environment, Chrome and Firefox.
6. **Who and when**: two testers, four days.
7. **Risks**: the payment test system is often down; plan B is a stub.
8. **Finished when**: all planned cases ran and no critical bug is open.
@@ yaad manual-cases
- **Scenario** = kya test karna hai (1 line). **Test case** = kaise test karna hai (steps + expected).
- Achha test case wahi hai jo **doosra insaan bina pooche** chala sake.
- "Works correctly" expected result nahi hai. **Exact message, exact number** likho.
- **RTM** = requirement ↔ test case ka naksha. Khali row dikhi = wahan testing bhool gaye.
- Test plan mein "**kya test NAHI karenge**" likhna sabse zaroori hai, warna baad mein blame tum par aata hai.
@@ deep manual-bugs
### The same bug, written badly and well
**Bad:** "Delivery not working. Please fix urgently!!!"

The developer opens the shop, buys a lamp, sees free delivery, and rejects the ticket. Two days are lost.

**Good:**
> **Title:** Cart charges ₹49 delivery when the subtotal is exactly ₹499
> **Environment:** QA, version 1.4.0, Chrome, Windows 11
> **Steps:** 1. Empty the cart. 2. Add one Steel Bottle (₹499). 3. Open the cart.
> **Expected:** Delivery is free, because REQ-08 says "₹499 or more".
> **Actual:** Delivery is ₹49, and the total is ₹548.
> **Note:** With ₹500 and more it is right. Only the exact limit is wrong.
> **Severity:** Medium. **Attachment:** screenshot.

The last note is gold. It tells the developer exactly where to look: a `>` in place of `>=`.

### Before you press Create
1. **Repeat it.** Does it happen each time? Write "5 of 5" or "2 of 10".
2. **Make it small.** Remove steps that are not needed.
3. **Look around.** Does it happen with other products, browsers, users?
4. **Search for duplicates.**
5. **One bug, one ticket.** Two problems in one ticket means that one of them is forgotten.

### Choosing the severity
| Severity | Question | Example |
|---|---|---|
| Critical | Is the main job impossible, is data lost, or is it a security problem? | Nobody can pay |
| High | Is an important function broken without another way? | Search finds nothing |
| Medium | Is something wrong, but there is another way? | Sorting is wrong |
| Low | Is it only appearance? | A spelling mistake |

### What happens if the bug can't be repeated
Do not delete it. Write everything you know: time, user, device, what you did before, the log lines from that minute. Mark it as "seen once". Often a second person adds the missing piece a week later. Frequent reasons: timing, old cache, special data, or two users at the same time.
@@ yaad manual-bugs
- Bug report ka goal: developer **bina pooche** bug repeat kar sake.
- Title formula: **kya galat hai + kahan + kab**. Example: "Cart ₹49 leta hai jab total exactly ₹499 ho".
- **Severity** = nuksaan kitna (tester batata hai). **Priority** = kitni jaldi (business decide karta hai).
- Yaad rakhne ka trick: home page par company ka naam galat = **low severity, high priority**.
- Ek ticket = **ek bug**. Report se pehle 2-3 baar repeat karo aur duplicate search karo.
- Developer "not a bug" bole to gussa nahi. **Requirement dikhao**, insaan par nahi product par baat karo.

@@ lesson manual-reqs | Reading requirements and asking good questions | should | 25
Most bugs are born before the first line of code. A tester who finds an unclear sentence saves more money than one who finds ten spelling mistakes.

### A requirement that sounds clear, but is not
*"The customer can cancel an order."*

Read it slowly, and ask with the question words:

- **Who?** Only the customer, or also the support team?
- **When?** Also after it was shipped? For how long?
- **What exactly?** The whole order, or one product of it?
- **What happens then?** Is the money paid back? Does the stock go up again? Is there an email?
- **What if?** The order is cancelled in two tabs at once. The payment is still running.

After this the team writes a better rule: "A customer can cancel their own complete order while its status is Placed."

### Signs of an unclear requirement
| Word | Problem | Better |
|---|---|---|
| fast, quickly | How fast? | in less than 1 second |
| user-friendly, easy | Nobody can check it | a new user orders in under 3 minutes |
| some, many, large | How many? | up to 50 |
| usually, if possible | And otherwise? | describe the other case |
| etc., and so on | What else? | a complete list |
| should / must | Is it optional? | use *must* for rules |

### Check a requirement like a product
A good requirement is **clear** (one meaning), **complete** (also the error cases), **testable** (you can say yes or no), **consistent** (no conflict with another rule) and **needed**.

### How to ask without being annoying
Bring an example and not only a question. "What happens at exactly ₹499?" gets a quick answer. "The requirement is not clear" starts a discussion. Collect your questions, ask them in the refinement meeting, and **write the answers in the ticket**. An answer in a chat is lost after a week.

### When there is no requirement at all
Use other sources: the old version of the product, similar products, the help page, the support team, laws, and common sense. Write down what you assume, and let the product owner confirm it: "I assume that the coupon can't be used twice. Please tell me if this is wrong."
@@ yaad manual-reqs
- Zyada tar bug **requirement** mein paida hote hain, code mein nahi.
- Har requirement par poochho: **Kaun? Kab? Kitna? Aur agar... to?**
- "Fast", "easy", "some", "etc." = **khatre ke shabd**. Number maango.
- Sawaal **example ke saath** poochho: "Exactly ₹499 par kya hoga?"
- Jawab hamesha **ticket mein likho**, chat mein kho jata hai.
- Requirement nahi hai? Apna **assumption** likho aur PO se confirm karao.

@@ lesson manual-estimate | Estimation, risk and priorities | should | 25
"How long do you need for testing?" You will hear this question every week. A guess without a reason is dangerous, so use a small method.

### Break the work down
| Task | Hours |
|---|---|
| Read the story and ask questions | 1 |
| Write 15 test cases | 3 |
| Prepare users and data | 1 |
| Run them once | 3 |
| Report about 5 bugs | 2 |
| Retest and regression | 3 |
| **Sum** | **13** |

Beginners forget the last two lines. Testing never ends after the first run.

### Three-point estimation
Take the best case (B), the normal case (N) and the worst case (W): **(B + 4 × N + W) / 6**. For 8, 13 and 30 hours this gives (8 + 52 + 30) / 6 = 15 hours. Tell the team both the number and the reason: "15 hours, if the payment system works".

### Risk decides the order
**Risk = how probable is a failure × how bad is it.**

| Feature | Probability | Damage | Risk | Plan |
|---|---|---|---|---|
| Payment (new code) | 3 | 3 | **9** | Test first and deep |
| Search (small change) | 2 | 2 | 4 | Main cases |
| About page | 1 | 1 | 1 | One quick look |

Probability goes up with new code, complicated code, a new developer, time pressure and earlier bugs. Damage goes up with money, personal data, safety and the number of users.

### When the time is cut in half
Never promise "I will test everything faster". Say it like this: "In two days I can test payment, login and the new coupon. I can't test the Hindi menu and Firefox. The risk is that Firefox users see layout problems. Do you agree?" Now the decision belongs to the business, and it is written down.

### Estimates get better with notes
Write down your estimate and the real time for ten stories. You will see your own pattern, for example "I always forget the retest". Next time add it.
@@ yaad manual-estimate
- Estimate = kaam ko **chhote tukdon** mein todo, phir jodo. Retest aur regression **mat bhoolo**.
- 3-point formula: **(Best + 4×Normal + Worst) / 6**.
- **Risk = chance × nuksaan**. Jiska risk zyada, woh pehle test hoga.
- Time aadha ho gaya? "Sab kar lunga" mat bolo. Bolo: **yeh hoga, yeh nahi hoga, risk yeh hai**.
- Decision business ka, information tumhari.

@@ lesson manual-reporting | Status reports, metrics and the test summary | should | 25
If nobody understands your results, your testing was for nothing. A report answers three questions: **Where are we? What is dangerous? What do you need from me?**

### A daily status in five lines
> **Release 1.5, day 3 of 5: YELLOW**
> Done: 42 of 60 test cases. 38 passed, 4 failed.
> Open bugs: 1 critical (payment with UPI), 3 medium.
> Blocked: 6 cases wait for the fix of SHOP-131.
> Need: a new build until 2 pm, or the regression moves to Friday.

Put the color and the problem at the top. A manager reads the first line on the phone between two meetings.

### Metrics that help
| Metric | Formula | What it tells you |
|---|---|---|
| Test progress | executed / planned | Will we finish in time? |
| Pass rate | passed / executed | How stable is the build? |
| Requirement coverage | requirements with a test / all | What did we forget? |
| Defect leakage | bugs found by customers / all bugs | How good was our testing? |
| Reopen rate | reopened / fixed | How good are the fixes? |

Example: the team found 45 bugs and customers found 5. The leakage is 5 / 50 = 10%.

### Metrics that lie
- "Tester A found 40 bugs, tester B found 10." B tested the payment and A tested spelling.
- "We have 2000 test cases." Perhaps 1500 of them test the same thing.
- "100% passed." Which tests? Could they fail at all?

When people are *measured* by a number, they make the number beautiful and not the product. Use metrics to ask questions, never to punish.

### The test summary report
At the end write one page: what was tested, what was **not** tested and why, results, open bugs with their risk, and your recommendation. For example: "I recommend the release. The two open bugs are small, and customers have another way. Firefox was tested only for the main journey."

Give a recommendation, and not a decision. The product owner decides.
@@ yaad manual-reporting
- Report = **Kahan hain? Khatra kya hai? Mujhe kya chahiye?** Sabse important baat **sabse upar**.
- **Defect leakage** = customer ko mile bugs ÷ total bugs. Kam = achha.
- Bug count se tester ko judge karna galat hai. 1 payment bug > 40 spelling bugs.
- Summary report mein "**not tested**" zaroor likho. Chhupaoge to baad mein phasoge.
- Tester **recommend** karta hai, **decide** PO karta hai.

@@ lesson manual-jira | Jira, test management tools and good tickets | should | 25
Most companies use **Jira** for tickets. Others use Azure DevOps, YouTrack or GitHub Issues. The ideas are the same, so you can learn one and change later. The **Board** page in this app follows the same ideas.

### How work is ordered
| Type | Size | Example |
|---|---|---|
| **Epic** | Months | "Coupons" |
| **Story** | Days | "As a customer I can use one coupon" |
| **Task** | Hours or days | "Prepare coupon test data" |
| **Sub-task** | Hours | "Write API tests for the coupon" |
| **Bug** | | "SAVE10 works twice" |

### Fields that matter in a bug ticket
Summary, description, **affects version** (where you found it), **fix version** (where it will be repaired), priority, component, assignee, attachments and **links**. The link "is caused by" or "blocks" connects the bug with its story. Without it nobody sees that the story is not finished.

### JQL: search like a professional
JQL is the search language of Jira. It looks a little like SQL.

```
project = SHOP AND type = Bug AND status != Closed ORDER BY priority DESC
project = SHOP AND type = Bug AND created >= -7d
assignee = currentUser() AND status = "Ready for QA"
fixVersion = "1.5" AND type = Bug AND priority in (Highest, High)
```

Save your three favorite searches as filters, and put them on a dashboard. This makes a good impression in the first week of a new job.

### Where are the test cases?
Jira itself has no test cases. Teams add a tool such as **Xray** or **Zephyr** inside Jira, or use **TestRail** next to it. The words are similar everywhere:

- **Test case**: steps and expected result
- **Test suite** or folder: a group of cases
- **Test plan**: what we run for a release
- **Test run** or execution: one real run with the results passed, failed, blocked

Many small teams still use a spreadsheet. This is fine as long as requirement, case, result and bug are connected.

### Comments that help
Bad: "Not working." Good: "Retested on QA, version 1.4.2. SAVE10 is refused the second time. FLAT100 after SAVE10 is also refused. Closed."
@@ yaad manual-jira
- Order: **Epic → Story → Task → Sub-task**. Bug alag type hai, story se **link** karo.
- **Affects version** = kahan mila. **Fix version** = kahan theek hoga.
- JQL = Jira ka SQL: `type = Bug AND status != Closed`.
- Jira mein khud test case nahi hote. **Xray / Zephyr / TestRail** lagta hai.
- Retest comment mein likho: **version + kya try kiya + result**.

@@ lesson manual-data | Test data and test environments | should | 20
"The test failed" has three possible reasons: the product is broken, the **data** is wrong, or the **environment** is broken. Good testers check the last two first.

### Kinds of test data
| Kind | Example for a phone number |
|---|---|
| Valid | 9876543210 |
| Boundary | 9 digits, 10 digits, 11 digits |
| Wrong | letters, starts with 5 |
| Empty | nothing, only spaces |
| Strange | +91 98765 43210, with spaces or copied with a line break |

### Four ways to get data
1. **Create it by hand**: good for a few cases.
2. **Create it with the API or SQL**: quick, and it can be repeated. This is the best way for automation.
3. **Generate it**: tools such as Faker make names and addresses.
4. **Copy from production**: realistic but dangerous. Names, emails and card numbers must be **masked** first. In India the DPDP Act and in Europe the GDPR protect personal data. Never use real customer data without permission.

### Rules that save hours
- Each test makes its own data. If two tests share one user, they break each other.
- Use a clear pattern, such as `asha+0612a@mail.test`, so you can find and delete it.
- Write down which user has which state: "user7 has a shipped order".
- Never send test emails to real addresses. The ending `.test` can never belong to a real person.

### Is the environment healthy?
Before you report a bug, spend one minute on these checks:
1. Is it the right **address** and the right **version**?
2. Is the last deployment finished?
3. Do other functions work?
4. Is the cache old? Try a private window.
5. Does the log say something like "database not reachable"?

If the environment is broken, tell the DevOps engineer, and do not write ten bug tickets about it.
@@ yaad manual-data
- Test fail hua? Teen shak: **product, data, environment**. Pehle data aur environment check karo.
- Har test apna **data khud banaye**. Shared user = shared problem.
- Production data use karna hai to pehle **mask** karo. Real customer ka data = legal problem.
- Email ke liye `.test` use karo, galti se kisi asli insaan ko mail nahi jayega.
- Bug likhne se pehle **version aur URL** dekho. Galat environment par test karna bahut common galti hai.

@@ lesson manual-checklists | Ready checklists: forms, search, login, payment, upload | should | 30
In interviews and at work you often hear: "How would you test this page?" Do not start with random ideas. Use a checklist and adapt it.

### Any form
- All fields empty; each required field empty; only spaces
- Limits of length; very long text; emoji; Hindi text; `<b>text</b>`
- Wrong format for email, phone, PIN code, date
- Error message next to the right field; typed text stays after an error
- Enter key, Tab order, double click on Send, Back button after Send

### Login
- Right data; wrong password; unknown user. Both errors show the **same** message, so nobody learns which emails exist
- Capital letters in the email, spaces at the end
- Password hidden, pasting allowed
- Lock or delay after many tries
- Forgotten password: the link works once and expires
- Logout, then the Back button; login in two browsers

### Search and filters
- Full word, part of a word, capital letters, two words, no result, special characters
- Search with a filter and sorting together; page 2 keeps the filter
- The number of results is right; no product appears twice

### Dates
- 29 February in a leap year and in a normal year; 31 April; end before start
- Today, yesterday, far future; other time zone; format day/month and month/day

### Payment
- Success, refused card, not enough money, cancelled by the user
- Browser closed or network lost **after** the money was taken
- Double click on Pay; the same order paid twice
- Amount, rounding and currency are the same in cart, payment page, email and database
- Refund, full and partial

### File upload
- Right type; wrong type; right ending but wrong content
- 0 bytes; exactly the maximum size; a bit more
- Name with spaces, Hindi letters, very long name; same file twice; network lost in the middle

### How to use this in an interview
First ask two questions about users and rules. Then name the **groups**: functional, limits, errors, security, usability, performance, compatibility. Give two examples for each group. The interviewer wants to see your *structure*, not 50 random ideas.
@@ yaad manual-checklists
- "Kaise test karoge?" sun ke seedha list mat shuru karo. Pehle **2 sawaal** poochho: user kaun hai? rules kya hain?
- Phir groups bolo: **Functional, Limits, Errors, Security, Usability, Performance, Compatibility** (F-L-E-S-U-P-C).
- Login: galat email aur galat password ka message **same** hona chahiye.
- Payment ka sabse bada test: **paisa kat gaya aur internet chala gaya**, ab kya?
- Form: khali, sirf space, bahut lamba, emoji, double click, Back button.

@@ lesson manual-pairwise | Pairwise and use case testing | good | 20
### The problem
You must test a shop with 3 browsers, 3 systems, 2 languages and 3 payment types. All combinations: 3 × 3 × 2 × 3 = **54** tests. You have time for ten.

### The idea of pairwise
Studies of real bugs show that most of them need only **one** value, or a combination of **two** values, for example "Safari + Hindi". Bugs that need four special values at once are rare. So it is enough that each **pair** of values appears together at least once. For our example 9 or 10 tests are enough.

| # | Browser | System | Language | Payment |
|---|---|---|---|---|
| 1 | Chrome | Windows | English | Card |
| 2 | Chrome | Android | Hindi | UPI |
| 3 | Chrome | Mac | English | Cash |
| 4 | Firefox | Windows | Hindi | Cash |
| 5 | Firefox | Android | English | Card |
| 6 | Firefox | Mac | Hindi | UPI |
| 7 | Edge | Windows | English | UPI |
| 8 | Edge | Android | English | Cash |
| 9 | Edge | Mac | Hindi | Card |

Choose any two columns, for example browser and payment: each of the 9 pairs is there. Nobody makes this by hand for big tables. Tools such as **PICT** from Microsoft (free) do it.

### When not to use it
- For payment and safety rules. There, test the important combinations completely.
- When values depend on each other: Safari does not run on Android. Tell the tool about such limits.

### Use case testing
A use case describes how a person reaches a goal. It has a **main flow** and **other flows**.

> **Goal:** buy a product. **Main flow:** search → cart → login → address → pay → confirmation.
> **Other flow 1:** the product is sold out while it is in the cart.
> **Other flow 2:** the card is refused, and the user tries another one.
> **Other flow 3:** the session ends during the checkout.

Write at least one test for the main flow and one for each other flow. The other flows are where real users get lost.
@@ yaad manual-pairwise
- Sab combination test karna impossible. **Pairwise** = har **do values ka joda** kam se kam ek baar saath aaye.
- 54 tests → 9 tests. Reason: zyada tar bugs **1 ya 2** values se hi aate hain.
- Tool: **PICT**. Haath se mat banao.
- Payment jaise risky cheez mein pairwise par bharosa mat karo, **poora** test karo.
- **Use case** = main flow + other flows. Asli bugs "other flow" mein milte hain.

@@ quiz
? A requirement says "The page must load fast". What is the problem?
- It is too long
+ Nobody can test it, because there is no number
- It belongs to the developers only
> Ask for a number, such as "in less than 1 second".
? The team found 45 bugs and customers found 5 more. How high is the defect leakage?
- 5%
+ 10%
- 11%
> 5 of all 50 bugs reached the customers.
? Your testing time is cut in half. What is the best answer?
- "No problem, I will test everything faster"
- "Then I refuse to test"
+ "This is what I can test, this is what I can't, and this is the risk"
> The business decides with your information.
? What does pairwise testing guarantee?
+ Each pair of values appears together at least once
- Each possible combination is tested
- No bugs stay
> This reduces 54 combinations to about 9.
? Which data may you use in a test system without a special permission?
- A copy of the production database
+ Invented data, for example asha@mail.test
- Real card numbers of colleagues
> Real personal data must be masked, and you need permission.
@@ questions
Q[junior]: What is the difference between a test scenario and a test case?
A: A **scenario** is one line that says **what** to test, for example "use a coupon". A **test case** says **how**: precondition, **steps**, data and **expected** result. One scenario has several test cases.
Q[junior]: What is a requirement traceability matrix?
A: A table that **links** each **requirement** to its **test cases** and **bugs**. It shows what is **not covered**, and which tests to update when a requirement **changes**.
Q[junior]: What is the difference between an error, a defect and a failure?
A: An **error** is a **human** mistake. It leaves a **defect** in the **code**. When the code runs, the user can see a **failure**.
Q[mid]: How do you estimate testing effort?
A: I **break down** the work: analysis, test cases, data, execution, bug reports, **retest** and regression. For unclear work I use **three-point** estimation. I also name my **assumptions** and risks.
Q[mid]: What is defect leakage, and how do you reduce it?
A: The share of bugs that **customers** find: found in production divided by **all** bugs. I reduce it by looking at the **cause** of each leaked bug, adding a **regression** test, and asking questions **earlier**.
Q[mid]: What do you do when a bug can't be reproduced?
A: I write down **time**, user, data, version and **logs**. I try other **data**, speed and browsers, and I check the **environment**. The ticket stays with the note how **often** it was seen, and the logs help the developer.
Q[mid,scenario]: How would you test an online payment?
A: **Success** and **refused** payments first. Then **interruptions**: closed browser, lost network, **double** click. I compare the **amount** in cart, payment page, email and **database**, and I test the **refund**. I use the **test cards** of the provider.
Q[senior]: How do you write a test strategy for a new product?
A: I start with **risks** and users. Then I decide the test **levels**, what is **automated**, environments and **data**, who does what, the **quality gates**, and how we **report**. I keep it to a few pages and review it with the **team**.
@@ why manual-1
Ask two separate questions. *How much damage does it do?* is severity, and the tester can judge it by looking at the product. *How soon do we need the fix?* is priority, and it also depends on business: a sale that starts tomorrow, an important customer, or a law.

All four combinations exist. High/high: payment fails for everyone. High/low: a crash in a report that two people open once a year. Low/high: the company name is wrong on the home page on the day of the launch. Low/low: a small space is missing on the help page.

In the interview, always give one **low severity, high priority** example. This shows that you really understood the difference and did not only learn two definitions.
Yaad: Severity = kitna nuksaan, Priority = kitni jaldi. Home page par naam galat = low severity, high priority.
@@ why manual-2
Verification happens without running the program: reading a requirement, a design or code in a review. Example: you read "free delivery from 499" and ask if 499 is included. Validation happens with the running program: you put ₹499 in the cart and check that the customer gets what they really need.

A product can pass verification and still fail validation: everything was built exactly as written, but the written idea was wrong. That is why UAT with real users exists.
Yaad: Verification = kaagaz check (building it right). Validation = chala ke check (building the right thing).
@@ why manual-3
Developers write conditions such as `>`, `>=`, `<` and `<=`, and it is easy to choose the wrong one. For all normal values both versions give the same result. Only the exact limit shows the difference. So for "1 to 10" the values 0 and 11 must be refused, and 1 and 10 must be accepted.

Follow-up question: "Why not test 5?" One value from the middle is useful, but it belongs to equivalence partitioning. Testing 4, 5 and 6 gives you no new information.

For money use the smallest step: for a limit of ₹499.00 test 498.99, 499.00 and 499.01.
Yaad: Kinaare par khade ho kar test karo: limit, aur limit ke ek step bahar. 1-10 → 0, 1, 10, 11.
@@ why manual-4
Imagine that the developer sits in another city and can't call you. Everything they need must be in the ticket. The most important part is *steps to reproduce*: short, numbered, with exact data. The second is *expected against actual*, with the rule that supports you.

Add proof that fits the problem: a screenshot for a wrong text, a video for something that moves, log lines or the API answer for a server problem. Mention how often it happens. Finish with your severity and one sentence about who is affected.
Yaad: Title, Environment, Steps, Expected, Actual, Proof. Bina phone kiye developer repeat kar sake.
@@ why manual-5
Think of a car after a repair. **Smoke**: does the engine start at all? If not, send it back. **Sanity**: the brake was repaired, so test the brake. **Regression**: drive through the whole town, and check that lights, radio and doors still work.

In a project the order is normally: new build → smoke (10 minutes, automated) → sanity or retest of the fixes → regression before the release. Smoke is wide and shallow. Sanity is narrow and deep. Regression is wide and deep.
Yaad: Smoke = gaadi start hoti hai? Sanity = jo theek kiya woh chalta hai? Regression = baaki sab abhi bhi chalta hai?
@@ why manual-6
Example: the coupon could be used twice, and the developer fixed it. *Retesting*: you use the same steps and see that the second use is refused. *Regression*: you check that the first use still works, that the delivery fee is right, and that the checkout shows the same total.

Retesting is planned for each fixed bug, and it uses the failed test. Regression uses tests that were green before. That is why regression is automated so often, and retesting is mostly done by hand.
Yaad: Retesting = wahi fail test dobara. Regression = fix ne kuch aur to nahi toda?
@@ why manual-7
The interviewer wants to see if you stay calm. Show a process. First doubt yourself: was it the right version, was the cache old? Then compare the two environments: version, browser, user role, data, settings. Very often the developer has a newer build or other data.

Then make it easy for them: a short video, the request and the answer from the network tab, the log line with the time. If it is still open, sit together for five minutes. If you disagree about the *rule*, not about the facts, the product owner decides. Never close a ticket only to have peace.
Yaad: Pehle khud check, phir environment compare, phir video/log, phir saath baith ke dekho. Rule par jhagda ho to PO decide karega.
@@ why manual-8
Don't say "I work at night". Say how you choose. List the features, and give each one two numbers: how probable is a failure, and how bad is it. Multiply them, and start at the top. New and changed code, money, login and personal data nearly always come first.

Then *tell people*. "With two days I can cover A, B and C. D stays untested, and the risk is ..." Ask who agrees, and write it in the report. After the release, test the rest, and watch production more closely.
Yaad: Risk = chance × nuksaan. Pehle risky cheez, aur jo test nahi hua woh likh ke batao.
@@ why manual-9
No requirements on paper does not mean no requirements. They are in other places: the old version, the marketing page, the support tickets, competitor products, and the heads of the product owner and the developers.

Start with an exploratory session and write a map of the product. For each behavior that surprises you, ask: is this on purpose? Write your understanding as simple examples ("with ₹499 delivery is free"), and send them to the product owner. Their corrections become your requirements, and the team gets documentation for free.
Yaad: Purana version, similar product, support team aur PO se seekho. Apna samjha hua likh ke confirm karao.
@@ why manual-10
Entry criteria protect your time: it makes no sense to run 200 test cases on a build where nobody can log in. Typical: the build is deployed, smoke is green, test data exists, requirements are clear.

Exit criteria protect the customer: without them, testing ends when the time ends. Typical: all planned tests ran, no critical or high bug is open, all requirements are covered, and the report is written. If a criterion can't be met, the team may still release, but somebody must decide that consciously, and it must be written down.
Yaad: Entry = shuru karne ki shart (smoke green). Exit = khatam karne ki shart (no critical bug open).
@@ why manual-11
The order is important: customers first, causes second, and never blame. In the first hour you repeat the bug, find out which users and versions are affected, and help to test the rollback or the hotfix.

After that, do a root cause analysis. Was the requirement unclear? Was the case missing? Was it known but not tested because of time? Was the test data too simple? Each answer leads to a different improvement. Add an automated test for this bug, look for similar places, and share the lesson in the retrospective. The sentence "We changed our process, so this kind of bug is now found earlier" is a perfect end for your answer.
Yaad: Pehle customer bachao (rollback/hotfix), phir root cause, phir regression test. Blame game nahi.
@@ why manual-12
Give structure to your answer. **Functional**: right login, wrong password, unknown user, empty fields. **Input**: spaces, capital letters in the email, very long text. **Security**: lockout, the same message for both errors, hidden password, HTTPS, the old session after logout, SQL text in the field. **Usability**: Enter key, focus, clear message, show-password button. **Others**: several browsers, phone, slow network, forgotten password, "remember me".

End with a question: "Is there also login with Google or an OTP?" A good tester asks for the rules before writing fifty tests.
Yaad: Functional, Input, Security, Usability, Compatibility. Har group se 2-2 example, aur ant mein ek sawaal.
@@ why manual-13
This question has nothing to do with pens. The interviewer checks if you ask before you test. So begin: "Who uses it? A child, a pilot, or a person on a building site? Is it cheap, or a gift?"

For a lift: goes to the chosen floor (function); one person, full load, one person too many (limits); power failure, stopped between floors, fire alarm (errors); doors don't crush a hand (safety); used 1000 times a day (load); buttons with Braille and low enough for a wheelchair (accessibility); time from floor 1 to 20 (performance). Name the groups aloud. That is what they listen for.
Yaad: Pehle poochho kaun use karega aur kyun. Phir functional, limits, errors, safety, load, usability.
@@ why manual-14
Nobody can prove that a product has no bugs. So the question is: *do we know enough, and is the rest of the risk acceptable?* Go through the exit criteria one by one: requirements covered, regression green, no critical bugs, performance and security checked.

Then look at the open list. For each open bug say who is affected, how often, and if there is another way. Is there a rollback plan? Is support informed? Then give a clear recommendation: go, go with conditions, or no go. The product owner decides, and you deliver the facts honestly, even under pressure.
Yaad: Zero bug possible nahi. Exit criteria + open bugs ka risk + rollback plan = recommendation. Decision PO ka.
@@ why manual-15
A metric is useful when it leads to an action. "Four bugs escaped to production, three of them in the coupon" leads to more coupon tests. "We have 1200 test cases" leads to nothing.

Metrics become harmful when people are paid by them. If you count bugs per tester, people split one bug into three tickets. If you demand 90% automation, people write tests that check nothing. So measure the *process* and not the person, watch the trend and not one day, and always combine a number with a sentence that explains it.
Yaad: Achha metric = escaped bugs, coverage, flaky rate. Khatarnak metric = bugs per tester.
@@ why manual-16
Example scenario: "A customer uses a coupon." Test cases for it: valid coupon at exactly ₹500; at ₹499; expired coupon; unknown code; two coupons; small letters; coupon removed when the cart becomes cheaper.

Agile teams often keep only scenarios plus data, because stories change quickly. Projects with audits, such as banks and medicine, need detailed test cases. Say both, and you show experience.
Yaad: Scenario = "kya" (1 line), Test case = "kaise" (steps + expected).
@@ why manual-17
Tell a small story: "The product owner changed the delivery limit from 499 to 599. In the RTM I saw at once that four test cases and one automated test belong to this rule." That is better than the definition alone.

In tools such as Xray or TestRail the matrix is made automatically, if you link each test to its story. In a small team a spreadsheet with three columns is enough.
Yaad: RTM = requirement se test case ka map. Khali row = test karna bhool gaye.
@@ why manual-18
Not each defect leads to a failure: the wrong line may never run, for example code for 29 February. And not each failure comes from a defect in the code: a full disk, a lost network or wrong settings can cause it too.

The word *bug* is used for a defect in daily speech. *Mistake* is another word for error. In an ISTQB exam, use the exact words.
Yaad: Insaan ki galti (error) → code ka bug (defect) → user ki problem (failure).
@@ why manual-19
Show an example in numbers: 1 hour analysis, 3 hours for cases, 1 hour data, 3 hours execution, 2 hours for bug reports, 3 hours retest and regression, together 13 hours. Then the three-point formula: (best + 4 × normal + worst) / 6.

In Scrum the team estimates in story points together with developers, often with planning poker. Your job there is to say what testing adds: "The code change is small, but three payment types must be tested, so for me it is not a 2 but a 5."
Yaad: Kaam todo, jodo, retest mat bhoolo. Formula (B + 4N + W) / 6.
@@ why manual-20
Example: 45 bugs found by the team and 5 by customers: 5 / 50 = 10%. The number alone says little. The useful part is the analysis of the five bugs. Perhaps three came from one unclear requirement, and two from a browser that nobody tests. Then you know exactly what to change.

A leakage of 0% can also mean that customers don't complain, or that nobody counts. So combine it with support tickets and monitoring.
Yaad: Leakage = customer ke bugs ÷ total bugs. Number se zyada zaroori hai "kyun leak hua".
@@ why manual-21
Think about what is different between the two moments. **Timing**: fast double click, slow network. **Data**: a special user, a full cart, an old account. **State**: already logged in, second tab open, old cache. **Others**: another user at the same time, a deployment in that minute.

Use tools: record your screen during exploratory testing, so you have a video of the strange moment. Keep the browser console open. And note the exact time, because the developer can then look at the server log of that minute.
Yaad: Time, user, data, version, log likho. Delete mat karo, "seen 1 of 10" likh ke rakho.
@@ why manual-22
The most expensive bug is "money taken, but no order". So the most important test is to break the connection *after* the payment and before the answer arrives. The system must later repair the state by itself, or pay the money back.

Providers such as Razorpay or Stripe give you test cards for success, refusal, not enough money and a 3D Secure step. Also check the **webhook**: the message from the provider to your server. What happens if it arrives twice, or before the user returns? There must be exactly one order.
Yaad: Sabse bada test: paisa kata, order nahi bana. Double click, network loss, refund, webhook do baar.
@@ why manual-23
Strategy and plan are different. The **strategy** is long-term: how we test in this company or product. The **plan** is for one release: who tests what until when.

A good strategy is short and answers questions: What could hurt us most? Which tests run on each pull request, at night and before a release? Where does test data come from? What do we deliberately not do? Who may stop a release? If the team doesn't read it, it has no value, so write it together with them.
Yaad: Strategy = lamba time, poora product. Plan = ek release. Dono risk se shuru hote hain.
