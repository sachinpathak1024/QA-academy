{"module":"sql"}
@@ deep sql-select
### The order in which the database works
You write `SELECT ... FROM ... WHERE ... GROUP BY ... HAVING ... ORDER BY ... LIMIT`. The database works in another order:

1. **FROM / JOIN**: take the tables
2. **WHERE**: throw rows away
3. **GROUP BY**: make groups
4. **HAVING**: throw groups away
5. **SELECT**: choose the columns
6. **ORDER BY**: sort
7. **LIMIT**: cut

This explains many things. `WHERE COUNT(*) > 1` is impossible, because counting happens later. That is the job of `HAVING`.

### An example with real rows
| id | customer | city | total |
|---|---|---|---|
| 1 | Ravi | Delhi | 499 |
| 2 | Meera | Pune | 899 |
| 3 | Ravi | Delhi | 120 |
| 4 | Asha | Pune | NULL |

```sql
SELECT customer, COUNT(*) AS orders, SUM(total) AS money
FROM orders
GROUP BY customer;
```
Result: Ravi 2 orders, 619; Meera 1, 899; Asha 1, NULL.

### NULL is a trap
- `total = NULL` is never true. Write `IS NULL`.
- `total <> 499` does **not** return Asha. "Unknown" is not "different".
- `COUNT(*)` counts 4 rows, but `COUNT(total)` counts 3, without the NULL.
- `AVG(total)` divides by 3 and not by 4.

Real bugs hide here: a report shows an average that is too high, because empty values are ignored. `COALESCE(total, 0)` replaces NULL with 0.

### LIKE
`%` stands for any text, and `_` stands for exactly one letter. `LIKE '%@gmail.com'` finds all Gmail addresses, `LIKE 'r_vi'` finds ravi and revi.

### Questions a tester asks with SELECT
How many rows are there before and after my action? Is the newest order mine (`ORDER BY id DESC LIMIT 1`)? Are there values that should be impossible (`WHERE qty < 1 OR qty > 10`)? The last kind finds old bugs in seconds.
@@ yaad sql-select
- Likhne ka order: SELECT, FROM, WHERE, GROUP BY, HAVING, ORDER BY. **Chalne ka order**: FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY.
- **WHERE** = rows par filter (group se **pehle**). **HAVING** = group par filter (**baad** mein).
- **NULL** = "pata nahi". `= NULL` kabhi kaam nahi karta, **`IS NULL`** likho.
- `COUNT(*)` sab ginta hai, `COUNT(column)` NULL ko chhod deta hai.
- Duplicate: `GROUP BY email HAVING COUNT(*) > 1`.
@@ deep sql-join
### See a join with small tables
**users**: 1 Ravi, 2 Meera, 3 Asha. **orders**: 10 → user 1, 11 → user 1, 12 → user 9 (does not exist).

| Join | Result |
|---|---|
| `users INNER JOIN orders` | Ravi-10, Ravi-11 |
| `users LEFT JOIN orders` | Ravi-10, Ravi-11, Meera-NULL, Asha-NULL |
| `users RIGHT JOIN orders` | Ravi-10, Ravi-11, NULL-12 |
| `users FULL JOIN orders` | all of these together |

Look at Ravi: one user became **two rows**. This is normal, but it causes a famous bug. If you join orders with items *and* payments, each item meets each payment, and the sum is suddenly double. When a sum looks too high, look for a join that multiplies rows.

### A bug that a wrong join hides
A report lists "orders with customer name" with an INNER JOIN. Order 12 has no customer, so it silently disappears, and the total of the day is too low. Nobody sees an error. Test it: compare `SELECT COUNT(*) FROM orders` with the number of rows in the report.

### LEFT JOIN with a condition
```sql
SELECT u.name, o.id
FROM users u
LEFT JOIN orders o ON o.user_id = u.id AND o.status = 'Placed';
```
The condition is in `ON`, and so users without such an order stay in the list. If you write it in `WHERE o.status = 'Placed'`, the NULL rows are thrown away, and your LEFT JOIN became an INNER JOIN. This is a popular interview trap.

