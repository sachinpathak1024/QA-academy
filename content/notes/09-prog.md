@@ note prog
# 🐍 Python basics
- **Variables**: `name = "Asha"`, `age = 28`. No type is written.
- **Types**: str, int, float, bool, None.
- **List** `[1, 2]`: in order, can change. **Tuple** `(1, 2)`: in order, cannot change. **Set** `{1, 2}`: no doubles. **Dict** `{"a": 1}`: a value for each key.
- **if / elif / else**, **for x in list**, **while**.
- **Function**: `def add(a, b): return a + b`.
- **try / except**: catch an error. **with open(...)**: opens and closes a file safely.
- **f-string**: `f"Hello {name}"`.
fig: prog-python 0
yaad: List badal sakti hai, tuple nahi. Dict = key se value.
# ☕ Java and OOP
- **Class**: the plan. **Object**: made from the plan with `new`.
- **Encapsulation**: data is private, used through methods. Example: locators inside a page object.
- **Inheritance**: a class gets things from a parent with `extends`. Example: BasePage.
- **Polymorphism**: one name, many forms. **Overloading**: same name, other parameters. **Overriding**: the child writes the parent method again.
- **Abstraction**: show what, hide how. **Interface**: a promise of methods. Example: WebDriver.
- **==** compares the place in memory; **equals()** compares the content.
- **static**: belongs to the class, not to one object. **final**: cannot change.
fig: prog-java 0
fig: prog-java 1
yaad: Strings compare karne ke liye hamesha equals().
# 🟨 JavaScript basics
- **let**: can be set again. **const**: cannot be set again. Avoid **var**.
- **===**: value and type must match. **==** changes types first: `"5" == 5` is true.
- **Arrow function**: `const add = (a, b) => a + b;`
- **Promise**: a result that comes later. **async / await**: wait for it in a readable way.
- **Array methods**: `map`, `filter`, `find`, `forEach`.
fig: prog-js 0
fig: prog-js 1
yaad: Hamesha === use karo. Promise = baad mein milne wala result.
# 🧪 pytest
- A test is a function whose name starts with `test_`. **assert** checks the result.
- **Fixture**: prepares and cleans up. `yield` gives the value to the test, the code after it cleans up.
- **Scope**: function (each test), class, module, session (once for all).
- **conftest.py**: fixtures for many test files.
- **parametrize**: one test, many values.
- **Markers**: labels such as `@pytest.mark.smoke`. Run with `pytest -m smoke`.
fig: prog-pytest 0
yaad: Fixture = sandwich: pehle taiyaari, beech mein test, baad mein safai.
# 🧩 Coding round
1. **Ask**: input, output, empty values, size.
2. **Example**: solve one small case by hand.
3. **Simple way first**, then make it better.
4. **Talk** while you write.
5. **Test** with empty, one, many and special values.
## Common tasks
- Reverse a string, check a palindrome, count words (dict), find duplicates (set), anagrams (sorted letters), two numbers with a sum (set of seen numbers).
fig: prog-interview 0
yaad: Pehle samjho, haath se ek example, phir code, bolte raho, phir test.
