{"module":"types"}
@@ deep types-unit
### A complete example
```python
def delivery_fee(subtotal):
    return 0 if subtotal >= 499 else 49

def test_free_at_the_limit():
    assert delivery_fee(499) == 0

def test_paid_below_the_limit():
    assert delivery_fee(498) == 49
```
The function needs no browser, no database and no network. So 1000 such tests run in a few seconds, and a red test points to one exact function.

### Words you will hear
- **Arrange, Act, Assert**: prepare the data, call the function, check the result. Each good unit test has these three parts.
- **Mock / stub**: a fake part. If the function asks a payment service, the test uses a fake one that always answers "ok" or "refused".
- **Coverage**: how many lines ran during the tests. 80% says that 20% was *never* tested. It does not say that the 80% is tested *well*.

### Your part as a tester
Read the unit tests in the pull request and ask: is the limit tested, the empty value, the error? Often one question is worth more than ten slow browser tests.
@@ yaad types-unit
- **Unit test** = code ka sabse chhota tukda (ek function) **akele** check karna. Ek eent check karo, phir deewar banao.
- Pattern: **Arrange → Act → Assert** (taiyari, call, check).
- Bahar ki cheez ko **mock** (nakli) karte hain, isliye test bahut fast hai.
- 100% coverage ka matlab "zero bugs" **nahi** hai.
@@ deep types-integration
### Why units are not enough
The cart sends the price as text: `"499"`. The delivery function expects a number. Both have green unit tests, because each test used its own idea of the data. Together they fail. Integration bugs live **between** parts: wrong format, wrong order, missing field, different time zone, or a timeout.

### Ways to put parts together
| Way | Idea | Needs |
|---|---|---|
| **Big bang** | Connect everything at once | Nothing, but a bug is hard to find |
| **Top-down** | Start with the upper part | **Stubs**: fake lower parts |
| **Bottom-up** | Start with the lowest part | **Drivers**: small programs that call them |
| **Sandwich** | Both directions | Both |

Remember: a **stub** is *called*, and a **driver** *calls*.

### What to check
Data goes over correctly and completely. Errors of the other side are handled: what does the cart show when the price service is down? Nothing is saved twice when a request is repeated.
@@ yaad types-integration
- **Integration** = do hisse **jud kar** sahi kaam karte hain? Nal theek, pipe theek, par paani aaya?
- Bug hisson ke **beech** mein hota hai: format, missing field, timeout.
- **Stub** ko call kiya jata hai (neeche ka nakli). **Driver** call karta hai (upar ka nakli).
- Big bang = sab ek saath, bug dhoondhna mushkil. Step by step behtar.
@@ deep types-system
### What is different here
Before, you looked at parts. Now you look at the **complete product**, in an environment that is similar to production, and you compare it with the requirements. Functional *and* non-functional: the order works, and it also works in two seconds.

### How to organize it
1. Take the requirement list and make sure that each rule has tests (RTM).
2. Wait for the green smoke test.
3. Start with the main journeys, then the rules, then limits and errors.
4. Report bugs at once and not at the end of the week.
5. After the fixes: retest and regression.

### System testing and end-to-end testing
People mix them up. System testing checks **all rules of one system**. End-to-end testing follows **one journey**, also through *other* systems: shop, payment provider, email, warehouse.

### Who does it
Testers who did not write the code. A developer tests how it *was built*. A tester tests how it *should be*.
@@ yaad types-system
- **System testing** = **poora product** requirement ke against check karna. Gaadi ban gayi, ab poori gaadi chalao.
- Functional + non-functional dono.
- **Smoke pass** hone ke baad hi shuru karo.
- System = ek system ke **saare rules**. E2E = **ek journey**, kai systems ke through.
@@ deep types-e2e
### Example journey with checks
1. Search "lamp" → one result.
2. Add it → the cart shows 1.
3. Log in → the cart is still right.
4. Check out → the total is ₹899.
5. Place the order → an order number appears.
6. Open *Orders* → the order is there with the same total.
7. In the API or database → the order is saved once.

Beginners stop at step 5. The steps 6 and 7 prove that it really happened.

### Why only a few
An end-to-end test can fail for twenty reasons: network, slow page, data, browser, another system. It takes 30 to 60 seconds. With 500 of them the team waits for hours, and every day some fail without a bug.

### What belongs here
Ask: "Would we call someone at night if this did not work?" Registration, login, buying, paying: yes. Sorting by name: no. Sorting belongs to an API or unit test.

### Make them stable
Create data through the API, log in through the API, use stable locators, wait for conditions, and let each test run alone and in any order.
@@ yaad types-e2e
- **E2E** = user ki **poori journey**: search → cart → login → pay → order dikhna.
- Sirf "Thank you" page par mat ruko. **Order list aur database** mein bhi dekho.
- E2E slow aur nazuk hote hain, isliye **kam rakho**.
- Kaunsa E2E likhna hai? Poochho: "Yeh toota to **raat ko phone** aayega?" Haan = likho.
@@ deep types-smoke
### A good smoke set for a shop
| # | Check | Time |
|---|---|---|
| 1 | Home page shows products | 3 s |
| 2 | Login works | 5 s |
| 3 | A product goes into the cart | 5 s |
| 4 | The checkout page opens | 5 s |
| 5 | `/api/health` shows the right **version** | 1 s |

The fifth check is the smartest one. It finds the case where the deployment failed silently, and you would test yesterday's build all day.

### The rule: red means stop
If smoke fails, nobody tests further. The build goes back. This sounds strict, but it saves the team a day. So a smoke test must be **reliable**: if it is red without a reason twice a week, people stop believing it.

### Smoke or sanity?
Smoke: **wide** and shallow, for each new build. Sanity: **narrow** and deeper, for one changed part. The word *build verification test* (BVT) is another name for smoke.
@@ yaad types-smoke
- **Smoke** = naya build test karne **layak** hai ya nahi? Switch on karo, dhuaan nikla to band karo.
- 5-10 checks, **5-10 minute**. Login, cart, checkout page khulna.
- **Version check** zaroor karo, warna purana build test karte rahoge.
- Smoke red = **ruk jao**, build wapas.
- Trick: Smoke = **chauda**, Sanity = **gehra**.
@@ deep types-sanity
### A real situation
At 15:00 you get a new build with one fix: "SAVE10 can't be used twice". The release is at 17:00. A full regression needs a day. So you do a sanity check in ten minutes:

