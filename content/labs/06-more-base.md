@@ lab manual-decision | manual | Coupon rules as a decision table | exercise | should | 20
@@ brief
REQ-09 in short: `SAVE10` gives 10% from a subtotal of ₹500. `FLAT100` takes ₹100 off from ₹1000. `OLD50` has expired. **Only one coupon** can be used for an order.

Make a decision table on paper first. The conditions are: coupon known? expired? subtotal high enough? another coupon already there?
@@ ask
? Four conditions with yes or no. How many combinations has the full table?
= 16
> 2 × 2 × 2 × 2 = 16.
? Why can you test fewer than 16?
+ If the coupon is unknown, the other answers do not matter
- Because the tester has no time
- Because decision tables always have 5 rows
> Rows with the same result can be joined. "Unknown" is one row and not eight.
? Subtotal ₹899, coupon SAVE10. The discount is 10%, rounded to whole rupees. What is the discount?
= 90 | ₹90 | Rs 90 | 90 rupees
> 10% of 899 is 89.9, rounded to 90.
? Subtotal ₹999, coupon FLAT100. What must happen?
- A discount of ₹100
+ The coupon is refused, because ₹1000 is needed
- A discount of ₹99
> 999 is just below the limit.
? SAVE10 is active. The customer enters FLAT100 too. What must happen?
- Both are used
- The better one is used
+ The second one is refused
> Only one coupon for each order.
? The requirement does not say one thing. Which question is the most important for the product owner?
- Which color has the coupon field?
+ What happens to the coupon if the customer removes products and the subtotal falls below the limit?
- Can the coupon have capital letters?
> A change of state after the rule was checked is a typical place for bugs.
@@ hint
Draw the table with conditions on top and the result (refused, 10%, ₹100) below.
@@ hint
Check each row: unknown → refused. Expired → refused. Then look at the limit.
@@ hint
The limits are 500 and 1000. 999 is not enough for FLAT100.
@@ solution
| Known | Expired | Limit reached | Other coupon | Result |
|---|---|---|---|---|
| No | - | - | - | Refused |
| Yes | Yes | - | - | Refused |
| Yes | No | No | - | Refused |
| Yes | No | Yes | Yes | Refused |
| Yes | No | Yes | No | Discount |

Five rows replace 16. The dash means "it doesn't matter". After that add boundary values: 499, 500, 999, 1000.

**Yaad rakho:** pehle saari conditions likho, phir jo rows ka result same hai unhe jodo.

@@ lab manual-report-review | manual | Repair a bad bug report | exercise | should | 20
@@ brief
A new colleague wrote this report:

> **Title:** Cart not working!!!
> **Description:** I put things in the cart and the price is wrong. Please fix urgently, this is very bad.
> **Severity:** Blocker
> **Attachment:** photo of the screen, made with a phone

You ask, and learn: with a subtotal of exactly ₹499 the shop charges ₹49 for delivery. REQ-08 says that delivery is free from ₹499. It happens every time, in Chrome and Firefox, version 1.4.0.
@@ ask
? Which title is best?
- Delivery bug
- URGENT: customers pay too much!!!
+ Cart: delivery costs ₹49 at a subtotal of exactly ₹499 (REQ-08)
> What, where, and when, so it is clear without opening the report.
? Which information is missing in the first report? (choose all)
+ Steps to repeat it
+ Expected result with the rule
+ Version and browser
- The opinion of the tester about the developer
> Without steps and version the developer can only guess.
? Which severity fits?
- Blocker, nothing can be tested any more
+ Major, a wrong amount, but the order still works
- Trivial, only a text mistake
> Customers pay too much, but the shop can be used.
? Which is the best "Expected result"?
- It should work correctly
+ Delivery is ₹0 ("Free"), because REQ-08 says free from ₹499
- The price should be lower
> It names an exact value and the rule.
? Which attachment helps the developer most?
- A phone photo of the monitor
+ A screenshot of the cart and the answer of GET /api/cart
- A video of 20 minutes
> The API answer shows that the mistake is in the calculation and not in the page.
? Before you send it, what else do you check? (choose all)
+ If somebody already reported it
+ If it also happens with ₹498 and ₹500
- If the developer is in a good mood
> Neighbour values show the exact limit, and duplicates cost time.
@@ hint
A good title answers: what, where, when?
@@ hint
Severity is about the damage. Can the customer still order?
@@ hint
"It should work" is never an expected result. Look for an exact value.
@@ solution
**Title:** Cart: delivery costs ₹49 at a subtotal of exactly ₹499 (REQ-08)
**Environment:** ShopLab 1.4.0, QA, Chrome and Firefox
**Steps:** 1. Open the Steel Bottle (₹499). 2. Click "Add to cart". 3. Open the cart.
**Expected:** Delivery "Free", total ₹499 (REQ-08: free from ₹499)
**Actual:** Delivery ₹49, total ₹548
**Note:** 5 of 5 times. At ₹500 it is right, so the comparison uses "more than" and not "from".

The last line saves the developer an hour.

**Yaad rakho:** Title = kya + kahan + kab. Expected = value + rule number.

@@ lab manual-pairs | manual | Pairwise: fewer tests, same power | exercise | good | 20
@@ brief
The checkout must be tested with:

- **Browser**: Chrome, Firefox, Safari
- **Language**: English, Hindi
- **Customer**: guest, member

Pairwise testing means: each **pair** of two values appears together at least once.
@@ ask
? How many tests are needed for all combinations?
= 12
> 3 × 2 × 2 = 12.
? What is the smallest number of tests that can cover every pair of browser and language?
= 6
> 3 × 2 = 6. The two biggest groups decide the minimum.
? These six tests exist: 1 Chrome-English-guest, 2 Chrome-Hindi-member, 3 Firefox-English-member, 4 Firefox-Hindi-guest, 5 Safari-English-guest, 6 Safari-Hindi-?. Which customer covers the missing pair of Safari?
- guest
+ member
> Safari and member did not appear together yet.
? Why does pairwise testing work well?
- Because the tool is expensive
+ Because most bugs come from one value or from two values together
- Because three values never cause a bug
> Bugs with three or more conditions exist, but they are less common.
? Members in Hindi pay with UPI in Safari: this caused a serious bug last year. What do you do?
- Trust the pairs
+ Add exactly this combination as an extra test
- Test all 12 again for every release
> Pairwise is a base. Known risks are added by hand.
@@ hint
For all combinations multiply the numbers.
@@ hint
For the pairs take the two parameters with the most values.
@@ hint
Write three lists: browser-language, browser-customer, language-customer. Tick each pair that appears.
@@ solution
With 3 parameters you save half. With 10 parameters of 4 values each, more than a million combinations become about 30 tests. Free tools such as PICT make the table for you.

**Yaad rakho:** har **pair** ek baar saath aana chahiye. Purane bug wali combination alag se jodo.

@@ lab manual-hunt-2 | manual | Second hunt: registration, cart, coupons | hunt | should | 45
@@ opts
{"bugs":["checkout-total","email-format","qty-negative","coupon-twice"],"find":3}
@@ brief
A new build arrived, and this time nobody tells you where to look exactly.

There are **4** planted bugs in registration, cart, coupons and checkout. Find **3** and report them. First write a small charter for yourself: *explore ... with ... to discover ...*

Use the techniques from the lessons: equivalence classes for the email, negative values for the quantity, the decision table for coupons, and compare the numbers of two pages.
@@ hint
REQ-01, REQ-07 and REQ-09. And is the amount the same on the cart page and on the checkout page?
@@ hint
Try emails such as `ravi@site`. Change the quantity in the cart to -1. Enter the same coupon two times (the subtotal must be ₹500 or more).
@@ hint
Log in, put a Notebook in the cart, write down the total, go to the checkout and compare.
@@ solution
Below are all four with steps. Comparing the same number in two places is called a **consistency check**. It finds bugs even when no requirement is written.

**Yaad rakho:** ek hi number do page par dekho: cart total = checkout total?

