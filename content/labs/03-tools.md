@@ lab linux-files | linux | Clean up a messy folder | terminal | must | 20
@@ brief
A colleague left a mess. Make order with commands only:

1. Make the folders `logs` and `reports`.
2. Move all files that end with `.log` into `logs`.
3. Move all files that end with `.html` into `reports`.
4. Delete the file `old.tmp`.
5. Copy `notes.txt` to `notes-backup.txt`.
@@ file notes.txt
Remember to test the cart.
@@ setup
touch app.log error.log cart.log smoke.html regression.html old.tmp
@@ hint
`*` stands for any name. `ls *.log` shows all log files.
@@ hint
`mv *.log logs/` moves them together. `cp from to` copies. `rm` deletes.
@@ hint
`mkdir logs reports`, then two `mv` commands, one `rm` and one `cp`.
@@ solution
`*` saves you a lot of typing. Check with `ls` first, then move or delete.

**Common mistake:** `mv *.log logs` before the folder exists. Then the last file is renamed or you get an error.
@@ solve
mkdir logs reports
mv *.log logs/
mv *.html reports/
rm old.tmp
cp notes.txt notes-backup.txt
ls -R
@@ check
for f in logs/app.log logs/error.log logs/cart.log reports/smoke.html reports/regression.html notes.txt notes-backup.txt; do [ -f "$f" ] || { echo "Missing: $f"; exit 1; }; done
[ -e old.tmp ] && { echo "old.tmp is still there."; exit 1; }
ls *.log *.html > /dev/null 2>&1 && { echo "Some files are still in the main folder."; exit 1; }
cmp -s notes.txt notes-backup.txt || { echo "The backup is different from notes.txt."; exit 1; }

@@ lab linux-logs | linux | Find the problem in a log | terminal | must | 25
@@ brief
Orders failed last night. The file `server.log` has 3000 lines. Nobody wants to read them all.

Write the answers in `answer.txt`, one on each line:
1. How many lines contain `ERROR`?
2. What is the **most common** error text? (for example `db_timeout`)
3. At which time did the **first** ERROR happen? (for example `02:15:09`)
@@ file answer.txt

@@ setup
python3 - <<'PY'
import random
random.seed(11)
L=[]
for i in range(3000):
    t=f"{i//600+1:02d}:{i//10%60:02d}:{i%10*6:02d}"
    L.append(f"2026-06-12 {t} INFO  request_ok")
for i,e in [(777,'payment_timeout')]+[(random.randint(800,2990),random.choice(['payment_timeout','payment_timeout','payment_timeout','db_locked','mail_failed'])) for _ in range(60)]:
    L[i]=L[i].replace("INFO  request_ok","ERROR "+e)
open('server.log','w').write("\n".join(L)+"\n")
PY
@@ hint
`grep -c` counts. `grep ERROR server.log | head -1` shows the first one.
@@ hint
To cut one column use `awk '{print $4}'`. Then `sort | uniq -c | sort -rn`.
@@ hint
`grep ERROR server.log | awk '{print $4}' | sort | uniq -c | sort -rn | head -1`
@@ solution
`uniq -c` counts only equal lines that are next to each other. So you must use `sort` before it. This is the most common mistake.
@@ solve
grep -c ERROR server.log > answer.txt
grep ERROR server.log | awk '{print $4}' | sort | uniq -c | sort -rn | head -1 | awk '{print $2}' >> answer.txt
grep ERROR server.log | head -1 | awk '{print $2}' >> answer.txt
cat answer.txt
@@ check
n=$(grep -c ERROR server.log); first=$(grep ERROR server.log | head -1 | awk '{print $2}')
l() { grep -v '^ *$' answer.txt | sed -n "$1p"; }
[ "$(grep -vc '^ *$' answer.txt)" = 3 ] || { echo "Write exactly three lines in answer.txt, one for each answer."; exit 1; }
l 1 | grep -qw "$n" || { echo "Answer 1 is not right. Count the lines with grep -c."; exit 1; }
{ l 2 | grep -qw payment_timeout && ! l 2 | grep -qE "db_locked|mail_failed"; } || { echo "Answer 2 is not right. Which error text appears most often?"; exit 1; }
l 3 | grep -qw "$first" || { echo "Answer 3 is not right. Look at the first ERROR line."; exit 1; }

