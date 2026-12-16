{"id":"sql","title":"SQL for testers","icon":"🗄️","group":"base","about":"Ask the database if the screen tells the truth."}
@@ lesson sql-select | Reading data | must | 25
The screen can look right while the saved data is wrong. **SQL** lets you look.

A database has **tables** with rows and columns, like a spreadsheet.

```sql
SELECT id, total, status
FROM orders
WHERE status = 'Placed' AND total > 500
ORDER BY total DESC
LIMIT 5;
```

| Part | Meaning |
|---|---|
| `WHERE` | Which rows. `=`, `<>`, `>`, `BETWEEN 1 AND 5`, `IN (1,2)`, `LIKE 'ra%'`, `IS NULL` |
| `ORDER BY` | Sort. `DESC` = biggest first |
| `COUNT(*)`, `SUM(x)`, `AVG(x)`, `MAX(x)` | Calculate over many rows |
| `GROUP BY` | One result for each group |
| `HAVING` | A filter for groups |

`NULL` means "no value". It is never equal to anything, so write `IS NULL`, not `= NULL`.

Find emails that are used twice:

```sql
SELECT email, COUNT(*) FROM users GROUP BY email HAVING COUNT(*) > 1;
```
@@ lesson sql-join | Joining tables and finding data bugs | must | 30
Data is split over tables. `orders.user_id` points to `users.id`. A **JOIN** puts them together.

```sql
SELECT o.id, u.name, o.total
FROM orders o
JOIN users u ON u.id = o.user_id;
```

| Join | Result |
|---|---|
| `INNER JOIN` (or `JOIN`) | Only rows that match in both tables |
| `LEFT JOIN` | All rows from the left table, with NULL where nothing matches |

Find orders without a customer, a typical data bug:

```sql
SELECT o.id FROM orders o LEFT JOIN users u ON u.id = o.user_id WHERE u.id IS NULL;
```

Find orders with a wrong total:

```sql
SELECT o.id, o.total, SUM(i.price * i.qty) AS real_total
FROM orders o JOIN order_items i ON i.order_id = o.id
GROUP BY o.id HAVING o.total <> real_total;
```

SQLite and MySQL allow the short name `real_total` in `HAVING`. In PostgreSQL, Oracle and SQL Server, repeat the full `SUM(...)` there, and write `GROUP BY o.id, o.total`.

### Change data carefully
`INSERT`, `UPDATE` and `DELETE` change data. Write the `WHERE` first, and test it with a `SELECT`. An `UPDATE` without `WHERE` changes **every** row. As a tester, ask for read-only access to shared databases.
@@ quiz
? Which query finds users without a phone number?
- WHERE phone = NULL
+ WHERE phone IS NULL
- WHERE phone = 'NULL'
> NULL is never equal to anything.
? Which join keeps all rows of the first table?
- INNER JOIN
+ LEFT JOIN
> Rows without a match get NULL.
? What filters groups after GROUP BY?
- WHERE
+ HAVING
- ORDER BY
> WHERE filters rows before grouping.
? You run UPDATE products SET price = 0 without WHERE. What happens?
- Nothing
+ All products cost 0
- Only the first product changes
> Always write the WHERE part first.
@@ questions
Q[junior]: Why does a tester need SQL?
A: To check that the **screen** and the **database** say the same, to prepare **test data**, and to find **wrong data** such as duplicates, missing links or wrong totals.
Q[junior]: What is the difference between WHERE and HAVING?
A: **WHERE** filters **rows before** grouping. **HAVING** filters **groups after** GROUP BY, for example COUNT(*) > 1.
Q[junior]: How do you find duplicate rows?
A: `SELECT email, COUNT(*) FROM users GROUP BY email HAVING COUNT(*) > 1`. The important words are **GROUP BY** and **HAVING**.
Q[mid]: Explain the types of joins.
A: **INNER** gives rows that match in **both** tables. **LEFT** gives **all** rows of the left table. **RIGHT** is the opposite. **FULL** gives all rows of both. I use LEFT JOIN with **IS NULL** to find missing links.
Q[mid]: Write a query for the second highest price.
A: `SELECT MAX(price) FROM products WHERE price < (SELECT MAX(price) FROM products)`: the **MAX** below the MAX. Another way: `SELECT DISTINCT price ... ORDER BY price DESC LIMIT 1 OFFSET 1`. **DISTINCT** is important when two products share the highest price.
Q[mid]: What is the difference between DELETE, TRUNCATE and DROP?
A: **DELETE** removes **chosen rows** and can use WHERE. **TRUNCATE** empties the **whole table** quickly. **DROP** removes the table **itself**.
@@ notes
- `SELECT cols FROM t WHERE ... GROUP BY ... HAVING ... ORDER BY ... LIMIT n`
- `IS NULL`, never `= NULL`.
- Duplicates: `GROUP BY x HAVING COUNT(*) > 1`.
- Missing link: `LEFT JOIN ... WHERE right.id IS NULL`.
- Second highest: `MAX` below the `MAX`.
- Write `WHERE` before `UPDATE` or `DELETE`.