1. SAVE10 once: works.
2. SAVE10 twice: refused.
3. FLAT100 after SAVE10: refused.
4. Remove the product, and the discount is gone.
5. The checkout total is right.

If one of these fails, you don't need more tests: the fix is not good, and it goes back. If all are fine, you continue with a small regression around the cart.

### How it is different from retesting
Retesting uses **exactly** the failed steps (number 2). Sanity also looks at the **close neighbours** (1, 3, 4, 5).

### Is it documented?
Usually not in detail. It needs experience: you must know which neighbours could be affected. Write at least one line in the ticket: what you checked, and on which version.
@@ yaad types-sanity
- **Sanity** = jo hissa badla hai uska **jaldi aur focused** check.
- Tyre badla? Pehle wahi wheel check karo, poori gaadi nahi.
- Retesting = **wahi** failed step. Sanity = woh step + uske **padosi**.
- Time kam ho tab bahut kaam aata hai. Ticket mein 1 line likho ki kya check kiya.
@@ deep types-regression
### Why old things break
Code is connected in ways that you can't see. The cart page and the checkout use the same function for the total. A change for the coupon touches this function, and suddenly the delivery fee is wrong.

### Choose the tests
1. **Always**: login, cart, payment.
2. **What changed**: coupon.
3. **What uses the same code**: totals, delivery, checkout, invoices. Ask the developer: "What else uses this function?" This question is the best regression tool in the world.
4. **Where bugs were before.**

### Keep the suite healthy
A suite only grows if nobody cleans it. Once per quarter delete tests for removed functions, join duplicates, and move slow browser tests to the API. 100 good tests in 10 minutes are better than 900 tests in 5 hours that nobody waits for.

### When to run what
Pull request: small set, 10 minutes. Night: everything. Before a release: everything plus manual exploration of the changed area.
@@ yaad types-regression
- **Regression** = naye change ne **purana** kaam to nahi toda? Kitchen ka nal theek kiya, bathroom ka shower chal raha hai?
- Best sawaal developer se: "**Yeh function aur kahan use hota hai?**"
- Automation ke liye sabse achha candidate, kyunki **baar baar** chalta hai.
- Har baar sab mat chalao. **Risk + change** ke hisaab se chuno.
@@ deep types-retesting
### Do it properly in five steps
1. Read the ticket again. Don't trust your memory.
2. Check the **version**. Is the fix really on this environment?
3. Use the **same steps and the same data** that failed.
4. Then change one thing: 498 and 500 instead of 499, or another browser.
5. Write the result: "Retested on 1.4.2, Chrome and Firefox. 499 is free, 498 costs 49. Closed."

### If it still fails
Choose **Reopened**. Write what you see now, because it can be a *different* problem than before. Add a new screenshot. Don't open a new ticket for the same bug, or the history is lost.

### If something else is broken now
The original bug is fixed, but the total is wrong. Close the first ticket and write a **new** one, with a link. One ticket, one problem.

### Can retesting be automated?
The first time you do it by hand. But each important bug deserves an automated test afterwards, and this test becomes part of the regression.
@@ yaad types-retesting
- **Retesting** = fix ke baad **wahi fail test** dobara chalana. Doctor wahi ghaav dobara dekhta hai.
- Pehle **version** dekho: fix QA par aaya bhi hai?
- Same steps + same data, phir thoda badal ke bhi.
- Abhi bhi fail → **Reopen**. Nayi problem → **nayi ticket** + link.
- "Fixed" likha hai isliye close mat karo. **Khud dekho.**
@@ deep types-uat
### The different kinds
| Kind | Who | Where |
|---|---|---|
| **UAT** | Business or customer | Staging |
| **Alpha** | Own employees | Inside the company |
| **Beta** | Real users who agreed | Their own devices |
| **Contract acceptance** | Customer who pays | Against the contract |
| **Operational** | The operations team | Backup, restore, monitoring |

### What the tester does in UAT
You don't accept the product, but you make UAT possible: prepare users and data, write simple scenarios in the language of the business ("You want to send a present to your sister"), explain how to report a problem, and collect the results.

### Why a correct product can fail in UAT
The system calculates the tax correctly, but the accountant needs it per city, and the report shows only the sum. No test case was red. The requirement was incomplete. That is **validation**: are we building the right thing?

### A UAT that goes wrong
The product owner gets the link on Friday at 17:00 with the words "please test". On Monday there is no answer. Better: a fixed hour together, five scenarios, and a decision at the end.
@@ yaad types-uat
- **UAT** = business/customer check karta hai: "Yeh **meri zaroorat** poori karta hai?" Ghar lene se pehle andar ghoom ke dekhna.
- **Alpha** = company ke andar. **Beta** = asli users.
- Tester accept nahi karta, par data, scenario aur support deta hai.
- Test cases sab pass, phir bhi UAT fail ho sakta hai: cheez sahi bani, par **galat cheez** bani.
@@ deep types-exploratory
### A charter
> **Explore** the cart **with** strange quantities and several tabs **to discover** wrong totals.
> Time: 45 minutes.

The form *explore ... with ... to discover ...* gives you a goal, but not the steps.

### Notes of a real session
```
10:00 Qty 11 → refused, ok. Qty 1.5 → "whole number", ok.
10:08 Two tabs: tab A shows 2, change to 5 in tab B, tab A still 2.
      Press Apply coupon in tab A → total uses 5. Confusing! → ask PO
10:20 Remove the last product while a coupon is applied, add it again
      → coupon is still there. BUG? → SHOP-121
10:40 Ideas for next time: cart after logout, cart after 24 h
```
These notes prove your work. They also bring new charters.

### Ideas when you are stuck
**Too little, too much, too fast, too late, twice, in the wrong order, interrupted.** Apply these seven words to each function. Or play a person: someone in a hurry, someone who is old, a thief, a curious child.