@@ lab linux-script | linux | A small check script | code | should | 25
@@ opts
{"run":"bash check.sh good.log","noRunCheck":true,"entry":"check.sh"}
@@ brief
Write `check.sh`. It looks at a log file and decides: good or bad.

- It uses the file name from the first argument: `./check.sh good.log`
- It prints `errors: N`, where N is the number of ERROR lines
- It ends with exit code **1** if there are **more than 3** errors, otherwise **0**
@@ file check.sh
#!/bin/bash
file="$1"
echo "errors: ?"
@@ file good.log
INFO start
ERROR one
INFO end
@@ hint
Save the result of a command in a variable: `count=$(grep -c ERROR "$file")`
@@ hint
Compare numbers with `-gt` (greater than): `if [ "$count" -gt 3 ]; then ...`
@@ hint
Inside the `if` write `exit 1`. After it write `exit 0`.
@@ solution
`$1` is the first argument. `$( )` runs a command and gives you its output. A pipeline can now use your script as a quality gate.
@@ solved check.sh
#!/bin/bash
file="$1"
count=$(grep -c ERROR "$file")
echo "errors: $count"
if [ "$count" -gt 3 ]; then
  exit 1
fi
exit 0
@@ check
d=$(mktemp -d); printf 'ERROR\nERROR\nERROR\nok\n' > $d/three; printf 'ERROR\nERROR\nERROR\nERROR\n' > $d/four; echo ok > $d/none
out=$(bash check.sh $d/three) || { echo "3 errors are still allowed, but your script ended with an error."; exit 1; }
echo "$out" | grep -q "errors: 3" || { echo "For a file with 3 errors it must print 'errors: 3'. It printed: $out"; exit 1; }
bash check.sh $d/four > /dev/null && { echo "With 4 errors the exit code must be 1."; exit 1; }
bash check.sh $d/none > /dev/null || { echo "With 0 errors the exit code must be 0."; exit 1; }
exit 0

@@ lab git-commit | git | Your first commits | terminal | must | 20
@@ brief
Put your test project under Git.

1. Make this folder a Git repository.
2. Make a file `.gitignore` that ignores the folder `reports/` and the file `.env`.
3. Commit `test_cart.py` and `.gitignore` with a clear message (at least 3 words).
4. Add the line `# REQ-07` to `test_cart.py`, and make a **second** commit.

The file `.env` has a password. It must **never** be in a commit.
@@ file test_cart.py
def test_cart_limit():
    assert 10 <= 10
@@ file .env
PASSWORD=secret-123
@@ setup
mkdir -p reports; echo report > reports/r.html
@@ hint
`git init` starts. Write `.gitignore` **before** the first `git add`.
@@ hint
`.gitignore` has two lines: `reports/` and `.env`. Then `git add test_cart.py .gitignore`.
@@ hint
`git commit -m "Add cart limit test"`. Then change the file, `git add test_cart.py`, and commit again.
@@ solution
`git status` after each step shows you what happens.

**Common mistake:** `git add .` before `.gitignore` exists. Then the password is in the history for ever.
@@ solve
git init
printf 'reports/\n.env\n' > .gitignore
git add test_cart.py .gitignore
git commit -m "Add first cart limit test"
echo "# REQ-07" >> test_cart.py
git add test_cart.py
git commit -m "Link cart test to REQ-07"
git log --oneline
@@ check
[ -d .git ] || { echo "This folder is not a Git repository yet."; exit 1; }
git log --all --name-only --format= | grep -qE '(^|/)\.env$' && { echo "The file .env is in your history. Press Reset lab and write .gitignore first."; exit 1; }
git log --all --name-only --format= | grep -q '^reports/' && { echo "The folder reports/ was committed. Ignore it."; exit 1; }
[ "$(git rev-list --count HEAD 2>/dev/null || echo 0)" -ge 2 ] || { echo "Two commits are needed."; exit 1; }
git ls-files | grep -qx .gitignore || { echo "Commit the file .gitignore too."; exit 1; }
git check-ignore -q .env && git check-ignore -q reports/r.html || { echo ".gitignore must contain reports/ and .env"; exit 1; }
git show HEAD:test_cart.py 2>/dev/null | grep -q "REQ-07" || { echo "The second commit must add # REQ-07 to test_cart.py."; exit 1; }
git log --format=%s | awk 'NF<3{b=1} END{exit b}' || { echo "Write clearer commit messages, with at least 3 words."; exit 1; }

