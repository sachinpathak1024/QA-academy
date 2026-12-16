@@ lab types-unit | types | Unit testing: the delivery fee | code | should | 25
@@ opts
{"run":"pytest -q","noRunCheck":true,"entry":"test_delivery.py"}
@@ brief
`delivery.py` has one small function. REQ-08 says: delivery is free from ₹499, below that it costs ₹49. An empty cart costs nothing.

Write unit tests in `test_delivery.py`. We will put **three broken versions** of the function behind your tests. Your tests must catch each one.
@@ file delivery.py
def delivery_fee(subtotal):
    """Free from 499. An empty cart (0) costs nothing."""
    if subtotal == 0:
        return 0
    if subtotal >= 499:
        return 0
    return 49
@@ file test_delivery.py
from delivery import delivery_fee

def test_big_cart_is_free():
    assert delivery_fee(1000) == 0

# Write more tests here
@@ hint
One test for each group is not enough. Where does the rule change?
@@ hint
Test 0, 498, 499 and one normal small value.
@@ hint
`def test_exact_limit_is_free(): assert delivery_fee(499) == 0`. Now write the same for 498 and 0.
@@ solution
The values 0, 498 and 499 sit on the limits. The broken versions use `>` instead of `>=`, forget the empty cart, or charge a wrong amount.

**Common mistake:** testing only 1000, which passes in all the broken versions.
@@ solved test_delivery.py
from delivery import delivery_fee

def test_big_cart_is_free():
    assert delivery_fee(1000) == 0

def test_exact_limit_is_free():
    assert delivery_fee(499) == 0

def test_below_limit_costs_49():
    assert delivery_fee(498) == 49

def test_empty_cart_costs_nothing():
    assert delivery_fee(0) == 0
@@ check
d=$(mktemp -d); cp test_delivery.py $d/; cd $d
t() { printf "def delivery_fee(s):\n    $1\n" > delivery.py; pytest -q test_delivery.py > out.txt 2>&1; }
t "return 0 if s == 0 or s >= 499 else 49" || { tail -15 out.txt; echo "Your tests fail with the correct function."; exit 1; }
t "return 0 if s == 0 or s > 499 else 49" && { echo "A broken version survived: the fee is charged at exactly 499."; exit 1; }
t "return 0 if s >= 499 else 49" && { echo "A broken version survived: the empty cart pays for delivery."; exit 1; }
t "return 0 if s == 0 or s >= 499 else 40" && { echo "A broken version survived: the fee is 40 and not 49."; exit 1; }
rm -rf $d

@@ lab types-integration | types | Integration testing: cart and checkout | code | should | 25
@@ opts
{"run":"pytest -q","mutants":["checkout-total"],"entry":"test_totals.py"}
@@ brief
The cart and the checkout are two parts. Each one works alone. Do they agree?

Finish the test: add a Notebook (product 3) to the cart, read the total from `GET /api/cart` and from `GET /api/checkout`, and compare them (REQ-11).
@@ file test_totals.py
import os, requests

SHOP = os.environ["SHOP_URL"]
HEAD = {"X-Cart-Id": "integration-test"}

def test_cart_and_checkout_agree():
    requests.delete(f"{SHOP}/api/cart", headers=HEAD)
    requests.post(f"{SHOP}/api/cart", json={"productId": 3, "quantity": 1}, headers=HEAD)
    # 1. read the cart total   2. read the checkout total   3. compare
    assert False, "finish this test"
@@ hint
Use `requests.get(url, headers=HEAD).json()`. The header says which cart you mean.
@@ hint
`cart = requests.get(f"{SHOP}/api/cart", headers=HEAD).json()`. The number is in `cart["total"]`.
@@ hint
Do the same for `/api/checkout`, then `assert checkout["total"] == cart["total"]`.
@@ solution
An integration test looks at the connection. You do not check each part again. You check that they agree.

**Common mistake:** forgetting the `X-Cart-Id` header. Then you read a different, empty cart.
@@ solved test_totals.py
import os, requests

SHOP = os.environ["SHOP_URL"]
HEAD = {"X-Cart-Id": "integration-test"}

def test_cart_and_checkout_agree():
    requests.delete(f"{SHOP}/api/cart", headers=HEAD)
    requests.post(f"{SHOP}/api/cart", json={"productId": 3, "quantity": 1}, headers=HEAD)
    cart = requests.get(f"{SHOP}/api/cart", headers=HEAD).json()
    checkout = requests.get(f"{SHOP}/api/checkout", headers=HEAD).json()
    assert cart["total"] == 169
    assert checkout["total"] == cart["total"]

@@ lab types-system | types | System testing: check the whole shop | hunt | must | 40
@@ opts
{"bugs":["search-case", "page-repeat", "email-duplicate", "cancel-shipped", "hindi-missing"],"find":3}
@@ brief
The build is complete. Walk through the shop rules from REQ-01 to REQ-19, one after another.

There are **5** planted bugs in different places. Find and report **3**.
@@ hint
Open the rules page in one tab and the shop in another. Test each rule once.
@@ hint
Look at REQ-03 (search), REQ-05 (pages) and REQ-12 (orders). Log in as ravi.
@@ hint
Search for `bottle` in small letters. Press Next and look at the first product. Cancel order 1002.
@@ solution
System testing means that you follow **all** requirements on the complete product. The table of rules is your checklist.