### Before each UPDATE
```sql
SELECT * FROM orders WHERE status = 'Test';      -- 1. look
BEGIN;                                           -- 2. start a transaction
UPDATE orders SET status = 'Cancelled' WHERE status = 'Test';
SELECT COUNT(*) FROM orders WHERE status = 'Cancelled';  -- 3. check
ROLLBACK;                                        -- 4. or COMMIT, if it is right
```
@@ yaad sql-join
- **INNER** = dono taraf match. **LEFT** = left ke **sab** + match nahi to NULL.
- "Jinke paas order **nahi** hai" = LEFT JOIN + `WHERE o.id IS NULL`. Yeh ratt lo, har interview mein aata hai.
- Sum double aa raha hai? **Join ne rows multiply** kar di.
- LEFT JOIN ki condition **ON** mein likho. WHERE mein likhi to INNER ban jata hai.
- UPDATE/DELETE se pehle **wahi WHERE ke saath SELECT** chalao.

@@ lesson sql-group | Summaries, CASE and dates | should | 30
Managers ask questions such as "How many orders per day, and how many were cancelled?" Reports answer them, and testers check the reports with SQL.

### Several numbers in one query
```sql
SELECT status, COUNT(*) AS n, SUM(total) AS money, MIN(total), MAX(total)
FROM orders
GROUP BY status
ORDER BY n DESC;
```
Rule: each column in `SELECT` is either in `GROUP BY` or inside a function such as `SUM`. SQLite and old MySQL accept other columns and return *any* value. Such a query looks right and is wrong.

### CASE: if and else in SQL
```sql
SELECT id, total,
  CASE WHEN total >= 1000 THEN 'big'
       WHEN total >= 499  THEN 'normal'
       ELSE 'small' END AS size
FROM orders;
```
The first true line wins, so the order is important.

Counting with CASE gives you a small table in one line:
```sql
SELECT COUNT(*) AS all_orders,
       SUM(CASE WHEN status = 'Cancelled' THEN 1 ELSE 0 END) AS cancelled,
       ROUND(100.0 * SUM(CASE WHEN status = 'Cancelled' THEN 1 ELSE 0 END) / COUNT(*), 1) AS percent
FROM orders;
```
Note the `100.0`. With `100` many databases calculate with whole numbers, and 1/3 becomes 0. A classic bug in reports.

### Dates
```sql
SELECT DATE(created) AS day, COUNT(*) FROM orders GROUP BY DATE(created);
SELECT * FROM orders WHERE created >= '2026-06-01' AND created < '2026-07-01';
```
Use "from the 1st, and *before* the next 1st". With `BETWEEN '2026-06-01' AND '2026-06-30'` you lose nearly all orders of 30 June, because '2026-06-30' means midnight at the *start* of this day.

Another trap is the time zone. An order at 01:00 in India is still the day before in UTC. If a report differs by a few orders each day, check this first.

### Compare a report with the source
1. Read the number in the report.
2. Write your own query from the requirement, and don't copy the query of the developer.
3. Compare the totals.
4. If they differ, compare per day, then per order, until you find the one row that makes the difference.
@@ yaad sql-group
- SELECT ka har column ya to **GROUP BY** mein ho, ya **function** (SUM, COUNT) ke andar.
- **CASE WHEN** = SQL ka if-else. Pehli sach line jeetti hai.
- Percent mein `100.0` likho, `100` nahi, warna 0 aa sakta hai.
- Date range: **`>= 1 June AND < 1 July`**. BETWEEN last din kha jata hai.
- Report galat? Total → per day → per order, dhoondhte dhoondhte ek row tak jao.