@@ lab git-conflict | git | Solve a merge conflict | terminal | must | 25
@@ brief
You changed the timeout in the branch `test/longer-timeout`. At the same time a teammate changed the same line on `main`.

1. You are on `main`. Merge the branch `test/longer-timeout`.
2. Git shows a conflict in `config.py`. Keep **TIMEOUT = 15** and **also** keep the `RETRIES` line of your teammate.
3. Finish the merge with a commit.
@@ setup
git init -q -b main
printf 'TIMEOUT = 5\nBROWSER = "chrome"\n' > config.py; git add .; git commit -qm "Add test config"
git switch -qc test/longer-timeout; printf 'TIMEOUT = 15\nBROWSER = "chrome"\n' > config.py; git commit -qam "Use a longer timeout for slow pages"
git switch -q main; printf 'TIMEOUT = 8\nRETRIES = 1\nBROWSER = "chrome"\n' > config.py; git commit -qam "Add retries"
@@ hint
`git merge test/longer-timeout`, then `git status` shows the file with the conflict.
@@ hint
Open `config.py` in the editor. Delete the lines with `<<<<<<<`, `=======` and `>>>>>>>`, and keep the right text.
@@ hint
The file must have three lines: `TIMEOUT = 15`, `RETRIES = 1`, `BROWSER = "chrome"`. Save it. Then `git add config.py` and `git commit -m "Merge longer timeout"`.
@@ solution
Git can't know which number is right. You decide, save the file, add and commit. After a merge, always run the tests.
@@ solve
git merge test/longer-timeout || true
printf 'TIMEOUT = 15\nRETRIES = 1\nBROWSER = "chrome"\n' > config.py
git add config.py
git commit -m "Merge longer timeout"
git log --oneline --graph
@@ check
grep -qE '<<<<<<<|=======|>>>>>>>' config.py && { echo "The conflict markers are still in config.py."; exit 1; }
[ -f .git/MERGE_HEAD ] && { echo "Almost done. Finish the merge with git add and git commit."; exit 1; }
git merge-base --is-ancestor test/longer-timeout main || { echo "The branch is not merged into main yet."; exit 1; }
git show main:config.py > /tmp/c.$$; python3 - /tmp/c.$$ <<'PY' || exit 1
import sys; d={}; exec(open(sys.argv[1]).read(),d)
if d.get('TIMEOUT')!=15: sys.exit("TIMEOUT must be 15.")
if d.get('RETRIES')!=1: sys.exit("The RETRIES line of your teammate is missing.")
PY
rm -f /tmp/c.$$

@@ lab git-pr | git | Branch, push and pull request | terminal | must | 30
@@ brief
Work like in a real team. The "server" is the remote `origin`.