### Why it finds so much
In scripted tests your eyes follow the script. In a session each result gives you the next idea. Studies and daily practice show that many serious bugs are found this way. It does not replace scripted tests. It finds what nobody wrote down.
@@ yaad types-exploratory
- **Exploratory** = seekhna + test sochna + chalana, **ek saath**. Naya shehar, map aur plan ke saath ghoomna.
- **Charter**: "Explore **[kya]** with **[kaise]** to discover **[kya mil sakta hai]**" + time limit.
- **Notes** likho, warna proof nahi.
- Ideas: bahut kam, bahut zyada, bahut jaldi, der se, do baar, ulta order, beech mein rokna.
@@ deep types-adhoc
### Where it is useful
You have 15 minutes before a demo. Or the planned tests are finished, and you have a strange feeling about one page. Then you test freely.

### Related forms
- **Monkey testing**: random input without knowledge, also by a program. `adb shell monkey` sends thousands of random taps to an Android app and looks for crashes.
- **Gorilla testing**: one function again and again, very hard.
- **Pair testing**: two people at one screen, often a tester and a developer. One clicks, the other thinks and writes. This is the best form of ad hoc testing.

### Ad hoc and exploratory, in one example
"I clicked around in the cart" is ad hoc. "I explored the cart for 45 minutes with strange quantities, here are my notes and two bugs" is exploratory. The difference is goal, time and notes.

### A trick
Record your screen. When something strange happens, you can look at the last ten seconds and write the exact steps. Without it, the sentence "it crashed, but I don't know what I did" is very likely.
@@ yaad types-adhoc
- **Ad hoc** = bina plan, bina document, free testing. Dibba hila ke dekhna kuch girta hai kya.
- **Monkey** = random input. **Gorilla** = ek hi function ko baar baar. **Pair** = do log ek screen.
- Farak: Exploratory mein **goal + time + notes** hain, ad hoc mein nahi.
- **Screen record** karo, warna bug mila par steps yaad nahi.
@@ deep types-api-type
### Why test below the screen
The screen refuses the quantity 11. Good. But an attacker, a phone app or another system doesn't use your screen. They send `{"productId":1,"quantity":11}` directly. If the server doesn't check it, the rule does not exist. So: **every important rule must be checked on the server**, and you can see this only in an API test.

### It is also faster
| | UI test | API test |
|---|---|---|
| Time | 10 to 30 s | 0.1 s |
| Breaks when the design changes | Yes | No |
| Can start | After the screen is ready | When the contract is ready |

### A good check has four levels
1. Status: 400 and not 200 or 500.
2. Body: the message says what is wrong.
3. **Nothing happened**: GET the cart, the quantity is unchanged.
4. No secrets in the answer: no SQL text, no file paths.

Level 3 is forgotten most often. The answer says "error", but the order was saved.

There is a complete module about APIs, with tokens, schemas and Postman.
@@ yaad types-api-type
- **API testing** = screen ke **peeche** ki service check karna. Menu nahi, **kitchen** check karo.
- Screen ne 11 roka, par seedha API se bheja to? **Server par bhi rule hona chahiye.**
- UI se 100 guna fast aur kam tootne wala.
- 4 check: **status, body, kuch save to nahi hua, secret leak to nahi**.
@@ deep types-database
### Typical checks
| Check | Example |
|---|---|
| **Create** | After the order, there is exactly one new row |
| **Correct** | `total` = sum of `price × qty` minus discount plus delivery |
| **Update** | Cancelled order: the status changed, and the stock went up again |
| **Delete** | Deleted user: what happens to their orders? |
| **Links** | No order without a customer |
| **Rules** | The same email can't be saved twice, even with direct SQL |

### A bug that only the database shows
The screen says "Order placed, total ₹450". The table has total 500, because the discount was used only for the display. The invoice next week is wrong. The screen can't tell you that.

### ACID in simple words
A payment has two steps: take the money, create the order. **Atomic**: both or none. **Consistent**: rules are never broken. **Isolated**: two customers who buy the last product at the same time don't disturb each other. **Durable**: what was confirmed survives a power failure.

### Migrations
When the table structure changes, test with **old** data: count rows before and after, compare sums, look at empty fields and special letters.
@@ yaad types-database
- **Database testing** = screen par "done" likha, par **andar sahi save hua**? Receipt hai, bank mein paisa aaya?
- Check: ek hi row bani? total sahi? status badla? bina customer ka order to nahi?
- **ACID**: Atomic (sab ya kuch nahi), Consistent, Isolated, Durable (bijli gayi phir bhi safe).
- Migration mein **purane data** se test karo, row count pehle aur baad.
@@ deep types-performance
### The words, with one example
20 users open the product list for one minute, and 1200 requests are answered.
- **Throughput**: 1200 / 60 s = 20 requests per second
- **Response time p50** (median) 180 ms: half of the requests were faster
- **p95** 900 ms: 95% were faster, and 5% were slower
- **Error rate** 0.5%

### Why the average lies
Nine requests take 100 ms, and one takes 9100 ms. The average is 1000 ms. Nobody had this experience: nine people were happy, and one person left. The percentile p95 shows that person.

### The family
| Type | Question | Picture |
|---|---|---|
| **Load** | Does it work with the expected number? | Flat line |
| **Stress** | Where does it break? | Stairs up |
| **Spike** | What does a sudden crowd do? | Needle |
| **Soak** | Is it still good after 12 hours? | Long flat line |
| **Scalability** | Do two servers do twice the work? | |

