{"id":"selpy","title":"Selenium with Python","icon":"🐍","group":"auto","about":"Control a real browser with Python and pytest."}
@@ lesson selpy-first | Your first browser test | must | 30
**Selenium** controls a real browser: it opens pages, clicks and types like a user. Your script talks to a **driver** (chromedriver), and the driver talks to Chrome. The language between them is the **W3C WebDriver** standard.

```python
import os
from selenium import webdriver
from selenium.webdriver.common.by import By

def test_title(driver):
    driver.get(os.environ["SHOP_URL"] + "/")
    assert "ShopLab" in driver.title
```

`driver` comes from a **fixture** in `conftest.py`. pytest starts the browser before the test and closes it after the test, even when the test fails.

```python
@pytest.fixture
def driver():
    opts = webdriver.ChromeOptions()
    opts.add_argument("--headless=new")   # no window, faster
    opts.add_argument("--no-sandbox")     # needed in containers such as this lab, not on your computer
    d = webdriver.Chrome(options=opts)
    yield d
    d.quit()
```

The labs run **headless**, so you see no window. On your own computer you can remove that line and watch.
@@ lesson selpy-locators | Locators and waits | must | 35
A **locator** tells Selenium which element you mean. Choose in this order:

1. `By.ID, "login-button"`
2. A test attribute: `By.CSS_SELECTOR, '[data-testid="product"]'`
3. `By.NAME`, or a short CSS selector: `"#products .price"`
4. `By.LINK_TEXT, "Orders"`
5. XPath, when you need the text or the parent: `//tr[td='Notebook']//button`

Avoid long paths such as `/html/body/div[3]/div/button`. One small design change breaks them.

### Waits: the most important topic
A page needs time. If your test is faster than the page, it fails. This is the top reason for **flaky** tests, which sometimes pass and sometimes fail.

```python
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC

wait = WebDriverWait(driver, 10)
wait.until(EC.visibility_of_element_located((By.ID, "thank-you")))
```

| Wait | Use |
|---|---|
| `time.sleep(5)` | Never. Too long on fast days, too short on slow days. |
| Implicit wait | One global setting. Do not mix it with explicit waits. |
| **Explicit wait** | Waits for one condition, and continues at once when it is true. |
@@ lesson selpy-pom | Page Object Model | must | 30
Ten tests log in. The login button gets a new ID. Without a plan you change ten files.

With the **Page Object Model** (POM) each page has one class. Locators live there, and tests use clear words.

```python
class LoginPage:
    EMAIL, PASSWORD, BUTTON = (By.ID, "email"), (By.ID, "password"), (By.ID, "login-button")

    def __init__(self, driver, base):
        self.driver, self.base = driver, base

    def open(self):
        self.driver.get(self.base + "/login")
        WebDriverWait(self.driver, 10).until(EC.visibility_of_element_located(self.EMAIL))
        return self

    def login(self, email, password):
        self.driver.find_element(*self.EMAIL).send_keys(email)
        self.driver.find_element(*self.PASSWORD).send_keys(password)
        self.driver.find_element(*self.BUTTON).click()

def test_login(driver):
    LoginPage(driver, SHOP).open().login("ravi@shoplab.test", "Test@123")
```

### Rules
- Page classes know *how*. Tests know *what*.
- The `assert` stays in the test.
- Each test is independent and brings its own data.

### A normal framework folder
`pages/`, `tests/`, `conftest.py`, `requirements.txt`, `reports/`, `.github/workflows/`.
@@ lesson selpy-more | Dropdowns, alerts, windows, screenshots | should | 25
```python
from selenium.webdriver.support.ui import Select
Select(driver.find_element(By.ID, "sort")).select_by_value("price-asc")

driver.switch_to.alert.accept()                     # browser pop-up
driver.switch_to.frame("payment")                   # iframe; back: default_content()
driver.switch_to.window(driver.window_handles[-1])  # new tab
driver.save_screenshot("error.png")

from selenium.webdriver import ActionChains
ActionChains(driver).move_to_element(menu).perform()
```

