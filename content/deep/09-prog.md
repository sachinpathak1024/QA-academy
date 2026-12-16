{"module":"prog"}
@@ deep prog-python
### Learn to read before you write
Say each line aloud in your language: `for p in items:` → "for each p in the list items, do the following". If you can read code aloud, you can review tests, and this is half of the job.

### The same small task in three steps
Task: how many products cost less than 500?
```python
prices = [499, 120, 899, 650]

# 1. The long way. Everybody understands it.
count = 0
for p in prices:
    if p < 500:
        count = count + 1
print(count)          # 2

# 2. As a function, so it can be used again and tested.
def cheap(prices, limit=500):
    return [p for p in prices if p < limit]

print(len(cheap(prices)))

# 3. With a check.
assert len(cheap([499, 500])) == 1
```
`[p for p in prices if p < limit]` is a **list comprehension**: "give me p, for each p in prices, if p is below the limit".

### List, tuple, set, dictionary
| | Example | Use |
|---|---|---|
| list | `[1, 2, 2]` | Order matters, can change |
| tuple | `("id", "login")` | Fixed, e.g. a Selenium locator |
| set | `{1, 2}` | Each value once. Good for duplicates |
| dict | `{"id": 1}` | Look up by name. JSON becomes this |

### When something goes wrong: try and except
```python
try:
    price = int(text)
except ValueError:
    price = None
```
Catch only the error that you expect. `except: pass` hides all problems, and in a test it is a crime: the test can never fail.

### Frequent beginner errors
| Error | Reason |
|---|---|
| `IndentationError` | Spaces at the start are not equal |
| `NameError` | Typing mistake, or the variable was not created |
| `KeyError: 'total'` | The dictionary has no such key. Print it and look |
| `IndexError` | The list is shorter than you think |
| `'NoneType' object has no attribute ...` | A function returned nothing. Did you forget `return`? |

### Practise with 20 minutes a day
Write ten lines each day without copying. Typing with your own fingers, making mistakes and repairing them is the method.
@@ yaad prog-python
- Code ko **zor se padho**: `for p in items` = "items ke har p ke liye".
- **list** = order wali list, **dict** = naam se dhoondho (JSON), **set** = duplicate nahi, **tuple** = fix.
- Error **neeche se** padho: last line = kya hua, uske upar = kahan hua.
- `"499"` text, `int("499")` number.
- Test mein `except: pass` = **paap**. Test kabhi fail hi nahi hoga.
@@ deep prog-java
### Why so many words?
In Python you write `print("hi")`. In Java you need a class and a method:
```java
public class Hello {
    public static void main(String[] args) {
        System.out.println("hi");
    }
}
```
`public`: everyone may use it. `static`: you need no object for it. `void`: it returns nothing. `main`: Java starts here. With TestNG you don't write `main`, because TestNG starts your `@Test` methods.

### The collections that you need
```java
List<String> names = new ArrayList<>();      // order, duplicates allowed
names.add("Lamp"); names.get(0); names.size();

Set<String> unique = new HashSet<>(names);   // no duplicates

Map<String, Integer> stock = new HashMap<>();
stock.put("Lamp", 12);
int n = stock.getOrDefault("Mug", 0);        // no NullPointerException
for (Map.Entry<String, Integer> e : stock.entrySet())
    System.out.println(e.getKey() + " " + e.getValue());
```

### The String trap, explained
```java
String a = "cart";
String b = new String("cart");
a == b        // false: two different objects
a.equals(b)   // true: the same letters
```
`==` asks "are these the same box?", and `equals` asks "is the same thing inside?". Text from `element.getText()` is always a new box, so `==` fails there.

Strings never change. `name.toUpperCase();` alone does nothing. Write `name = name.toUpperCase();`.

### Exceptions
*Checked* exceptions must be handled, or the code doesn't compile (`IOException`). *Unchecked* ones happen while running (`NullPointerException`, `NoSuchElementException`). `finally` runs always, with or without an error, and is a good place to close things.

