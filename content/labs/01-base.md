@@ lab start-hello | start | Your first commands | terminal | must | 15
@@ brief
The team lead wants to see that your practice computer works.

1. Make a folder named `reports`.
2. Inside it, make a file named `hello.txt`.
3. Write this text in the file: `I am ready to test`

Type in the black terminal on the right. Press **Check** when you are done.
@@ hint
`mkdir` makes a folder. `echo` prints text.
@@ hint
`>` sends the text of `echo` into a file: `echo "some text" > folder/file.txt`
@@ hint
First `mkdir reports`. Then `echo "I am ready to test" > reports/...`
@@ solution
`mkdir` makes the folder. `echo` prints the text, and `>` puts it into the file. Look at the result with `cat reports/hello.txt`.

**Common mistakes:** a space in the wrong place (`hello .txt` is two names), and capital letters. Linux sees `Reports` and `reports` as two different folders.
@@ solve
mkdir -p reports
echo "I am ready to test" > reports/hello.txt
@@ check
[ -d reports ] || { echo "The folder 'reports' does not exist yet."; exit 1; }
[ -f reports/hello.txt ] || { echo "The file reports/hello.txt does not exist yet."; exit 1; }
grep -qi "i am ready to test" reports/hello.txt || { echo "The file exists, but the text is different."; exit 1; }
@@ file README.txt
Welcome to the lab. Files you make here are only for practice.

@@ lab manual-boundary | manual | Choose the right test values | exercise | must | 20
@@ brief
Design test data for three rules. Use equivalence partitioning and boundary value analysis.

- **REQ-07**: 1 to 10 pieces of each product
- **REQ-02**: a password has 8 to 20 characters
- **REQ-08**: delivery is free from ₹499
@@ ask
? REQ-07: which four values are the best boundary tests?
- 1, 2, 9, 10
+ 0, 1, 10, 11
- 5, 10, 15, 20
> The limits are 1 and 10. Their neighbours outside are 0 and 11.
? REQ-02: how many characters has the longest password that must be accepted?
= 20
> 20 is the upper limit, and it is allowed.
? REQ-02: which password lengths must be refused? (choose all)
+ 7
- 8
- 20
+ 21
> 7 is just below and 21 is just above the limits.
? REQ-08: what is the highest whole subtotal that still pays for delivery?
= 498
> "From 499" means that 499 is already free.
? A test uses the quantity 5. Which technique is this?
+ Equivalence partitioning, a value from the middle of the valid group
- Boundary value analysis
- State transition
> 5 stands for all the normal values.
@@ hint
Write each rule as a line of numbers and mark the limits.
@@ hint
A boundary test takes the limit itself and the first value that is not allowed.
@@ hint
For 1 to 10 the first values outside are 0 and 11. Do the same for 8 to 20.
@@ solution
Draw the number line: `0 | 1 ... 10 | 11`. The bar is the place where developers make mistakes, so test both sides of it.

**Common mistake:** testing only values inside the valid range.

@@ lab manual-severity | manual | Severity or priority? | exercise | must | 15
@@ brief
You are in a triage meeting. Choose the best severity and priority for each bug.
@@ ask
? Nobody can pay. The Pay button does nothing.
+ High severity, high priority
- High severity, low priority
- Low severity, high priority
> The main job of a shop is broken for everybody.
? The shop name on the home page is written "ShpoLab".
- High severity, high priority
+ Low severity, high priority
- Low severity, low priority
> Nothing is broken, but each visitor sees it.
? The app crashes when a customer exports orders from 1999. One person tried it last year.
+ High severity, low priority
- Low severity, high priority
- Low severity, low priority
> A crash is serious, but it can wait.
? The text on the rules page is one pixel too low.
- High severity, low priority
- Low severity, high priority
+ Low severity, low priority
> Fix it when there is time.
? Who usually decides the priority?
- The tester alone
+ The product owner or the team lead
- The customer
> The tester suggests. The business decides.
@@ hint
Severity asks: how much damage? Priority asks: how soon?
@@ hint
Think about how many customers see the problem.
@@ hint
A crash is always severe. But when almost nobody reaches it, it is not urgent.
@@ solution
Ask two separate questions for each bug: "How bad is it for the product?" and "How soon must it be fixed?" The answers can be different.

@@ lab manual-hunt | manual | Find three bugs and report them | hunt | must | 45
@@ opts
{"bugs":["delivery-499","qty-11","password-7","sort-price"],"find":3}
@@ brief
Your first real test job. Open ShopLab and compare it with the **shop rules** (link at the bottom of the shop).

There are **4** planted bugs in the cart, the product list and the registration. Find **3** and write a good report for each one.

Use your boundary values. They are made for this.
@@ hint
Read REQ-02, REQ-04, REQ-07 and REQ-08, and test exactly at the limits.
@@ hint
Put one Steel Bottle (₹499) in the cart and look at the delivery. Then change the quantity to 11.
@@ hint
Sort by price from low to high and read each price. Register with a password of 7 characters.
@@ solution
Below are all four bugs with steps. Notice that three of them sit exactly on a limit. This is why boundary values are so important.