1. Make a branch named `test/SHOP-104-coupon`.
2. Write a test file `test_coupon.py` with at least one test function.
3. Commit it, with `SHOP-104` in the message.
4. Push the branch to `origin`.
5. Write the pull request text in `pr.md`, with the headings `## What`, `## Why` and `## How tested`. (Do not commit this file.)
@@ setup
git init -q --bare .remote
git init -q -b main; printf '.remote/\npr.md\n' > .gitignore; echo "# ShopLab tests" > README.md; git add .; git commit -qm "Start the project"; git remote add origin "$PWD/.remote"; git push -q -u origin main
@@ hint
`git switch -c name` makes a branch and goes there.
@@ hint
A test function starts with `test_`. Push with `git push -u origin test/SHOP-104-coupon`.
@@ hint
`pr.md` needs three headings, and one or two sentences below each.
@@ solution
The ticket number is in the branch, the commit and the pull request. So everyone can follow a line of code back to the reason.
@@ solve
git switch -c test/SHOP-104-coupon
printf 'def test_coupon_once():\n    used = ["SAVE10"]\n    assert len(used) == 1\n' > test_coupon.py
git add test_coupon.py
git commit -m "SHOP-104 Add test for one coupon per order"
git push -u origin test/SHOP-104-coupon
printf '## What\nA test that a coupon can be used only once.\n\n## Why\nSHOP-104: customers got the discount twice.\n\n## How tested\nI ran pytest locally. It is green, and red when I plant the bug.\n' > pr.md
@@ check
b=test/SHOP-104-coupon
git rev-parse -q --verify $b > /dev/null || { echo "The branch $b does not exist."; exit 1; }
git ls-remote --heads origin $b | grep -q . || { echo "The branch is not on origin yet. Push it."; exit 1; }
git show origin/$b:test_coupon.py 2>/dev/null | grep -q "def test_" || { echo "test_coupon.py with a test function is not in the pushed branch."; exit 1; }
git log main..origin/$b --format=%s | grep -q "SHOP-104" || { echo "The commit message needs the ticket number SHOP-104."; exit 1; }
git log main --format=%s | grep -q "SHOP-104" && { echo "Your commit is on main. It should be only on the branch."; exit 1; }
[ -f pr.md ] || { echo "Write the pull request text in pr.md."; exit 1; }
for h in "## What" "## Why" "## How tested"; do grep -qi "^$h" pr.md || { echo "The heading '$h' is missing in pr.md."; exit 1; }; done
[ "$(wc -w < pr.md)" -ge 20 ] || { echo "Write a bit more in pr.md, so that the reviewer understands it."; exit 1; }

@@ lab sql-select | sql | Ask the database | code | must | 25
@@ opts
{"run":"for f in q1 q2 q3; do echo \"-- $f\"; sqlite3 -header -column shop.db < $f.sql; done","noRunCheck":true,"entry":"q1.sql"}
@@ brief
The database `shop.db` has the table `users(id, name, email, phone, city)`.

Write one query in each file:
- `q1.sql`: the **name** of all users in the city `Pune`, sorted by name
- `q2.sql`: the **name** of all users **without** a phone number
- `q3.sql`: each **email** that is used more than once
@@ file q1.sql
SELECT * FROM users;
@@ file q2.sql
SELECT name FROM users;
@@ file q3.sql
SELECT email FROM users;
@@ setup
sqlite3 shop.db "CREATE TABLE users(id INTEGER PRIMARY KEY, name TEXT, email TEXT, phone TEXT, city TEXT); INSERT INTO users(name,email,phone,city) VALUES('Ravi','ravi@x.test','98111','Delhi'),('Meera','meera@x.test',NULL,'Pune'),('Asha','asha@x.test','98222','Pune'),('John','john@x.test','98333','Mumbai'),('Johnny','john@x.test',NULL,'Mumbai'),('Zoya','zoya@x.test','98444','Pune');"
@@ hint
`WHERE` chooses rows, and `ORDER BY` sorts.
@@ hint
A missing value is `NULL`. Use `IS NULL`.
@@ hint
For duplicates: `GROUP BY email HAVING COUNT(*) > 1`.
@@ solution
**Common mistake:** `phone = NULL` finds nothing, because NULL is never equal to anything.
@@ solved q1.sql
SELECT name FROM users WHERE city = 'Pune' ORDER BY name;
@@ solved q2.sql
SELECT name FROM users WHERE phone IS NULL;
@@ solved q3.sql
SELECT email FROM users GROUP BY email HAVING COUNT(*) > 1;
@@ check
r() { sqlite3 shop.db < $1 2>&1 | tr '\n' ' '; }
[ "$(r q1.sql)" = "Asha Meera Zoya " ] || { echo "q1.sql returns: $(r q1.sql)"; echo "Expected: only the names of the users in Pune, from A to Z."; exit 1; }
[ "$(sqlite3 shop.db < q2.sql 2>&1 | sort | tr '\n' ' ')" = "Johnny Meera " ] || { echo "q2.sql returns: $(r q2.sql)"; echo "Expected: only the names without a phone."; exit 1; }
[ "$(r q3.sql)" = "john@x.test " ] || { echo "q3.sql returns: $(r q3.sql)"; echo "Expected: only the email that is used twice."; exit 1; }
# The same queries on other data
d=$(mktemp -u); sqlite3 $d "CREATE TABLE users(id INTEGER PRIMARY KEY, name TEXT, email TEXT, phone TEXT, city TEXT); INSERT INTO users(name,email,phone,city) VALUES('Tara','t@x.test','1','Pune'),('Bala','b@x.test','2','Pune'),('Kiran','t@x.test',NULL,'Delhi');"
o() { sqlite3 $d < $1 2>&1 | tr '\n' ' '; }
[ "$(o q1.sql)$(o q2.sql)$(o q3.sql)" = "Bala Tara Kiran t@x.test " ] || { echo "Your queries work only for this data. Do not write the results into the query."; exit 1; }