@@ lab types-e2e | types | End-to-end testing: buy a product | code | must | 40
@@ opts
{"tier":"full","run":"pytest -q","mutants":["checkout-total"],"entry":"test_buy.py","after":"python3 -c \"import os,requests as r; s=os.environ['SHOP_URL']; t=r.post(s+'/api/login',json=dict(email='ravi@shoplab.test',password='Test@123')).json()['token']; n=len(r.get(s+'/api/orders',headers=dict(Authorization='Bearer '+t)).json()); import sys; n>1 or sys.exit('Your test is green, but no order was placed. Fill in the form and click #place-order.')\"","must":[["thank-you","Check that #thank-you is shown."]],"mustNot":[["time\\.sleep","Do not use time.sleep. Wait for a condition with the wait object."]]}
@@ brief
Automate the most important journey of the shop: log in, add a Notebook, open the cart, go to checkout, order.

The test must also check that the **checkout total is the same as the cart total**. The file has the first half.
@@ file conftest.py
import os, pytest
from selenium import webdriver

@pytest.fixture
def driver():
    o = webdriver.ChromeOptions()
    o.binary_location = os.environ.get("CHROME_BIN", "")
    for a in ("--headless=new", "--no-sandbox", "--disable-dev-shm-usage", "--window-size=1280,900"):
        o.add_argument(a)
    d = webdriver.Chrome(options=o)
    yield d
    d.quit()
@@ file test_buy.py
import os
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC

SHOP = os.environ["SHOP_URL"]

def test_customer_can_buy(driver):
    wait = WebDriverWait(driver, 10)
    see = lambda css: wait.until(EC.visibility_of_element_located((By.CSS_SELECTOR, css)))

    driver.get(SHOP + "/login")
    see("#email").send_keys("ravi@shoplab.test")
    see("#password").send_keys("Test@123")
    see("#login-button").click()
    see("#user-name")

    driver.get(SHOP + "/product/3")
    see("#add-to-cart").click()
    wait.until(EC.text_to_be_present_in_element((By.ID, "cart-count"), "1"))

    driver.get(SHOP + "/cart")
    cart_total = see("#total").text
    see("#checkout").click()

    # 1. compare #checkout-total with cart_total
    # 2. fill #name, #address, #pin, #phone and click #place-order
    # 3. check that #thank-you is shown
    assert False, "finish this test"
@@ hint
`see("#checkout-total").text` gives you the amount on the checkout page.
@@ hint
After the comparison, fill the four fields with `send_keys`. The PIN has 6 digits, and the phone starts with 6 to 9.
@@ hint
Click `#place-order`, then `assert see("#thank-you").is_displayed()`.
@@ solution
One journey, a few important checks, and waits for conditions. Everything small, such as wrong PIN codes, belongs in faster API tests.

**Common mistake:** no check of the total. The journey then "works" while customers pay too much.
@@ solved test_buy.py
import os
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC

SHOP = os.environ["SHOP_URL"]

def test_customer_can_buy(driver):
    wait = WebDriverWait(driver, 10)
    see = lambda css: wait.until(EC.visibility_of_element_located((By.CSS_SELECTOR, css)))

    driver.get(SHOP + "/login")
    see("#email").send_keys("ravi@shoplab.test")
    see("#password").send_keys("Test@123")
    see("#login-button").click()
    see("#user-name")

    driver.get(SHOP + "/product/3")
    see("#add-to-cart").click()
    wait.until(EC.text_to_be_present_in_element((By.ID, "cart-count"), "1"))

    driver.get(SHOP + "/cart")
    cart_total = see("#total").text
    see("#checkout").click()

    assert see("#checkout-total").text == cart_total
    for field, value in {"name": "Ravi", "address": "7 Hill Street", "pin": "110001", "phone": "9876500022"}.items():
        see("#" + field).send_keys(value)
    see("#place-order").click()
    assert see("#thank-you").is_displayed()

@@ lab types-smoke | types | Smoke testing: is the build alive? | code | must | 20
@@ opts
{"run":"bash smoke.sh","noRunCheck":true,"entry":"smoke.sh"}
@@ brief
After each deployment we need an answer in 10 seconds: can we start testing?

Finish `smoke.sh`. It must check three addresses: `/` , `/api/health` and `/api/products`. When one of them does not answer with **200**, the script must end with **exit code 1**.
@@ file smoke.sh
#!/bin/bash
failed=0
for path in "/"; do
  code=$(curl -s -o /dev/null -m 5 -w '%{http_code}' "$SHOP_URL$path")
  echo "$path -> $code"
  # if the code is not 200, remember the failure
done
exit 0
@@ hint
Add the other two paths to the list after `in`, each in quotes.
@@ hint
`if [ "$code" != "200" ]; then failed=1; fi`
@@ hint
The last line must use your variable: `exit $failed`.
@@ solution
The script looks at a few important places and tells the pipeline the result with its exit code.

**Common mistake:** `exit 0` at the end. The script prints an error, and the pipeline is still green.
@@ solved smoke.sh
#!/bin/bash
failed=0
for path in "/" "/api/health" "/api/products"; do
  code=$(curl -s -o /dev/null -m 5 -w '%{http_code}' "$SHOP_URL$path")
  echo "$path -> $code"
  if [ "$code" != "200" ]; then failed=1; fi