@@ lab agile-flow | agile | Who does what? | exercise | must | 15
@@ brief
Your first day in the team. Show that you know the people and the way of a ticket.
@@ ask
? A bug has the status Fixed and is now on the QA environment. Who acts next?
- Developer
+ Tester
- Product owner
> The tester retests it with the same steps.
? Who accepts a story in UAT?
+ Product owner
- DevOps engineer
- Tester
> UAT is the decision of the business.
? Which status comes directly after Code review?
- Release
+ QA
- Backlog
> The reviewed code is merged and deployed to QA.
? Your retest failed. Which status do you choose?
- Closed
+ Reopened
- Duplicate
> Add what you still see, and the version.
? The team reports two bugs for the same problem. What happens to the second one?
+ Duplicate
- Deferred
- Closed
> It is linked to the first ticket.
? Where does the product owner test before release?
- Dev
+ Staging
- Production
> Staging looks like production, but customers are not there.
@@ hint
Read the two flows in the lesson "The team and the ticket flow".
@@ hint
Ask for each step: whose work is finished, and who needs the result?
@@ hint
Coding → review → QA (tester) → UAT (product owner) → release (DevOps).
@@ solution
Story: Backlog → Refined → Sprint → In development → Code review → QA → UAT → Release → Done. Bug: New → Triaged → Assigned → Fixed → Retest → Closed.

@@ lab agile-gherkin | agile | Write acceptance criteria | terminal | must | 20
@@ brief
The product owner wrote: *"Coupon SAVE10 gives 10% off from ₹500."*

Open `coupon.feature` in the editor. Write **two scenarios** with `Given`, `When` and `Then`:

1. The coupon works for a subtotal of **500**.
2. The coupon is refused for a subtotal of **499**.

Use the exact numbers.
@@ file coupon.feature
Feature: Coupon SAVE10

  Scenario: Coupon is accepted at the limit
    Given
    When
    Then
@@ hint
Given = the start situation. When = one action. Then = the result you can check.
@@ hint
`Given a cart with a subtotal of 500`. What does the customer do next?
@@ hint
For the second scenario copy the first one, use 499, and write in `Then` that the coupon is refused.
@@ solution
Each scenario has one action and one clear result. "Then the discount is 50" is better than "Then it works".
@@ solved coupon.feature
Feature: Coupon SAVE10

  Scenario: Coupon is accepted at the limit
    Given a cart with a subtotal of 500
    When I apply the coupon SAVE10
    Then the discount is 50

  Scenario: Coupon is refused below the limit
    Given a cart with a subtotal of 499
    When I apply the coupon SAVE10
    Then the coupon is refused and the discount is 0
@@ check
python3 - <<'PY'
import re,sys
t=open('coupon.feature').read()
parts=re.split(r'(?m)^\s*Scenario:',t)[1:]
if len(parts)<2: sys.exit("Write two scenarios. Each one starts with 'Scenario:'.")
for i,p in enumerate(parts,1):
    for w in ("Given","When","Then"):
        if not re.search(rf'(?m)^\s*{w}\s+\S+\s+\S+',p): sys.exit(f"Scenario {i}: the line '{w}' is missing or too short.")
high=[p for p in parts if re.search(r'\b500\b',p) and '499' not in p]
if not high: sys.exit("One scenario must use the subtotal 500.")
if not re.search(r'\b(50|450)\b|\b10 ?%|accept|appl|given|discount|works|valid|success|reduc|less|cheaper|used',high[0].split('Then',1)[1],re.I) or re.search(r"refus|reject|invalid|\b(no|without)( \w+)? (discount|reduction)|discount (is|of|=|:) *(₹|rs\.? ?)?0\b|(not|n't) (be )?(work|valid|accept|appl|given|used)",high[0].split('Then',1)[1],re.I): sys.exit("In the 500 scenario, say in 'Then' what the customer gets, for example the discount 50.")
low=[p for p in parts if '499' in p]
if not low: sys.exit("One scenario must use the subtotal 499.")
then=lambda p: p.split('Then',1)[1]
if any(re.search(r'discount (is|of|=|:) *(₹|rs\.? ?)?[1-9]',then(p),re.I) for p in low) or not re.search(r"refus|reject|declin|denie|deny|expired|fails|not |n't |\bno |error|invalid|discount (is|of) (₹)?0|(needs?|requires?|minimum( order| amount| subtotal)?( is| of)?|at least|only (from|for|above)) *(of )?(₹|rs\.? ?)?500|(stays?|still|remains?|is|pays?) *(at )?(₹|rs\.? ?)?499",then(low[0]),re.I): sys.exit("In the 499 scenario, say in 'Then' that the coupon is refused.")
PY

@@ lab agile-release | agile | Release or stop? | exercise | should | 15
@@ brief
It is Friday, 16:00. The release is planned for 17:00. Decide like a test lead.
@@ ask
? There is one open critical bug in the checkout. What do you recommend?
- Release, and fix it on Monday
+ Do not release. Tell the product owner the risk in clear words
- Close the bug
> You give the facts. The product owner decides with them.
? The release went live and orders fail. What is the first step?
+ Rollback
- Hotfix
- Meeting
> Customers first. The cause comes later.
? Why must the same build go from QA to production?
+ Because a new build was not tested
- Because it is faster to download
> Build once, deploy many times.
? A canary release means what?
- A release on Friday
+ A small part of the users gets the new version first
- A release without tests
> If errors go up, only a few people had the problem.
@@ hint
Who gets hurt by each choice?
@@ hint
The tester gives information about the risk. The tester does not hide it.
@@ hint
Rollback takes minutes. A hotfix takes hours.
@@ solution
After this lab open the **DevOps room** and solve one incident there. Roll back first, then find the cause, then make the hotfix.