### Interface and abstract class
An **interface** is a promise: "I can do `open()` and `close()`". An **abstract class** is a half-finished class with shared code, for example `BasePage` with the waits. A class can have many interfaces but only one parent.

### OOP in your test framework
`BaseTest` and `LoginTest extends BaseTest` = inheritance. `private By email` = encapsulation. `WebDriver driver = new FirefoxDriver()` = polymorphism. `login(user)` and `login(user, password)` = overloading. If you can show these four in your own project, the OOP part of the interview is easy.
@@ yaad prog-java
- Java mein **type likhna zaroori**: `int price = 499;` aur har line ke ant mein `;`.
- String compare hamesha **`.equals()`**. `==` poochta hai "same dabba?", equals poochta hai "andar same cheez?".
- OOP apne framework se samjhao: `private By` = **Encapsulation**, `extends BaseTest` = **Inheritance**, `WebDriver d = new ChromeDriver()` = **Polymorphism**, WebDriver interface = **Abstraction**.
- Overloading = same naam, alag parameters. Overriding = child apna version likhta hai.
- `map.getOrDefault(k, 0)` = NullPointerException se bacho.
@@ deep prog-js
### Understand async with a kitchen
You put rice on the stove. You don't stand there for 20 minutes. You cut vegetables, and when the rice is ready, you continue with it. JavaScript works like this. A **promise** is the ticket that says "rice is coming".

```js
console.log('1');
fetch('/api/products').then(() => console.log('3'));
console.log('2');
// Output: 1, 2, 3
```
With `await` you say: "wait here until the rice is ready".
```js
console.log('1');
await fetch('/api/products');
console.log('2');
console.log('3');
```
`await` is allowed only inside an `async` function.

### The bug of the forgotten await
```js
test('wrong', async ({ page }) => {
  page.goto('/');                               // no await!
  expect(page.locator('h1')).toHaveText('Shop'); // no await!
});
```
The test ends before anything happened. Depending on the moment it is green or red. The tool ESLint with the rule `no-floating-promises` finds this mistake.

### Several things at the same time
```js
const [users, orders] = await Promise.all([getUsers(), getOrders()]);
```
If each one needs one second, both together need one second and not two.

### Working with objects
```js
const product = { name: 'Lamp', price: 899, tags: ['home'] };
const { name, price } = product;            // take parts out
const copy = { ...product, price: 799 };    // copy with a change
const first = product.tags?.[0];            // no error if tags is missing
const label = `${name}: ₹${price}`;         // text with values
```

### Array tools in one table
| | Returns |
|---|---|
| `filter` | Fewer elements |
| `map` | The same number, changed |
| `find` | The first match, or undefined |
| `some` / `every` | true or false |
| `reduce((sum, p) => sum + p.price, 0)` | One value |
| `[...list].sort((a, b) => a - b)` | Sorted **copy** |

Trap: `[10, 9, 100].sort()` gives `[10, 100, 9]`, because without a function it sorts as text. One of the planted bugs in ShopLab is exactly this mistake.
@@ yaad prog-js
- **const** = badlega nahi, **let** = badal sakta hai. `var` mat use karo.
- **`===`** use karo. `'1' == 1` true hota hai, yeh jaal hai.
- **Promise** = "aa raha hai" ka token. **await** = ruk ke lo.
- Playwright mein **await bhoolna** = sabse common galti. Cypress mein `await` **nahi** likhte.
- `filter` = chuno, `map` = badlo, `find` = pehla match.
- `[10, 9, 100].sort()` text jaisa sort karta hai! Number ke liye `(a, b) => a - b`.

@@ lesson prog-pytest | pytest like a professional | should | 35
pytest is the most used test tool for Python. You already know `assert`. These five ideas make the difference between a beginner and a colleague.