@@ lesson sql-sub | Subqueries, CTE and window functions | should | 35
### A query inside a query
```sql
-- products that cost more than the average
SELECT name, price FROM products
WHERE price > (SELECT AVG(price) FROM products);

-- users who never ordered
SELECT name FROM users u
WHERE NOT EXISTS (SELECT 1 FROM orders o WHERE o.user_id = u.id);
```
`NOT EXISTS` is safer than `NOT IN`. If the inner list of `NOT IN` contains one NULL, the result is always empty. Nobody understands why, until they know this rule.

### CTE: give a step a name
```sql
WITH per_user AS (
  SELECT user_id, COUNT(*) AS n, SUM(total) AS money
  FROM orders GROUP BY user_id
)
SELECT u.name, p.n, p.money
FROM per_user p JOIN users u ON u.id = p.user_id
WHERE p.money > 1000;
```
`WITH` makes a temporary result that you can use like a table. Long queries become readable, one step after another. In an interview this looks very professional.

### Window functions: calculate, but keep all rows
`GROUP BY` squeezes rows together. A **window function** writes the result next to each row.

```sql
SELECT user_id, id, total,
  ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY total DESC) AS place
FROM orders;
```
Read: for each user (`PARTITION BY`), sort by total, and number the rows.

| Function | For the values 900, 900, 500 |
|---|---|
| `ROW_NUMBER()` | 1, 2, 3 |
| `RANK()` | 1, 1, 3 |
| `DENSE_RANK()` | 1, 1, 2 |

### Three famous interview tasks
**The biggest order of each customer:**
```sql
WITH ranked AS (
  SELECT *, ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY total DESC) AS place FROM orders
)
SELECT user_id, id, total FROM ranked WHERE place = 1;
```
**The second highest salary** (also right when two people share the first place):
```sql
SELECT DISTINCT salary FROM (
  SELECT salary, DENSE_RANK() OVER (ORDER BY salary DESC) AS r FROM staff
) t WHERE r = 2;
```
**Find duplicates and keep the first one:** number the rows with `PARTITION BY email ORDER BY id`. All rows with a number above 1 are the copies.
@@ yaad sql-sub
- **Subquery** = query ke andar query. "Average se mehnga" = `price > (SELECT AVG(price) ...)`.
- `NOT IN` + NULL = result **khali**. Isliye **`NOT EXISTS`** use karo.
- **CTE (`WITH`)** = step ko naam do, query saaf dikhegi.
- **Window function** = GROUP BY jaisa hisaab, par **rows gayab nahi hoti**.
- 900, 900, 500 → ROW_NUMBER 1,2,3 | RANK 1,1,3 | **DENSE_RANK 1,1,2**. Second highest = DENSE_RANK = 2.

@@ lesson sql-testing | Testing a database: keys, rules and transactions | should | 30
### Rules that live in the database
| Rule | Meaning | Test |
|---|---|---|
| **PRIMARY KEY** | Each row has its own number | Two rows with the same id: refused |
| **FOREIGN KEY** | The order belongs to an existing user | Order for user 9999: refused |
| **UNIQUE** | No value twice | Same email twice: refused |
| **NOT NULL** | Must have a value | Empty name: refused |
| **CHECK** | Own rule | `CHECK (qty BETWEEN 1 AND 10)` |

Why are they important, if the application checks the same? Because data also arrives from imports, scripts and other programs. The database is the last door.

### CRUD test for one function
Take "change my address":
1. **Read** before: `SELECT address FROM users WHERE id = 1;`
2. Change it in the application.
3. **Read** after: new value in this row, and **only** in this row: `SELECT COUNT(*) FROM users WHERE address = '...'` is 1.
4. Are related things right? Old orders keep the *old* address.

The fourth point finds real bugs. An invoice from last year must not change when a customer moves.

### Transactions
Money goes from A to B: two updates. If the server dies between them, the money is gone. A **transaction** joins both: `BEGIN`, two updates, `COMMIT`. If something fails: `ROLLBACK`, and nothing happened.

How to test it: cause an error in the second step (for example, account B does not exist), and then check that A still has the money.

