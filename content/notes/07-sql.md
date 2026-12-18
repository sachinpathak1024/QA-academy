@@ note sql
# 🔎 Reading data
- **Table**: rows (records) and columns (fields).
- `SELECT name, price FROM products WHERE price > 500 ORDER BY price DESC LIMIT 10;`
- **WHERE**: filter rows. **AND / OR / NOT**, **IN (...)**, **BETWEEN a AND b**, **LIKE 'Ra%'**.
- **NULL**: no value. Test with `IS NULL`, never with `= NULL`.
- **DISTINCT**: no doubles.
## The database works in this order
1. FROM and JOIN
2. WHERE
3. GROUP BY and HAVING
4. SELECT
5. ORDER BY and LIMIT
fig: sql-select 0
yaad: NULL = khaali, zero nahi. IS NULL likho, = NULL nahi.
# 🔗 Joins
- **INNER JOIN**: only rows with a partner in both tables.
- **LEFT JOIN**: all rows from the left table, NULL where there is no partner.
- **RIGHT JOIN**: the mirror. **FULL JOIN**: all from both. **SELF JOIN**: a table with itself.
- **CROSS JOIN**: every row with every row.
- **Find orphans**: `LEFT JOIN users u ON o.user_id = u.id WHERE u.id IS NULL`.
fig: sql-join 0
yaad: Partner wale chahiye = INNER. Sab left wale chahiye = LEFT.
# 📊 Groups and functions
- **COUNT, SUM, AVG, MIN, MAX**: aggregate functions.
- **GROUP BY**: one result for each group.
- **WHERE** filters rows before grouping. **HAVING** filters groups after it.
- **CASE WHEN ... THEN ... ELSE ... END**: if and else.
- **Find duplicates**: `SELECT email, COUNT(*) FROM users GROUP BY email HAVING COUNT(*) > 1;`
fig: sql-group 0
yaad: WHERE = row par, HAVING = group par.
# 🪆 Subqueries and window functions
- **Subquery**: a query inside a query. `WHERE price = (SELECT MAX(price) FROM products)`.
- **CTE**: `WITH name AS (...)`: a subquery with a name, easier to read.
- **ROW_NUMBER**: 1, 2, 3, 4. **RANK**: 1, 2, 2, 4. **DENSE_RANK**: 1, 2, 2, 3.
- **Second highest price**: `SELECT MAX(price) FROM products WHERE price < (SELECT MAX(price) FROM products);`
fig: sql-sub 0
yaad: RANK jagah chhodta hai, DENSE_RANK nahi chhodta.
# 🧪 Testing a database
- **Primary key**: unique and never empty. **Foreign key**: points to a real row in another table.
- **Constraints**: NOT NULL, UNIQUE, CHECK, DEFAULT.
- **DELETE**: chosen rows, can use WHERE. **TRUNCATE**: all rows, quick. **DROP**: removes the table itself.
- **Transaction**: all or nothing. `BEGIN`, then `COMMIT` or `ROLLBACK`.
- **ACID**: Atomicity (all or nothing), Consistency (rules stay true), Isolation (no disturbance), Durability (saved stays saved).
- **Index**: makes searching quicker, writing a little slower.
fig: sql-testing 0
fig: sql-testing 1
yaad: ACID = sab ya kuch nahi, niyam sahi, ek doosre ko na chhede, save hua to pakka.
