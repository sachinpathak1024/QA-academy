{"id":"types","title":"28 types of testing","icon":"🧪","group":"base","about":"Every important type of testing, with one short lesson and one hands-on lab each."}
@@ lesson types-map | The map of testing types | must | 15
People ask, "How many types of testing are there?" There is no fixed number. This module covers 28 that you will meet at work. You do not need to learn a list by heart. Ask four questions instead.

1. **What** do we check? *Functional*: what the system does. *Non-functional*: how well it does it.
2. **How much** of the system? *Levels*: unit, integration, system, acceptance.
3. **Why now**? New build (smoke), small fix (sanity, retesting), any change (regression).
4. **What do we know** about the code? Black box, white box, grey box.

One test can have several names. A Cypress checkout test can be end-to-end, regression and black box at the same time.

### The test pyramid
Many fast unit tests at the bottom, fewer API tests in the middle, and a few slow end-to-end tests at the top. If your pyramid stands on its head, the pipeline is slow and breaks often.

### The coverage grid
Every type can be done on three platforms and in three ways.

| | Manual | Automation | With AI |
|---|---|---|---|
| **Web** | Charter, test cases | Selenium, Cypress, Playwright | AI suggests cases, you review |
| **Android** | Real phone, simulated phone | Appium, Espresso | AI explains a crash log, you confirm |
| **iOS** | iPhone, simulated phone | Appium, XCUITest (needs a Mac) | AI drafts the script, you run it |

@@ lesson types-unit | Unit testing | should | 15
**Functional.** Checks one small piece of code alone, for example one function.

**Like in real life:** You test one brick before you build the wall.

### When and who
Developers, often before a pull request. Testers read these tests and suggest missing values.

### Tools
pytest, JUnit, Jest

### Example in ShopLab
The delivery fee function returns 0 for 499 and 49 for 498.

### Common mistake
Testing only the happy value, and not the limits.

Now open the lab with the same name and try it.

@@ lesson types-integration | Integration testing | should | 15
**Functional.** Checks that two or more parts work together.

**Like in real life:** The tap works and the pipe works. Now check that water comes out.

### When and who
After unit tests, when parts are connected: cart with coupon, app with database.

### Tools
pytest with requests, Postman

### Example in ShopLab
Add a product through the API, then check that the cart total uses the right price.

### Common mistake
Replacing every other part with a fake, so the real connection is never tested.

Now open the lab with the same name and try it.

@@ lesson types-system | System testing | must | 15
**Functional.** Checks the complete product against the requirements.

**Like in real life:** You drive the finished car.

### When and who
When all parts are ready on the QA environment.

### Tools
Manual test cases, any automation tool

### Example in ShopLab
Go through all shop rules REQ-01 to REQ-19 on one build.

### Common mistake
Starting it before the smoke test passed.

Now open the lab with the same name and try it.

@@ lesson types-e2e | End-to-end testing | must | 15
**Functional.** Follows one full user journey through every part.

**Like in real life:** From ordering a pizza to eating it.

### When and who
For the few journeys that earn money or trust.

### Tools
Cypress, Playwright, Selenium

### Example in ShopLab
Search, add to cart, log in, check out, see the order.

### Common mistake
Too many of them. They are slow, so keep only the important ones.

Now open the lab with the same name and try it.

@@ lesson types-smoke | Smoke testing | must | 15
**Functional.** A quick check that a new build is good enough to test.

**Like in real life:** Switch it on. If smoke comes out, stop.

### When and who
After each deployment. It takes minutes.

### Tools
A small automated suite in the pipeline

### Example in ShopLab
Home page opens, login works, cart opens.

### Common mistake
Making it so long that nobody waits for it.

Now open the lab with the same name and try it.

@@ lesson types-sanity | Sanity testing | must | 10
**Functional.** A quick, narrow check of one changed part.

**Like in real life:** You changed a tyre, so you check that wheel first.

### When and who
After a small fix, before deeper tests.

### Tools
Usually manual

### Example in ShopLab
The coupon rule was fixed. Apply SAVE10 once and twice.

### Common mistake
Calling it regression. Sanity looks only at the changed part.

Now open the lab with the same name and try it.

@@ lesson types-regression | Regression testing | must | 15
**Functional.** Checks that old features still work after a change.

**Like in real life:** You fixed the kitchen tap. Does the shower still work?

### When and who
Before each release, and in every pull request for the small set.

### Tools
Automation, because it repeats often

### Example in ShopLab
The coupon changed, so test cart totals, delivery and checkout too.

