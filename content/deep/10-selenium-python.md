{"module":"selpy"}
@@ deep selpy-first
### What happens when you write driver.get()
```
your test  →  selenium library  →  chromedriver  →  Chrome
            (Python)      HTTP + JSON          browser commands
```
1. `webdriver.Chrome()` starts the program *chromedriver* and opens a new, empty browser profile.
2. `driver.get(url)` sends an HTTP request to chromedriver: "go to this address".
3. chromedriver controls Chrome and sends back an answer.

So each line of your test is a small network request. That explains why browser tests are slow, and why the same test works with Firefox: only the driver is different.

You don't need to download the driver by hand any more. Since version 4.6 Selenium brings **Selenium Manager**, which finds the right driver. If an old tutorial tells you to download `chromedriver.exe` and write its path, it is out of date.

### A test has three parts
```python
def test_search(driver):
    # Arrange: bring the page into the right state
    driver.get(SHOP + "/")
    # Act: one action
    driver.find_element(By.ID, "search").send_keys("lamp")
    driver.find_element(By.ID, "search-button").click()
    # Assert: the result that the requirement promises
    WebDriverWait(driver, 10).until(
        EC.text_to_be_present_in_element((By.CSS_SELECTOR, ".product-name"), "Desk Lamp"))
```

### Commands for the beginning
| Command | Does |
|---|---|
| `driver.title`, `driver.current_url` | Read title and address |
| `element.text` | The visible text |
| `element.get_attribute("value")` | The content of an input field. `.text` is empty there! |
| `element.is_displayed()`, `.is_enabled()` | True or False |
| `element.clear()`, `.send_keys("x", Keys.ENTER)` | Delete, type, press Enter |
| `driver.back()`, `.refresh()` | Like the buttons of the browser |

### See the test fail once
Change the expected text to nonsense and run it. If it is still green, it checks nothing. Do this for each new test. It takes ten seconds, and it is the best habit you can have.
@@ yaad selpy-first
- Rasta: **Test → Selenium library → chromedriver → Chrome**. Har command ek chhoti HTTP request hai.
- Driver download karne ki zaroorat nahi, **Selenium Manager** (4.6+) khud laata hai.
- Input field ka text `.text` se nahi, **`get_attribute("value")`** se milta hai.
- `driver.quit()` hamesha, isliye fixture mein `yield` ke baad.
- Naya test likha? **Ek baar jaan-boojh kar fail karao**, tabhi bharosa karo.
@@ deep selpy-locators
### How to choose a locator in real life
Right click on the element → *Inspect*. Then ask these questions in this order:
1. Does it have an `id` that looks like a word (`login-button`)? Take it. Is it something like `ember1234` or `:r5:`? It changes at each start, so don't.
2. Is there a `data-testid`? Take it. If not, **ask the developer to add one**. It is five minutes of work and saves you days.
3. A short CSS selector with a meaning: `form.login button[type=submit]`.
4. The text or a relation to other elements: XPath.

Test the locator in the browser console before you use it: `$$('.price')` for CSS, `$x("//tr[td='Notebook']")` for XPath. It must find **exactly one** element, or the number that you expect.

### What an explicit wait does
`WebDriverWait(driver, 10).until(condition)` asks every half second: "Is it true now?" After 0.7 seconds it is true? The test continues at once. After 10 seconds still not? `TimeoutException`. So a long limit costs nothing when all is well.

### The right condition
| Situation | Condition |
|---|---|
| Read a text | `visibility_of_element_located` |
| Click | `element_to_be_clickable` |
| Loading circle | `invisibility_of_element_located` |
| A new text appears in an existing field | `text_to_be_present_in_element` |
| Another page | `url_contains` |
| Own rule | `lambda d: len(d.find_elements(...)) == 6` |

`presence_of_element_located` only means that it is in the HTML. It can still be invisible, and then a click fails.

### Why not mix implicit and explicit waits
The implicit wait slows down each search, also inside an explicit wait. The times add up in strange ways: a limit of 10 seconds can become 20. The Selenium documentation says: don't mix them. Use only explicit waits.