@@ lab sql-join | sql | Find broken data with joins | code | must | 30
@@ opts
{"run":"for f in q1 q2 q3; do echo \"-- $f\"; sqlite3 -header -column shop.db < $f.sql; done","noRunCheck":true,"entry":"q1.sql"}
@@ brief
Tables: `users(id, name)`, `orders(id, user_id, total)`, `products(name, price)`.

- `q1.sql`: the **id** of each order whose customer does not exist
- `q2.sql`: the **name** of each user without any order
- `q3.sql`: the **second highest price** (one number)
@@ file q1.sql
SELECT id FROM orders;
@@ file q2.sql
SELECT name FROM users;
@@ file q3.sql
SELECT price FROM products;
@@ setup
sqlite3 shop.db "CREATE TABLE users(id INTEGER PRIMARY KEY,name TEXT);CREATE TABLE orders(id INTEGER PRIMARY KEY,user_id INT,total INT);CREATE TABLE products(name TEXT,price INT);INSERT INTO users VALUES(1,'Ravi'),(2,'Meera'),(3,'Asha'),(4,'John');INSERT INTO orders VALUES(10,1,499),(11,2,120),(12,9,899),(13,1,650),(14,7,50);INSERT INTO products VALUES('Shoes',2499),('Jacket',1799),('Bag',1299),('Boots',2499);"
@@ hint
A `LEFT JOIN` keeps all rows of the first table. Missing partners are NULL.
@@ hint
`FROM orders o LEFT JOIN users u ON u.id = o.user_id WHERE u.id IS NULL`. For q2 start with the users.
@@ hint
For q3: the highest price that is smaller than the highest price. Two products share the highest price, so be careful.
@@ solution
`LEFT JOIN` with `IS NULL` is the standard way to find something that is missing. For q3 a simple `LIMIT 1 OFFSET 1` gives 2499 again, because two products have that price. Use `MAX` below `MAX`, or `DISTINCT`.
@@ solved q1.sql
SELECT o.id FROM orders o LEFT JOIN users u ON u.id = o.user_id WHERE u.id IS NULL;
@@ solved q2.sql
SELECT u.name FROM users u LEFT JOIN orders o ON o.user_id = u.id WHERE o.id IS NULL;
@@ solved q3.sql
SELECT MAX(price) FROM products WHERE price < (SELECT MAX(price) FROM products);
@@ check
s() { sqlite3 shop.db < $1 2>&1 | sort | tr '\n' ' '; }
[ "$(s q1.sql)" = "12 14 " ] || { echo "q1.sql returns: $(s q1.sql)"; exit 1; }
[ "$(s q2.sql)" = "Asha John " ] || { echo "q2.sql returns: $(s q2.sql)"; exit 1; }
[ "$(s q3.sql)" = "1799 " ] || { echo "q3.sql returns: $(s q3.sql)"; echo "Two products share the highest price."; exit 1; }
# The same queries on other data
d=$(mktemp -u); sqlite3 $d "CREATE TABLE users(id INTEGER PRIMARY KEY,name TEXT);CREATE TABLE orders(id INTEGER PRIMARY KEY,user_id INT,total INT);CREATE TABLE products(name TEXT,price INT);INSERT INTO users VALUES(1,'Tara'),(2,'Bala');INSERT INTO orders VALUES(5,1,10),(6,8,20);INSERT INTO products VALUES('a',70),('b',30),('c',70),('d',20);"
o() { sqlite3 $d < $1 2>&1 | tr '\n' ' '; }
[ "$(o q1.sql)$(o q2.sql)$(o q3.sql)" = "6 Bala 30 " ] || { echo "Your queries work only for this data. Do not write the results into the query."; exit 1; }