### A good start
First ask for the goal: "p95 under 1 second with 200 users." Without a goal there is no pass or fail. Then measure one user. If one user waits five seconds, you don't need a load test.
@@ yaad types-performance
- **Performance** = kitna **fast** aur **stable**. Pehle **target** maango: "200 users, p95 < 1 sec".
- **Average jhooth bolta hai**, **p95** dekho (100 mein se 95 isse fast).
- Load = normal bheed. Stress = todne tak. Spike = achanak bheed. Soak = ghanton tak.
- Throughput = per second kitne requests.
@@ deep types-load
### Reading a k6 script
```js
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '30s', target: 20 },  // go up to 20 users
    { duration: '1m',  target: 20 },  // stay
    { duration: '10s', target: 0 },   // go down
  ],
  thresholds: {
    http_req_duration: ['p(95)<1000'],  // pass or fail
    http_req_failed: ['rate<0.01'],
  },
};
export default function () {
  const r = http.get(__ENV.SHOP_URL + '/api/products');
  check(r, { 'status is 200': (x) => x.status === 200 });
  sleep(1);                             // a person reads the page
}
```
A **virtual user** (VU) repeats the function again and again. **Thresholds** set the exit code, so the pipeline turns red by itself.

### How many users?
If the shop has 3600 visits per hour, and a visit takes 2 minutes, then about 3600 × 2 / 60 = **120** people are there at the same time. Use the busiest hour and not the average of the day.

### Typical mistakes
No pause between requests (real people think). Always the same product (it comes from the cache). A test from your laptop over weak Wi-Fi: you measure your Wi-Fi. And testing production or other people's websites without permission: this is an attack.
@@ yaad types-load
- **Load test** = **expected** bheed ke saath check. Restaurant saturday raat ko bhi theek chalta hai?
- k6 mein: **VU** = virtual user, **stages** = bheed badhana/ghatana, **thresholds** = pass/fail.
- `sleep(1)` zaroori hai, asli insaan page padhta hai.
- Same time users = **visits per hour × minutes per visit ÷ 60**.
- Bina permission kisi ki site par load test = **attack**. Kabhi mat karo.
@@ deep types-stress
### What you want to see
Any system breaks at some point. The questions are: **where**, **how** and **does it come back**?

| Good failure | Bad failure |
|---|---|
| Slower, then "Please try again in a minute" (503) | White page |
| Payment still works, only pictures are missing | Orders are lost or saved twice |
| After the crowd leaves, it is normal in one minute | Somebody must restart it at night |

### Steps
1. Raise the users in steps: 50, 100, 200, 400. Stay two minutes on each.
2. Watch response time, errors, CPU, memory and database connections.
3. Write down the **breaking point**: "At 320 users the p95 jumps from 0.8 to 12 seconds. The database has no free connections."
4. Go back to 50 users. Does it recover?

### What the result is used for
If you expect 150 users and it breaks at 320, you have a reserve of about two times. Before a sale with 500 users you need more servers, a waiting room, or a smaller page.

### Spike
A special form: from 20 to 500 users in ten seconds. TV spot, exam results, flash sale. New servers need minutes to start, so a system that survives a slow rise can die in a spike.
@@ yaad types-stress
- **Stress** = limit se **zyada** load, jab tak toot na jaye. Pul par kitne truck aa sakte hain?
- Teen sawaal: **Kahan toota? Kaise toota? Wapas theek hua?**
- Achha failure = slow + saaf message. Bura failure = data gaya, white page.
- Load = expected. Stress = expected se upar. Spike = achanak.
@@ deep types-security
### Four checks that each tester can do
1. **Change the ID (IDOR).** Log in as Ravi, open `/api/orders/1002`, then try `1001`. If you see Meera's order, this is one of the most frequent and most serious bugs of all.
2. **Script in a field (XSS).** Type `<b>hello</b>` in the search. If "hello" is bold, the page runs the text of users as HTML. An attacker could run a script and steal a login.
3. **Old session.** Copy the token, log out, and use the token again. It must be 401.
4. **Error messages.** Send a very long text. The answer must not show SQL, file paths or program names.

### The OWASP Top 10
A well-known list of the most important risks for web applications. The first place is **broken access control**, so check 1 is a good investment. Others: injection, weak cryptography, wrong settings and old components with known holes.

### SQL injection in one line
The code builds `... WHERE email = '` + input + `'`. If you type `' OR '1'='1`, the condition is always true. Protection: **parameters** instead of joined text.

### The law
Test only systems for which you have **written permission**. In ShopLab you may try everything. On a foreign website the same action can be a crime, even if you only want to help.
@@ yaad types-security
- 4 aasaan check: **ID badlo (IDOR), `<b>` type karo (XSS), logout ke baad purana token, error mein secret**.
- **Authentication** = kaun ho? **Authorization** = kya allowed hai?
- OWASP number 1 = **broken access control**: doosre ka order dikh jana.
- SQL injection se bachne ka tarika = **parameters**.
- Bina **likhit permission** kisi bhi site par security test = crime.
@@ deep types-usability
### A test with five people
You don't need a laboratory. Five people from the target group find most of the big problems.

1. Give a **goal**, not a path: "Buy a present under ₹500 for a colleague." Never say "click on Sort".
2. Ask them to **think aloud**.
3. **Be silent.** This is the hardest part. If you help, you lose the result.
4. Note where they stop, go back, or look surprised.
5. At the end ask: "What was difficult?"

### What you can measure
Did they reach the goal (yes or no)? How long did it take? How many wrong clicks? How sure did they feel (1 to 5)?

### Questions without other people
The ten rules of Jakob Nielsen help you to look at a page alone. Four of them find most problems:
- Does the system **show what is happening**? (loading, saved)
- Can I **undo** it?
- Does it **prevent** errors, or only complain afterwards?
- Does the error message say **what to do now**?

### Is it a bug?
"Error 4012" instead of "The PIN code needs 6 digits" is not wrong according to the requirement. Report it as an improvement, with the number of people who got stuck. Facts convince more than taste.
@@ yaad types-usability
- **Usability** = aam insaan **bina pooche** kaam kar paata hai?
- Goal do, rasta mat batao: "₹500 ke andar gift kharido".
- Test ke time **chup raho**. Madad ki to result khatam.
- **5 log** kaafi hain zyada tar badi problems ke liye.
- Error message aisa ho jo bataye **ab kya karna hai**.
@@ deep types-accessibility
### Who needs it
Blind people use a **screen reader** that reads the page aloud. People with shaking hands use only the **keyboard**. People with weak eyes need **contrast** and big text. And you need it too: with a broken arm, in bright sun, or with a loud train next to you. About one of six people in the world lives with a disability.