### What exactly is flaky?
The same code, the same test, sometimes green and sometimes red. Reasons in order of frequency: waiting wrong, shared data, order of tests, animations, a slow environment, and sometimes a **real bug** that appears only with special timing. So never ignore a flaky test. It can be the messenger of a true problem.
@@ yaad selpy-locators
- Locator order: **ID → data-testid → CSS → XPath**. `/html/body/div[3]` kabhi nahi.
- `ember1234` jaisi ID har baar badalti hai, mat lo. Developer se **data-testid** maango.
- `time.sleep(5)` = **mana hai**. Explicit wait = jaise hi ready, turant aage.
- Click ke liye `element_to_be_clickable`, text padhne ke liye `visibility`.
- Implicit + explicit **mix mat karo**.
- Flaky test ko ignore mat karo, kabhi kabhi **asli bug** hota hai.
@@ deep selpy-pom
### Before and after
Without page objects:
```python
def test_coupon(driver):
    driver.get(SHOP + "/cart")
    WebDriverWait(driver, 10).until(EC.visibility_of_element_located((By.ID, "coupon"))).send_keys("SAVE10")
    driver.find_element(By.ID, "apply-coupon").click()
    ...
```
With page objects:
```python
def test_coupon(cart):
    cart.open().apply_coupon("SAVE10")
    assert cart.discount() == 50
```
The second one can be read by your product owner.

### A base class for what all pages share
```python
class BasePage:
    def __init__(self, driver, base, timeout=10):
        self.driver, self.base = driver, base
        self.wait = WebDriverWait(driver, timeout)

    def click(self, locator):
        self.wait.until(EC.element_to_be_clickable(locator)).click()

    def type(self, locator, text):
        field = self.wait.until(EC.visibility_of_element_located(locator))
        field.clear()
        field.send_keys(text)

    def text(self, locator):
        return self.wait.until(EC.visibility_of_element_located(locator)).text
```
Now each page class is short, and the waiting is in **one** place.

### Design decisions that interviewers ask about
- **Why no assert in the page class?** A page can be used by positive and negative tests. It says what it sees, and the test judges.
- **What does a method return?** The page itself (`return self`) for chaining, the **next** page after a click that leads there (`return CheckoutPage(...)`), or a value (a text, a number).
- **What about the menu that is on each page?** Make a component class `Menu` and use it in the pages. This is *composition*.
- **How big is a page class?** If it has more than about 150 lines, cut it into components.

### When it is too much
For three small tests a page class is more work than help. Start simple. When you copy a locator for the second time, it is time for the pattern.
@@ yaad selpy-pom
- **POM** = har page ki ek **class**: locators + actions. Button ki ID badli to **ek hi jagah** change.
- Page class jaanti hai **KAISE**, test jaanta hai **KYA**.
- **Assert page class mein nahi**, test mein.
- `BasePage` mein common click/type/wait rakho.
- Method return: khud (`self`), agla page, ya value.
- Menu jaisi common cheez = alag **component** class.
@@ deep selpy-more
### Real situations and the code for them
**A drop-down that is not a real `<select>`.** Many modern pages draw their own list. `Select` raises an error there. Click on the field, wait for the list, click on the entry:
```python
page.click(CITY)
page.click((By.XPATH, "//li[normalize-space()='Pune']"))
```

**A new tab opens.**
```python
main = driver.current_window_handle
driver.find_element(By.LINK_TEXT, "Invoice").click()
wait.until(EC.number_of_windows_to_be(2))
new = [h for h in driver.window_handles if h != main][0]
driver.switch_to.window(new)
assert "Invoice" in driver.title
driver.close()
driver.switch_to.window(main)      # do not forget this line
```

**An iframe**, typical for payment fields: the element is visible, but Selenium says "no such element". Go inside first: `wait.until(EC.frame_to_be_available_and_switch_to_it((By.ID, "pay")))`. Afterwards `driver.switch_to.default_content()`.