done
exit $failed
@@ check
python3 - <<'PY'
import os,subprocess,sys,threading
from http.server import BaseHTTPRequestHandler,HTTPServer
broken=None; seen=set()
class H(BaseHTTPRequestHandler):
    def do_GET(self):
        p=self.path.split('?')[0].rstrip('/') or '/'; seen.add(p); self.send_response(500 if p==broken else 200); self.end_headers(); self.wfile.write(b'ok')
    do_HEAD=do_GET
    def log_message(self,*a): pass
s=HTTPServer(('127.0.0.1',0),H); threading.Thread(target=s.serve_forever,daemon=True).start()
def run(url): return subprocess.run(['bash','smoke.sh'],env={**os.environ,'SHOP_URL':url},capture_output=True,text=True,timeout=60)
me=f'http://127.0.0.1:{s.server_port}'
r=run(me)
if r.returncode: sys.exit(r.stdout+r.stderr+'\nThe script fails on a healthy shop.')
for p in ('/','/api/health','/api/products'):
    if p not in seen: sys.exit(f'The script does not check {p} yet.')
for broken in ('/','/api/health','/api/products'):
    if not run(me).returncode: sys.exit(f'I let {broken} answer with 500, but your script says success. Look at the exit code.')
broken=None
if not run('http://127.0.0.1:9').returncode: sys.exit('The shop is down, but your script says success. Look at the exit code.')
PY


@@ lab types-sanity | types | Sanity testing: one small change | exercise | must | 10
@@ brief
The developer changed only one thing: *SAVE10 can't be used twice any more.* You have 5 minutes.
@@ ask
? Which checks belong to the sanity test? (choose all)
+ Apply SAVE10 once: 10% discount
+ Apply SAVE10 again: refused
- Register a new account
- Test the shop in three browsers
> Sanity looks only at the changed part.
? The sanity test passed. What comes next before the release?
+ Regression tests around cart and checkout
- Nothing
> The change could break a neighbour.
? The sanity test failed. What do you do?
- Run the full regression anyway
+ Stop and send it back to the developer
> Deeper tests are a waste of time now.
@@ hint
What exactly changed?
@@ hint
Choose only the checks about the coupon.
@@ hint
First the good case, then the case from the bug.
@@ solution
Sanity = narrow and quick. Only the coupon, both ways.

@@ lab types-regression | types | Regression testing: choose the suite | exercise | must | 15
@@ brief
The team changed the **discount calculation**. You have time for 4 of these 8 tests. Choose by risk.
@@ ask
? Which four tests do you run? (choose 4)
+ Cart total with a coupon
+ Free delivery limit with a discount
+ Checkout total equals cart total
- Change the language to Hindi
+ Order history shows the right total
- Search ignores capital letters
- Image descriptions
- Password length
> All four use the calculated amount. The others do not touch it.
? When should a test leave the regression suite?
+ When it checks a feature that no longer exists
- When it fails
- When it is green for one week
> A failing test is information. A test for a dead feature is only work.
? What is the best way to run regression often?
- By hand, every evening
+ Automated, in the pipeline
> People get tired and skip steps.
@@ hint
Where is the discount used later?
@@ hint
Money flows from cart to delivery to checkout to order.
@@ hint
Language, search, images and passwords do not use the discount.
@@ solution
Follow the changed value through the system. This is called impact analysis.

@@ lab types-retesting | types | Retesting: is it really fixed? | exercise | must | 15
@@ opts
{"bugs":["delivery-499"]}
@@ brief
Ticket SHOP-88: *"Delivery is charged at a subtotal of exactly 499."* The developer says: **"Fixed, works on my machine."**

Open ShopLab with the button on the right. Put exactly one **Steel Bottle** in the cart and look.
@@ ask
? Which delivery price do you see for a subtotal of 499? (number only, 0 if it is free)
= 49
> REQ-08 says that it must be free.
? What do you do with the ticket?
- Close it, the developer said it is fixed
+ Reopen it, with steps and a screenshot
- Create a new ticket
> Same bug, same ticket.
? You test with 600 instead, and delivery is free. Is this a valid retest?
- Yes
+ No, the bug is only at 499
> A retest uses the same steps and the same data.
@@ hint
Do exactly what the ticket says, with the same value.
@@ hint
The cart must contain one Steel Bottle and nothing else.
@@ hint
Look at the line Delivery in the cart. Then compare it with REQ-08.
@@ solution
The bug is still there: ₹49. Trust, but check. On the Board one developer will also send you a fix that does not work.

@@ lab types-uat | types | Acceptance testing: think like the customer | exercise | must | 15
@@ brief
The product owner asks you to help prepare UAT for the story *"Cancel an order"*.
@@ ask
? Who should run the UAT scenarios?
- The developer
+ The product owner or real users
- Only the tester
> They know if the product solves the problem.
? Which is a good UAT scenario?
+ "Meera ordered the wrong size and cancels the order before it is sent."
- "POST /api/orders/1/cancel returns 200"
- "The button has the ID cancel"
> UAT uses the language of the business.
? Alpha testing happens where?
+ Inside the company, with selected people
- At the customer, for everyone
> Beta testing is with real users outside.
? In UAT the owner says: "It works as written, but I need a reason field too." What is this?
- A critical bug
+ A new requirement for the backlog
> It matches the agreed criteria, so it is a change.
? Where does UAT run?
- Dev
+ Staging
- On the laptop of the developer
> An environment like production, with the final build.
@@ hint
UAT answers one question: is this what we need?
@@ hint
Choose the sentences that a customer would say.
@@ hint
Compare with the acceptance criteria to separate a bug from a wish.
@@ solution
UAT is the last check by the business, in the words of the business, on an environment like production.