@@ lab api-first | api | Talk to the API by hand | exercise | must | 25
@@ brief
Open the **API client** page in a second tab. It sends requests to your own shop. Try these and write down what you see:

1. `GET /api/products?search=lamp`
2. `GET /api/products/9999`
3. `GET /api/orders` without logging in
4. `POST /api/login` with the body `{"email":"ravi@shoplab.test","password":"Test@123"}`
5. `POST /api/cart` with the body `{"productId":1,"quantity":11}`
@@ ask
? Request 1: what is the price of the lamp?
= 899
> It is in items[0].price.
? Request 2: which status code do you get?
= 404
> The product does not exist.
? Request 3: which status code do you get?
= 401
> The server does not know who you are.
? Request 4: what is the name of the field that you need for the next requests?
= token
> Send it as: Authorization: Bearer <token>.
? Request 5: which status code do you get?
= 400
> The limit is 10, so the data is wrong.
? Which code do you expect when a product is added to the cart correctly?
= 201
> Something new was created.
@@ hint
Choose the method in the list, write the path, and press Send.
@@ hint
The status code is at the top of the answer. For POST write the body as JSON, with double quotes.
@@ hint
Do all five requests. Every answer is on the screen.
@@ solution
401 = who are you, 404 = not found, 400 = wrong data. If you remember only three codes, remember these. And any 500 is worth a bug report.

@@ lab api-code | api | Write API tests in Python | code | must | 40
@@ opts
{"run":"pytest -q","mutants":["idor-order","qty-11","status-404"],"entry":"test_api.py"}
@@ brief
Write tests that protect three rules. Each one must fail when the shop breaks the rule.

1. A product that does not exist gives **404** (REQ-13).
2. The cart refuses the quantity **11** with **400** (REQ-07).
3. Ravi can't read order **1001**, because it belongs to Meera (REQ-12).

The fixture `auth` logs Ravi in.
@@ file test_api.py
import os, uuid, requests, pytest

SHOP = os.environ["SHOP_URL"]

@pytest.fixture
def auth():
    r = requests.post(f"{SHOP}/api/login", json={"email": "ravi@shoplab.test", "password": "Test@123"})
    return {"Authorization": "Bearer " + r.json()["token"]}

def test_products_are_listed():
    r = requests.get(f"{SHOP}/api/products")
    assert r.status_code == 200
    assert r.json()["total"] == 10

# 1. product 9999
# 2. quantity 11
# 3. order 1001
@@ hint
Every test: send a request, then `assert r.status_code == ...`
@@ hint
For the order use the fixture: `def test_other_order(auth):` and `headers=auth`.
@@ hint
`r = requests.post(f"{SHOP}/api/cart", json={"productId": 1, "quantity": 11}, headers={"X-Cart-Id": str(uuid.uuid4())})`
@@ solution
Also test that Ravi **can** read his own order 1002. Otherwise an API that refuses everything would pass your test.
@@ solved test_api.py
import os, uuid, requests, pytest

SHOP = os.environ["SHOP_URL"]

@pytest.fixture
def auth():
    r = requests.post(f"{SHOP}/api/login", json={"email": "ravi@shoplab.test", "password": "Test@123"})
    return {"Authorization": "Bearer " + r.json()["token"]}

def test_products_are_listed():
    r = requests.get(f"{SHOP}/api/products")
    assert r.status_code == 200
    assert r.json()["total"] == 10

def test_missing_product_is_404():
    assert requests.get(f"{SHOP}/api/products/9999").status_code == 404

