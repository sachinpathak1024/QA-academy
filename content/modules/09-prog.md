{"id":"prog","title":"Programming basics for testers","icon":"⌨️","group":"auto","about":"Only the parts of Python, Java and JavaScript that you need to write tests."}
@@ lesson prog-python | Python for testers | must | 40
You do not need to become a developer. You need seven ideas.

```python
price = 499                      # 1. variable: a box with a name
name = "Steel Bottle"
items = [499, 120, 899]          # 2. list
user = {"name": "Ravi", "id": 1} # 3. dictionary: key and value

if price >= 499:                 # 4. condition. The space in front matters.
    delivery = 0
else:
    delivery = 49

for p in items:                  # 5. loop
    print(p)

def delivery_fee(subtotal):      # 6. function: input in, result out
    return 0 if subtotal >= 499 else 49

class Cart:                      # 7. class: data and functions together
    def __init__(self):
        self.items = []
    def add(self, price):
        self.items.append(price)
    def total(self):
        return sum(self.items)
```

### Reading an error
Read from the **bottom**. The last line says what happened, and the line above says where.

```
  File "cart.py", line 12, in total
TypeError: unsupported operand type(s) for +: 'int' and 'str'
```
You tried to add a number and a text. `"499"` is text, `int("499")` is a number.
@@ lesson prog-java | Java for testers | should | 40
Java is stricter than Python. You say the **type** of every variable, and each line ends with `;`.

```java
int price = 499;
String name = "Steel Bottle";
List<Integer> items = List.of(499, 120, 899);
Map<String, Integer> stock = new HashMap<>();

if (price >= 499) { System.out.println("Free delivery"); }
for (int p : items) { System.out.println(p); }

public class Cart {
    private final List<Integer> items = new ArrayList<>();
    public void add(int price) { items.add(price); }
    public int total() { return items.stream().mapToInt(Integer::intValue).sum(); }
}
```

### Words that interviewers love
- **Encapsulation**: `private` data, changed only through methods. Page Objects do this.
- **Inheritance**: `class LoginTest extends BaseTest` reuses the setup.
- **Polymorphism**: `WebDriver driver = new ChromeDriver();` One type, many browsers.
- **Abstraction / interface**: `WebDriver` is an interface. It says *what*, and ChromeDriver says *how*.

Compare text with `a.equals(b)`. `==` asks if it is the same object, and this is a famous Java trap.
@@ lesson prog-js | JavaScript for testers | must | 30
Cypress and Playwright tests use JavaScript (or TypeScript, which adds types).

```js
const price = 499;                       // const: does not change
let total = 0;                           // let: can change
const items = [{ name: 'Lamp', price: 899 }, { name: 'Mug', price: 199 }];

const fee = (subtotal) => (subtotal >= 499 ? 0 : 49);   // arrow function
const cheap = items.filter(i => i.price < 500);         // choose
const names = items.map(i => i.name);                   // change each one
```

Use `===` to compare. `==` changes types first, so `'1' == 1` is true.

### Waiting: async and await
Some things need time, such as loading a page. A function that needs time returns a **promise**.

```js
async function getProducts() {
  const r = await fetch('/api/products');   // wait for the answer
  return r.json();
}
```

If you forget `await`, the next line runs too early. This is the most common mistake in Playwright tests. Cypress is different: it puts commands in a queue, and you do **not** write `await` there.
@@ quiz
? Where do you start to read a Python error?
- At the top
+ At the bottom
> The last line names the problem.
? In Java, how do you compare two texts?
- a == b
+ a.equals(b)
- a = b
> == checks if both are the same object.
? What does await do in JavaScript?
+ Waits for a promise to finish
- Waits 5 seconds
- Stops the program
> Missing await is the top reason for flaky Playwright tests.
? WebDriver driver = new ChromeDriver() is an example of what?
+ Polymorphism
- A loop
- A syntax error
> You can replace ChromeDriver with FirefoxDriver and keep the rest.
@@ questions
Q[junior]: Which OOP ideas do you use in your test framework?
A: **Encapsulation**: Page Objects hide the locators. **Inheritance**: tests extend a **BaseTest** with setup. **Polymorphism**: WebDriver can be Chrome or Firefox. **Abstraction**: WebDriver is an **interface**.
Q[junior]: What is the difference between a list and a dictionary in Python?
A: A **list** keeps values in **order**, and I use a **position**. A **dictionary** keeps **key** and value pairs, and I use the key. JSON data becomes a dictionary.
Q[junior]: What is the difference between == and equals() in Java?
A: **==** compares the **reference**, so the same object. **equals()** compares the **content**. For Strings I always use equals().
Q[mid]: What is the difference between == and === in JavaScript?
A: **===** compares value **and type**. **==** **converts** the type first, so '1' == 1 is true. I use ===.
Q[mid]: What is a promise?
A: An object for a result that comes **later**. It is pending, **fulfilled** or **rejected**. With **await** I wait for it.
Q[mid,coding]: Reverse a string without a built-in reverse function.
A: Python: start with `out = ""`, then in a **loop** over the text: **`out = c + out`**. I also talk about tests: **empty** text, one letter, and letters such as हिन्दी or emoji, where one sign can have several parts.
Q[mid,coding]: Count how often each word appears in a text.
A: Python: I **split** the text into words and keep a **dictionary**. For each word: `counts[w] = counts.get(w, 0) + 1`. In Java I use a **HashMap** with **getOrDefault** or merge.
Q[mid,coding]: Find the duplicates in a list.
A: Go through the list with a **set** of seen values. If a value is already in the set, it is a **duplicate**. This needs one **pass**, so it is fast for big lists.
@@ notes
- Python: spaces matter. Read errors from the **bottom**.
- Java: types, `;`, `equals()` for text. OOP: encapsulation, inheritance, polymorphism, abstraction.
- JavaScript: `const`, `===`, arrow functions, `filter`, `map`, **`await`**.
- Cypress has a command queue: no `await`.
- Coding tasks: reverse text, count words, find duplicates, second highest number.