@@ lab agile-jql | agile | Search tickets like a professional | exercise | should | 15
@@ brief
In Jira you search with **JQL**. The project is `SHOP`. Choose the query that answers each question.
@@ ask
? All open bugs in the project SHOP
- project = SHOP type Bug open
+ project = SHOP AND issuetype = Bug AND resolution = Unresolved
- SELECT * FROM bugs WHERE open
> JQL joins conditions with AND. It is not SQL: no SELECT and no FROM.
? Critical or blocking bugs, newest first
+ issuetype = Bug AND priority in (Blocker, Critical) ORDER BY created DESC
- issuetype = Bug AND priority = Blocker AND priority = Critical
- priority Blocker, Critical SORT created
> One bug can't have two priorities at the same time, so the second query finds nothing.
? Everything that waits for my test
+ status = "Ready for Test" AND assignee = currentUser()
- status = Ready for Test AND assignee = me
- mytickets()
> Names with spaces need quotes. currentUser() is a function.
? Bugs created in the last seven days
- created = 7
+ issuetype = Bug AND created >= -7d
- issuetype = Bug AND created < -7d
> -7d means seven days ago. "Smaller than" would find the older ones.
? Why save the query as a filter and put it on a dashboard? (choose all)
+ The team sees the same numbers each day
+ You do not write it again
- Jira needs it to work
> A shared filter ends the discussion about which number is right.
@@ hint
Look for field, operator and value: `status = "Done"`.
@@ hint
Several values: `in (A, B)`. Dates in the past: `-7d`.
@@ hint
Names with spaces need quotes, and functions have brackets.
@@ solution
Five queries that a tester uses every day. Save them as filters: *My tests*, *Open bugs*, *Blockers*, *New this week*, *Reopened*.

**Yaad rakho:** field + operator + value, `AND` se jodo, space wale naam **quotes** mein.

@@ lab agile-triage | agile | Bug triage: which one first? | exercise | must | 20
@@ brief
It is Wednesday. The release is on Friday. The team can repair **two** bugs. You bring the list to the triage meeting:

| Bug | What happens | Who is affected |
|---|---|---|
| A | The order page shows orders of other customers | Everybody who changes the number in the address |
| B | The company name in the footer has a spelling mistake | Everybody sees it |
| C | The app crashes on Android 8 when you open the help | 0.2% of the users |
| D | Orders are saved two times after a double click | About 3% of the orders |
| E | Sorting by name ignores small letters | Few people use it |
@@ ask
? Which two bugs must be repaired before Friday? (choose all)
+ A
- B
- C
+ D
- E
> A shows private data, and D costs money and trust.
? Bug B: which pair is right?
- High severity, low priority
+ Low severity, high priority
- High severity, high priority
> No function is broken, but everybody sees it, and the repair takes one minute.
? Bug C: which pair is right?
+ High severity, low priority
- Low severity, high priority
- Low severity, low priority
> A crash is serious, but only very few people have it.
? Who makes the final decision about the order?
- The tester alone
- The loudest person
+ The product owner, with facts from testing and development
> You bring facts and a recommendation.
? Bug A can't be repaired until Friday. What do you recommend?
- Release and hope
+ Do not release, or switch the order page off until it is repaired
- Change the severity to minor
> Private data of other people is a reason to stop.
@@ hint
Ask for each bug: how big is the damage, and how many people have it?
@@ hint
Severity is the damage, and priority is the order of the repair.
@@ hint
Data protection and money come before cosmetics.
@@ solution
A good triage needs two minutes for each bug: damage, number of people, workaround, effort, decision. Write the decision and the reason in the ticket. In three weeks nobody remembers why C was moved.

**Yaad rakho:** Severity = nuksaan. Priority = pehle kaunsa. Private data leak = release rok do.

@@ lab agile-incident | agile | Production is down: the first hour | exercise | should | 20
@@ brief
Friday, 18:10. One hour after the release customers write: "I can't pay." The monitoring shows 40% errors at the checkout. You are the tester on duty.
@@ ask
? What do you do first?
- Look for the guilty developer
+ Check if you can repeat it, and tell the team in the incident channel
- Write a long bug report with all details
> Confirm and inform. Speed is more important than beauty.
? Which message is best?
- "Everything is broken!!!"
+ "18:12: checkout gives error 500 since about 17:05, 40% of orders. I can repeat it with UPI, card payment works. Release 2.8 was at 17:00. Next message at 18:30."
- "There might be a problem with something."
> Time, effect, how many, what works, possible reason, next update.
? What is usually the fastest way to help the customers?
- Find the perfect repair
+ Go back to the last version (rollback) or switch the feature off
- Wait until Monday
> First stop the damage, and then look for the reason.
? After the rollback, what do you do?
- Go home
+ Run the smoke test in production and watch the numbers
- Delete the logs
> A rollback is also a change. Check it.
? In the postmortem on Monday, which question is best?
- Who made the mistake?
+ Why did our process let it through, and what do we change?
- Can we forget it?
> Without blame people tell the truth, and you find the real reason.
? Which action belongs to the tester after the postmortem?
+ Add an automated test for UPI payment with the production settings
- Promise to be more careful
> "Be more careful" is not an action.
@@ hint
Order: confirm, inform, stop the damage, check, learn.
@@ hint
A good message has time, effect, numbers and the time of the next update.
@@ hint
Rollback first, reason later.
@@ solution
The order never changes: **confirm → inform → stop the damage → check → find the reason → learn**. Practise it once before you need it.

**Yaad rakho:** pehle **rollback**, phir reason. Postmortem mein "kisne kiya" nahi, "**process ne kyun nahi roka**".

@@ lab types-percentile | types | Calculate p95 yourself | code | should | 25
@@ opts
{"run":"python3 stats.py times.txt","noRunCheck":true,"entry":"stats.py"}
@@ brief
A load test wrote one response time (milliseconds) on each line of `times.txt`. Finish `stats.py`:

- `average(values)`: the average, rounded to a whole number
- `percentile(values, p)`: sort the values and take the one at position `ceil(p / 100 * n)` (counted from 1)
- `verdict(values)`: returns `"OK"` if p95 is **at most 500**, otherwise `"TOO SLOW"`

Run it and compare the average with p95. What do you notice?
@@ file stats.py
import math, sys

def average(values):
    return 0

def percentile(values, p):
    return 0

def verdict(values):
    return "OK"

if __name__ == "__main__":
    data = [int(line) for line in open(sys.argv[1]) if line.strip()]
    print("average", average(data), "| p50", percentile(data, 50), "| p95", percentile(data, 95), "|", verdict(data))
@@ setup
python3 -c "
import random
random.seed(4)
v=[random.randint(90,180) for _ in range(90)]+[random.randint(1800,2600) for _ in range(10)]
random.shuffle(v)
open('times.txt','w').write('\n'.join(map(str,v))+'\n')"
@@ hint
`round(sum(values) / len(values))` is the average.
@@ hint
`sorted(values)` makes a new sorted list. Position 1 is index 0.
@@ hint
`sorted(values)[math.ceil(p / 100 * len(values)) - 1]`
@@ solution
The average looks fine, but p95 shows that one customer in ten waits about two seconds. This is why performance goals are written with p95 or p99 and never only with the average.

**Yaad rakho:** average jhooth bolta hai. **p95** = 95 log isse tez, 5 log isse slow.
@@ solved stats.py
import math, sys

def average(values):
    return round(sum(values) / len(values))

def percentile(values, p):
    return sorted(values)[math.ceil(p / 100 * len(values)) - 1]

def verdict(values):
    return "OK" if percentile(values, 95) <= 500 else "TOO SLOW"

if __name__ == "__main__":
    data = [int(line) for line in open(sys.argv[1]) if line.strip()]
    print("average", average(data), "| p50", percentile(data, 50), "| p95", percentile(data, 95), "|", verdict(data))
@@ check
python3 - <<'PY'
import sys; sys.path.insert(0,'.')
from stats import *
def t(n,g,w):
    if g!=w: sys.exit(f"{n}\n  got:      {g!r}\n  expected: {w!r}")
v=list(range(1,101))[::-1]
t('average([100, 200, 301])',average([100,200,301]),200)
t('p50 of 1..100',percentile(v,50),50)
t('p95 of 1..100',percentile(v,95),95)
t('p95 of [7]',percentile([7],95),7)
t('p50 of [30, 10, 20]',percentile([30,10,20],50),20)
t('verdict with p95 = 500',verdict([500]*20),'OK')
t('verdict with p95 = 501',verdict([501]*20),'TOO SLOW')
t('verdict: 1 slow value in 100 is allowed',verdict([100]*99+[9000]),'OK')
PY

@@ lab linux-find | linux | Find files in a big project | terminal | should | 20
@@ brief
A test project has many files. Use `find` and `grep`:

1. Write the paths of all `.py` files that contain `time.sleep` in the file `sleeps.txt`, one path on each line.
2. Write only the **number** of all `.png` files (in all folders) in `count.txt`.
3. Delete all files that end with `.tmp`, in all folders. Nothing else.
@@ setup
mkdir -p tests/ui tests/api reports/old/deep utils
printf 'import time\ntime.sleep(5)\n' > tests/ui/test_cart.py; printf 'time.sleep(1)\n' > utils/helper.py
echo 'assert True' > tests/ui/test_login.py; echo 'assert 1' > tests/api/test_api.py; echo 'never use time.sleep' > notes.md
for i in 1 2 3 4 5; do touch reports/shot$i.png; done; touch reports/old/a.png "reports/old/deep/cart page.png"
touch a.tmp reports/b.tmp reports/old/deep/c.tmp tests/ui/d.tmp template.txt
@@ hint
`grep -rl text folder` prints only the names of files that contain the text. `--include='*.py'` takes only Python files.
@@ hint
`find . -name '*.png' | wc -l` counts.
@@ hint
First look: `find . -name '*.tmp'`. Then the same line with `-delete` at the end.
@@ solution
Always run `find` without `-delete` first and read the list. There is no recycle bin.