### 1. Fixtures: prepare and clean up
```python
@pytest.fixture
def user(api):
    u = api.register(email=f"asha{uuid4().hex[:8]}@mail.test")
    yield u                 # the test runs here
    api.delete_user(u["id"])  # runs always, even if the test failed
```
A test gets the fixture by writing its **name** as a parameter: `def test_profile(user):`. Nobody calls it by hand.

**Scope** says how long it lives: `function` (new for each test, the default), `class`, `module`, `session` (once for the whole run). Use `session` for expensive things that nobody changes, such as a token. Use `function` for everything that a test can change.

Put shared fixtures in **conftest.py**. pytest finds this file by itself, without an import.

### 2. Parametrize: one test, many rows
```python
@pytest.mark.parametrize("password, ok", [
    pytest.param("a" * 7,  False, id="7 characters, too short"),
    pytest.param("a" * 8,  True,  id="8 characters, lower limit"),
    pytest.param("a" * 20, True,  id="20 characters, upper limit"),
    pytest.param("a" * 21, False, id="21 characters, too long"),
])
def test_password_length(api, password, ok):
    assert (api.register(password=password).status_code == 201) is ok
```

### 3. Marks: choose what runs
```python
@pytest.mark.smoke
def test_login(): ...
```
`pytest -m smoke`, `pytest -m "not slow"`. Write the names into `pytest.ini`, or pytest warns you:
```ini
[pytest]
markers =
    smoke: quick tests for each build
    slow: longer than 10 seconds
```
`@pytest.mark.skip(reason="...")` skips. `@pytest.mark.xfail(reason="SHOP-118")` means "I know that this fails, because the bug is open".

### 4. Errors that must happen
```python
with pytest.raises(ValueError, match="Minimum"):
    add_to_cart(quantity=0)
```

### 5. Useful options
| Option | Meaning |
|---|---|
| `-k coupon` | Only tests with "coupon" in the name |
| `-x` | Stop at the first failure |
| `--lf` | Only those that failed last time |
| `-s` | Show `print` output |
| `-n 4` | Four at the same time (pytest-xdist) |
| `--junitxml=report.xml` | Report for CI |
@@ yaad prog-pytest
- **Fixture** = test se pehle taiyari, `yield` ke baad safai. Test mein bas **naam** likho, mil jayega.
- **Scope**: function (har test), module, **session** (poore run mein ek baar, token ke liye).
- **parametrize** = ek test, kai rows. `id=` se naam do.
- **conftest.py** = shared fixtures, import ki zaroorat nahi.
- `-k naam`, `-x` pehle fail par ruko, `--lf` sirf pichle fail wale, `-m smoke`.

@@ lesson prog-files | Files, JSON, CSV and settings | should | 25
Tests need data and settings from outside the code. Here is the everyday toolbox in Python.

### JSON
```python
import json
from pathlib import Path

HERE = Path(__file__).parent              # the folder of this file
users = json.loads((HERE / "data/users.json").read_text(encoding="utf-8"))
print(users[0]["email"])

(HERE / "out.json").write_text(json.dumps(users, indent=2, ensure_ascii=False), encoding="utf-8")
```
`Path(__file__).parent` makes the path independent of the folder you start from. Without it the test works on your laptop and fails in CI. Always write `encoding="utf-8"`, or Hindi text breaks on Windows.

### CSV
```python
import csv
with open(HERE / "data/logins.csv", newline="", encoding="utf-8") as f:
    rows = list(csv.DictReader(f))        # each row is a dictionary
# [{'email': 'ravi@shoplab.test', 'password': 'Test@123', 'ok': 'yes'}, ...]
```
All values are **text**. `row["quantity"] == 11` is never true. Write `int(row["quantity"])`. And `bool("False")` is `True`, because the text is not empty. Compare instead: `row["ok"] == "yes"`.