### A check in ten minutes
1. Put the mouse away. Use **Tab**, Shift+Tab, Enter, Space, Esc. Can you buy a product? Do you always **see** where you are?
2. Zoom to 200%. Is everything still usable?
3. Look at pictures: is there an `alt` text that says the meaning?
4. Click on the word next to a field. If the cursor jumps into the field, it has a real label.
5. Run **axe** or Lighthouse in the browser.

Tools find only a part of the problems, often said to be a third to a half. A tool sees that an `alt` text is there. It doesn't see that the text says "image123".

### WCAG in short
Four ideas: **perceivable, operable, understandable, robust**. Levels A, AA and AAA. Most laws ask for **AA**. One number to remember: normal text needs a contrast of at least **4.5 to 1**.

### How to report it
"The quantity field has no label (WCAG 1.3.1 and 4.1.2). A screen reader says only 'edit'. Blind customers don't know what to type." Rule, effect, person.
@@ yaad types-accessibility
- **Accessibility (a11y)** = disability wale log bhi use kar sakein.
- 1 minute test: **mouse hatao, sirf Tab aur Enter** se product kharido.
- Image ko **alt text**, field ko **label**, text ko **4.5:1 contrast**.
- Standard = **WCAG, level AA**. Tool = **axe**. Par tool sab nahi pakadta.
- Report: rule + kya asar + kis par asar.
@@ deep types-compatibility
### Choose with data and not by feeling
Look in the analytics of the product: 61% Chrome on Android, 22% Chrome on Windows, 9% Safari on iPhone, 3% Firefox, and the rest. Make three groups:

| Group | What | How deep |
|---|---|---|
| **A** | Chrome Android, Chrome Windows | All important tests |
| **B** | Safari iPhone, Firefox, Edge | Main journeys |
| **C** | Old versions | Home page opens, clear message |

### Engines count more than names
Chrome, Edge, Opera and Brave use the same engine, **Blink**. Firefox uses **Gecko**, and Safari uses **WebKit**. On an iPhone nearly all browsers use WebKit inside. So testing Chrome and Edge finds little new, but Chrome and Safari finds a lot.

### What usually breaks
Date fields, sticky menus, videos, fonts, file downloads, printing, and the keyboard that covers the button on a phone.

### Backward and forward
*Backward* compatible: the new app version still opens old data. *Forward*: the old version survives data from a newer one. Both matter for phone apps, because many people don't update.

### Cheap tools
The device mode of the browser for a first look, Playwright with its WebKit engine, a cloud service such as BrowserStack for real devices, and the phones of your colleagues.
@@ yaad types-compatibility
- **Compatibility** = alag browser, OS, phone par bhi chalta hai?
- **Analytics** dekh ke chuno, sab kuch test karna impossible.
- Naam nahi, **engine** dekho: Chrome/Edge = Blink, Firefox = Gecko, Safari = WebKit. Chrome + Safari + Firefox kaafi hai.
- Zyada toot-ta hai: date field, sticky menu, mobile keyboard, download.
@@ deep types-localization
### Two words that people mix up
**Internationalization (i18n)**: the program is *able* to work in other languages: texts are not in the code, dates are flexible. **Localization (l10n)**: it is *adapted* for one region: Hindi texts, ₹, Indian holidays.

### What to check
| Topic | Example |
|---|---|
| Missing texts | `cart.add` instead of "Add to cart" |
| Length | German is often 30% longer, so the button breaks |
| Numbers | 1,00,000 in India, 100,000 in the US, 100.000 in Germany |
| Dates | 03/04/2026 is 3 April in India and March 4 in the US |
| Currency | ₹ in front, right rounding |
| Letters | Hindi, emoji and names such as "D'Souza" are saved and shown correctly |
| Direction | Arabic and Hebrew go from right to left |
| Sorting | Names in the order of the language |
| Places | PIN code has 6 digits in India, ZIP has 5 in the US |

### If you can't read the language
You can still find most bugs: missing texts, cut words, English rests, broken letters. Use **pseudo-localization**: the program shows `[!!! Áðð ţö çàŕţ !!!]`. Everything that is still normal English is a text that nobody can translate.

A native speaker must check the meaning. "Save" as *save money* and as *save a file* are different words in many languages.
@@ yaad types-localization
- **i18n** = app ko **taiyar** karna kai languages ke liye. **l10n** = ek region ke liye **dhaalna**.
- Dekho: text chhoot gaya, button toota, date (3 April ya 4 March?), **1,00,000** vs 100,000, ₹.
- "D'Souza", Hindi naam aur emoji save karke dekho.
- Language nahi aati? Phir bhi missing text aur toota layout pakad sakte ho.
- Matlab check karne ke liye **native speaker** chahiye.
@@ deep types-recovery
### Ask: what happens afterwards?
Other tests ask if something works. This one asks: something went wrong, and now?

| Break this | Then check |
|---|---|
| Network off in the middle of the checkout | Clear message? After reconnecting: one order or two? |
| Kill the app | Is the cart still there? |
| Server restarts | Can users work again without a new login? |
| Database is away for a minute | Does the shop come back by itself? |
| Power loss during saving | Is the old or the new data there, and not half of both? |

### Two important numbers
**RTO** (recovery time objective): how long may it be down? **RPO** (recovery point objective): how much data may be lost? "RTO 1 hour, RPO 5 minutes" means: running again within one hour, and at most the last five minutes of data are missing. Memory help: T for *time*, P for *point* in the past.

### Backups
A backup that was never restored is only a hope. The real test is: take yesterday's backup, build a new system from it, and compare the number of orders. Do it twice a year.