### Common errors
| Error | Reason and fix |
|---|---|
| `NoSuchElementException` | Wrong locator, or too early. Check it in the browser tools, then add a wait. |
| `StaleElementReferenceException` | The page was drawn again. Find the element again. |
| `ElementClickInterceptedException` | Something covers it, for example a cookie banner. Close it first. |
| `TimeoutException` | The condition never became true. Take a screenshot and look. |

**Parallel runs**: `pytest -n 4` with pytest-xdist, or **Selenium Grid** for many machines and browsers.
@@ quiz
? Which wait should you use?
- time.sleep
+ WebDriverWait with a condition
- No wait
> It continues as soon as the condition is true.
? What is the best first choice for a locator?
+ A unique ID or a test attribute
- A long XPath from /html
- The third button on the page
> Stable locators survive design changes.
? Where do assertions belong in the Page Object Model?
+ In the test
- In the page class
- In the driver
> Pages know how. Tests know what is right.
? StaleElementReferenceException means what?
- The browser is too old
+ The element was drawn again and the old reference is dead
- The locator has a typing mistake
> Find the element again after the page changes.
@@ questions
Q[junior]: What is Selenium WebDriver and how does it work?
A: A library that controls a **real browser**. My script sends commands in the **W3C WebDriver** protocol to the browser **driver**, such as chromedriver, and the driver controls the **browser**.
Q[junior]: Which locators do you know, and which do you prefer?
A: **ID**, name, class name, tag, link text, **CSS** and **XPath**. I prefer ID or a **data-testid**, then CSS. I use XPath when I need the **text** or a parent element.
Q[junior]: Explain the types of waits in Selenium.
A: **Implicit**: one global time for finding elements. **Explicit**: WebDriverWait for one **condition**. **Fluent**: explicit with its own **polling** time and ignored errors. I use explicit, and I never use **sleep**.
Q[junior]: What is the difference between find_element and find_elements?
A: **find_element** returns the first match, or **raises** NoSuchElementException. **find_elements** returns a **list**, which is **empty** when nothing matches. So I use the second one to check that something is not there.
Q[mid]: What is the Page Object Model, and why do you use it?
A: Each page has a **class** with its **locators** and actions. Tests stay **readable**, and a change in the page means a change in **one place**.
Q[mid]: How do you deal with flaky tests?
A: I find the **reason** first: timing, shared **data**, test order or a slow environment. Then I replace sleeps with **explicit waits**, make each test **independent**, and use stable **locators**. A **retry** only hides the problem, so I track it.
Q[mid]: How do you upload a file?
A: I send the file path to the input: `find_element(By.CSS_SELECTOR, "input[type=file]").send_keys("/path/file.png")`. So **send_keys** gets a path. I do not open the system **window**, because Selenium can't control it.
Q[mid]: Describe your automation framework.
A: **pytest** (or TestNG), **Page Objects**, setup in **fixtures**, data in **JSON** or CSV, configuration from **environment** variables, **reports** with screenshots for failures, and a **CI** pipeline that runs the smoke set on each pull request and the full set every **night**.
Q[mid,scenario]: A test passes on your laptop but fails in CI. What do you check?
A: **Timing** (CI is slower), **window size** in headless mode, browser **version**, environment **variables**, test **data** and parallel runs. I save a **screenshot** and the log in CI and run the same **container** locally.
Q[senior]: Which tests should not be automated?
A: Tests that run **once**, features that **change** every week, things that need a human **opinion** such as design, and **exploratory** testing. I automate what is **repeated**, stable and **risky**.
@@ notes
- Script → driver → browser, with the **W3C WebDriver** protocol.
- Locators: ID → data-testid → name/CSS → link text → XPath.
- `WebDriverWait(driver, 10).until(EC...)`. **Never `sleep`.**
- POM: one class per page, locators inside, `assert` in the test.
- Stale = find again. Intercepted = something covers it. Timeout = screenshot and look.
- `find_elements` gives an empty list when nothing is there.
- Parallel: pytest-xdist or Selenium Grid.