### Feed a test from a file
```python
def rows():
    with open(HERE / "data/logins.csv", newline="", encoding="utf-8") as f:
        return [pytest.param(r, id=r["email"]) for r in csv.DictReader(f)]

@pytest.mark.parametrize("row", rows())
def test_login(row): ...
```

### Settings from the environment
```python
import os
BASE = os.environ.get("SHOP_URL", "http://localhost:4001")   # with a default
PASSWORD = os.environ["SHOP_PASSWORD"]                        # must be there
```
Use a default for harmless things. For a password use the second form: a clear `KeyError` at the start is better than 40 strange failures later. A file `.env` on your laptop is fine, but it belongs in `.gitignore`.

### With ... as
`with open(...) as f:` closes the file by itself, even after an error. In the same way you use connections to databases.

### Excel
Some teams keep data in Excel. `openpyxl` can read it: `load_workbook("data.xlsx")["Sheet1"].iter_rows(values_only=True)`. Prefer CSV if you can choose, because Git can show its changes.
@@ yaad prog-files
- JSON: `json.loads(text)` = text se Python, `json.dumps(obj)` = Python se text.
- CSV ki har value **text** hoti hai: `int(row["qty"])` karo. `bool("False")` bhi **True** hota hai!
- Path ke liye `Path(__file__).parent`, warna CI mein "file not found".
- `encoding="utf-8"` likho, Hindi nahi tootegi.
- Password **environment variable** se, code mein kabhi nahi. `.env` → `.gitignore`.

@@ lesson prog-interview | Solving coding questions in an interview | should | 40
Testers get small tasks, 10 to 20 lines. The interviewer looks at *how you think*, not at a perfect solution.

### The five steps
1. **Repeat** the task in your own words. "So I get a text and return the most frequent letter?"
2. **Ask** about limits. "Can the text be empty? Do capital letters count as the same?"
3. **Give an example.** "For 'hello' the answer is 'l'."
4. **Write** the simple solution, and speak while you write.
5. **Test it yourself**: normal, empty, one element, duplicates. As a tester, this is your chance to shine.

### Reverse a text
```python
def reverse(text):
    out = ""
    for c in text:
        out = c + out
    return out
```
For "abc": "a" → "ba" → "cba". Short form: `text[::-1]`.

### Palindrome
```python
def is_palindrome(text):
    t = "".join(c.lower() for c in text if c.isalnum())
    return t == t[::-1]
```
`"Never odd or even"` is true. Ask if spaces and capital letters count.

### Count and find the most frequent
```python
def most_common(text):
    counts = {}
    for c in text:
        counts[c] = counts.get(c, 0) + 1
    return max(counts, key=counts.get) if counts else None
```
The **dictionary for counting** solves about half of all small tasks: duplicates, anagrams, first letter that appears once.

### Anagram
`sorted("listen") == sorted("silent")`. Two words are anagrams if their sorted letters are equal.

### FizzBuzz, the classic
```python
for i in range(1, 101):
    if i % 15 == 0: print("FizzBuzz")
    elif i % 3 == 0: print("Fizz")
    elif i % 5 == 0: print("Buzz")
    else: print(i)
```
The trap: check 15 **first**. If you check 3 first, 15 prints only "Fizz".

### Two numbers with a given sum
```python
def pair(numbers, target):
    seen = set()
    for n in numbers:
        if target - n in seen:
            return (target - n, n)
        seen.add(n)
    return None
```
Two loops also work, but need n × n steps. The set needs only n steps. Say this sentence, it shows that you know about speed (**O(n)** against **O(n²)**).

### If you are stuck
Don't be silent. Say what you know: "I need to remember what I have seen. A set could help." Most interviewers then give you a hint, and taking a hint well is a good sign.
@@ yaad prog-interview
- 5 step: **Repeat → Poochho → Example → Likho (bolte hue) → Khud test karo**.
- Aadhe sawaal **counting dictionary** se solve: `counts[x] = counts.get(x, 0) + 1`.
- Reverse: `out = c + out`. Anagram: `sorted(a) == sorted(b)`. FizzBuzz: **pehle 15** check karo.
- **set** use karo to ek hi loop, O(n). Do loop = O(n²).
- Atak gaye to chup mat raho, **sochna zor se bolo**.