### Chaos engineering
Big companies switch off servers on purpose, in a controlled way, to see if the system survives. The idea is the same: better on Tuesday at 11 with the whole team than on Sunday at 3.
@@ yaad types-recovery
- **Recovery** = toot gaya, ab **wapas kaise** aayega? Light gayi, aayi, kaam bacha hai?
- Test: checkout ke beech **internet band**, app kill, server restart.
- **RTO** = kitni **der** band reh sakta hai. **RPO** = kitna **data** kho sakta hai.
- Backup jo kabhi **restore** nahi kiya, woh backup nahi, ummeed hai.
@@ deep types-installation
### Five situations
1. **New**: a clean computer or phone without older versions.
2. **Update**: from the last version, and from a much older one. Settings and data must stay.
3. **Interrupted**: network lost, disk full, cancelled in the middle.
4. **Uninstall**: what stays? Personal data should be gone, or the user is asked.
5. **Again**: install after uninstalling.

### Things people forget
- Not enough rights (a normal user, not an administrator)
- A path with spaces or Hindi letters: `C:\Users\अमित\My Files`
- Not enough disk space: a clear message *before* it starts
- The port or file is already used by another program
- Version number in "About" is the new one

### For phone apps
Update from the store version and not only from your last test build. This is the classic mistake: the test device is always new, but two million users have version 3.1 with old data.

### For servers
The "installation" is the deployment. Test that it can run twice without damage, that database changes work with old data, and that there is a way back.
@@ yaad types-installation
- **Installation** = install, **update**, beech mein rukna, uninstall, phir se install.
- Sabse zaroori: **update ke baad purana data aur settings** bache rahein.
- Naye phone par to sab chalta hai. **Purane version se update** karke dekho.
- Disk full, kam rights, folder naam mein space = classic bugs.
@@ deep types-blackbox
### You see the outside
You know *what* the product should do, and not *how* it does it. Like a customer. Inputs go in, results come out, and you compare them with the rule.

### The techniques belong here
Equivalence groups, boundary values, decision tables, state transition, pairwise, use cases and error guessing. All of them start from the **requirement** and not from the code.

### Strong and weak sides
| Strong | Weak |
|---|---|
| Same view as the user | You don't know which code never ran |
| No programming needed | You may test the same path ten times |
| Finds **missing** functions | The cause of a bug is not visible |
| Tests survive when the code is rewritten | |

The third line on the left is important. White box testing can never find something that was forgotten, because forgotten code doesn't exist. Only the comparison with the requirement shows it.

### Example
Rule: "Delivery is free from ₹499." Black box tests: 498, 499, 500, an empty cart, and a cart with a discount that brings it below 499. The last one is not answered by the rule. So you found a question for the product owner, without seeing a line of code.
@@ yaad types-blackbox
- **Black box** = andar ka code **nahi dekhte**. Sirf input do, output dekho. ATM use karna, uske andar ki machine nahi dekhna.
- Techniques: equivalence, boundary, decision table, state transition.
- Faida: **bhooli hui cheez** (missing feature) sirf black box pakadta hai.
- Kami: kaunsa code kabhi chala hi nahi, yeh nahi dikhta.
@@ deep types-whitebox
### You see the inside
```python
def fee(subtotal, member):
    if subtotal >= 499 or member:
        return 0
    return 49
```

| Coverage | Question | Tests needed here |
|---|---|---|
| **Statement** | Did each line run? | 2: (500, no), (100, no) |
| **Branch** | Was each decision true *and* false? | The same 2 |
| **Condition** | Was each single part true and false? | 3: also (100, yes) |

With the first two tests you have 100% statement coverage, but `member` was never true. If the developer wrote `and` in place of `or`, would you notice? With (500, no) you would: the fee becomes 49. But if somebody removes `or member`, only the third test finds it. So high coverage can still hide holes.

### Path coverage
All possible ways through the code. Three independent decisions give 8 ways, ten give 1024. So 100% path coverage is seldom possible.

### Who does it
Mostly developers with tools such as coverage.py, JaCoCo or Istanbul. You use the report differently: you look for **red lines** and ask, "Why is the error handling never tested?"

### Remember
White box shows code that is not tested. Black box shows requirements that are not built. You need both.
@@ yaad types-whitebox
- **White box** = code **dekh kar** test. Gaadi ka bonnet khol ke check karna.
- **Statement** = har line chali? **Branch** = har if ka **true aur false** dono hua?
- 100% coverage ≠ zero bug. Line chali, par result check hua kya?
- White box = **untested code** dikhata hai. Black box = **na bana hua feature** dikhata hai. Dono chahiye.
@@ deep types-greybox
### A bit of both
You test from outside like a user, but you know something about the inside: the database tables, the API, the logs, or the design. Most good testers work like this every day.

### Example
A customer orders, and the page says "Thank you". A pure black box test ends here. With grey box knowledge you continue:
1. In the **network** tab: the page sent one `POST /api/orders`, not two.
2. In the **database**: one row in `orders`, the right rows in `order_items`.
3. In the **log**: no hidden error, although the page looked fine.
4. You know that the cart is kept for 30 minutes, so you test after 31.

### What you need
A bit of SQL, the developer tools of the browser, reading logs, and a drawing of the system. Ask a developer to draw it for you: ten minutes with a pen are enough. You will have new test ideas at each arrow.

### Where it is especially strong
Integration testing, security tests and finding the cause of bugs. A report that says "the API already returns the wrong price" saves the team half a day.
@@ yaad types-greybox
- **Grey box** = user ki tarah test, par **thoda andar ka pata** hai (DB, API, logs).
- Order kiya → page dekha → **network tab, database, log** bhi dekha.
- Asli duniya mein achhe testers zyada tar yahi karte hain.
- Developer se 10 minute mein **system ka diagram** banwao, har arrow par naya test idea milega.
@@ deep types-static
### Testing without running
A bug in a requirement costs minutes if you find it on paper. So reading is testing too.

### Forms of review, from light to strict
| Form | How |
|---|---|
| **Informal** | A colleague reads it |
| **Walkthrough** | The author explains it step by step |
| **Technical review** | Experts discuss it |
| **Inspection** | Fixed roles, checklist, minutes, a moderator |

### What to look for in a requirement
Words without a number (fast, many), missing error cases, conflicts with other rules, "etc.", and no word about rights.

### Static analysis: a tool reads the code
Linters and scanners such as ESLint, SonarQube or SpotBugs find unused variables, possible null errors, passwords in the code and copied blocks. They run in the pipeline in seconds. They find *patterns* and not wrong business rules: a tool can't know that delivery should be free at 499.