def test_eleven_pieces_are_refused():
    r = requests.post(f"{SHOP}/api/cart", json={"productId": 1, "quantity": 11}, headers={"X-Cart-Id": str(uuid.uuid4())})
    assert r.status_code == 400
    assert "10" in r.json()["error"]

def test_own_order_is_visible(auth):
    assert requests.get(f"{SHOP}/api/orders/1002", headers=auth).status_code == 200

def test_order_of_another_customer_is_hidden(auth):
    assert requests.get(f"{SHOP}/api/orders/1001", headers=auth).status_code in (403, 404)

@@ lab prog-python | prog | Python: three small functions | code | must | 35
@@ opts
{"run":"pytest -q test_example.py","noRunCheck":true,"entry":"tools.py"}
@@ brief
Write three functions in `tools.py`. They are common interview tasks.

- `count_words(text)`: returns a dictionary. `"Cart cart pay"` → `{"cart": 2, "pay": 1}` (ignore capital letters)
- `duplicates(items)`: returns a sorted list of values that appear more than once
- `summary(results)`: gets `["pass", "fail", "pass"]` and returns the text `"2 of 3 passed"`
@@ file tools.py
def count_words(text):
    return {}

def duplicates(items):
    return []

def summary(results):
    return ""
@@ file test_example.py
from tools import count_words, duplicates, summary

def test_count_words():
    assert count_words("Cart cart pay") == {"cart": 2, "pay": 1}

def test_duplicates():
    assert duplicates([3, 1, 3, 2, 1]) == [1, 3]

def test_summary():
    assert summary(["pass", "fail", "pass"]) == "2 of 3 passed"
@@ hint
`text.lower().split()` gives a list of words in small letters.
@@ hint
`counts[w] = counts.get(w, 0) + 1` counts. For duplicates use `items.count(x) > 1` and a `set`.
@@ hint
`f"{results.count('pass')} of {len(results)} passed"`
@@ solution
In an interview say aloud what you do, then test empty input: `count_words("")` must give `{}`.
@@ solved tools.py
def count_words(text):
    counts = {}
    for w in text.lower().split():
        counts[w] = counts.get(w, 0) + 1
    return counts

def duplicates(items):
    return sorted({x for x in items if items.count(x) > 1})

def summary(results):
    return f"{results.count('pass')} of {len(results)} passed"
@@ check
python3 - <<'PY'
import sys; sys.path.insert(0,'.')
from tools import *
def t(name,got,want):
    if got!=want: sys.exit(f"{name}\n  got:      {got!r}\n  expected: {want!r}")
t('count_words("Cart cart pay")',count_words("Cart cart pay"),{"cart":2,"pay":1})
t('count_words("")',count_words(""),{})
t('duplicates([3,1,3,2,1])',duplicates([3,1,3,2,1]),[1,3])
t('duplicates(["a","b"])',duplicates(["a","b"]),[])
t('summary of pass, fail, pass',summary(["pass","fail","pass"]),"2 of 3 passed")
t('summary of an empty list',summary([]),"0 of 0 passed")
PY

@@ lab prog-java | prog | Java: a small cart class | code | should | 40
@@ opts
{"tier":"full","run":"javac Cart.java Main.java && java Main","noRunCheck":true,"entry":"Cart.java"}
@@ brief
Finish the class `Cart.java`:

- `add(String name, int price)` saves a product
- `total()` returns the sum of all prices
- `has(String name)` is true when the product is in the cart (compare text the right way!)
- `delivery()` returns 0 from a total of 499, otherwise 49
@@ file Cart.java
import java.util.ArrayList;
import java.util.List;

public class Cart {
    private final List<String> names = new ArrayList<>();
    private final List<Integer> prices = new ArrayList<>();

    public void add(String name, int price) {
    }

    public int total() {
        return 0;
    }

    public boolean has(String name) {
        return false;
    }