**Upload a file:** `input.send_keys("/full/path/photo.png")`. Never click, because then a window of the operating system opens, and Selenium can't see it.

**Scroll:** `driver.execute_script("arguments[0].scrollIntoView({block:'center'})", element)`.

**Something covers the button.** Find out what: a cookie banner, a sticky header, an animation. Close it or wait for it. `execute_script("arguments[0].click()", el)` clicks through everything. A real user can't do that, so you can hide a real bug with it. Use it only as the last way, and with a comment.

### A screenshot for each failure
```python
# conftest.py
@pytest.hookimpl(hookwrapper=True)
def pytest_runtest_makereport(item, call):
    report = (yield).get_result()
    if report.when == "call" and report.failed and "driver" in item.funcargs:
        item.funcargs["driver"].save_screenshot(f"reports/{item.name}.png")
```
You write this once, and each failed test brings its own picture.
@@ yaad selpy-more
- Asli `<select>` = `Select` class. Custom dropdown = click, phir list item click.
- Naya tab: `switch_to.window`, kaam ke baad **wapas main window** par aao.
- "Element dikh raha hai par mil nahi raha" = zyada tar **iframe** hai. Pehle frame mein ghuso.
- File upload = `send_keys("/path/file")`, click mat karo.
- **Stale element** = page dobara bana. Element **phir se dhoondho**.
- JavaScript click aakhri raasta hai, warna asli bug chhup jata hai.

@@ lesson selpy-xpath | XPath and CSS selectors in depth | should | 35
You need both. CSS is shorter and faster to read. XPath can go **up** to the parent and can search for **text**.

### The same element, two ways
| Goal | CSS | XPath |
|---|---|---|
| ID | `#total` | `//*[@id='total']` |
| Class | `.price` | `//*[contains(@class,'price')]` |
| Attribute | `[data-testid='product']` | `//*[@data-testid='product']` |
| Starts with | `[id^='row-']` | `//*[starts-with(@id,'row-')]` |
| Ends with | `[id$='-total']` | (not in XPath 1.0) |
| Contains | `[id*='price']` | `//*[contains(@id,'price')]` |
| Child | `form > button` | `//form/button` |
| Anywhere below | `form button` | `//form//button` |
| Third one | `li:nth-child(3)` | `//li[3]` |
| Text | not possible | `//button[normalize-space()='Log in']` |
| Parent | not possible* | `//span[.='Lamp']/..` |

*New browsers know `:has()`: `tr:has(td.name)`.

### Absolute and relative
`/html/body/div[2]/form/button` is **absolute**: one new `div`, and it breaks. `//form[@id='login']//button` is **relative**: it survives.

### XPath axes: walk through the family
Task: find the price in the same table row as "Notebook".
```
//td[normalize-space()='Notebook']/following-sibling::td[1]
//tr[td[normalize-space()='Notebook']]/td[2]
//input[@id='email']/preceding-sibling::label
//button[@id='pay']/ancestor::form
```
| Axis | Means |
|---|---|
| `parent::` or `..` | one up |
| `ancestor::` | all above |
| `following-sibling::` | brothers and sisters after it |
| `preceding-sibling::` | before it |
| `descendant::` | everything below |

The second line is often the best: "the row that **has** a cell with Notebook, and then its second cell". It reads like a sentence.

### Two traps
- `//li[3]` means "the third li **in its parent**", so it can find several. `(//li)[3]` is the third one on the page. Note that XPath counts from **1**.
- `text()='Log in'` fails when the button is `<button> <b>Log</b> in </button>`. `normalize-space()` looks at the whole text and removes extra spaces.