**Common mistake:** `find -delete -name '*.tmp'`. The order counts, and this line deletes **everything**.

**Yaad rakho:** pehle `find` se **dekho**, phir `-delete`. `-delete` hamesha **aakhir** mein.
@@ solve
grep -rl --include='*.py' 'time\.sleep' . > sleeps.txt
find . -name '*.png' | wc -l > count.txt
find . -name '*.tmp'
find . -name '*.tmp' -delete
cat sleeps.txt count.txt
@@ check
[ -f sleeps.txt ] || { echo "sleeps.txt is missing."; exit 1; }
[ "$(sed 's#^\./##' sleeps.txt | grep -v '^ *$' | sort | tr '\n' ' ')" = "tests/ui/test_cart.py utils/helper.py " ] || { echo "sleeps.txt is not right. Only .py files that contain time.sleep. You wrote:"; cat sleeps.txt; exit 1; }
[ "$(tr -d ' \n' < count.txt 2>/dev/null)" = 7 ] || { echo "count.txt must have only the number of .png files in all folders."; exit 1; }
[ -z "$(find . -name '*.tmp')" ] || { echo "Some .tmp files are still there:"; find . -name '*.tmp'; exit 1; }
for f in template.txt notes.md tests/ui/test_login.py reports/old/deep/"cart page.png"; do [ -e "$f" ] || { echo "You deleted too much: $f"; exit 1; }; done

@@ lab linux-csv | linux | Read a test report with awk | terminal | should | 25
@@ brief
The file `results.csv` has the results of a night run. The columns are `test,status,seconds`.

Write the answers in `answer.txt`, one on each line:
1. How many tests have the status `failed`?
2. What is the name of the **slowest** test?
3. How many seconds did all tests need **together**? (a whole number)
@@ file answer.txt

@@ setup
python3 - <<'PY'
import random
random.seed(8)
L=["test,status,seconds"]
for i in range(240):
    L.append(f"test_{random.choice(['cart','login','search','order','coupon'])}_{i:03d},{random.choices(['passed','failed','skipped'],[85,10,5])[0]},{random.randint(1,40)}")
L[137]="test_failed_payment_137,passed,97"
open('results.csv','w').write("\n".join(L)+"\n")
PY
@@ hint
Be careful: one test has the word "failed" in its **name**. Look only at column 2.
@@ hint
`awk -F, '$2 == "failed"' results.csv | wc -l`. The option `-F,` says that a comma separates the columns.
@@ hint
Slowest: `tail -n +2 results.csv | sort -t, -k3 -rn | head -1`. Sum: `awk -F, 'NR > 1 { s += $3 } END { print s }' results.csv`
@@ solution
`grep -c failed` counts one too many, because it finds the word in a name. With `awk` you compare one exact column. `NR > 1` leaves out the headline.

**Yaad rakho:** `awk -F,` = comma se columns. `$2` = doosra column. `sort -t, -k3 -rn` = teesre column se, bada pehle.
@@ solve
awk -F, '$2 == "failed"' results.csv | wc -l > answer.txt
tail -n +2 results.csv | sort -t, -k3 -rn | head -1 | cut -d, -f1 >> answer.txt
awk -F, 'NR > 1 { s += $3 } END { print s }' results.csv >> answer.txt
cat answer.txt
@@ check
l() { grep -v '^ *$' answer.txt | sed -n "$1p"; }
[ "$(grep -vc '^ *$' answer.txt)" = 3 ] || { echo "Write exactly three lines in answer.txt, one for each answer."; exit 1; }
l 1 | grep -qw "$(awk -F, '$2=="failed"{n++} END{print n}' results.csv)" || { echo "Answer 1 is not right. Count only the column status."; exit 1; }
l 2 | grep -qw test_failed_payment_137 || { echo "Answer 2 is not right. Sort by the third column, as numbers."; exit 1; }
l 3 | grep -qw "$(awk -F, 'NR>1{s+=$3} END{print s}' results.csv)" || { echo "Answer 3 is not right. Add all values of the third column."; exit 1; }

@@ lab linux-health | linux | Wait until the server is ready | code | should | 30
@@ opts
{"run":"python3 -m http.server 8099 > /dev/null 2>&1 & p=$!; bash wait.sh http://localhost:8099/ 5; c=$?; kill $p; exit $c","noRunCheck":true,"entry":"wait.sh","timeout":60000}
@@ brief
In a pipeline the tests often start before the application is ready. Write `wait.sh URL SECONDS`:

- It asks the URL once every second.
- If the status is **200**: print `ready` and end with exit code **0**, at once.
- If it is still not ready after SECONDS tries: print `not ready` and end with exit code **1**.
- A status such as 500 means: not ready yet.
@@ file wait.sh
#!/bin/bash
url="$1"
seconds="$2"
echo "ready"
@@ hint
Get only the status: `code=$(curl -s -o /dev/null -m 2 -w '%{http_code}' "$url")`
@@ hint
Repeat: `for i in $(seq "$seconds"); do ... sleep 1; done`
@@ hint
Inside the loop: `if [ "$code" = 200 ]; then echo "ready"; exit 0; fi`. After the loop: `echo "not ready"; exit 1`.
@@ solution
This small script replaces `sleep 60` in a pipeline. It continues as soon as the server answers, and it fails with a clear message if it never does.

`curl` without `-f` also returns 0 for a 500. That is why you look at the status code.

**Yaad rakho:** andha `sleep 60` nahi, **baar baar poochho** aur limit rakho.
@@ solved wait.sh
#!/bin/bash
url="$1"
seconds="$2"
for i in $(seq "$seconds"); do
  code=$(curl -s -o /dev/null -m 2 -w '%{http_code}' "$url")
  if [ "$code" = 200 ]; then
    echo "ready"
    exit 0
  fi
  sleep 1
done
echo "not ready"
exit 1
@@ check
d=$(mktemp -d); cat > $d/s.py <<'PY'
import sys, time
from http.server import *
start=time.time(); good=float(sys.argv[2])
class H(BaseHTTPRequestHandler):
    def do_GET(s): s.send_response(200 if time.time()-start>good else 500); s.end_headers()
    do_HEAD=do_GET
    def log_message(s,*a): pass