@@ lab types-exploratory | types | Exploratory testing: a 30 minute session | hunt | must | 35
@@ opts
{"bugs":["qty-negative", "coupon-twice", "out-of-stock"],"find":2}
@@ brief
**Charter:** Explore the **cart** with unusual quantities, coupons and products, to find ways to pay a wrong amount.

Set a timer for 30 minutes and write notes. There are **3** planted bugs. Report **2**.
@@ hint
What would a dishonest customer try?
@@ hint
Try 0 and -1 as a quantity. Use a coupon more than once.
@@ hint
Find the product that should be sold out (Rain Jacket), and try to add it. Apply SAVE10 two times with a subtotal above 500.
@@ solution
A good session has a charter, notes and a short report: what you tested, what you found, and what you did not reach.

@@ lab types-adhoc | types | Ad hoc testing: be a difficult user | hunt | good | 20
@@ opts
{"bugs":["double-order", "xss-search"],"find":1}
@@ brief
No plan, no documents. Use the shop like an impatient person who double-clicks everything and types strange text.

There are **2** planted bugs. Report **1**. Remember to write down the steps.
@@ hint
Which buttons are dangerous when you press them twice?
@@ hint
Type HTML in a text field, for example `<b>hello</b>`.
@@ hint
Log in as ravi, go to checkout, fill the form, press Place order twice very quickly, and open Orders.
@@ solution
Ad hoc testing is quick, but a bug without steps is hard to fix. Write the steps at once.

@@ lab types-api-type | types | API testing: go behind the screen | hunt | must | 30
@@ opts
{"bugs":["status-404", "order-500"],"find":2}
@@ brief
The screen hides many problems. Open the **API client** page and send requests to your shop.

There are **2** planted bugs in the answers. Report **2**. The rules are REQ-10 and REQ-13.
@@ hint
Ask for a product that does not exist, and look at the status code.
@@ hint
`GET /api/products/9999`. For the second bug: log in, fill a cart, and send an order with a very long address.
@@ hint
`POST /api/login` gives a token. Use the header `Authorization: Bearer <token>`. Then `POST /api/cart`, then `POST /api/orders` with an address of more than 200 letters.
@@ solution
A missing product must answer 404. Wrong data must answer 400. A 500 answer also shows internal details, which helps attackers.

@@ lab types-database | types | Database testing: wrong totals | code | should | 25
@@ opts
{"run":"sqlite3 -header -column shop.db < wrong_totals.sql","noRunCheck":true,"entry":"wrong_totals.sql"}
@@ brief
Finance says: "Some orders have a wrong total." The screen shows nothing strange.

The file `shop.db` has the tables `orders(id, user_id, total, status)` and `order_items(order_id, product, price, qty)`.

Write one query in `wrong_totals.sql` that shows the **id** of each order where `total` is not the sum of `price * qty`. Show only the id column.
@@ file wrong_totals.sql
-- Press Run to see all orders. Then change the query.
SELECT id, total FROM orders;
@@ setup
sqlite3 shop.db <<'SQL'
CREATE TABLE orders(id INTEGER PRIMARY KEY, user_id INT, total INT, status TEXT);
CREATE TABLE order_items(order_id INT, product TEXT, price INT, qty INT);
INSERT INTO orders VALUES(1,1,499,'Placed'),(2,2,1019,'Shipped'),(3,1,240,'Placed'),(4,3,1598,'Delivered'),(5,2,650,'Placed'),(6,3,398,'Placed');
INSERT INTO order_items VALUES(1,'Steel Bottle',499,1),(2,'Desk Lamp',899,1),(2,'Notebook',120,1),(3,'Notebook',120,3),(4,'Yoga Mat',799,2),(5,'Wireless Mouse',650,1),(6,'Coffee Mug',199,1);
SQL
@@ hint
You need both tables. Join them with `order_items.order_id = orders.id`.
@@ hint
Group by the order, and calculate `SUM(price * qty)`.
@@ hint
Filter the groups with `HAVING total <> SUM(price * qty)`.
@@ solution
`JOIN` connects the rows, `GROUP BY` makes one group for each order, and `HAVING` keeps the groups with a difference. The wrong orders are 3 and 6.

**Common mistake:** using `WHERE` with `SUM`. `WHERE` works before grouping, so use `HAVING`.
@@ solved wrong_totals.sql
SELECT o.id
FROM orders o
JOIN order_items i ON i.order_id = o.id
GROUP BY o.id
HAVING o.total <> SUM(i.price * i.qty);
@@ check
got=$(sqlite3 shop.db < wrong_totals.sql 2>&1 | sort -n | tr '\n' ' ')
[ "$got" = "3 6 " ] || { echo "Your query returns: ${got:-nothing}"; echo "It must return only the ids of the wrong orders."; exit 1; }
d=$(mktemp -u)
sqlite3 $d "CREATE TABLE orders(id INT,user_id INT,total INT,status TEXT);CREATE TABLE order_items(order_id INT,product TEXT,price INT,qty INT);INSERT INTO orders VALUES(8,1,10,'x'),(9,1,30,'x');INSERT INTO order_items VALUES(8,'a',5,1),(9,'b',15,2);" && sqlite3 $d < wrong_totals.sql 2>&1 | tr '\n' ' ' | grep -qx "8 " || { echo "The query works only for this data. Calculate the sum and do not write fixed ids."; exit 1; }