### Common mistake
Running everything every time. Choose by risk and by what changed.

Now open the lab with the same name and try it.

@@ lesson types-retesting | Retesting | must | 10
**Functional.** Repeats a failed test to check that the fix works.

**Like in real life:** The doctor looks at the same wound again.

### When and who
When a bug has the status Retest.

### Tools
The steps in the bug report

### Example in ShopLab
Delivery fee at 499 was fixed. Try exactly 499 again.

### Common mistake
Trusting the word Fixed and closing the ticket without a test.

Now open the lab with the same name and try it.

@@ lesson types-uat | Acceptance testing (UAT) | must | 15
**Functional.** The business or the customer checks that the product solves their need.

**Like in real life:** You walk through the house before you take the keys.

### When and who
At the end, on staging. Also: alpha (inside the company) and beta (real users).

### Tools
Acceptance criteria, real scenarios

### Example in ShopLab
The product owner orders a product as a real customer would.

### Common mistake
Letting testers write and do it alone, without the business.

Now open the lab with the same name and try it.

@@ lesson types-exploratory | Exploratory testing | must | 20
**Functional.** You learn, design tests and run them at the same time, with a goal and a time limit.

**Like in real life:** You explore a new city with a map and a plan for the afternoon.

### When and who
For new features, and after the scripted tests.

### Tools
A charter, a timer and notes

### Example in ShopLab
Charter: explore the cart with strange quantities for 30 minutes.

### Common mistake
Clicking without a goal and without notes.

Now open the lab with the same name and try it.

@@ lesson types-adhoc | Ad hoc testing | good | 10
**Functional.** Free testing without a plan or documents.

**Like in real life:** You shake the box to see if something falls out.

### When and who
When there is very little time. Monkey testing (random input) is a relative.

### Tools
Your experience

### Example in ShopLab
Press Place order many times, use Back, open two tabs.

### Common mistake
Not writing down the steps, so the bug can't be repeated.

Now open the lab with the same name and try it.

@@ lesson types-api-type | API testing | must | 15
**Functional.** Checks the service behind the screen: requests, answers, codes and data.

**Like in real life:** You check the kitchen, not only the menu.

### When and who
Early, often before the screen exists.

### Tools
Postman, requests, REST Assured

### Example in ShopLab
POST /api/cart with quantity 11 must return 400.

### Common mistake
Checking only the status code, and not the data.

Now open the lab with the same name and try it.

@@ lesson types-database | Database testing | should | 15
**Functional.** Checks that data is saved, changed and deleted correctly.

**Like in real life:** The receipt says paid. Is the money in the bank?

### When and who
For orders, payments, reports and migrations.

### Tools
SQL

### Example in ShopLab
After an order, the total in the orders table equals the sum of its items.

### Common mistake
Looking only at the screen, which can hide wrong data.

Now open the lab with the same name and try it.

@@ lesson types-performance | Performance testing | must | 15
**Non-functional.** Measures how fast and stable the system is.

**Like in real life:** How long does the waiter need?

### When and who
Before big releases. It is the family name for load, stress, spike and soak tests.

### Tools
k6, JMeter

### Example in ShopLab
The product list answers in less than 1 second.

### Common mistake
Using the average. Look at the 95th percentile (p95): the time that 95 of 100 requests stay below.

Now open the lab with the same name and try it.

@@ lesson types-load | Load testing | must | 15
**Non-functional.** Checks the system with the number of users you expect.

**Like in real life:** A normal Saturday in the restaurant.

### When and who
Before a release and before a sale.

### Tools
k6, JMeter

### Example in ShopLab
20 users look at products at the same time, with no errors.

### Common mistake
Testing on a small test server and promising the same for production.

Now open the lab with the same name and try it.

@@ lesson types-stress | Stress testing | should | 15
**Non-functional.** Goes above the limit to see how the system breaks and recovers.

**Like in real life:** Put more and more books on the shelf.

### When and who
To know the limit before customers find it.

### Tools
k6 with growing users

### Example in ShopLab
Raise the users until errors start, then go back down and check that it recovers.

### Common mistake
Doing it on production, or without telling anyone.

Now open the lab with the same name and try it.

@@ lesson types-security | Security testing | must | 20
**Non-functional.** Looks for ways to misuse the system or see private data.

**Like in real life:** You check if the windows are locked too.

### When and who
Always. Use the OWASP Top 10 as a list. Test only systems you have permission for.

### Tools
OWASP ZAP, Burp Suite, the API client