### Dynamic tables in a test
```python
def price_of(driver, name):
    xpath = f"//tr[td[normalize-space()='{name}']]/td[2]"
    return driver.find_element(By.XPATH, xpath).text
```
One function works for each product. This is asked in nearly each Selenium interview: "How do you handle a dynamic table?"
@@ yaad selpy-xpath
- CSS = chhota aur fast. XPath = **text** se dhoondhna aur **parent** tak upar jaana.
- `/` = seedha bachcha, `//` = kahin bhi andar.
- Text: `//button[normalize-space()='Log in']`.
- Table ka raasta: **"woh row jisme Notebook hai, uska doosra cell"** = `//tr[td[normalize-space()='Notebook']]/td[2]`.
- `//li[3]` ≠ `(//li)[3]`. XPath **1 se** ginta hai.
- Siblings: `following-sibling::`, `preceding-sibling::`.

@@ lesson selpy-framework | Build a framework step by step | should | 40
"Describe your framework" is the most important automation question. If you built one yourself, you can talk about it for ten minutes.

### The folders
```
shop-tests/
  pages/        base_page.py, login_page.py, cart_page.py
  tests/
    ui/         test_login.py, test_cart.py
    api/        test_cart_api.py
  data/         logins.csv, products.json
  utils/        api_client.py, config.py
  conftest.py   browser, token, screenshot
  pytest.ini    marks, options
  requirements.txt
  .github/workflows/tests.yml
```

### 1. Settings in one place
```python
# utils/config.py
import os
BASE    = os.environ.get("SHOP_URL", "http://localhost:4001")
BROWSER = os.environ.get("BROWSER", "chrome")
HEADED  = os.environ.get("HEADED") == "1"
```
`SHOP_URL=https://staging... pytest` runs the same tests on another environment.

### 2. A browser fixture for several browsers
```python
@pytest.fixture
def driver():
    if config.BROWSER == "firefox":
        o = webdriver.FirefoxOptions()
        if not config.HEADED: o.add_argument("-headless")
        d = webdriver.Firefox(options=o)
    else:
        o = webdriver.ChromeOptions()
        if not config.HEADED: o.add_argument("--headless=new")
        o.add_argument("--window-size=1280,900")
        d = webdriver.Chrome(options=o)
    yield d
    d.quit()
```

### 3. Prepare with the API, check with the browser
Logging in through the page costs five seconds per test. Through the API it costs 0.1:
```python
@pytest.fixture
def logged_in(driver, token):
    driver.get(config.BASE + "/")
    driver.execute_script("localStorage.setItem('token', arguments[0])", token)
    driver.refresh()
    return driver
```
The details (cookie or storage) depend on your application. Ask a developer.

### 4. Logs and reports
Python's `logging` writes "open cart", "apply SAVE10". With `pytest --html=report.html` (pytest-html) or **Allure** the team gets a page with steps and screenshots.

### 5. Parallel
`pytest -n 4` is free speed, if each test has its own data. If tests fail only in parallel, they share something.

### 6. In the pipeline
Small set on each pull request, everything at night, the report as an artifact.

### How to tell it in an interview
"We use pytest with page objects. Settings come from environment variables, so the same tests run on QA and staging. Test data is created through the API. A failed test saves a screenshot. The smoke set runs on each pull request in six minutes, and the full set runs at night in parallel." These are 50 words. Learn them, and be ready to show the code.
@@ yaad selpy-framework
- Framework yaad karo: **P-T-D-C-R-P** = Pages, Tests, Data, Config, Reports, Pipeline.
- URL aur browser **environment variable** se, code mein hardcode nahi.
- Taiyari **API se** (fast), check **browser se**.
- Fail par **screenshot** automatic.
- `pytest -n 4` = parallel. Parallel mein hi fail ho raha hai? Tests **data share** kar rahe hain.
- Interview ke liye apne framework ka **50 shabdon ka intro** ratt lo.

@@ lesson selpy-debug | Find the reason for a failed test | should | 25
A red test is a question, not an answer. There are only four possible reasons: **product bug, test bug, data problem, environment problem.** Your job is to find out which one, quickly.

### The first three minutes
1. Read the **last line** of the error, then the line in *your* code (not in the library).
2. Look at the screenshot. Is it the page that you expected? Very often it shows a login page, a cookie banner or an error message.
3. Did only this test fail, or many? Many at once nearly always means environment or login.