@@ lab types-performance | types | Performance testing: measure and read | exercise | must | 20
@@ opts
{"bugs":["slow-products"]}
@@ brief
Customers say that the shop is slow. Open the **API client**, send `GET /api/products` five times, and look at the time.

Then read this result of ten requests, in milliseconds:

`80, 85, 90, 90, 95, 100, 110, 120, 130, 2100`
@@ ask
? REQ-16 allows 1 second. Does your shop pass right now?
- Yes
+ No, it needs more than 2 seconds
> There is a planted delay of 2.5 seconds.
? What is the average of the ten values?
= 300
> 3000 divided by 10.
? Nine of ten users needed 130 ms or less. Why is the average misleading?
+ One very slow request pulls it up
- Averages are always wrong
> Percentiles describe users better.
? What is the 90th percentile (p90) here?
= 130
> 9 of 10 values are 130 or lower.
? Which number should a performance report show?
- Only the average
+ p95 or p99, the error rate and the number of users
> Without the number of users nobody can compare the result.
@@ hint
Use the API client page, with the path /api/products.
@@ hint
Add the ten values and divide by ten.
@@ hint
For p90 sort the values and take the ninth of ten.
@@ solution
The average is 300 ms, but no user had 300 ms. Nine users were happy and one waited 2 seconds. Percentiles show this.

@@ lab types-load | types | Load testing with k6 | code | must | 30
@@ opts
{"tier":"full","run":"k6 run --quiet load.js","mutants":["load-errors"],"entry":"load.js","timeout":90000}
@@ brief
REQ-16: the product list must work with **20 users at the same time**, without errors.

Finish `load.js`:
1. Use 20 virtual users (`vus`) for 5 seconds.
2. Add **thresholds**: less than 1% failed requests, and p95 below 1000 ms.

Thresholds are important: without them k6 always says success.
@@ file load.js
import http from 'k6/http';
import { check } from 'k6';

export const options = {
  vus: 1,
  duration: '5s',
};

export default function () {
  const r = http.get(`${__ENV.SHOP_URL}/api/products`);
  check(r, { 'status is 200': (x) => x.status === 200 });
}
@@ hint
Change `vus`. Then add `thresholds: { ... }` inside `options`.
@@ hint
The names are `http_req_failed` and `http_req_duration`. A rule is a text in a list: `['rate<0.01']`.
@@ hint
`thresholds: { http_req_failed: ['rate<0.01'], http_req_duration: ['p(95)<1000'] }`
@@ solution
A virtual user repeats the function again and again. The thresholds turn numbers into pass or fail, so a pipeline can use them.

**Common mistake:** using only `check`. A failed check is shown in the report, but the exit code stays 0.
@@ solved load.js
import http from 'k6/http';
import { check } from 'k6';

export const options = {
  vus: 20,
  duration: '5s',
  thresholds: {
    http_req_failed: ['rate<0.01'],
    http_req_duration: ['p(95)<1000'],
  },
};

export default function () {
  const r = http.get(`${__ENV.SHOP_URL}/api/products`);
  check(r, { 'status is 200': (x) => x.status === 200 });
}

@@ lab types-stress | types | Stress testing: find the breaking point | exercise | should | 15
@@ brief
You raised the number of users step by step. Read the result.

| Users | p95 | Errors |
|---|---|---|
| 50 | 120 ms | 0% |
| 100 | 180 ms | 0% |
| 200 | 450 ms | 0% |
| 300 | 2900 ms | 4% |
| 400 | 9000 ms | 38% |
| 50 (again) | 130 ms | 0% |
@@ ask
? What is the highest tested number of users without errors?
= 200
> At 300 the errors start.
? Did the system recover after the stress?
+ Yes, at 50 users it was almost as fast as before
- No
> Recovery is an important part of a stress test.
? The company expects 180 users on a sale day. What do you report?
- Everything is perfect
+ It works, but the reserve is small. Suggest more capacity or a queue
> 200 is only a little above 180.
? Where do you run a stress test?
- On production at noon
+ On a test system, after you informed the team
> A stress test can break things. That is its job.
@@ hint
Look for the first line with errors.
@@ hint
Compare the first and the last line of the table.
@@ hint
Compare 180 with the limit. Is there room for a surprise?
@@ solution
The limit is between 200 and 300 users. A good report names the limit, the first symptom and the recovery.

@@ lab types-security | types | Security testing: whose data is this? | hunt | must | 40
@@ opts
{"bugs":["idor-order", "logout-token", "xss-search"],"find":2}
@@ brief
You have permission to test this practice shop. Use the **OWASP** idea *broken access control*: can you see or do something that you should not?

There are **3** planted bugs. Report **2**. The rules are REQ-06, REQ-12 and REQ-14.
@@ hint
Use the API client. Log in as ravi and look at the number in the address of an order.
@@ hint
Order 1001 belongs to Meera. Can Ravi read it? And does his old token still work after POST /api/logout?
@@ hint
In the shop search for `<b>hello</b>`. If the word is bold, the page runs HTML from a user.
@@ solution
Reading another user's order by changing a number is called IDOR. It is one of the most common serious bugs, and you need no special tool to find it. Only test systems that gave you permission.