### Example in ShopLab
Change the order number in the address. Can you see another customer's order?

### Common mistake
Thinking that only a specialist can do it. Testers find many access bugs.

Now open the lab with the same name and try it.

@@ lesson types-usability | Usability testing | should | 15
**Non-functional.** Checks if real people can use the product easily.

**Like in real life:** Watch a guest look for the bathroom.

### When and who
With early designs and with the finished product.

### Tools
Five users, tasks and silence

### Example in ShopLab
Ask a friend to buy a bottle. Count the wrong clicks. Do not help.

### Common mistake
Asking 'Do you like it?' instead of watching.

Now open the lab with the same name and try it.

@@ lesson types-accessibility | Accessibility testing | should | 20
**Non-functional.** Checks that people with disabilities can use the product.

**Like in real life:** A ramp next to the stairs.

### When and who
During design, coding and testing. In many countries it is the law.

### Tools
axe, keyboard, screen reader (NVDA, TalkBack, VoiceOver)

### Example in ShopLab
Buy a product with only the keyboard. Each image needs a text description.

### Common mistake
Trusting a tool alone. Tools find only a part of the problems.

Now open the lab with the same name and try it.

@@ lesson types-compatibility | Compatibility testing | should | 15
**Non-functional.** Checks different browsers, devices, systems and screen sizes.

**Like in real life:** The key must work in all the doors.

### When and who
Before a release, on the combinations your users really have.

### Tools
Browser tools, real devices, device farms

### Example in ShopLab
Checkout on Chrome, Safari and a small Android phone.

### Common mistake
Testing only on your own laptop.

Now open the lab with the same name and try it.

@@ lesson types-localization | Localization testing | good | 15
**Non-functional.** Checks language, currency, dates and layout for a country.

**Like in real life:** A menu in the language of the guest.

### When and who
When a new language or country is added.

### Tools
Language switch, a native speaker

### Example in ShopLab
Choose Hindi: is every button translated, and does the text fit?

### Common mistake
Checking only the words, and not dates, names and long text.

Now open the lab with the same name and try it.

@@ lesson types-recovery | Recovery testing | good | 15
**Non-functional.** Checks what happens after a crash, a power cut or a lost connection.

**Like in real life:** The lights go out. Does the fridge start again?

### When and who
For payments, orders and important data.

### Tools
Stop a service on purpose

### Example in ShopLab
Switch off the internet during checkout. Is the cart still there afterwards?

### Common mistake
Testing only that it stops, and not that it comes back with correct data.

Now open the lab with the same name and try it.

@@ lesson types-installation | Installation testing | good | 15
**Non-functional.** Checks install, update and uninstall.

**Like in real life:** Can the buyer build the cupboard with the manual?

### When and who
For desktop programs, mobile apps and command line tools.

### Tools
A clean virtual machine or container

### Example in ShopLab
Install on an empty system, update from the old version, uninstall, look for old files.

### Common mistake
Testing on a computer where everything is already installed.

Now open the lab with the same name and try it.

@@ lesson types-blackbox | Black box testing | must | 15
**Approach.** You test from outside, without knowing the code.

**Like in real life:** You use a TV without opening it.

### When and who
System tests, UAT, most manual testing.

### Tools
Boundary values, decision tables

### Example in ShopLab
Type 7 characters as a password and look at the message.

### Common mistake
Guessing values instead of using design techniques.

Now open the lab with the same name and try it.

@@ lesson types-whitebox | White box testing | should | 20
**Approach.** You test with knowledge of the code and its paths.

**Like in real life:** You open the TV and check each wire.

### When and who
Unit tests and code reviews. It is measured with statement and branch coverage.

### Tools
coverage.py, JaCoCo

### Example in ShopLab
The code has an if with two branches. Write a test for each.

### Common mistake
Thinking that 100% coverage means no bugs.

Now open the lab with the same name and try it.

@@ lesson types-greybox | Grey box testing | good | 15
**Approach.** You test from outside, but you know a part of the inside.

**Like in real life:** You have the plan of the house, but not every wire.

### When and who
API and database checks, testing with logs.

### Tools
Logs, SQL, browser tools

### Example in ShopLab
You know that coupons are checked in the API, so you send a request without the screen.

### Common mistake
Relying on the code, and forgetting the user.

Now open the lab with the same name and try it.

@@ lesson types-static | Static testing (reviews) | must | 15
**Approach.** You find problems without running the program: requirements, designs, code.

**Like in real life:** You read the recipe before you cook.