    public int delivery() {
        return 0;
    }
}
@@ file Main.java
public class Main {
    public static void main(String[] args) {
        Cart cart = new Cart();
        cart.add("Notebook", 120);
        System.out.println("total " + cart.total() + ", delivery " + cart.delivery() + ", has Notebook: " + cart.has("Notebook"));
    }
}
@@ hint
`names.add(name);` puts a value into a list.
@@ hint
For the total use a loop: `for (int p : prices) sum += p;`
@@ hint
`names.contains(name)` uses `equals()` inside. Or write a loop with `n.equals(name)`. Never use `==` for text.
@@ solution
The lists are `private`, so others can use them only through your methods. This is encapsulation, and Page Objects use the same idea.
@@ solved Cart.java
import java.util.ArrayList;
import java.util.List;

public class Cart {
    private final List<String> names = new ArrayList<>();
    private final List<Integer> prices = new ArrayList<>();

    public void add(String name, int price) {
        names.add(name);
        prices.add(price);
    }

    public int total() {
        int sum = 0;
        for (int p : prices) sum += p;
        return sum;
    }

    public boolean has(String name) {
        return names.contains(name);
    }

    public int delivery() {
        return total() >= 499 ? 0 : 49;
    }
}
@@ check
d=$(mktemp -d); cp Cart.java $d/; cat > $d/T.java <<'J'
public class T { static void t(String n, Object g, Object w) { if (!g.equals(w)) { System.out.println(n + ": got " + g + ", expected " + w); System.exit(1); } }
 public static void main(String[] a) { Cart c = new Cart(); c.add("Notebook", 120); c.add("Mug", 378); t("total", c.total(), 498); t("delivery at 498", c.delivery(), 49); c.add("Pen", 1); t("delivery at 499", c.delivery(), 0); t("has Mug", c.has(new String("Mug")), true); t("has Lamp", c.has("Lamp"), false); } }
J
cd $d && javac Cart.java T.java 2>&1 && java T; r=$?; rm -rf $d; exit $r

@@ lab prog-js | prog | JavaScript: arrays and await | code | must | 30
@@ opts
{"run":"node main.js","noRunCheck":true,"entry":"tools.js"}
@@ brief
Cypress and Playwright need three JavaScript skills. Finish `tools.js`:

- `names(products)`: a list with only the names
- `cheap(products, max)`: products with a price **below** max
- `loadPrice(api, id)`: `api(id)` returns a **promise** with a product. Wait for it and return its price.
@@ file tools.js
const names = (products) => [];
const cheap = (products, max) => [];
async function loadPrice(api, id) {
  const product = api(id);
  return product.price;
}
module.exports = { names, cheap, loadPrice };
@@ file main.js
const { names, cheap, loadPrice } = require('./tools');
const list = [{ name: 'Lamp', price: 899 }, { name: 'Mug', price: 199 }];
const api = (id) => new Promise((done) => setTimeout(() => done(list[id]), 50));
console.log(names(list), cheap(list, 500));
loadPrice(api, 0).then((p) => console.log('price', p));
@@ hint
`map` changes each element. `filter` keeps some elements.
@@ hint
`products.map(p => p.name)` and `products.filter(p => p.price < max)`
@@ hint
`loadPrice` prints `undefined`, because one word is missing before `api(id)`.
@@ solution
Without `await`, `product` is a promise and not the product, so `product.price` is `undefined`. You will see this mistake many times in real tests.
@@ solved tools.js
const names = (products) => products.map((p) => p.name);
const cheap = (products, max) => products.filter((p) => p.price < max);
async function loadPrice(api, id) {
  const product = await api(id);
  return product.price;
}
module.exports = { names, cheap, loadPrice };
@@ check
node -e '
const t=require("./tools.js"),L=[{name:"A",price:5},{name:"B",price:10}],eq=(n,g,w)=>{if(JSON.stringify(g)!==JSON.stringify(w)){console.log(n+": got "+JSON.stringify(g)+", expected "+JSON.stringify(w));process.exit(1)}};
eq("names",t.names(L),["A","B"]);eq("cheap below 10",t.cheap(L,10),[L[0]]);
t.loadPrice(async i=>L[i],1).then(p=>eq("loadPrice",p===undefined?null:p,10)).catch(e=>{console.log(e.message);process.exit(1)});'