@@ lab types-usability | types | Usability testing: watch, do not help | exercise | should | 15
@@ brief
You sit next to Asha, who has never used ShopLab. You want to know if the checkout is easy.
@@ ask
? What is the best task for Asha?
+ "Buy a water bottle and have it sent to your home."
- "Click on Cart, then on Checkout, then fill the form."
- "Do you like the green button?"
> Give a goal, not the steps.
? Asha looks for the cart for 20 seconds. What do you do?
- Point to it
+ Stay quiet and write it down
- Say "it is easy"
> This is the finding you came for.
? How many users find most of the big problems in one round?
- 1
+ About 5
- 500
> After that you mostly see the same problems again.
? Which is a usability finding?
+ 4 of 5 users did not see the coupon field
- The API returns 500
> It describes what people did.
@@ hint
What would you learn if you helped?
@@ hint
Good tasks sound like real life.
@@ hint
Findings are about behaviour: what did people do?
@@ solution
Give a real goal, stay silent, write down what people do, and count. Opinions come last.

@@ lab types-accessibility | types | Accessibility testing: use the shop without seeing it | hunt | should | 30
@@ opts
{"bugs":["alt-missing", "label-missing", "contrast-low"],"find":2}
@@ brief
Put your mouse away. Use only Tab, Enter and the arrow keys. Then inspect images and form fields (right click, Inspect).

There are **3** planted bugs. Report **2**. The rule is REQ-18 (WCAG 2.2 AA).
@@ hint
Look at the product images and at the login form.
@@ hint
Inspect an image: does it have the `alt` attribute? On the login page: is there a label, or only grey text inside the field?
@@ hint
Look at the text of the Add to cart button. Light grey on white is almost not readable.
@@ solution
Three quick checks find most simple problems: images have `alt`, fields have a label, and text has a contrast of at least 4.5 to 1.

@@ lab types-compatibility | types | Compatibility testing: choose the devices | exercise | should | 15
@@ brief
Analytics of the last month:

| Browser or device | Users |
|---|---|
| Chrome on Android | 52% |
| Safari on iPhone | 21% |
| Chrome on Windows | 18% |
| Edge on Windows | 6% |
| Firefox | 2% |
| Internet Explorer | 0% |
@@ ask
? You have time for three. Which ones? (choose 3)
+ Chrome on Android
+ Safari on iPhone
+ Chrome on Windows
- Firefox
- Internet Explorer
> Together they are 91% of the users.
? Why is Safari more important than Edge, besides the number?
+ It uses a different engine (WebKit). Edge uses the same engine as Chrome
- It is newer
> Different engines bring different bugs.
? The page looks good on your large screen. What is still missing?
+ Small screens, zoom and rotation
- Nothing
> Most of these users have a phone.
? How can you test on 20 real phones without buying them?
- Ask 20 friends each week
+ Use a device farm such as BrowserStack
> You rent real devices by the minute.
@@ hint
Start with the biggest numbers.
@@ hint
Ask which browsers share the same engine.
@@ hint
52 + 21 + 18 = 91.
@@ solution
Choose by real users first, then by different engines, then by risk.

@@ lab types-localization | types | Localization testing: the shop in Hindi | hunt | good | 20
@@ opts
{"bugs":["hindi-missing"],"find":1}
@@ brief
The Hindi version goes live tomorrow. Choose **हिन्दी** at the top of the shop and check the menu and the buttons (REQ-15).

There is **1** planted bug. You do not need to speak Hindi to find it.
@@ hint
Look for text that is still in another language.
@@ hint
Look at the menu and at the button of each product.
@@ hint
`cart.add` is not a word. It is a technical key whose translation is missing.
@@ solution
Text such as `cart.add` means that the translation is missing. Also check long words, dates, currency and sorting. A native speaker should read the final version.

@@ lab types-recovery | types | Recovery testing: after the disturbance | phone | good | 25
@@ opts
{"bugs":["mobile-call", "mobile-offline"],"find":1}
@@ brief
Use the simulated phone. Put a product in the cart, then disturb the app: **incoming call**, **network off**, **rotate**. Does it come back correctly (REQ-19)?

There are **2** planted bugs. Report **1**.
@@ hint
Look at the cart before and after each disturbance.
@@ hint
Add a product, press Incoming call, end the call, and open the Cart.
@@ hint
Press Network off, then Refresh in the app. Is there a message and a button to try again?
@@ solution
Recovery asks two questions: does the system come back, and is the data still correct?

@@ lab types-installation | types | Installation testing: install, update, uninstall | terminal | good | 25
@@ brief
The team made an installer for a small command line tool. Test it on your clean lab computer.

1. Run `./install.sh`. It installs into the folder `app`.
2. Write your name in `app/settings.txt`, as a user would.
3. Run `./install.sh` again. This is the **update**. Is your name still there?
4. Run `./uninstall.sh`. Is something left behind?