@@ quiz
? Which pytest scope creates a fixture once for the whole run?
- function
- module
+ session
> Good for a token. Not for data that a test changes.
? A CSV row has `ok` = "False". What is `bool(row["ok"])`?
+ True
- False
- An error
> Any text that is not empty is True. Compare it with == "True".
? In FizzBuzz, which check must come first?
- divisible by 3
+ divisible by 15
- divisible by 5
> Otherwise 15 prints only "Fizz".
@@ questions
Q[mid]: What is a pytest fixture, and what does scope mean?
A: A function that **prepares** something for a test, such as a browser or a user, and **cleans up** after **yield**. The **scope** says how long it lives: per **function**, class, module or once per **session**.
Q[mid]: What is the difference between a list, a set and a tuple?
A: A **list** has an **order** and can change. A **set** keeps each value only **once** and is fast for "is it in there?". A **tuple** has an order but is **fixed**, so I use it for locators.
Q[mid]: What is the difference between overloading and overriding in Java?
A: **Overloading**: the same method name with other **parameters** in one class, chosen when **compiling**. **Overriding**: a **child** class writes its own version of a method of the **parent**, chosen while **running**.
Q[mid,coding]: Check if two words are anagrams.
A: I compare the **sorted** letters: `sorted(a.lower()) == sorted(b.lower())`. Another way is a **dictionary** that **counts** the letters. I ask about **spaces** and capital letters, and I test empty words and different lengths.
Q[mid,coding]: Find two numbers in a list with a given sum.
A: I go through the list **once** and keep a **set** of the numbers that I have **seen**. For each number I ask if **target minus number** is in the set. This is O(n), and two loops would be O(n²).
@@ why prog-1
The trick is to leave theory and walk through your framework: "My locators are `private`, and tests use `login()`: encapsulation. All tests extend BaseTest, which starts the browser: inheritance. The variable has the type WebDriver, and the object can be Chrome or Firefox: polymorphism. WebDriver itself is an interface: abstraction."

Four words, four examples from your own code, one minute. Add overloading and overriding if they ask more.
Yaad: Encapsulation = private locator, Inheritance = BaseTest, Polymorphism = WebDriver = Chrome/Firefox, Abstraction = interface.
@@ why prog-2
Use a picture: a list is a queue of people, and you find someone by the position. A dictionary is a phone book, and you find someone by the name. `users[0]` against `user["email"]`.

Speed: searching in a list of a million values looks at each one. A dictionary finds the key at once. And an API answer is usually a list of dictionaries: `body["items"][0]["name"]`.
Yaad: List = number se (position). Dictionary = naam se (key). API response = list of dictionaries.
@@ why prog-3
Show the example with `new String("cart")`. With two literals `"cart" == "cart"` Java gives true, because it uses the same object from the string pool. That is why the mistake often stays hidden until the text comes from a web page.

Extra points: write `"cart".equals(text)` with the constant first. Then there is no NullPointerException when text is null.
Yaad: == same dabba, equals same cheez. `"cart".equals(text)` likho to null se crash nahi.
@@ why prog-4
Examples that surprise people: `0 == ''` is true, `null == undefined` is true, `'1' == 1` is true. With `===` all three are false. So the rule is simple: always `===`.

For objects both compare the reference: `{a: 1} === {a: 1}` is false. In tests use `toEqual` (Playwright) or `deep.equal` (Cypress) to compare the content.
Yaad: Hamesha ===. Object compare karna ho to toEqual / deep.equal.
@@ why prog-5
Three states: pending (the rice is cooking), fulfilled (ready), rejected (burnt). `await` takes the value out, and with a rejected promise it throws an error that you can catch with try and catch.