### Two people at the same time
One jacket is left. Two customers press Buy in the same second. Possible results: one order (right), or two orders and a stock of **-1** (bug). Send the two requests at the same time with a small script. Then look: `SELECT stock FROM products WHERE stock < 0;`

### Index, in one minute
An index is like the index of a book: the database finds a row without reading everything. Without it, a search in 5 million rows takes seconds. `EXPLAIN SELECT ...` shows if an index is used. As a tester you don't create indexes, but "this page is slow, and EXPLAIN shows a full scan of orders" is a great bug report.
@@ yaad sql-testing
- Database ke guard: **PRIMARY KEY, FOREIGN KEY, UNIQUE, NOT NULL, CHECK**. App bhool jaye to DB rokta hai.
- CRUD test: pehle SELECT → app mein change → phir SELECT → **sirf wahi row** badli?
- Address badla to **purane order ka address nahi** badalna chahiye.
- **Transaction** = sab ya kuch nahi. Paisa A se kata to B mein aana hi chahiye.
- Last piece, do log, ek saath click: **stock -1** to nahi hua?

@@ quiz
? Which query finds users without any order?
- users INNER JOIN orders
+ users LEFT JOIN orders ... WHERE orders.id IS NULL
- SELECT * FROM users WHERE orders = 0
> The LEFT JOIN keeps all users, and missing orders are NULL.
? The values are 900, 900 and 500. Which function gives 500 the number 2?
- ROW_NUMBER
- RANK
+ DENSE_RANK
> DENSE_RANK leaves no gap after equal values.
? Why is `created BETWEEN '2026-06-01' AND '2026-06-30'` dangerous?
+ Orders later on 30 June are missing, because the end means midnight
- BETWEEN works only with numbers
- June has 31 days
> Use: >= '2026-06-01' AND < '2026-07-01'.
@@ questions
Q[mid]: What is the difference between RANK, DENSE_RANK and ROW_NUMBER?
A: All number rows inside a **window**. For equal values **ROW_NUMBER** still gives **different** numbers, **RANK** gives the same number and leaves a **gap**, and **DENSE_RANK** gives the same number **without** a gap.
Q[mid]: What are ACID properties?
A: **Atomic**: all steps or none. **Consistent**: the rules stay true. **Isolated**: parallel users do not disturb each other. **Durable**: saved data survives a crash. I test it by breaking a **transaction** in the middle.
Q[mid,coding]: Find the customer with the highest total of orders.
A: `SELECT user_id, SUM(total) AS money FROM orders GROUP BY user_id ORDER BY money DESC LIMIT 1`. The steps are **GROUP BY** the customer, **SUM**, **ORDER BY** descending and **LIMIT** 1. I mention that two customers can have the **same** sum.
Q[mid,scenario]: The number in a report is wrong. How do you find the reason?
A: I write my **own** query from the **requirement**, compare the total, then **per day**, then per order, until I find the **row** that differs. Typical reasons are a wrong **join**, **NULL** values, a date **limit** or the time zone.
@@ why sql-1
Give one example in which the screen was right and the data wrong: "The page said that the order was cancelled, but the stock did not go up again. I saw it only in the table." This shows the value at once.

Add that you use SQL for test data ("find a user with a shipped order") and for checks after automated tests. And that you have read-only access in shared environments.
Yaad: Screen jhooth bol sakti hai, database sach batata hai. + test data dhoondhna.
@@ why sql-2
Explain it with the order of execution: FROM, WHERE, GROUP BY, HAVING. When WHERE runs, the groups don't exist yet, so it can't know their count.

Both can be in one query: `SELECT city, COUNT(*) FROM users WHERE active = 1 GROUP BY city HAVING COUNT(*) > 10`. First inactive users are thrown away, then cities are counted, then small cities are thrown away.
Yaad: WHERE = group se pehle (rows). HAVING = group ke baad (COUNT, SUM).
@@ why sql-3
Think of it as sorting letters into boxes: one box per email, and then you look for boxes with more than one letter. To see the complete rows, use the result again: `SELECT * FROM users WHERE email IN (SELECT email FROM users GROUP BY email HAVING COUNT(*) > 1) ORDER BY email`.