### Static and dynamic
**Static** finds defects directly, at their place. **Dynamic** shows failures, and you must search for the cause. Static is early and cheap, but only dynamic testing shows how the running product behaves. A related pair: verification is mostly static, and validation is mostly dynamic.
@@ yaad types-static
- **Static** = **bina chalaye** check: requirement padhna, code review, linter. Ghar banne se pehle naksha check karna.
- **Dynamic** = chala ke check.
- Review types: Informal → Walkthrough → Technical review → **Inspection** (sabse strict).
- Tool (SonarQube, ESLint) pattern pakadta hai, **business rule** nahi.
- Sabse sasta bug = jo **kaagaz par** hi mil gaya.
@@ deep types-datadriven
### One test, many rows
```python
import pytest

@pytest.mark.parametrize("subtotal, expected", [
    (0, 49), (498, 49), (499, 0), (500, 0),
])
def test_delivery(subtotal, expected):
    assert delivery_fee(subtotal) == expected
```
The logic is written once. A new case is one new line, and even a colleague who doesn't program can add it. In the report each row is a separate test, so you see exactly that 499 failed.

### Where the data can live
In the code (small tables), CSV or Excel (many rows, business people can edit it), JSON (nested data), or a database. In TestNG the tool is called **DataProvider**, in JUnit **ParameterizedTest**, in Cypress a **fixture** with a loop.

### Rules
- Give each row a **name** that says why it exists: `"exactly at the limit"`. In six months nobody knows why 499 is there.
- Choose rows with **techniques** (boundaries, groups). 500 random rows are slower and not better.
- Don't put `if` in the test. If some rows need another logic, write a second test.

### Data-driven and keyword-driven
*Data-driven*: the **data** is outside. *Keyword-driven*: the **actions** are outside too, for example rows such as `open | /login` and `type | email | ravi@...`. Robot Framework works like this. A mix of both is called a hybrid framework.
@@ yaad types-datadriven
- **Data-driven** = **ek test, kai data rows**. Ek hi saancha, alag alag cake.
- pytest = `parametrize`, TestNG = `@DataProvider`.
- Rows **technique se** chuno (boundary), random 500 rows mat daalo.
- Har row ko **naam** do: "exactly at limit".
- Data bahar = data-driven. Action bhi bahar = **keyword-driven**. Dono = hybrid.
@@ deep types-map
### The same feature through many glasses
Take the function "coupon". Look at it with different types of testing:

| Type | Question |
|---|---|
| Unit | Does the discount function return 50 for 500? |
| Integration | Does the cart use the discount? |
| System | Are all coupon rules right? |
| End-to-end | Can a customer buy with a coupon and see the right invoice? |
| Regression | Does delivery still work after the coupon change? |
| Performance | Is it fast when 500 people use it at midnight? |
| Security | Can I guess coupon codes, or use one twice with two tabs? |
| Usability | Do people find the field? |
| Accessibility | Can a blind person use it? |
| Localization | Is ₹ shown correctly in Hindi? |

This is also the perfect answer to the interview question "Which types of testing do you know?" One feature, ten views. It shows understanding and not a learned list.

### How to choose in a real project
You will never do all 28 for each story. Ask: **what would hurt us most here?** A bank page: security and correct data. A news page: speed and many browsers. A government page: accessibility and languages. A game: performance and fun.

### The pyramid in numbers
A healthy shop could have 2000 unit tests (1 minute), 300 API tests (3 minutes) and 25 browser tests (8 minutes). If you have 25 unit tests and 2000 browser tests, it is an *ice cream cone*: expensive, slow and unstable. Move tests down: ask for each browser test, "Could an API test prove the same?"
@@ yaad types-map
- 28 naam ratne ki zaroorat nahi. **4 sawaal**: Kya check (functional / non-functional)? Kitna bada (unit → system)? Kyun abhi (smoke, regression)? Code pata hai (black, white, grey)?
- **Pyramid**: neeche bahut saare unit, beech mein API, upar thode E2E.
- Interview trick: **ek feature** (coupon) lo aur 10 types se samjhao.
- Functional = **kya** karta hai. Non-functional = **kitna achha** karta hai.
@@ quiz
? Nine requests take 100 ms and one takes 9 seconds. Which number shows the problem best?
- The average
+ The slow percentile, such as p95 or p99
- The fastest request
> The average hides the one person who waited.
? "RPO 5 minutes" means what?
- The system is back in 5 minutes
+ At most 5 minutes of data may be lost
- A backup takes 5 minutes
> T is time until it runs, P is the point in the past.
? Which kind of testing can find a function that was never built?
+ Black box, because it starts from the requirement
- White box, because it reads the code
- Unit testing
> Code that doesn't exist can't be read.
? A stub is ...
+ a fake part that is called by the part under test
- a program that calls the part under test
- a test report
> A driver calls, a stub is called.
@@ questions
Q[junior]: What is the difference between functional and non-functional testing?
A: **Functional** checks **what** the system does, against the requirements, for example the discount. **Non-functional** checks **how well**: **performance**, **security**, usability and accessibility.
Q[junior]: What is the difference between black box and white box testing?
A: **Black box** looks from **outside** and uses the **requirements**. **White box** looks at the **code** and its **coverage**. **Grey box** is both: I test like a user and look in the **database** and logs.
Q[mid]: What is the difference between a stub and a driver?
A: Both are **fake** parts for integration testing. A **stub** replaces a **lower** part and is **called**. A **driver** replaces an **upper** part and **calls** the module.
Q[mid,scenario]: How would you test a flash sale that starts at midnight?
A: A **spike** test with a sudden jump, checks for **overselling** the last product, the **start time** and time zone, a **waiting** page, and monitoring during the sale. I also plan the **rollback** and support.
Q[mid]: How do you calculate how many users a load test needs?
A: From the **busiest hour**: visits per hour times the **minutes** per visit, divided by 60. 3600 visits of 2 minutes are **120** users at the same time. Then I add a **reserve** for growth.
@@ why types-1
Don't recite 28 names. Make a picture with three axes: *what* (functional or non-functional), *level* (unit, integration, system, acceptance), and *knowledge* (black, white, grey box). Then take one feature, for example the coupon, and show five types on it.