HTTPServer(('127.0.0.1',int(sys.argv[1])),H).serve_forever()
PY
python3 $d/s.py 8097 3 & a=$!; python3 $d/s.py 8098 999 & b=$!; sleep 1
end() { echo "$1"; kill $a $b 2>/dev/null; rm -rf $d; exit 1; }
t=$(date +%s); o=$(timeout 20 bash wait.sh http://127.0.0.1:8097/ 10) || end "A server that is ready after 3 seconds: your script must end with exit code 0."
[ "$o" = ready ] || end "It must print only: ready. It printed: $o"
[ $(($(date +%s)-t)) -le 7 ] || end "Your script waits too long. Stop as soon as the status is 200."
o=$(timeout 20 bash wait.sh http://127.0.0.1:8098/ 2); c=$?; [ $c = 1 ] || end "A server that always answers 500 is not ready. The exit code must be 1, but it was $c."
echo "$o" | grep -q "not ready" || end "It must print: not ready"
timeout 20 bash wait.sh http://127.0.0.1:8096/ 2 > /dev/null && end "Nothing runs on this address, but your script says ready."
kill $a $b; rm -rf $d; exit 0

@@ lab git-undo | git | Three ways to undo | terminal | should | 25
@@ brief
Three things went wrong in this repository. Repair them:

1. `config.py` was changed by accident and is **not** committed. Throw the change away.
2. `secret.txt` is already **staged** (added). Take it out of the next commit, but **keep** the file on the disk.
3. The commit **"Remove the total check"** is bad and already shared with the team. Undo it with a **new** commit. Don't change the history.

`git status` and `git log --oneline` show you where you are.
@@ setup
git init -q -b main
printf 'TIMEOUT = 10\n' > config.py; printf 'def test_total():\n    assert 120 + 49 == 169\n' > test_cart.py; git add .; git commit -qm "Add cart test"
printf 'def test_total():\n    pass\n' > test_cart.py; git commit -qam "Remove the total check"
echo "notes" > README.md; git add .; git commit -qm "Add a readme"
printf 'TIMEOUT = 9999\n' > config.py; echo "token-123" > secret.txt; git add secret.txt
git rev-parse HEAD > .git/lab-start
@@ hint
`git restore FILE` throws away a change that is not staged. `git restore --staged FILE` takes a file out of the staging area.
@@ hint
For a shared commit use `git revert HASH`. You find the hash with `git log --oneline`.
@@ hint
`git revert --no-edit HEAD~1` undoes the commit before the last one.
@@ solution
| Situation | Command |
|---|---|
| Change not staged | `git restore file` |
| Staged by mistake | `git restore --staged file` |
| Committed and shared | `git revert hash` |
| Committed, only on your computer | `git commit --amend` or `git reset --soft HEAD~1` |

**Yaad rakho:** share ho chuka commit = **revert** (naya commit). `reset` sirf apne local ke liye.
@@ solve
git restore config.py
git restore --staged secret.txt
git revert --no-edit HEAD~1
git log --oneline
@@ check
s=$(cat .git/lab-start)
git merge-base --is-ancestor "$s" HEAD || { echo "The old history was changed. Use git revert, which makes a new commit. (Reset lab brings it back.)"; exit 1; }
grep -qx 'TIMEOUT = 10' config.py || { echo "config.py still has the wrong value."; exit 1; }
[ -f secret.txt ] || { echo "secret.txt must stay on the disk."; exit 1; }
[ -z "$(git ls-files secret.txt)" ] || { echo "secret.txt is still staged or was committed."; exit 1; }
git log --all --name-only --format= | grep -qx secret.txt && { echo "secret.txt is in the history."; exit 1; }
git show HEAD:test_cart.py | grep -q '169' || { echo "The total check is not back in the last commit."; exit 1; }
git show HEAD:README.md > /dev/null 2>&1 || { echo "The readme must stay."; exit 1; }

@@ lab git-stash | git | Urgent bug in the middle of your work | terminal | should | 25
@@ brief
You are writing a test on the branch `test/coupon`. The work is half finished and not committed. Then your lead calls: the timeout on `main` is wrong, please repair it now.

1. Put your unfinished work aside with `git stash`.
2. Go to `main`, make a branch `fix/timeout`, change `TIMEOUT = 1` to `TIMEOUT = 10` in `config.py`, and commit it.
3. Go back to `test/coupon` and get your unfinished work back. Don't commit it.
@@ setup
git init -q -b main; printf 'TIMEOUT = 1\n' > config.py; echo 'def test_cart(): pass' > test_cart.py; git add .; git commit -qm "Add cart test"
git switch -qc test/coupon; printf 'def test_cart(): pass\ndef test_coupon():\n    # half finished\n' > test_cart.py
@@ hint
`git stash` saves the changes and cleans the folder. `git stash list` shows them.
@@ hint
`git switch main`, then `git switch -c fix/timeout`. Change the file, and commit with `git commit -am "Use a longer timeout"`.
@@ hint
`git switch test/coupon`, then `git stash pop`.
@@ solution
`git stash pop` brings the work back and removes it from the list. New files that Git doesn't know yet are saved only with `git stash -u`.

**Yaad rakho:** `stash` = adhoora kaam **drawer** mein rakho, `pop` = wapas nikaalo. Nayi files ke liye `-u`.
@@ solve
git stash
git switch main
git switch -c fix/timeout
printf 'TIMEOUT = 10\n' > config.py
git commit -am "Use a longer timeout"
git switch test/coupon
git stash pop
git status
@@ check
git show fix/timeout:config.py 2>/dev/null | grep -qx 'TIMEOUT = 10' || { echo "The branch fix/timeout must have a commit with TIMEOUT = 10."; exit 1; }
git show fix/timeout:test_cart.py | grep -q 'half finished' && { echo "Your unfinished work is in the branch fix/timeout. Stash it first."; exit 1; }
[ "$(git rev-parse fix/timeout^)" = "$(git rev-parse main)" ] || { echo "fix/timeout must start from main and have one commit."; exit 1; }
[ "$(git branch --show-current)" = test/coupon ] || { echo "Go back to the branch test/coupon."; exit 1; }
grep -q 'half finished' test_cart.py || { echo "Your unfinished work is not back. Try git stash pop."; exit 1; }
git show test/coupon:test_cart.py | grep -q 'half finished' && { echo "Do not commit the unfinished work."; exit 1; }
[ -z "$(git stash list)" ] || { echo "The stash is not empty. Use pop and not apply, or drop it."; exit 1; }

@@ lab git-bisect | git | Which commit broke it? | terminal | should | 25
@@ brief
The cart total was right 40 commits ago. Today it is wrong. `./check.sh` ends with 0 when all is well, and with 1 when the total is wrong. The tag `good` marks an old commit that works.

1. Find the first bad commit with `git bisect`.
2. Write the **message** of this commit in `answer.txt`.
3. End the search with `git bisect reset`, so you are on `main` again.

40 commits by hand need up to 40 checks. How many does bisect need?
@@ file answer.txt

@@ setup
git init -q -b main; printf 'answer.txt\n' > .gitignore
printf '#!/bin/bash\npython3 -c "from cart import total; import sys; sys.exit(total([120, 378]) != 498)"\n' > check.sh; chmod +x check.sh
printf 'def total(prices):\n    return sum(prices)\n' > cart.py; git add .; git commit -qm "Start of the cart"; git tag good
for i in $(seq 1 40); do echo "# step $i" >> cart.py
 if [ $i = 23 ]; then sed -i 's/return sum(prices)/return sum(prices[1:])/' cart.py; git commit -qam "Refactor the sum for speed ($i)"; else git commit -qam "Improve text $i"; fi; done; rm -rf __pycache__
printf '__pycache__/\n' >> .git/info/exclude
@@ hint
Start: `git bisect start`, then `git bisect bad` (now) and `git bisect good good` (the tag).
@@ hint
Git jumps to the middle. Run `./check.sh; echo $?` and answer `git bisect good` or `git bisect bad`. Or let Git do it: `git bisect run ./check.sh`.
@@ hint
Git says "... is the first bad commit" and shows the message. Write it in `answer.txt`, then `git bisect reset`.
@@ solution
Bisect halves the list each time: 40 → 20 → 10 → 5 → 3 → 1, so about **6 checks** and not 40. With 1000 commits it needs only 10. With an automatic test the whole search takes one line.

**Yaad rakho:** bisect = **beech se kaato**. 1000 commits = sirf 10 check.
@@ solve
git bisect start
git bisect bad
git bisect good good
git bisect run ./check.sh
git log -1 --format=%s refs/bisect/bad > answer.txt
git bisect reset
cat answer.txt
@@ check
[ -e .git/BISECT_START ] && { echo "The search is still running. End it with git bisect reset."; exit 1; }
[ "$(git branch --show-current)" = main ] || { echo "You must be on main again."; exit 1; }
grep -qi "Refactor the sum" answer.txt || { echo "answer.txt does not have the message of the first bad commit."; exit 1; }
[ "$(git rev-list --count main)" = 41 ] || { echo "Do not change the history of main."; exit 1; }

@@ lab git-cherry | git | Take one commit to the release | terminal | good | 20
@@ brief
Customers use the branch `release/1.4`. On `main` there are three new commits. Only **one** is needed by the customers today: **"Fix free delivery from 499"**.

1. Bring only this commit to `release/1.4` with `git cherry-pick`.
2. Put the tag `v1.4.1` on the new commit.

The other two commits must **not** get into the release.
@@ setup
git init -q -b main; printf 'def delivery(x):\n    return 0 if x > 499 else 49\n' > shop.py; git add .; git commit -qm "Version 1.4"; git branch release/1.4; git tag v1.4.0
echo 'new checkout' > checkout.txt; git add .; git commit -qm "Start the new checkout"
sed -i 's/x > 499/x >= 499/' shop.py; git commit -qam "Fix free delivery from 499"
echo 'new colors' > colors.txt; git add .; git commit -qm "Try new colors"
@@ hint
`git log --oneline main` shows the hash of the commit.
@@ hint
First go to the target: `git switch release/1.4`. Then `git cherry-pick HASH`.
@@ hint
`git tag v1.4.1` puts the tag on the commit where you are now.
@@ solution
This is a **hotfix**. The copied commit gets a new hash, because it has another parent. After a cherry-pick always run the tests on the release branch: the code around the repair is different there.

**Yaad rakho:** cherry-pick = poori branch nahi, **sirf ek commit** utha ke lao. Pehle target branch par jao.
@@ solve
h=$(git log main --format='%h %s' | grep 'Fix free delivery' | cut -d' ' -f1)
git switch release/1.4
git cherry-pick $h
git tag v1.4.1
git log --oneline
@@ check
git show release/1.4:shop.py | grep -q '>= 499' || { echo "The repair is not in release/1.4."; exit 1; }
for f in checkout.txt colors.txt; do git cat-file -e release/1.4:$f 2>/dev/null && { echo "$f must not be in the release."; exit 1; }; done
[ "$(git rev-list --count v1.4.0..release/1.4)" = 1 ] || { echo "The release must have exactly one new commit."; exit 1; }
[ "$(git rev-parse 'v1.4.1^{commit}' 2>/dev/null)" = "$(git rev-parse release/1.4)" ] || { echo "Put the tag v1.4.1 on the new commit of release/1.4."; exit 1; }

@@ lab sql-group | sql | Numbers for the report: GROUP BY | code | should | 30
@@ opts
{"run":"for f in q1 q2 q3; do echo \"-- $f\"; sqlite3 -header -column shop.db < $f.sql; done","noRunCheck":true,"entry":"q1.sql"}
@@ brief
Table: `orders(id, city, status, total)`. The status is `paid`, `cancelled` or `open`.

- `q1.sql`: **city** and **number of orders** for each city, the biggest number first
- `q2.sql`: **city** and **sum of total**, only for `paid` orders, sorted by city
- `q3.sql`: only the **cities** with more than **2** paid orders, sorted by city
@@ file q1.sql
SELECT city FROM orders;
@@ file q2.sql
SELECT city, SUM(total) FROM orders GROUP BY city ORDER BY city;
@@ file q3.sql
SELECT city FROM orders;
@@ setup
sqlite3 shop.db "CREATE TABLE orders(id INTEGER PRIMARY KEY, city TEXT, status TEXT, total INT); INSERT INTO orders(city,status,total) VALUES('Pune','paid',499),('Pune','paid',120),('Pune','paid',899),('Pune','cancelled',5000),('Delhi','paid',650),('Delhi','paid',199),('Delhi','open',249),('Mumbai','cancelled',799),('Mumbai','paid',1299);"
@@ hint
`SELECT city, COUNT(*) FROM orders GROUP BY city` gives one row for each city.
@@ hint
`WHERE` chooses rows **before** they are grouped, and `HAVING` chooses groups **after** it.
@@ hint
q3: `WHERE status = 'paid' GROUP BY city HAVING COUNT(*) > 2`
@@ solution
The order in which the database works: `FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY`. So `COUNT(*)` can't be used in `WHERE`, because the groups don't exist yet.

**Yaad rakho:** WHERE = rows par, **pehle**. HAVING = groups par, **baad mein**.
@@ solved q1.sql
SELECT city, COUNT(*) FROM orders GROUP BY city ORDER BY COUNT(*) DESC;
@@ solved q2.sql
SELECT city, SUM(total) FROM orders WHERE status = 'paid' GROUP BY city ORDER BY city;
@@ solved q3.sql
SELECT city FROM orders WHERE status = 'paid' GROUP BY city HAVING COUNT(*) > 2 ORDER BY city;
@@ check
r() { sqlite3 $1 < $2 2>&1 | tr '\n' ' '; }
t() { [ "$(r $1 $2)" = "$3" ] || { echo "$2 returns: $(r $1 $2)"; echo "Expected: $3"; exit 1; }; }
t shop.db q1.sql "Pune|4 Delhi|3 Mumbai|2 "; t shop.db q2.sql "Delhi|849 Mumbai|1299 Pune|1518 "; t shop.db q3.sql "Pune "
d=$(mktemp -u); sqlite3 $d "CREATE TABLE orders(id INTEGER PRIMARY KEY, city TEXT, status TEXT, total INT); INSERT INTO orders(city,status,total) VALUES('Goa','paid',10),('Goa','paid',10),('Goa','paid',5),('Agra','open',7);"
[ "$(r $d q1.sql)$(r $d q2.sql)$(r $d q3.sql)" = "Goa|3 Agra|1 Goa|25 Goa " ] || { echo "Your queries work only for this data. Do not write the results into the query."; exit 1; }

@@ lab sql-window | sql | Ranks and the last order | code | good | 30
@@ opts
{"run":"for f in q1 q2; do echo \"-- $f\"; sqlite3 -header -column shop.db < $f.sql; done","noRunCheck":true,"entry":"q1.sql"}
@@ brief
Table: `orders(id, customer, day, total)`.

- `q1.sql`: for **each customer** the **newest** order: `customer, day, total`, sorted by customer
- `q2.sql`: the **two** most expensive orders of each customer: `customer, total`, sorted by customer, then by the highest total

This is a popular question for people with some experience. Use a window function: `ROW_NUMBER() OVER (PARTITION BY ... ORDER BY ...)`.
@@ file q1.sql
SELECT customer, day, total FROM orders;
@@ file q2.sql
SELECT customer, total FROM orders;
@@ setup
sqlite3 shop.db "CREATE TABLE orders(id INTEGER PRIMARY KEY, customer TEXT, day TEXT, total INT); INSERT INTO orders(customer,day,total) VALUES('Ravi','2026-01-05',499),('Ravi','2026-03-01',120),('Ravi','2026-02-10',899),('Meera','2026-02-02',2499),('Meera','2026-01-20',650),('Asha','2026-03-03',199);"
@@ hint
`ROW_NUMBER() OVER (PARTITION BY customer ORDER BY day DESC) AS n` gives number 1 to the newest order of each customer.
@@ hint
You can't use `n` in the `WHERE` of the same query. Put it in a subquery: `SELECT ... FROM (SELECT ..., ROW_NUMBER() ... AS n FROM orders) WHERE n = 1`
@@ hint
q2: the same with `ORDER BY total DESC` and `n <= 2`, and at the end `ORDER BY customer, total DESC`.
@@ solution
`GROUP BY` makes one row out of many. A window function keeps all rows and adds a number to each. `RANK()` gives the same number to equal values, and `ROW_NUMBER()` never does.

**Yaad rakho:** PARTITION BY = har customer ki **alag line**, ORDER BY = line ka **order**, n = 1 = **sabse pehla**.
@@ solved q1.sql
SELECT customer, day, total FROM (
  SELECT *, ROW_NUMBER() OVER (PARTITION BY customer ORDER BY day DESC) AS n FROM orders
) WHERE n = 1 ORDER BY customer;
@@ solved q2.sql
SELECT customer, total FROM (
  SELECT *, ROW_NUMBER() OVER (PARTITION BY customer ORDER BY total DESC) AS n FROM orders
) WHERE n <= 2 ORDER BY customer, total DESC;
@@ check
r() { sqlite3 $1 < $2 2>&1 | tr '\n' ' '; }
t() { [ "$(r $1 $2)" = "$3" ] || { echo "$2 returns: $(r $1 $2)"; echo "Expected: $3"; exit 1; }; }
t shop.db q1.sql "Asha|2026-03-03|199 Meera|2026-02-02|2499 Ravi|2026-03-01|120 "; t shop.db q2.sql "Asha|199 Meera|2499 Meera|650 Ravi|899 Ravi|499 "
d=$(mktemp -u); sqlite3 $d "CREATE TABLE orders(id INTEGER PRIMARY KEY, customer TEXT, day TEXT, total INT); INSERT INTO orders(customer,day,total) VALUES('B','2026-01-01',5),('B','2026-01-02',9),('B','2026-01-03',1),('A','2025-01-01',3);"
[ "$(r $d q1.sql)$(r $d q2.sql)" = "A|2025-01-01|3 B|2026-01-03|1 A|3 B|9 B|5 " ] || { echo "Your queries work only for this data."; exit 1; }

@@ lab sql-audit | sql | Check the data after a migration | code | should | 35
@@ opts
{"run":"for f in missing different broken; do echo \"-- $f\"; sqlite3 -header -column shop.db < $f.sql; done","noRunCheck":true,"entry":"missing.sql"}
@@ brief
The customers were copied from the table `old_users` to `new_users`. Both have `id, name, email, city`. Your job: prove that nothing was lost or changed. Each query must return the bad **id** values, sorted.

- `missing.sql`: users that are in the old table, but not in the new one
- `different.sql`: users that are in both, but the **email** or the **city** is different. Careful: the city can be NULL
- `broken.sql`: users in the new table with an empty or missing email, or without `@`
@@ file missing.sql
SELECT id FROM old_users;
@@ file different.sql
SELECT o.id FROM old_users o JOIN new_users n ON n.id = o.id WHERE o.city <> n.city;
@@ file broken.sql
SELECT id FROM new_users;
@@ setup
sqlite3 shop.db "CREATE TABLE old_users(id INT,name TEXT,email TEXT,city TEXT);CREATE TABLE new_users(id INT,name TEXT,email TEXT,city TEXT);INSERT INTO old_users VALUES(1,'Ravi','ravi@x.test','Delhi'),(2,'Meera','meera@x.test','Pune'),(3,'Asha','asha@x.test',NULL),(4,'John','john@x.test','Mumbai'),(5,'Zoya','zoya@x.test','Pune'),(6,'Om','om@x.test',NULL),(7,'Lila','lila@x.test','Goa');INSERT INTO new_users VALUES(1,'Ravi','ravi@x.test','Delhi'),(2,'Meera','meera@x.test',NULL),(3,'Asha','asha@x.test',NULL),(5,'Zoya','zoya.x.test','Pune'),(6,'Om','om@x.test','Agra'),(7,'Lila','','Goa');"
@@ hint
Missing rows: `LEFT JOIN new_users ... WHERE n.id IS NULL`, or `id NOT IN (SELECT id FROM new_users)`.
@@ hint
`'Pune' <> NULL` is not true but unknown, so the row disappears from your result. In SQLite use `IS NOT`: `o.city IS NOT n.city`.
@@ hint
`WHERE email IS NULL OR email NOT LIKE '%@%'`. An empty text has no @, so it is found too.
@@ solution
NULL is the trap in each data check. Standard SQL has `IS DISTINCT FROM`, SQLite has `IS NOT`, MySQL has `<=>`. If you don't know it, write `COALESCE(o.city, '') <> COALESCE(n.city, '')`.

In a real project you also compare the number of rows and sums, for example `SUM(total)` of both tables.

**Yaad rakho:** migration check = **count + missing + different + broken**. NULL ke saath `<>` kaam **nahi** karta.
@@ solved missing.sql
SELECT o.id FROM old_users o LEFT JOIN new_users n ON n.id = o.id WHERE n.id IS NULL ORDER BY o.id;
@@ solved different.sql
SELECT o.id FROM old_users o JOIN new_users n ON n.id = o.id
WHERE o.email IS NOT n.email OR o.city IS NOT n.city ORDER BY o.id;
@@ solved broken.sql
SELECT id FROM new_users WHERE email IS NULL OR email NOT LIKE '%@%' ORDER BY id;
@@ check
r() { sqlite3 $1 < $2 2>&1 | tr '\n' ' '; }
t() { [ "$(r $1 $2)" = "$3" ] || { echo "$2 returns: $(r $1 $2)"; echo "$4"; exit 1; }; }
t shop.db missing.sql "4 " "One user was lost."; t shop.db different.sql "2 5 6 7 " "Four users are different. Did you think of NULL on both sides?"; t shop.db broken.sql "5 7 " "Two emails can't be right."
d=$(mktemp -u); sqlite3 $d "CREATE TABLE old_users(id INT,name TEXT,email TEXT,city TEXT);CREATE TABLE new_users(id INT,name TEXT,email TEXT,city TEXT);INSERT INTO old_users VALUES(1,'A','a@x','P'),(2,'B','b@x',NULL),(3,'C','c@x','Q');INSERT INTO new_users VALUES(2,'B',NULL,NULL),(3,'C','c@x','R');"
[ "$(r $d missing.sql)$(r $d different.sql)$(r $d broken.sql)" = "1 2 3 2 " ] || { echo "Your queries work only for this data."; exit 1; }

@@ lab api-hunt | api | Find three bugs in the API | hunt | should | 40
@@ opts
{"bugs":["status-404","email-duplicate","order-500","logout-token"],"find":3}
@@ brief
The page looks fine, but the API has **4** planted bugs. Find **3** and report them.

Work without the page: use the API page of the lab or `curl`. Send strange requests: a product that doesn't exist, the same email twice, an address with 250 letters, an old token after the logout.
@@ hint
Look at the **status code** first and at the body second. REQ-01, REQ-06, REQ-10 and REQ-13 help you.
@@ hint
`GET /api/products/9999` must be 404. Register with the same email two times. The second one must be 409.
@@ hint
Log in, save the token, log out, and then call `GET /api/profile` with the old token. For the order use an address with more than 200 letters.
@@ solution
Below are all four. None of them can be seen easily on the page. A status 200 with empty data, or a token that lives after the logout, is found only at the API level.

**Yaad rakho:** pehle **status code**, phir body. Logout ke baad **purana token** zaroor try karo.

@@ lab api-session | api | Login, token, logout | code | should | 30
@@ opts
{"run":"pytest -q","mutants":["logout-token"],"entry":"test_session.py"}
@@ brief
A token is like a key. After the logout the key must not open the door any more.

Write the tests in `test_session.py`:
1. Without a token `GET /api/profile` gives **401**.
2. With a token it gives **200** and the name `Ravi`.
3. After `POST /api/logout` the **same** token gives **401**.
@@ file test_session.py
import os, requests

SHOP = os.environ["SHOP_URL"]

def login():
    r = requests.post(f"{SHOP}/api/login", json={"email": "ravi@shoplab.test", "password": "Test@123"})
    assert r.status_code == 200
    return {"Authorization": "Bearer " + r.json()["token"]}

def test_profile_needs_a_login():
    assert False, "write this test"
@@ hint
`requests.get(f"{SHOP}/api/profile")` without headers is the first test.
@@ hint
`headers = login()`, then `requests.get(..., headers=headers).json()["name"]`
@@ hint
In the third test first check 200 with the token, then log out with `requests.post(f"{SHOP}/api/logout", headers=headers)`, and then check 401.
@@ solution
The third test first proves that the token worked. Without this step a server that refuses everybody would also pass.

**Yaad rakho:** 401 = **login nahi**. 403 = login hai, par **ijazat nahi**. Logout ke baad purana token = 401.
@@ solved test_session.py
import os, requests

SHOP = os.environ["SHOP_URL"]

def login():
    r = requests.post(f"{SHOP}/api/login", json={"email": "ravi@shoplab.test", "password": "Test@123"})
    assert r.status_code == 200
    return {"Authorization": "Bearer " + r.json()["token"]}

def profile(headers=None):
    return requests.get(f"{SHOP}/api/profile", headers=headers)

def test_profile_needs_a_login():
    assert profile().status_code == 401

def test_profile_with_token():
    r = profile(login())
    assert r.status_code == 200
    assert r.json()["name"] == "Ravi"

def test_token_is_dead_after_logout():
    headers = login()
    assert profile(headers).status_code == 200
    assert requests.post(f"{SHOP}/api/logout", headers=headers).status_code == 200
    assert profile(headers).status_code == 401

@@ lab api-schema | api | Check the shape of an answer | code | should | 30
@@ opts
{"run":"pytest -q test_example.py","noRunCheck":true,"entry":"schema.py"}
@@ brief
An app crashes when the API suddenly sends `"499"` and not `499`. So check the **shape** of the answer.

Write `problems(product)` in `schema.py`. It returns a **list of texts**, one for each problem, and an empty list when all is well. The rules:

- `id`: whole number, above 0
- `name`: text, not empty
- `price`: whole number, **not** below 0
- `stock`: whole number, not below 0
- each problem text must contain the name of the field
- `True` is not a number!
@@ file schema.py
def problems(product):
    return []
@@ file test_example.py
import os, requests
from schema import problems

def test_good_products_have_no_problems():
    for p in requests.get(os.environ["SHOP_URL"] + "/api/products?limit=50").json()["items"]:
        assert problems(p) == []

def test_price_as_text_is_found():
    assert problems({"id": 1, "name": "Mug", "price": "499", "stock": 3}) != []
@@ hint
`product.get("price")` gives `None` when the field is missing, and not an error.
@@ hint
In Python `isinstance(True, int)` is true! So use `type(value) is int`.
@@ hint
A small loop: `for field, lowest in (("id", 1), ("price", 0), ("stock", 0)):`
@@ solution
In real projects the library `jsonschema` or a tool such as Pydantic does this from a description of the fields. Now you know what it does inside.

**Yaad rakho:** status 200 kaafi nahi. **Type + required + limit** bhi check karo. Python mein `True` bhi int hai!
@@ solved schema.py
def problems(product):
    found = []
    for field, lowest in (("id", 1), ("price", 0), ("stock", 0)):
        value = product.get(field)
        if type(value) is not int:
            found.append(f"{field} is not a whole number: {value!r}")
        elif value < lowest:
            found.append(f"{field} is too small: {value}")
    name = product.get("name")
    if not isinstance(name, str) or not name.strip():
        found.append(f"name is empty or not a text: {name!r}")
    return found
@@ check
python3 - <<'PY'
import sys; sys.path.insert(0,'.')
from schema import problems
good={"id":1,"name":"Mug","price":199,"stock":0}
def t(change,fields,text):
    p={k:v for k,v in {**good,**change}.items() if v!='-'}
    try: r=problems(p)
    except Exception as e: sys.exit(f"{text}: your function stopped with {e!r}")
    if not isinstance(r,list): sys.exit("problems() must return a list")
    if len(r)!=len(fields) or not all(any(f in x for x in r) for f in fields): sys.exit(f"{text}\n  product: {p}\n  got:     {r}\n  expected {len(fields)} problem(s) about: {', '.join(fields) or 'nothing'}")
t({},[],"A good product (stock 0 is allowed)"); t({"price":0},[],"Price 0 is allowed")
t({"price":"199"},["price"],"Price as text"); t({"price":-1},["price"],"Negative price"); t({"price":1.5},["price"],"Price 1.5")
t({"id":0},["id"],"id 0"); t({"id":True},["id"],"True is not a number"); t({"name":""},["name"],"Empty name"); t({"name":5},["name"],"Name is a number")
t({"stock":"-"},["stock"],"Stock is missing"); t({"stock":None,"name":None},["stock","name"],"Two problems at once")
PY

@@ lab api-order | api | The life of an order by API | code | should | 40
@@ opts
{"run":"pytest -q","mutants":["checkout-total","order-500","cancel-shipped"],"entry":"test_order.py"}
@@ brief
Test the whole life of an order without a browser. The helpers are ready. Write three tests:

1. **Total**: one Notebook (₹120) costs **₹169** with delivery, in the new order (status **201**).
2. **Long address**: an address with 201 letters gives **400** and not 500 (REQ-10).
3. **Shipped**: order **1002** of Ravi is already shipped. `POST /api/orders/1002/cancel` gives **409**.
@@ file test_order.py
import os, requests, pytest

SHOP = os.environ["SHOP_URL"]

@pytest.fixture
def ravi():
    """A session that is logged in as Ravi, with an empty cart."""
    s = requests.Session()
    token = s.post(f"{SHOP}/api/login", json={"email": "ravi@shoplab.test", "password": "Test@123"}).json()["token"]
    s.headers["Authorization"] = "Bearer " + token
    s.delete(f"{SHOP}/api/cart")
    return s

def order(session, **change):
    """Sends a good order. With order(s, pin="1") you change one field."""
    data = {"name": "Ravi", "address": "7 Hill Street", "pin": "110001", "phone": "9876500022"} | change
    return session.post(f"{SHOP}/api/orders", json=data)

def test_total_of_a_new_order(ravi):
    ravi.post(f"{SHOP}/api/cart", json={"productId": 3, "quantity": 1})
    assert False, "finish this test"
@@ hint
`r = order(ravi)`, then check `r.status_code` and `r.json()["total"]`.
@@ hint
`order(ravi, address="x" * 201)` sends the long address. Put a product in the cart first.
@@ hint
`ravi.post(f"{SHOP}/api/orders/1002/cancel").status_code == 409`
@@ solution
A 500 always means a bug, even for silly input. The server must check the input and say what is wrong.

A helper with "good data, change one thing" makes each test short, and shows what it is about.

**Yaad rakho:** galat input = **4xx** aana chahiye. **5xx** = hamesha server ka bug.
@@ solved test_order.py
import os, requests, pytest

SHOP = os.environ["SHOP_URL"]

@pytest.fixture
def ravi():
    """A session that is logged in as Ravi, with an empty cart."""
    s = requests.Session()
    token = s.post(f"{SHOP}/api/login", json={"email": "ravi@shoplab.test", "password": "Test@123"}).json()["token"]
    s.headers["Authorization"] = "Bearer " + token
    s.delete(f"{SHOP}/api/cart")
    return s

def order(session, **change):
    """Sends a good order. With order(s, pin="1") you change one field."""
    data = {"name": "Ravi", "address": "7 Hill Street", "pin": "110001", "phone": "9876500022"} | change
    return session.post(f"{SHOP}/api/orders", json=data)

def test_total_of_a_new_order(ravi):
    ravi.post(f"{SHOP}/api/cart", json={"productId": 3, "quantity": 1})
    r = order(ravi)
    assert r.status_code == 201
    assert r.json()["total"] == 120 + 49

def test_long_address_is_refused(ravi):
    ravi.post(f"{SHOP}/api/cart", json={"productId": 3, "quantity": 1})
    r = order(ravi, address="x" * 201)
    assert r.status_code == 400
    assert "200" in r.json()["error"]

def test_shipped_order_cannot_be_cancelled(ravi):
    assert ravi.post(f"{SHOP}/api/orders/1002/cancel").status_code == 409

@@ lab prog-parametrize | prog | One test, eight values: pytest | code | should | 30
@@ opts
{"run":"pytest -q","noRunCheck":true,"entry":"test_rules.py","must":[["parametrize","Use @pytest.mark.parametrize."]]}
@@ brief
`rules.py` has the function `valid_password(text)`. The rule (REQ-02): 8 to 20 characters.

Write **one** test with `@pytest.mark.parametrize` and good boundary values. Then we put four wrong versions of `rules.py` in its place. Your test must find **all four**:

- 7 characters are accepted
- 8 characters are refused
- 21 characters are accepted
- 20 characters are refused

Don't change `rules.py`.
@@ file rules.py
def valid_password(text):
    return 8 <= len(text) <= 20
@@ file test_rules.py
import pytest
from rules import valid_password

def test_password():
    assert valid_password("Test@1234")
@@ hint
The first text has the names of the parameters, then a list of pairs: `@pytest.mark.parametrize("length, ok", [(7, False), ...])`
@@ hint
`"x" * 7` makes a text with seven letters.
@@ hint
Four values are enough: 7, 8, 20, 21.
@@ solution
With each row as its own test you see in the report exactly which value failed. With a loop inside one test, the first failure hides the others.

**Yaad rakho:** boundary = **7, 8, 20, 21**. parametrize = har row ek **alag test**.
@@ solved test_rules.py
import pytest
from rules import valid_password

@pytest.mark.parametrize("length, ok", [(7, False), (8, True), (20, True), (21, False)])
def test_password_length(length, ok):
    assert valid_password("x" * length) == ok
@@ check
d=$(mktemp -d); cp test_rules.py $d/; cd $d
w() { printf 'def valid_password(text):\n    return %s\n' "$1" > rules.py; rm -rf __pycache__; pytest -q -p no:cacheprovider test_rules.py > o 2>&1; }
w '8 <= len(text) <= 20' || { tail -15 o; echo "Your test fails with the right rule."; exit 1; }
w '7 <= len(text) <= 20' && { echo "Your test misses a mistake: 7 characters are accepted."; exit 1; }
w '8 < len(text) <= 20' && { echo "Your test misses a mistake: 8 characters are refused."; exit 1; }
w '8 <= len(text) <= 21' && { echo "Your test misses a mistake: 21 characters are accepted."; exit 1; }
w '8 <= len(text) < 20' && { echo "Your test misses a mistake: 20 characters are refused."; exit 1; }
rm -rf $d; exit 0

@@ lab prog-csv | prog | Turn a CSV into a report | code | should | 35
@@ opts
{"run":"python3 report.py results.csv","noRunCheck":true,"entry":"report.py"}
@@ brief
Write a small tool that testers really use. `results.csv` has the columns `test,status,seconds`.

- `read(path)`: returns a list of dictionaries. `seconds` must be a number (`float`)
- `summary(rows)`: returns a dictionary with `total`, `passed`, `failed` and `rate` (percent of passed, rounded to one decimal, and `0.0` for no rows)
- `slowest(rows, n)`: the **names** of the n slowest tests, slowest first
@@ file report.py
import csv, sys

def read(path):
    return []

def summary(rows):
    return {}

def slowest(rows, n):
    return []

if __name__ == "__main__":
    rows = read(sys.argv[1])
    print(summary(rows))
    print("slowest:", slowest(rows, 2))
@@ file results.csv
test,status,seconds
login works,passed,2.5
"search, small letters",passed,9.1
coupon twice,failed,10.2
hindi texts,skipped,0
@@ hint
`with open(path, newline="") as f: rows = list(csv.DictReader(f))`. Never use `split(",")`, because one test name contains a comma.
@@ hint
`sum(r["status"] == "passed" for r in rows)` counts.
@@ hint
`sorted(rows, key=lambda r: r["seconds"], reverse=True)[:n]`. As text, "9.1" would be greater than "10.2". That is why you need `float`.
@@ solution
Two classic traps are inside: the comma in quotes, and numbers that are still text. Now you can show this script in an interview as "a tool that I wrote for our nightly report".

**Yaad rakho:** CSV ko `split(",")` se **mat** todo, `csv.DictReader` use karo. CSV se sab kuch **text** aata hai, number mein badlo.
@@ solved report.py
import csv, sys

def read(path):
    with open(path, newline="") as f:
        rows = list(csv.DictReader(f))
    for r in rows:
        r["seconds"] = float(r["seconds"])
    return rows

def summary(rows):
    passed = sum(r["status"] == "passed" for r in rows)
    failed = sum(r["status"] == "failed" for r in rows)
    rate = round(100 * passed / len(rows), 1) if rows else 0.0
    return {"total": len(rows), "passed": passed, "failed": failed, "rate": rate}

def slowest(rows, n):
    return [r["test"] for r in sorted(rows, key=lambda r: r["seconds"], reverse=True)[:n]]

if __name__ == "__main__":
    rows = read(sys.argv[1])
    print(summary(rows))
    print("slowest:", slowest(rows, 2))
@@ check
python3 - <<'PY'
import sys, tempfile, os; sys.path.insert(0,'.')
from report import *
f=tempfile.mktemp(); open(f,'w').write('test,status,seconds\na,passed,9.1\n"b, with comma",failed,10.2\nc,passed,1\n')
def t(n,g,w):
    if g!=w: sys.exit(f"{n}\n  got:      {g!r}\n  expected: {w!r}")
r=read(f); os.remove(f)
t('read: names',[x.get('test') for x in r],['a','b, with comma','c'])
t('read: seconds are numbers',[x['seconds'] for x in r],[9.1,10.2,1.0])
t('summary',summary(r),{"total":3,"passed":2,"failed":1,"rate":66.7})
t('summary of an empty list',summary([]),{"total":0,"passed":0,"failed":0,"rate":0.0})
t('slowest(rows, 2)',slowest(r,2),['b, with comma','a'])
PY

@@ lab prog-problems | prog | Five classic interview tasks | code | must | 45
@@ opts
{"run":"pytest -q test_example.py","noRunCheck":true,"entry":"tasks.py"}
@@ brief
These five are asked again and again. Solve them in `tasks.py`:

- `is_palindrome(text)`: the same forwards and backwards. Ignore capital letters, spaces and punctuation
- `first_unique(text)`: the first character that appears only once, or `None`
- `second_largest(numbers)`: the second largest **different** number, or `None`
- `missing(numbers, n)`: the list has all numbers from 1 to n except one. Which one is missing?
- `is_anagram(a, b)`: same letters in another order. Ignore capital letters and spaces

Speak aloud while you write, as in an interview.
@@ file tasks.py
def is_palindrome(text):
    pass

def first_unique(text):
    pass

def second_largest(numbers):
    pass

def missing(numbers, n):
    pass

def is_anagram(a, b):
    pass
@@ file test_example.py
from tasks import *

def test_examples():
    assert is_palindrome("Never odd or even") is True
    assert first_unique("swiss") == "w"
    assert second_largest([5, 9, 9, 3]) == 5
    assert missing([1, 2, 4, 5], 5) == 3
    assert is_anagram("Listen", "Silent") is True
@@ hint
`[c.lower() for c in text if c.isalnum()]` keeps only letters and digits. `[::-1]` turns a list round.
@@ hint
`sorted(set(numbers))` gives different numbers in order. The sum of 1 to n is `n * (n + 1) // 2`.
@@ hint
For the anagram compare `sorted(...)` of both texts, without spaces and in small letters.
@@ solution
Always say the special cases aloud: empty text, one number, all numbers equal. Interviewers wait for this from a tester.

Can they ask for it "without sort"? Yes. For `second_largest` go through the list once and keep two variables.

**Yaad rakho:** count = dictionary, "pehle dekha?" = set, missing number = **n(n+1)/2 − sum**.
@@ solved tasks.py
def is_palindrome(text):
    clean = [c.lower() for c in text if c.isalnum()]
    return clean == clean[::-1]

def first_unique(text):
    for c in text:
        if text.count(c) == 1:
            return c
    return None

def second_largest(numbers):
    different = sorted(set(numbers))
    return different[-2] if len(different) > 1 else None

def missing(numbers, n):
    return n * (n + 1) // 2 - sum(numbers)

def is_anagram(a, b):
    letters = lambda text: sorted(text.lower().replace(" ", ""))
    return letters(a) == letters(b)
@@ check
python3 - <<'PY'
import sys; sys.path.insert(0,'.')
from tasks import *
def t(n,f,w):
    try: g=f()
    except Exception as e: sys.exit(f"{n}: stopped with {e!r}")
    if g!=w: sys.exit(f"{n}\n  got:      {g!r}\n  expected: {w!r}")
t('is_palindrome("A man, a plan, a canal: Panama")',lambda:is_palindrome("A man, a plan, a canal: Panama"),True)
t('is_palindrome("cart")',lambda:is_palindrome("cart"),False); t('is_palindrome("")',lambda:is_palindrome(""),True)
t('first_unique("swiss")',lambda:first_unique("swiss"),"w"); t('first_unique("aabb")',lambda:first_unique("aabb"),None)
t('second_largest([5, 9, 9, 3])',lambda:second_largest([5,9,9,3]),5); t('second_largest([7, 7])',lambda:second_largest([7,7]),None); t('second_largest([-1, -5])',lambda:second_largest([-1,-5]),-5)
t('missing([1, 2, 4, 5], 5)',lambda:missing([1,2,4,5],5),3); t('missing([1, 2], 3)',lambda:missing([1,2],3),3)
t('is_anagram("Dormitory", "dirty room")',lambda:is_anagram("Dormitory","dirty room"),True); t('is_anagram("aab", "abb")',lambda:is_anagram("aab","abb"),False)
PY

@@ lab prog-java-words | prog | Java: count words with a Map | code | should | 35
@@ opts
{"tier":"full","run":"javac Words.java Main.java && java Main","noRunCheck":true,"entry":"Words.java"}
@@ brief
The most popular Java task for testers. Finish `Words.java`:

- `count(String text)`: how often each word appears. Ignore capital letters. Keep the order of the first appearance. An empty text gives an empty map
- `reverse(String text)`: the text backwards, **without** `StringBuilder.reverse()`
@@ file Words.java
import java.util.LinkedHashMap;
import java.util.Map;

public class Words {
    public static Map<String, Integer> count(String text) {
        Map<String, Integer> result = new LinkedHashMap<>();
        return result;
    }

    public static String reverse(String text) {
        return text;
    }
}
@@ file Main.java
public class Main {
    public static void main(String[] args) {
        System.out.println(Words.count("Cart pay cart"));   // {cart=2, pay=1}
        System.out.println(Words.reverse("cart"));          // trac
    }
}
@@ hint
`for (String word : text.toLowerCase().trim().split("\\s+"))` goes through the words.
@@ hint
`result.merge(word, 1, Integer::sum);` adds 1, or starts with 1. Or use `result.put(word, result.getOrDefault(word, 0) + 1);`
@@ hint
Reverse: go from the last position `text.length() - 1` to 0 and add `text.charAt(i)`. For the empty text check `word.isEmpty()`.
@@ solution
`HashMap` has no order, `LinkedHashMap` keeps the order of insertion, and `TreeMap` sorts by key. This difference is a typical next question.

Why does `"".split("\\s+")` give one empty word? Because there is nothing to split, so you get the whole text back.

**Yaad rakho:** HashMap = order nahi, **LinkedHashMap = daalne ka order**, TreeMap = sorted.
@@ solved Words.java
import java.util.LinkedHashMap;
import java.util.Map;

public class Words {
    public static Map<String, Integer> count(String text) {
        Map<String, Integer> result = new LinkedHashMap<>();
        for (String word : text.toLowerCase().trim().split("\\s+")) {
            if (!word.isEmpty()) result.merge(word, 1, Integer::sum);
        }
        return result;
    }

    public static String reverse(String text) {
        StringBuilder out = new StringBuilder();
        for (int i = text.length() - 1; i >= 0; i--) out.append(text.charAt(i));
        return out.toString();
    }
}
@@ check
grep -qE '\.reverse\(\)' Words.java && { echo "Write the loop yourself, without reverse()."; exit 1; }
d=$(mktemp -d); cp Words.java $d/; cat > $d/T.java <<'J'
public class T { static void t(String n, Object g, String w) { if (!String.valueOf(g).equals(w)) { System.out.println(n + ": got " + g + ", expected " + w); System.exit(1); } }
 public static void main(String[] a) { t("count(\"Pay cart  CART pay pay\")", Words.count("Pay cart  CART pay pay"), "{pay=3, cart=2}"); t("count of an empty text", Words.count(""), "{}"); t("count(\" zeta alpha \")", Words.count(" zeta alpha "), "{zeta=1, alpha=1}"); t("reverse(\"cart\")", Words.reverse("cart"), "trac"); t("reverse of an empty text", Words.reverse(""), ""); } }
J
cd $d && javac Words.java T.java 2>&1 && java T; r=$?; rm -rf $d; exit $r