### Typical messages and what they really say
| Message | Often the true reason |
|---|---|
| `NoSuchElementException` | Wrong page, iframe, or too early |
| `TimeoutException` | The condition never became true. Look at the screenshot |
| `StaleElementReferenceException` | The list was drawn again after you found the element |
| `ElementClickInterceptedException` | Banner, header or animation on top |
| `InvalidSelectorException` | Typing mistake in the XPath |
| `SessionNotCreatedException` | Browser and driver don't fit together |
| `WebDriverException: ... not reachable` | The browser crashed, often too little memory |

### Look inside while it runs
- Remove headless, and watch.
- `breakpoint()` stops the test. Then you can try commands by hand: `driver.find_elements(By.CSS_SELECTOR, ".price")`.
- `print(driver.current_url, driver.title)` just before the error.
- `open("page.html", "w").write(driver.page_source)` saves the page.

### Passes alone, fails together
Then the order or the data is the problem. Run it alone, then with the test before it. A user, a cart or a file is shared. Each test needs its own data.

### Passes on the laptop, fails in CI
Compare: window size (headless is often 800 × 600, so the menu becomes a phone menu), speed, language and time zone, browser version, missing settings, and parallel runs.

### Prove that the repair works
A flaky test that is green once proves nothing. Run it 30 times: `for i in $(seq 30); do pytest -q tests/test_x.py || break; done`, or `pytest --count=30` with pytest-repeat.

### Write it down
Keep a list: test, date, reason, repair. After a month you see a pattern, for example "six of ten are the cookie banner". Then one repair heals six tests.
@@ yaad selpy-debug
- Red test ke sirf **4 kaaran**: product, test, data, environment.
- Pehle **screenshot** dekho. Aksar page hi galat hota hai (login page, cookie banner).
- Ek fail = test/product. **Bahut saare ek saath fail** = environment ya login.
- Akele pass, saath mein fail = **shared data**.
- Laptop par pass, CI mein fail = **window size, speed, version**.
- Theek kiya? **30 baar chala ke** saabit karo, ek baar green kaafi nahi.

@@ quiz
? How do you read the text that a user typed into an input field?
- element.text
+ element.get_attribute("value")
- driver.title
> .text is empty for input fields.
? Which XPath finds the second cell in the row that contains "Notebook"?
+ //tr[td[normalize-space()='Notebook']]/td[2]
- //td[2]/Notebook
- #Notebook > td:2
> "The row that has a cell Notebook, then its second cell."
? A test passes alone and fails together with others. What is the most probable reason?
- The browser version
+ Shared data or a dependence on the order
- A wrong locator
> Give each test its own data.
? Many tests fail at the same moment. Where do you look first?
+ Environment and login
- Each test, one after the other
- The page objects
> One common cause is much more probable than 40 single ones.
@@ questions
Q[junior]: What is the difference between CSS selectors and XPath?
A: **CSS** is **shorter** and good for ID, class and attributes. **XPath** can also search for **text** and go **up** to the **parent**. I use CSS first, and XPath for tables and texts.
Q[junior]: What is the difference between absolute and relative XPath?
A: **Absolute** starts at `/html` and **breaks** with each small change. **Relative** starts with `//` and an **attribute** or text, so it is **stable**.
Q[mid]: How do you handle a dynamic web table?
A: I search the **row** by its **text** and then take the cell: `//tr[td='Notebook']/td[2]`. I put it in a **method** with the name as a **parameter**, so it works for each row.
Q[mid]: How do you handle windows, iframes and alerts?
A: With **switch_to**. Windows: I keep the first **handle** and switch to the new one and **back**. iframe: I go in, and later **default_content**. Alerts: **accept** or dismiss.
Q[mid]: What is StaleElementReferenceException, and how do you fix it?
A: The page was **drawn again**, so my element is **old**. I **find** it again, wait for the new state, and I keep **locators** and not elements in my page objects.
Q[senior]: How do you decide between automating at UI, API and unit level?
A: I ask for the **lowest** level that can prove the rule. Calculations in **unit** tests, rules and rights in **API** tests, and only the **main journeys** in the browser. This keeps the suite **fast** and stable.
@@ why selpy-1
Draw the chain: test → library → driver → browser. Say that the language between them is a W3C standard, and that is why the same test runs in Chrome, Firefox, Edge and Safari.