Finish with your own experience: "I did most of these myself in a practice shop. My strongest ones are API and exploratory testing." Now the interviewer asks about your strong topics.
Yaad: Groups mein bolo: Functional, Non-functional, Levels, Knowledge. Phir ek feature par example do.
@@ why types-2
Use numbers. The shop expects 200 users on a normal evening. Load: 200 users for an hour, p95 must stay under one second. Stress: 200, 400, 800, until it breaks. The result of a load test is pass or fail. The result of a stress test is a **point** ("it breaks at 620") and a description of how it failed and recovered.
Yaad: Load = umeed jitni bheed. Stress = todne tak bheed.
@@ why types-3
Both have no detailed script, and that is why people mix them up. In exploratory testing you have a charter such as "explore the cart with strange quantities", a time box of 45 minutes, and notes. Another person can read later what you covered. After ad hoc testing only your memory is left.

In session-based testing the lead and the tester talk for five minutes after each session. This makes exploratory work visible for managers.
Yaad: Exploratory = goal + time + notes. Ad hoc = bas mann se.
@@ why types-4
Walk through an example: "The coupon code changed. I always run login, cart and payment. I add all coupon tests. I ask the developer who else uses the total: delivery and invoice. I add those. And I know that the checkout had five bugs last quarter, so I test it deeper."

Also say what you leave out, and why. And mention maintenance: a suite needs to be cleaned regularly, or it becomes slow and nobody trusts it.
Yaad: Critical + Changed + Connected + Buggy area (3C + B).
@@ why types-5
Draw a triangle. The reason is economics: a unit test needs milliseconds and shows the exact function. A browser test needs half a minute, can fail for many other reasons, and only says "something is wrong".

The pyramid is a guide and not a law. A project with many small services can have more integration tests (the "testing trophy" or "honeycomb"). The important question is always: what is the *lowest* level at which I can prove this?
Yaad: Neeche unit (bahut, fast, saste), upar E2E (kam, slow, mehnge).
@@ why types-6
Start with the cheap check that needs no tool: the keyboard. It finds many serious problems in five minutes. Then axe for missing labels, alt texts and contrast. Then a screen reader such as NVDA (free) for the main journey.

Report with the WCAG number and the effect on a person. And suggest to put axe in the pipeline, so that the same mistake never comes back.
Yaad: Keyboard → axe → screen reader. Report mein WCAG number aur insaan par asar.
@@ why types-7
Make clear that you are not a hacker, but that you check the most frequent mistakes: other people's data by changing an ID, text that is executed, sessions after logout, rights of a normal user on admin pages, and secrets in error messages.

Always add: "Only with permission, and on a test system." This sentence shows professional behavior. Deeper tests belong to a specialist, with tools such as Burp Suite or OWASP ZAP.
Yaad: ID badlo, script daalo, logout ke baad token, admin page, error message. Sirf permission ke saath.
@@ why types-8
Think like a detective. Only Mondays: more users after the weekend? A weekly report that runs at 9:00? A backup? A cache that was emptied on Sunday night? Look at the graphs of CPU, database and requests for last Monday and for Tuesday.

Then prove it: repeat the same load on a test system, with and without the weekly report. Change one thing at a time. The answer "I would do a load test" alone is too weak.
Yaad: Pehle monitoring dekho: Monday ko kya alag hai? Phir wahi load test system par repeat karo.
@@ why types-9
Give a typical bug for each one. Load: the page becomes slow, because an index in the database is missing. Spike: new servers need three minutes to start, and the crowd is there in ten seconds. Soak: memory grows by 1% per hour, and after four days the server stops. No short test ever finds this last one.
Yaad: Load = normal, Spike = achanak, Soak = lamba time (memory leak pakadta hai).
@@ why types-10
"The discount is 10%" is functional. "The discount is calculated in under one second, also with 500 users, and a blind person can use the field" is non-functional. Functional requirements are often written down, and non-functional ones are often forgotten, so ask for them: "How fast? How many users? Which browsers? Which languages?"
Yaad: Functional = kya karta hai. Non-functional = kitna achha, fast, safe, aasaan.
@@ why types-11
Explain with the same rule. Black box: I put 498 and 499 in the cart. White box: I read `>= 499` and make sure that both branches run. Grey box: I put 499 in the cart, and I look in the database if the order was saved with delivery 0.

Each one finds something else. Black box finds missing functions, white box finds code that was never tested.
Yaad: Black = bahar se, White = andar se, Grey = bahar se par andar ka pata hai.
@@ why types-12
Example: the cart is ready, the payment service is not. You write a small fake payment service that always answers "ok": this is a **stub**, because the cart *calls* it. Another day the tax calculation is ready, but no page uses it yet. You write a small script that *calls* it with ten values: this is a **driver**.

Today people often say "mock" for all fakes. Strictly, a mock also checks *how* it was called.
Yaad: Stub ko call karte hain (neeche), Driver call karta hai (upar). Top-down = stub, Bottom-up = driver.
@@ why types-13
The special risks are time and the last piece. Time: does it start at midnight in India or in London? What if the phone has a wrong clock? The last piece: there are 10 phones, and 500 people press Buy in the same second. There must be exactly 10 orders.

Then the crowd: pages from the cache, a waiting room, and a payment provider that can also handle it. During the sale someone watches orders per minute and errors. After it, compare sold pieces with the stock.
Yaad: Spike test + last piece 2 logon ko na bike + time zone + monitoring + rollback plan.
@@ why types-14
Show the calculation calmly: 3600 visits per hour are 60 visits per minute. If each stays 2 minutes, 120 people are there at the same time. This idea is known as Little's law.

Then improve the model: not everybody does the same. 70% look around, 20% use the cart, 10% buy. And include a pause between the clicks, because real people read.
Yaad: Users ek saath = visits per hour × minutes ÷ 60. Peak hour lo, average nahi.