Then connect it with testing: "In Playwright a forgotten await is the most frequent reason for strange results, because the test continues before the click happened." This shows practice.
Yaad: Pending → Fulfilled / Rejected. await bhool gaye to test aage nikal jata hai.
@@ why prog-6
Speak while you write: "I start with an empty text. I take each letter and put it **in front**." Show it with "abc". Then mention the short form `text[::-1]` and say that you know it, but the task asked for the long way.

Then test: empty text gives an empty text; "a" gives "a"; "abc" gives "cba"; an emoji can consist of several parts and may break. Nobody expects the last one from you, and that is why it makes an impression.
Yaad: out = c + out (naya letter aage). Khali, ek letter, normal: teeno test karo.
@@ why prog-7
Ask first: "Are Cart and cart the same word? What about a comma after a word?" Then `text.lower().split()`, and the counting dictionary. For commas: `re.findall(r"\w+", text.lower())`.

Python has a ready tool: `collections.Counter(words).most_common(3)`. Say that you know it, after you have shown the long way. In Java: `map.put(w, map.getOrDefault(w, 0) + 1)`, or `merge(w, 1, Integer::sum)`.
Yaad: lower → split → counts.get(w, 0) + 1. Ready-made = Counter.
@@ why prog-8
Compare three ways and their price. Two loops: simple, but slow for big lists. Sorting first and comparing neighbours: better. A set of seen values: one pass.

```python
seen, double = set(), set()
for x in items:
    if x in seen: double.add(x)
    seen.add(x)
```
Ask: "Should a value that appears three times be listed once?" The set `double` does that.
Yaad: seen set rakho. Pehle se hai = duplicate. Ek hi loop.
@@ why prog-9
Explain with the browser: the fixture starts Chrome, `yield` gives it to the test, and afterwards `quit()` runs, even when the test failed. Function scope: each test gets a new browser, slow but clean. Session scope: one browser for all, fast, but cookies and the state stay, so the tests influence each other.

The usual mix: a token with session scope, browser and data with function scope.
Yaad: yield se pehle taiyari, baad mein safai. Jo cheez test badalta hai = function scope.
@@ why prog-10
Give one test example for each: list for product names in the right order; set to find duplicates (`len(names) != len(set(names))`); tuple for a locator `(By.ID, "login")`, because nobody should change it by accident, and the star opens it: `find_element(*LOGIN)`.
Yaad: list [ ] badal sakti hai, tuple ( ) fix, set { } duplicate nahi.
@@ why prog-11
Examples from a framework: `click(By locator)` and `click(WebElement element)` is overloading. `BasePage.open()` and a special `CartPage.open()` with `@Override` is overriding. The annotation `@Override` helps: if you make a typing mistake in the name, Java complains.

Static methods can't be overridden, and neither can private or final methods. This is a popular follow-up question.
Yaad: Overloading = same class, alag parameters. Overriding = child apna version, @Override.
@@ why prog-12
Sorting is short and easy to explain. Counting is faster for long words, because sorting needs n log n steps. First compare the lengths: if they are different, you are finished at once.

Test values: "listen/silent" true, "aab/abb" **false** (a solution with sets fails here, because both have only a and b), two empty words, "Dormitory/Dirty room" with the question about spaces.
Yaad: sorted(a) == sorted(b). Set mat use karo: aab aur abb fail ho jayega.
@@ why prog-13
Say the simple solution first: two loops, each with each. Then improve it: "For the number 3 and the target 10 I need a 7. Have I seen a 7? A set answers that at once."

Test cases: no solution, the same number twice (5 + 5 = 10 needs two fives), negative numbers, an empty list. Because you add n *after* the check, one single 5 is never used twice. Point at this detail.
Yaad: target - n pehle dekha hai? Set mein check karo, phir n ko add karo.