Write two lines in `result.txt`:
```
update keeps settings: yes or no
left behind: name of the file that is left
```
@@ file install.sh
#!/bin/bash
mkdir -p app
echo "version 2" > app/tool.txt
echo "name=default" > app/settings.txt
echo "installed" > .shoplab-tool.log
echo "Installed."
@@ file uninstall.sh
#!/bin/bash
rm -rf app
echo "Everything is removed."
@@ hint
Use `cat app/settings.txt` before and after the second installation.
@@ hint
Files that start with a dot are hidden. `ls` does not show them, but `ls -la` does.
@@ hint
Compare `ls -la` after the uninstall with the files you had at the start. One new name is there.
@@ solution
The update replaces the settings file, so the user loses the settings. The uninstaller says "Everything is removed", but the hidden file `.shoplab-tool.log` stays. These are two real bugs.
@@ solve
./install.sh
echo "name=Ravi" > app/settings.txt
./install.sh
cat app/settings.txt
./uninstall.sh
ls -la
printf 'update keeps settings: no\nleft behind: .shoplab-tool.log\n' > result.txt
@@ check
[ -f result.txt ] || { echo "Write your result in result.txt first."; exit 1; }
[ -f .shoplab-tool.log ] || { echo "Run the installer first. You can't test it by reading only."; exit 1; }
[ -d app ] && { echo "Run ./uninstall.sh too."; exit 1; }
grep -qiE "update keeps settings: *no" result.txt || { echo "Look again: is your name still in app/settings.txt after the update?"; exit 1; }
grep -q "shoplab-tool.log" result.txt || { echo "Something is left behind after the uninstall. Use ls -la."; exit 1; }

@@ lab types-blackbox | types | Black box testing: a decision table | exercise | must | 20
@@ brief
You do not see the code. You only have the rule REQ-09:

*SAVE10 gives 10% from ₹500. FLAT100 gives ₹100 from ₹1000. One coupon for each order. OLD50 has expired.*

Calculate the expected **discount**.
@@ ask
? Subtotal 500, coupon SAVE10
= 50
> 10% of 500. The limit is included.
? Subtotal 499, coupon SAVE10
= 0
> Below the limit, so it is refused.
? Subtotal 1000, coupon FLAT100
= 100
> Exactly the limit.
? Subtotal 1200, first SAVE10, then FLAT100
= 120
> Only the first coupon counts: 10% of 1200.
? Subtotal 2000, coupon OLD50
= 0
> Expired.
? Two conditions, each yes or no. How many rules has the full decision table?
= 4
> 2 times 2.
@@ hint
Read the rule slowly, and write the limit for each coupon.
@@ hint
'From 500' includes 500.
@@ hint
One coupon for each order: the second one is refused.
@@ solution
You found all the expected results from the rule, without code. Now you can run these tests by hand, through the API, or with automation.

@@ lab types-whitebox | types | White box testing: reach every branch | code | should | 25
@@ opts
{"run":"pytest -q","noRunCheck":true,"entry":"test_discount.py"}
@@ brief
Now you **can** see the code. `discount.py` has several paths (branches).

Write tests in `test_discount.py`, so that each path is used and checked at least once. We will break each branch, one at a time. Your tests must notice.
@@ file discount.py
def discount(subtotal, code, expired=False):
    if expired:
        return 0
    if code == "SAVE10" and subtotal >= 500:
        return round(subtotal * 0.10)
    if code == "FLAT100" and subtotal >= 1000:
        return 100
    return 0
@@ file test_discount.py
from discount import discount

def test_save10():
    assert discount(1000, "SAVE10") == 100
@@ hint
Count the ways out of the function: there are four `return` lines.
@@ hint
Each condition has two parts. Test the code name **and** the limit: 499 and 500, 999 and 1000.
@@ hint
Write `assert discount(1000, "SAVE10", expired=True) == 0` and the same kind of test for the other branches.
@@ solution
Four returns and two limits give about seven checks. This is branch coverage. A tool such as `coverage.py` shows which lines you missed.

**Common mistake:** running a line without checking its result. Coverage counts the line, but a bug stays hidden.
@@ solved test_discount.py
import pytest
from discount import discount

@pytest.mark.parametrize("subtotal, code, expired, expected", [
    (500, "SAVE10", False, 50),
    (499, "SAVE10", False, 0),
    (1000, "SAVE10", True, 0),
    (1000, "FLAT100", False, 100),
    (999, "FLAT100", False, 0),
    (2000, "NOPE", False, 0),
])
def test_discount(subtotal, code, expired, expected):
    assert discount(subtotal, code, expired) == expected
@@ check
d=$(mktemp -d); cp test_discount.py $d/; cat > $d/good.py <<'PY'
def discount(subtotal, code, expired=False):
    if expired:
        return 0
    if code == "SAVE10" and subtotal >= 500:
        return round(subtotal * 0.10)
    if code == "FLAT100" and subtotal >= 1000:
        return 100
    return 0
PY
cd $d; cp good.py discount.py; pytest -q test_discount.py > out.txt 2>&1 || { tail -15 out.txt; echo "Your tests fail with the correct code."; exit 1; }
t() { sed "$1" good.py > discount.py; pytest -q test_discount.py > /dev/null 2>&1 && { echo "A broken version survived: $2"; exit 1; }; return 0; }
t 's/if expired:/if False:/' "expired coupons still work."
t 's/>= 500/> 500/' "SAVE10 does not work at exactly 500."
t 's/>= 500/>= 400/' "SAVE10 works below 500."
t 's/return 100/return 10/' "FLAT100 gives only 10."
t 's/>= 1000/>= 900/' "FLAT100 works below 1000."
t '$s/return 0/return 5/' "an unknown coupon gives a discount."
rm -rf $d

@@ lab types-greybox | types | Grey box testing: use the log | terminal | good | 20
@@ brief
A customer says: "My coupon did not work, but the page showed no error." You can't see the code, but you can read `app.log`.

Find the request of customer **u-207** and write the answers in `answer.txt`, one for each line:
1. The status code that the API returned
2. The reason from the log (the text after `reason=`)
@@ file answer.txt