Clever addition: `GROUP BY LOWER(email)`, because Ravi@x.com and ravi@x.com are the same person.
Yaad: GROUP BY + HAVING COUNT(*) > 1. Capital letters ke liye LOWER(email).
@@ why sql-4
Draw two circles. INNER is the middle. LEFT is the whole left circle. FULL is everything. CROSS connects each row with each row: 10 × 10 = 100 rows, useful for making test combinations. A SELF JOIN joins a table with itself, for example employees with their managers.

Then give the tester's example: LEFT JOIN plus IS NULL finds orders without customers or customers without orders. MySQL has no FULL JOIN, so people use UNION of LEFT and RIGHT.
Yaad: INNER = beech ka hissa, LEFT = poora left, LEFT + IS NULL = jo missing hai.
@@ why sql-5
Before you write, ask: "What if two products share the highest price?" With 900, 900, 700 the second highest is 700. The solution with MAX below MAX handles this. `ORDER BY price DESC LIMIT 1 OFFSET 1` gives 900 again, so it needs DISTINCT.

For the general question "the Nth highest" use DENSE_RANK: `WHERE r = N`. Knowing all three ways and their difference is a very strong answer.
Yaad: MAX se chhota MAX. Nth highest = DENSE_RANK. Duplicate ka sawaal pehle poochho.
@@ why sql-6
| | DELETE | TRUNCATE | DROP |
|---|---|---|---|
| Removes | chosen rows | all rows | the table |
| WHERE | yes | no | no |
| Speed for big tables | slow | fast | fast |
| Undo in a transaction | yes | depends on the database | depends on the database |

For testers: use DELETE with WHERE for your own test data. TRUNCATE on a shared test database destroys the data of your colleagues too.
Yaad: DELETE = kuch rows, TRUNCATE = sab rows, DROP = table hi gayab.
@@ why sql-7
Write the three rows 900, 900, 500 on paper and the numbers next to them: ROW_NUMBER 1, 2, 3. RANK 1, 1, 3. DENSE_RANK 1, 1, 2. Nobody forgets it after that.

When to use which: ROW_NUMBER to remove duplicates or to take one row per customer. RANK like in sports: two gold medals, no silver. DENSE_RANK for "the Nth highest value".
Yaad: 900,900,500 → ROW 1-2-3, RANK 1-1-3, DENSE 1-1-2.
@@ why sql-8
Use money as the example. ₹500 goes from A to B. *Atomic*: if the second step fails, the first one is undone. *Consistent*: the sum of both accounts is the same before and after. *Isolated*: a report in the same second doesn't see the half-finished state. *Durable*: after "done", a power failure changes nothing.

Tests: break the second step on purpose; run two transfers at once from an account with money for only one.
Yaad: Atomic = sab ya kuch nahi, Consistent = rule na toote, Isolated = ek doosre ko disturb na kare, Durable = save matlab save.
@@ why sql-9
Speak while you write. "One line per customer, so GROUP BY user_id. I want the sum, so SUM(total). Biggest first, so ORDER BY DESC. Only one, so LIMIT 1. For the name I join the users."

Then show the tester in you: "Should cancelled orders count? What about two customers with the same sum?" With `RANK()` you would get both. Asking this is worth more than the query itself.
Yaad: GROUP BY → SUM → ORDER BY DESC → LIMIT 1. Aur poochho: cancelled orders ginne hain?
@@ why sql-10
It is like searching a leak in a pipe: cut the distance in half until you find it. Total for the month is wrong → which days are wrong? Only 30 June → which orders of that day are missing? All after midnight → the date limit is the bug.

Never copy the developer's query for your check. If both use the same wrong idea, they agree and are still wrong.
Yaad: Month → day → order, chhota karte jao. Apni query khud likho, developer ki copy mat karo.