### When and who
As early as possible. The cheapest bugs are found here.

### Tools
Review checklist, linters

### Example in ShopLab
'Free delivery for large orders.' How large? This rule is not testable.

### Common mistake
Reviewing the person and not the document.

Now open the lab with the same name and try it.

@@ lesson types-datadriven | Data-driven testing | must | 15
**Approach.** One test runs many times with different data.

**Like in real life:** One form, many envelopes.

### When and who
When only the values change.

### Tools
pytest parametrize, TestNG DataProvider, CSV

### Example in ShopLab
One delivery test with 0, 498, 499 and 500.

### Common mistake
Copying the same test ten times.

Now open the lab with the same name and try it.

@@ quiz
? A new build arrived. What do you run first?
- Full regression
+ Smoke test
- Load test
> If the smoke test fails, deeper testing is a waste of time.
? A bug was fixed. You repeat the same steps. What is this?
+ Retesting
- Regression testing
- Stress testing
> Regression comes next, and looks at the other features.
? Which of these are non-functional? (choose all)
+ Load testing
+ Accessibility testing
- Smoke testing
+ Security testing
> Non-functional testing asks how well the system works.
? You add users until the system breaks. What is this?
- Load testing
+ Stress testing
- Sanity testing
> Load uses the expected number. Stress goes above it.
? p95 is 800 ms. What does it mean?
+ 95 of 100 requests need 800 ms or less
- 95% of requests fail
- The average is 800 ms
> Percentiles show slow users, which the average hides.
? A requirement says "fast checkout". Which testing finds this problem first?
+ Static testing
- Compatibility testing
- Ad hoc testing
> "Fast" can't be measured. A review finds it before any code exists.
@@ questions
Q[junior]: Which types of testing do you know?
A: I group them. **Functional**: smoke, sanity, regression, integration, system, end-to-end and **acceptance**. **Non-functional**: performance, load, stress, **security**, usability, accessibility and compatibility. By approach: **black box**, **white box** and grey box. Then I give one **example** from my own work.
Q[junior]: What is the difference between load and stress testing?
A: **Load** uses the **expected** number of users. **Stress** goes **above** the limit to see how the system fails and **recovers**.
Q[junior]: What is exploratory testing? Is it the same as ad hoc testing?
A: No. **Exploratory** testing has a **goal** (charter), a **time** limit and **notes**. **Ad hoc** testing has no plan and no documents.
Q[mid]: How do you choose tests for a regression suite?
A: By **risk**: **critical** journeys such as login and payment, areas that **changed**, areas with **many bugs** before, and features that many customers use. I **remove** tests that never fail and check nothing new.
Q[mid]: What is the test pyramid?
A: **Many** fast **unit** tests, **fewer** **API** tests and only a few **end-to-end** tests. Lower tests are **faster**, cheaper and show the exact place of the problem.
Q[mid]: How do you start accessibility testing?
A: I use only the **keyboard** first: can I reach everything, and do I see the **focus**? Then a tool such as **axe**, then a **screen reader**. I report against **WCAG** 2.2 level AA. Tools find only a **part** of the problems.
Q[mid]: Which security checks can a normal tester do?
A: **Access control**: open another user's order by changing the **ID**. **Input**: script text in fields. **Session**: does the old token work after **logout**? Error messages that show **internal details**. I use the **OWASP Top 10** as a list, and only on systems where I have **permission**.
Q[mid,scenario]: The site is slow only on Monday mornings. How do you test it?
A: I look at **monitoring** first: which page, which time, how many **users**. Then I build a **load** test with the same traffic on a test system, watch **p95**, the **database** and memory, and compare with a normal day. Jobs that start at the same time, such as **reports**, are a common cause.
Q[senior]: What is the difference between load, spike and soak testing?
A: **Load**: expected traffic. **Spike**: a **sudden** jump, for example a flash sale. **Soak**: normal traffic for **many hours**, to find memory **leaks**.
@@ notes
- Smoke = wide and quick (new build). Sanity = narrow and quick (small change). Regression = old features.
- Retest = same failed test after the fix.
- Levels: unit → integration → system → acceptance.
- Load = expected. Stress = above the limit. Spike = sudden. Soak = long.
- p95 = 95 of 100 requests are this fast or faster.
- Black box = no code. White box = code paths. Grey box = a bit of both.
- Accessibility: WCAG 2.2 AA. Security: OWASP Top 10, only with permission.
- Pyramid: many unit, fewer API, few end-to-end.