@@ setup
python3 - <<'PY'
import random
random.seed(4)
L=[]
for i in range(400):
    u=random.randint(100,199); L.append(f"2026-06-12 10:{i//60:02d}:{i%60:02d} INFO  request id=r{i} user=u-{u} path=/api/{random.choice(['products','cart','orders'])} code=200")
L[231]="2026-06-12 10:03:51 WARN  coupon id=r231 user=u-207 coupon=OLD50 reason=coupon_expired"
L[232]="2026-06-12 10:03:52 INFO  request id=r231 user=u-207 path=/api/coupon code=400"
L[300]="2026-06-12 10:05:00 ERROR request id=r300 user=u-150 path=/api/orders code=500"
open('app.log','w').write("\n".join(L)+"\n")
PY
@@ hint
`grep` finds lines with a text.
@@ hint
`grep "u-207" app.log`
@@ hint
You see two lines. One has `code=` and the other has `reason=`. Write both values with `echo` or in the editor.
@@ solution
The API refused the coupon correctly with 400 and the reason `coupon_expired`. So the API is right, and the **page** is wrong, because it did not show the message. With the log you know which team must fix it.
@@ solve
grep "u-207" app.log
printf '400\ncoupon_expired\n' > answer.txt
@@ check
l() { grep -v '^ *$' answer.txt | sed -n "$1p"; }
[ "$(grep -vc '^ *$' answer.txt)" = 2 ] || { echo "Write exactly two lines in answer.txt: the status code and the reason."; exit 1; }
l 1 | grep -qw 400 || { echo "Line 1 should be the status code for user u-207."; exit 1; }
l 2 | grep -qi "coupon_expired" || { echo "Line 2 should be the reason from the log."; exit 1; }

@@ lab types-static | types | Static testing: review the requirements | exercise | must | 15
@@ brief
No code exists yet. Read these sentences and find the problems before they cost money.

A. *The search must be fast.*
B. *A password has 8 to 20 characters.*
C. *The customer can cancel the order at any time.* And later: *Shipped orders can't be cancelled.*
D. *The system shows an error message if the PIN code is wrong.*
@@ ask
? What is wrong with A?
+ "Fast" can't be measured
- Nothing
- It is too long
> Better: the list is shown in less than 1 second.
? Which sentence is clear and testable?
- A
+ B
- C
> It has exact limits.
? What is the problem with C?
- A spelling mistake
+ The two sentences contradict each other
> Ask the product owner before anyone writes code.
? What is missing in D?
+ When a PIN is wrong, and the text of the message
- A picture
> "Wrong" needs a rule, such as: not 6 digits.
? Why is a review cheaper than a test?
+ The mistake is found before someone builds on it
- Reviews need no people
> Changing one sentence costs minutes.
@@ hint
Ask for each sentence: could I write an expected result?
@@ hint
Look for words without a number: fast, easy, large, some.
@@ hint
Compare both sentences in C.
@@ solution
A good requirement is clear, complete, testable and does not contradict another one. Asking questions here is real testing.

@@ lab types-datadriven | types | Data-driven testing: one test, many values | code | must | 25
@@ opts
{"run":"pytest -q","mutants":["delivery-499"],"entry":"test_delivery_api.py","must":[["parametrize","Use @pytest.mark.parametrize, so that one test runs with many values."]]}
@@ brief
The file has one test for one value. Turn it into **one** test that runs with several carts.

The helper `delivery_for(items)` gives you the delivery price for a cart. Prices: Notebook (3) = 120, Coffee Mug (7) = 199, Steel Bottle (1) = 499.

The test must catch a shop that charges delivery at exactly 499.
@@ file test_delivery_api.py
import os, uuid, requests, pytest

SHOP = os.environ["SHOP_URL"]

def delivery_for(items):
    head = {"X-Cart-Id": str(uuid.uuid4())}
    for product, quantity in items:
        requests.post(f"{SHOP}/api/cart", json={"productId": product, "quantity": quantity}, headers=head)
    return requests.get(f"{SHOP}/api/cart", headers=head).json()["delivery"]

def test_small_cart_pays_delivery():
    assert delivery_for([(3, 1)]) == 49
@@ hint
Put `@pytest.mark.parametrize("items, expected", [...])` above the test, and use both names as parameters.
@@ hint
Each row is a pair: `([(3, 1)], 49)`. Add a row with one Steel Bottle.
@@ hint
Rows: one Notebook = 49, one Steel Bottle = 0, five Notebooks (600) = 0, two Mugs (398) = 49.
@@ solution
The data is in a table and the steps exist only once. A new case is one new line. In TestNG the same idea is called `@DataProvider`.
@@ solved test_delivery_api.py
import os, uuid, requests, pytest

SHOP = os.environ["SHOP_URL"]

def delivery_for(items):
    head = {"X-Cart-Id": str(uuid.uuid4())}
    for product, quantity in items:
        requests.post(f"{SHOP}/api/cart", json={"productId": product, "quantity": quantity}, headers=head)
    return requests.get(f"{SHOP}/api/cart", headers=head).json()["delivery"]

@pytest.mark.parametrize("items, expected", [
    ([(3, 1)], 49),          # 120
    ([(7, 2)], 49),          # 398
    ([(1, 1)], 0),           # 499, the limit
    ([(3, 5)], 0),           # 600
])
def test_delivery(items, expected):
    assert delivery_for(items) == expected
