{"module":"playwright"}
@@ deep playwright-basics
### Browser, context, page
```
browser  (one program, starts once)
 ├─ context A  (like a private window: own cookies)
 │   └─ page   (a tab)
 └─ context B
     └─ page
```
Each test gets a **new context** in a few milliseconds. So tests are separated without starting a new browser. And two users at once are easy: two contexts, Ravi and Meera, in one test.

### What "waits by itself" means
Before `click()` Playwright checks: is the element there, visible, not moving, not covered, and enabled? It repeats this until it is true or the time is over. `expect(locator).toHaveText(...)` also repeats, for 5 seconds. But a normal comparison doesn't:
```js
// wrong: reads once, perhaps too early
expect(await page.locator('#cart-count').textContent()).toBe('1');
// right: repeats
await expect(page.locator('#cart-count')).toHaveText('1');
```
This difference is the most important line of this lesson.

### A locator is a description
`const row = page.getByRole('row', { name: 'Notebook' })` finds nothing yet. It searches again at each use. So there are no stale elements as in Selenium.

If a locator finds two elements, `click()` stops with a **strict mode violation**. That is good: the test tells you that it is not clear which one you mean. Make it exact with `filter`, or with `{ exact: true }`.

### Filter and chain
```js
const row = page.getByTestId('cart-row').filter({ hasText: 'Notebook' });
await row.getByRole('button', { name: 'Remove' }).click();
await expect(page.getByTestId('cart-row')).toHaveCount(0);
```

### Getting started on your own computer
```
npm init playwright@latest
npx playwright test --ui
npx playwright codegen https://example.com
```
`codegen` writes the code while you click. Use it to find locators, then clean up the result. It is a draft and not a finished test, because it doesn't know what to **check**.

### Also in Python
```python
def test_cart(page):
    page.goto(SHOP + "/product/3")
    page.get_by_role("button", name="Add to cart").click()
    expect(page.locator("#cart-count")).to_have_text("1")
```
With `pytest-playwright`. If you know Python, you can use Playwright without learning JavaScript.
@@ yaad playwright-basics
- **Browser > Context > Page**. Context = private window, har test ka apna. Isliye fast aur alag-alag.
- Sahi: **`await expect(locator).toHaveText()`** (retry karta hai). Galat: pehle text nikalo phir `toBe` (ek hi baar dekhta hai).
- **await** har action aur har expect ke aage.
- Locator = description, element nahi. Isliye **stale error nahi** aata.
- "Strict mode violation" = do element mil gaye, locator ko exact banao.
- `codegen` se draft banao, par **check khud** likho.

@@ lesson playwright-asserts | Locators, assertions and fixtures | should | 30
### Which locator first?
1. `getByRole('button', { name: 'Place order' })`: what users and screen readers see
2. `getByLabel('Email')` for fields
3. `getByPlaceholder`, `getByText`, `getByAltText`
4. `getByTestId('product')` when there is no good name
5. CSS or XPath with `page.locator(...)` as the last way

The name of a role is found in the browser tools: *Elements → Accessibility*.

### Web-first assertions
| Check | Code |
|---|---|
| Visible | `await expect(x).toBeVisible()` |
| Text | `await expect(x).toHaveText('₹499')` |
| A part of the text | `await expect(x).toContainText('499')` |
| Several texts in order | `await expect(page.locator('.product-name')).toHaveText(['Mug', 'Lamp'])` |
| Number | `await expect(rows).toHaveCount(3)` |
| Field | `await expect(field).toHaveValue('11')` |
| Address | `await expect(page).toHaveURL(/cart/)` |
| Not there | `await expect(x).toBeHidden()` |

The line with the list is strong: it checks number, texts and order in one go.

`expect.soft(...)` continues after a failure and reports everything at the end. For values that are not on a page, `await expect.poll(async () => (await getOrder()).status).toBe('Shipped')` repeats a function.

### Own fixtures
Like in pytest, a fixture prepares something and cleans up:
```js
// fixtures.js
const base = require('@playwright/test');
exports.test = base.test.extend({
  cart: async ({ page }, use) => {
    const cart = new CartPage(page);
    await cart.add(3);
    await use(cart);            // the test runs here
    await cart.clear();
  },
});
exports.expect = base.expect;
```
```js
const { test, expect } = require('./fixtures');
test('coupon needs 500', async ({ cart }) => {
  await cart.apply('SAVE10');
  await expect(cart.message).toContainText('500');
});
```

### A page object in Playwright
```js
class CartPage {
  constructor(page) {
    this.page = page;
    this.message = page.locator('#message');
    this.total = page.locator('#total');
  }
  async open() { await this.page.goto('/cart'); }
  async apply(code) {
    await this.page.getByLabel('Coupon').fill(code);
    await this.page.getByRole('button', { name: 'Apply' }).click();
  }
}
```
You may save locators in the constructor, because they are only descriptions. In Selenium, saving *elements* there would be a mistake.
@@ yaad playwright-asserts
- Locator order: **getByRole → getByLabel → getByText → getByTestId → CSS**.
- `toHaveText([...])` list ke saath = ginti + text + **order** ek saath check.
- Page ke bahar ki value ke liye **`expect.poll`**.
- Fixture = `test.extend`, `await use(x)` ke baad safai. pytest ke `yield` jaisa.
- POM mein locator constructor mein rakh sakte ho (Selenium mein element rakhna galat tha).