Good extra facts: since Selenium 4 there is no old JSON Wire Protocol any more. Selenium Manager gets the driver by itself. The family: WebDriver (library), Grid (many machines), IDE (record and play in the browser). And what it is *not*: no test runner (that is pytest or TestNG), no reports, no desktop apps.
Yaad: Test → Library → Driver → Browser, beech mein W3C protocol. Runner pytest/TestNG hai, Selenium nahi.
@@ why selpy-2
Name the eight: id, name, class name, tag name, link text, partial link text, CSS selector, XPath. Selenium 4 adds relative locators ("above", "near").

Then your decision with a reason: "A stable ID or data-testid first, because a design change doesn't touch it." And the sentence that makes you look experienced: "If there is no good attribute, I ask the developers to add a data-testid, instead of writing a complicated XPath."
Yaad: 8 locators. Pasand: ID > data-testid > CSS > XPath. Nahi hai to developer se maango.
@@ why selpy-3
Use the picture of a bus stop. Sleep: you always stay 10 minutes, even if the bus is there after one. Implicit: a rule for every stop, "wait up to 10 minutes". Explicit: "wait until bus 42 comes, at most 10 minutes". Fluent: the same, but you decide how often you look and which errors you ignore.

Say clearly: "I use only explicit waits, because mixing them with implicit waits gives unpredictable times." In Python, WebDriverWait has `poll_frequency` and `ignored_exceptions`, so it is also the fluent wait.
Yaad: Sleep = andha wait. Explicit = condition par. Fluent = khud ka polling. Mix mat karo.
@@ why selpy-4
The practical use: to check that something is **not** there, use `find_elements` and look if the list is empty: `assert driver.find_elements(By.ID, "error") == []`. With `find_element` you would need try and except.

But be careful: "not there" can also mean "not there yet". So first wait for something that proves that the page is ready.
Yaad: find_element = ek ya Exception. find_elements = list, khali bhi ho sakti hai. "Nahi hai" check karne ke liye elements.
@@ why selpy-5
Start with the pain: "Ten tests used the login button. Its ID changed, and I had to repair ten files. With a page object I change one line."

Then name the rules: locators and actions in the page class, assertions in the test, a base class for waits, methods return a page or a value. Then honesty: "For very small projects I start without it." A possible next question is PageFactory: you know it, but you prefer simple locators with explicit waits.
Yaad: Ek page = ek class. ID badli = ek line change. Assert test mein.
@@ why selpy-6
Give a process and not only "I add waits". First measure: run it 30 times and count. Then sort by reason: timing, data, order, environment, real bug. Repair the reason. Then prove it with 30 runs again.

Until it is repaired, put it in a separate group (**quarantine**), so it doesn't stop the team, with a ticket and a date. An automatic retry is a plaster: it helps today and hides the disease. And mention that some flaky tests find real race conditions in the product.
Yaad: 30 baar chalao → kaaran dhoondho → theek karo → 30 baar phir. Retry = sirf patti, ilaaj nahi.
@@ why selpy-7
The reason behind it: after a click on "Choose file" the *operating system* opens a window, and Selenium only controls the browser. So you skip this window and give the path directly to the input element, even if the input is hidden behind a pretty button.

Use a full path: `str(Path(__file__).parent / "data/photo.png")`. On a Selenium Grid the file is on your machine and not on the remote one, so you need the `LocalFileDetector`. The same trap exists for downloads: set a download folder in the Chrome options and wait for the file.
Yaad: Click nahi, input ko file ka path send_keys karo. OS window Selenium ko dikhti hi nahi.
@@ why selpy-8
Structure your answer in six parts: language and runner, structure (page objects), data, settings, reports, pipeline. One sentence for each. Then one problem that you solved: "Tests failed in parallel, because they shared a user. Now each test creates its own user through the API."