@@ lesson playwright-api | API tests, network and login state | should | 30
### API tests without a browser
```js
test('orders need a login', async ({ request }) => {
  const r = await request.get('/api/orders');
  expect(r.status()).toBe(401);
});

test('11 pieces are refused', async ({ request }) => {
  const r = await request.post('/api/cart', { data: { productId: 1, quantity: 11 } });
  expect(r.status()).toBe(400);
  expect((await r.json()).error).toContain('10');
});
```
One tool for pages and APIs: one report, one language.

### Prepare with the API, check on the page
```js
test('a new order is in the list', async ({ page, request }) => {
  // 1. create the order with request.post(...)   ← fast
  // 2. open the page /orders                      ← this is what we test
  // 3. await expect(page.getByTestId('order')).toContainText('₹169')
});
```

### Change the network
```js
await page.route('**/api/products*', route =>
  route.fulfill({ status: 500, json: { error: 'Server problem' } }));
await page.goto('/');
await expect(page.getByText('Server problem')).toBeVisible();

await page.route('**/*.{png,jpg}', route => route.abort());  // no pictures, faster
```

Wait for an answer, the safe way:
```js
const answer = page.waitForResponse('**/api/cart');   // start listening first
await page.getByRole('button', { name: 'Add to cart' }).click();
expect((await answer).status()).toBe(201);
```
Note that the first line has no `await`. With `await` you would wait for an answer before you clicked, for ever.

### Log in once for all tests
```js
// auth.setup.js
setup('log in', async ({ page }) => {
  await page.goto('/login');
  await page.getByLabel('Email').fill(process.env.USER_EMAIL);
  await page.getByLabel('Password').fill(process.env.USER_PASSWORD);
  await page.getByRole('button', { name: 'Log in' }).click();
  await expect(page.locator('#user-name')).toBeVisible();
  await page.context().storageState({ path: '.auth/user.json' });
});
```
In the config: `use: { storageState: '.auth/user.json' }`. Each test starts logged in. The folder `.auth` contains real logins, so it belongs in `.gitignore`.

### Two users in one test
```js
const ravi  = await browser.newContext({ storageState: '.auth/ravi.json' });
const meera = await browser.newContext({ storageState: '.auth/meera.json' });
```
Perfect for chats, rights and "two people buy the last jacket".
@@ yaad playwright-api
- `request` fixture = bina browser ke **API test**.
- `page.route` = network pakdo: `fulfill` (nakli jawab), `abort` (roko).
- `waitForResponse` **click se pehle**, aur us line par **await nahi**.
- **storageState** = login ek baar, file mein save, sab tests logged in. File ko `.gitignore` mein daalo.
- Do user ek test mein = do **context**.

@@ lesson playwright-ci | Parallel runs, projects, traces and CI | should | 25
### Configuration that you can explain
```js
// playwright.config.js
module.exports = {
  testDir: './tests',
  fullyParallel: true,
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 2 : undefined,
  reporter: [['html'], ['junit', { outputFile: 'results.xml' }]],
  use: {
    baseURL: process.env.SHOP_URL,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },
  projects: [
    { name: 'chromium', use: { browserName: 'chromium' } },
    { name: 'webkit',   use: { browserName: 'webkit' } },
    { name: 'phone',    use: { ...devices['Pixel 7'] } },
  ],
};
```
**Projects** run the same tests in several browsers or device sizes. `npx playwright test --project=webkit` takes one. The phone project changes window size, touch and browser name, but it is not a real phone.

### Workers and shards
A **worker** is one process on your computer. A **shard** is a part of the suite on another machine: `npx playwright test --shard=1/4`. In GitHub Actions a matrix starts four machines with 1/4 to 4/4.

### The trace viewer
`npx playwright show-trace trace.zip` opens a film of the test: each action with the page before and after, network, console, source code. You can click into the page as it was. With `on-first-retry` it is recorded only when a test failed once, so it costs nearly nothing.

So for a failed CI run: download the artifact, open the trace, read the red line, look at the page at this moment, check the network. Most failures are clear in two minutes.

### Choose tests
```js
test('login works @smoke', ...);
// npx playwright test --grep @smoke
```
`test.only` runs only this one. If somebody commits it by accident, CI runs one single test and is green. `forbidOnly: !!process.env.CI` protects you.

### Pictures
```js
await expect(page).toHaveScreenshot('cart.png', { maxDiffPixelRatio: 0.01 });
```
This compares with an approved picture and finds changes in the design. Fonts look different on Windows and Linux, so make the pictures in the same Docker image as CI.

### In CI
```yaml
- run: npm ci
- run: npx playwright install --with-deps
- run: npx playwright test
- uses: actions/upload-artifact@v4
  if: ${{ !cancelled() }}
  with: { name: playwright-report, path: playwright-report/ }
```
@@ yaad playwright-ci
- **projects** = same tests, alag browser/phone size. **workers** = ek machine par parallel. **shard** = alag machines.
- `trace: 'on-first-retry'` = fail par poori **film** milti hai. `show-trace` se kholo.
- **forbidOnly** CI mein lagao, warna `test.only` galti se commit hua to sirf ek test chalega.
- Screenshot compare: same Docker image mein banao, font alag hote hain.
- Phone project = sirf size aur touch, **asli phone nahi**.

@@ quiz
? Which check repeats until it is true?
- expect(await x.textContent()).toBe('1')
+ await expect(x).toHaveText('1')
- if (x.textContent() === '1')
> Web-first assertions wait by themselves.
? What is a browser context?
- A tab
+ A separated session with its own cookies, like a private window
- A test report
> Each test gets its own context.
? Why must waitForResponse start before the click?
+ Otherwise the answer may already be gone when you start to listen
- Because clicks are slow
- It makes no difference
> Start listening without await, then click, then await the answer.
@@ questions
Q[mid]: What are browser, context and page in Playwright?
A: The **browser** is the program and starts once. A **context** is like a **private window** with its own cookies, and each test gets a new one. A **page** is a **tab** in it. So tests are **isolated** and fast.
Q[mid]: How does auto-waiting work in Playwright?
A: Before an action it checks that the element is **visible**, **stable**, **enabled** and not covered, and it tries again until the **timeout**. Assertions with **await expect(locator)** also **repeat**.
Q[mid]: How do you reuse a login in Playwright?
A: A **setup** test logs in once and saves cookies and storage with **storageState** in a file. The **config** gives this file to all tests. The file stays out of **Git**.
Q[mid]: How do you mock an API in Playwright?
A: With **page.route** and **route.fulfill**, before the page is opened. I use it for **errors**, empty lists and slow answers, and I keep some tests with the **real** API.
@@ why playwright-1
Name three things that solve real problems: automatic waiting (fewer flaky tests), the trace viewer (failures in CI are clear in minutes), and speed through contexts and parallel workers. Then WebKit for the Safari engine, and API tests in the same tool.

Balance it: Selenium has more languages, real Safari, a huge community and 15 years of existing projects. If the company has 2000 stable Selenium tests, changing everything makes no sense.
Yaad: Auto-wait + Trace + Parallel + WebKit + API. Par purane Selenium project ko bina wajah mat badlo.
@@ why playwright-2
Tell it as steps: "I download the trace from the CI artifacts. I click on the red action. I see the page before and after it, and I check the network tab. Last time it showed a 503 from the API, so it was no test problem."

Locally: `--ui` for watching, `--debug` with the inspector for step by step, `page.pause()` in the code. Traces can contain tokens, so don't share them publicly.
Yaad: Artifact → trace → red action → page before/after → network. 2 minute mein jawab.
@@ why playwright-3
The answer must show risk thinking. Don't translate 1500 tests one to one. First delete tests that nobody needs. Then new functions in Playwright. Then move the ten most flaky or most valuable ones. Both suites run side by side, and you measure: duration, flaky rate, and time to write a test.

Think of people too: who trains the team, and is TypeScript fine for them? Playwright also exists for Java and Python, which makes the step smaller.
Yaad: Pehle bekaar test hatao, naye Playwright mein, flaky wale shift, dono parallel, number dikhao.
@@ why playwright-4
Use the private window as the picture. Opening a private window is quick, and nobody is logged in there. Two contexts in one test are two different people: Ravi sends a message, and Meera sees it.

Compare with Selenium: there you start a whole new browser for the same isolation, which takes seconds and not milliseconds.
Yaad: Browser = building, Context = alag flat (apni cookies), Page = kamra (tab).
@@ why playwright-5
Mention the trap immediately, because it shows practice: `expect(await locator.textContent()).toBe('x')` reads once and doesn't wait. `await expect(locator).toHaveText('x')` repeats.

And say what auto-wait can't do: it doesn't know your business. The button "Pay" can be clickable before the price was updated. Then you need a check for the right price first.
Yaad: Visible, stable, enabled, dhaka nahi = click. Par business state ka wait khud likho.
@@ why playwright-6
Compare the times: 200 tests × 4 seconds login = 13 minutes of logging in. With storageState it is 4 seconds once.

Details: for two roles you save two files. Tokens expire, so create the file at the start of each run. And tests that change the account itself (password, logout) need their own user, or they break all others.
Yaad: Login ek baar → file → sab test. Logout wala test alag user se, warna sab toot jayenge.
@@ why playwright-7
Say the order: first `route`, then `goto`. Then the three ways: `fulfill` (own answer), `continue` with changes, `abort` (connection error). Example: "I tested that the shop shows a friendly message when the product service is down."

`page.route` works only for the page. Requests from the `request` fixture are not changed.
Yaad: route pehle, goto baad mein. fulfill / continue / abort.