Interviewers will ask for details of anything you mention, so mention only what you really did. A small framework that you know completely is better than a big one from a video.
Yaad: Runner → POM → Data → Config → Report → CI, phir ek problem jo tumne solve ki.
@@ why selpy-9
Make a table in your head: what is different in CI? Slower machine → timing. Headless with a small window → other layout. Linux instead of Windows → fonts, file paths, capital letters in file names. Another browser version. Missing environment variables. Parallel runs → shared data. Time zone UTC → dates.

Then say how you find out: the screenshot and the page source as artifacts, and running the same Docker image locally. With the same image most differences disappear.
Yaad: CI slow hai, window chhoti hai, time zone UTC hai, file naam mein capital matter karta hai. Screenshot artifact dekho.
@@ why selpy-10
Give the calculation: automating costs perhaps four hours, plus repairs. A manual run costs five minutes. So it pays off only after about 50 runs. A test that runs once a year stays manual.

More examples for "no": CAPTCHA (its purpose is to stop robots; ask for a switch in the test environment), one-time passwords by real SMS, games and design, functions that change each week. For "yes": smoke, regression, many data rows, calculations.
Yaad: Baar baar + stable + saaf result = automate. Ek baar, har hafte badalta, ya "sundar hai?" = manual.
@@ why selpy-11
Show one example for each strength. CSS: `form.login button[type=submit]`. XPath: `//tr[td='Lamp']//button`, the Remove button in the row of the lamp. Speed is nearly the same today, so readability decides.

If they ask about `:has()`: new browsers can now select a parent with CSS too.
Yaad: CSS = simple cheez. XPath = text aur parent.
@@ why selpy-12
Compare `/html/body/div[2]/div/form/input[1]` with `//input[@name='email']`. The first is like "go 200 meters, third door left". One new house, and you are in the wrong place. The second is the name on the door.

Tools such as "Copy full XPath" in Chrome give you the absolute one. Never paste that.
Yaad: / = absolute, nazuk. // = relative, mazboot. "Copy full XPath" mat use karo.
@@ why selpy-13
Write the method on the board:
```python
def cell(self, row_text, column):
    return self.driver.find_element(
        By.XPATH, f"//tr[td[normalize-space()='{row_text}']]/td[{column}]").text
```
Then mention the hard parts: the table has several pages (click Next until the row appears), the columns can change places (read the header first and calculate the number), and the table is loaded later (wait for the first row).
Yaad: Row ko text se pakdo, phir column number. Method banao: cell("Notebook", 2).
@@ why selpy-14
The most important half is the way **back**. Beginners switch to the iframe, finish there, and then wonder why the rest of the page "disappeared". The same with windows: after `close()` the driver points to a closed window, and the next command fails until you switch.

A good sign for an iframe: the locator works in the console only after you choose the frame in the list at the top of the console.
Yaad: Andar jao, kaam karo, **wapas aao**. default_content() aur main window mat bhoolo.
@@ why selpy-15
Use this picture: you have a photo of a person (the element), but the person went home, and another one with the same clothes stands there. The photo is of no use. You must look again.

Typical moments: after sorting a list, after a coupon was applied, after a page reload. Saving elements in `__init__` of a page object is the classic cause. Save the **locator** `(By.ID, "total")`, and search again each time.
Yaad: Purani photo = stale. Locator save karo, element nahi.
@@ why selpy-16
Take one rule through the levels: "Delivery is free from ₹499." The calculation: unit test with 498, 499, 500. The connection with the cart: one API test. What the user sees: one browser test that shows "Free". Not nine browser tests.

A good question to yourself before each browser test: "What can this test find that an API test can't?" If the answer is "nothing", go one level down.
Yaad: Sabse neeche wala level chuno jo rule saabit kar sake. Browser sirf main journey ke liye.
