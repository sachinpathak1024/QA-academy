{"module":"cypress"}
@@ deep cypress-first
### Inside and outside
Selenium stands outside the browser and sends letters: "please click". Cypress sits **inside**, next to your page, in the same JavaScript world. So it can see requests, change the clock, and look at the storage. The price: it can't easily leave the tab or the website.

### The command queue, the most important idea
```js
cy.get('#search').type('lamp');
console.log('finished?');
cy.get('#search-button').click();
```
"finished?" appears **first**. Cypress commands don't run when JavaScript reads the line. They go into a list, and Cypress works through the list afterwards. So this is wrong:
```js
const text = cy.get('#total').text();   // does not exist
let total;
cy.get('#total').then($el => { total = $el.text(); });
expect(total).to.equal('₹499');         // total is still undefined
```
Right: do everything *inside* `then`, or use `should`:
```js
cy.get('#total').should('have.text', '₹499');
```

### How retrying works
`cy.get('.price').should('have.length', 6)` repeats `get` and the check together, up to 4 seconds, until it is true. **Actions** such as `click` are not repeated. So put a check before an action that needs the page to be ready.

### The structure of a project
```
cypress.config.js        baseUrl, timeouts, retries
cypress/e2e/             the tests: cart.cy.js
cypress/fixtures/        test data: user.json
cypress/support/         commands.js, e2e.js (loaded before each test)
```

### Each test starts clean
With *test isolation* Cypress opens an empty page and deletes cookies and storage before each test. So a test can't use the login of the test before it. Don't write tests that need each other: `it('logs in')`, then `it('buys')`. If the first fails, the second fails too, and you can't run it alone.

### Good first checks
`should('be.visible')`, `should('have.text', 'x')`, `should('contain', 'x')`, `should('have.value', 'x')`, `should('be.disabled')`, `should('not.exist')`, `cy.url().should('include', '/cart')`.
@@ yaad cypress-first
- Cypress browser ke **andar** chalta hai, Selenium **bahar** se.
- Commands **queue** mein jaate hain, turant nahi chalte. `const x = cy.get()` se element **nahi** milta.
- `should` **4 second tak khud retry** karta hai, wait likhne ki zaroorat nahi.
- `cy` ke saath **async/await mat likho**.
- describe = group, it = ek test, beforeEach = har test se pehle.
- Har test akela chalna chahiye, pichle test ke login par bharosa mat karo.
@@ deep cypress-network
### Four uses of cy.intercept
**1. Spy**: only look.
```js
cy.intercept('POST', '**/api/cart').as('add');
cy.get('#add-to-cart').click();
cy.wait('@add').its('request.body').should('deep.equal', { productId: 3, quantity: 1 });
```
You see what the page **sends**. This finds bugs that are invisible on the screen.

**2. Stub**: give your own answer. Good for errors, empty lists and rare data.
```js
cy.intercept('GET', '**/api/products*', { items: [], total: 0, page: 1, pages: 1 });
```

**3. Change** the real answer:
```js
cy.intercept('GET', '**/api/products*', (req) => {
  req.continue((res) => { res.body.items[0].price = 0; });
});
```

**4. Slow down**: does the page show "Loading"?
```js
cy.intercept('GET', '**/api/products*', { delay: 3000, fixture: 'products.json' });
```

### The order counts
`cy.intercept` must be there **before** the action that sends the request. If you write it after `cy.visit`, the request is already gone, and `cy.wait` fails after 5 seconds with "No request ever occurred". This is the most frequent question in forums.

### Real server or stub?
| | Real | Stub |
|---|---|---|
| Finds integration bugs | Yes | No |
| Speed and stability | Medium | Very good |
| Rare errors | Difficult | Easy |

Use the real server for the main journeys, and stubs for the special cases.

### cy.session: log in once
```js
Cypress.Commands.add('loginAs', (email, password) => {
  cy.session(email, () => {
    cy.visit('/login');
    cy.get('#email').type(email);
    cy.get('#password').type(password, { log: false });   // not in the log
    cy.get('#login-button').click();
    cy.get('#user-name').should('be.visible');
  });
});
```
Cypress saves cookies and storage after the first time and only restores them later. Your 60 tests save 60 × 5 seconds.
@@ yaad cypress-network
- `cy.intercept` ke 4 kaam: **dekho (spy), nakli jawab do (stub), badlo, slow karo**.
- Intercept **pehle** likho, phir `cy.visit` / click. Baad mein likha to request nikal chuki.
- Wait time ka nahi, **request ka**: `cy.wait('@products')`.
- Error screen test: stub with `statusCode: 500`.
- **cy.session** = ek baar login, baaki tests mein turant.
- Main journey asli server par, rare cases stub se.

@@ lesson cypress-queries | Selectors, assertions and lists | should | 30
### Find the right element
```js
cy.get('[data-testid="product"]')                 // best
cy.contains('button', 'Add to cart')              // by text
cy.get('form').within(() => { cy.get('button').click(); })   // only inside the form
cy.contains('tr', 'Notebook').find('[data-remove]').click(); // row by text, then the button
cy.get('.price').first()   // also: last(), eq(2)
cy.get('#email').parent().find('label')
```
The fourth line is the Cypress answer to "How do you handle a dynamic table?"

### Check lists
```js
cy.get('.price').should('have.length', 6).then(($els) => {
  const prices = [...$els].map(el => Number(el.innerText.replace(/\D/g, '')));
  const sorted = [...prices].sort((a, b) => a - b);
  expect(prices).to.deep.equal(sorted);
});
```
`should('have.length', 6)` waits until the list is complete. Only then read the numbers.

### should with a function: retry your own check
```js
cy.get('.price').should(($els) => {
  const prices = [...$els].map(el => Number(el.innerText.replace(/\D/g, '')));
  expect(prices[0]).to.be.lessThan(prices[5]);
});
```
The difference: `then` runs once. `should` with a function repeats until it is true or the time is over. Don't click inside it, because it can run many times.

### equal and deep.equal
`expect({a: 1}).to.equal({a: 1})` fails: two different objects. `to.deep.equal` compares the content.

### Negative checks are dangerous
```js
cy.get('#search-button').click();
cy.contains('Desk Lamp').should('not.exist');   // can be true too early!
```
While the list is loading, nothing is there, so the check passes at once. First wait for a sign that the new list is ready:
```js
cy.get('#message').should('contain', 'result');
cy.contains('Desk Lamp').should('not.exist');
```

### Things that need a trick
- **Hidden until hover**: `.trigger('mouseover')`, or `.invoke('show')`. Cypress has no real hover.
- **New tab**: Cypress stays in one tab. Check the address, then remove the target: `.invoke('removeAttr', 'target').click()`.
- **Element is covered**: `{ force: true }` clicks anyway. A user couldn't, so ask first why it is covered.
- **Upload**: `cy.get('input[type=file]').selectFile('cypress/fixtures/photo.png')`.
@@ yaad cypress-queries
- Table row: `cy.contains('tr', 'Notebook').find('button')` = row text se, phir uska button.
- `then` = **ek baar** chalta hai. `should(fn)` = **baar baar** jab tak sach na ho.
- Object compare = `deep.equal`.
- **`not.exist` jhootha pass** ho sakta hai (page abhi load ho raha hai). Pehle kisi cheez ka wait karo.
- Naya tab: `invoke('removeAttr', 'target')`.
- `{force: true}` se pehle poochho: button dhaka kyun hai?

@@ lesson cypress-data | Fixtures, data-driven tests and settings | should | 25
### Fixtures: data in files
`cypress/fixtures/logins.json`:
```json
[
  { "name": "wrong password", "email": "ravi@shoplab.test", "password": "wrong" },
  { "name": "unknown user",   "email": "nobody@x.test",     "password": "Test@123" }
]
```
One test for each row:
```js
const logins = require('../fixtures/logins.json');

describe('Login is refused', () => {
  logins.forEach(({ name, email, password }) => {
    it(name, () => {
      cy.visit('/login');
      cy.get('#email').type(email);
      cy.get('#password').type(password);
      cy.get('#login-button').click();
      cy.get('#message').should('contain', 'Wrong email or password');
    });
  });
});
```
`require` is needed here, because the loop runs when the file is loaded. `cy.fixture('logins')` works only *inside* a test.

Note that `.type('')` is an error. For empty fields write `if (email) cy.get('#email').type(email)`.

### Settings
```js
// cypress.config.js
module.exports = {
  e2e: {
    baseUrl: process.env.SHOP_URL || 'http://localhost:4001',
    retries: { runMode: 1, openMode: 0 },
    defaultCommandTimeout: 6000,
  },
};
```
With `baseUrl` you write only `cy.visit('/login')`. For staging start it with another `SHOP_URL`.

### Data through the API
Create what you need before the test, and don't click through five pages:
```js
beforeEach(() => {
  cy.request('POST', '/api/register', {
    name: 'Asha', email: `asha${Date.now()}@mail.test`, password: 'Test@1234',
  }).its('status').should('eq', 201);
});
```
`cy.request` has no browser limits such as CORS, and it waits for the answer. It **fails** on 4xx and 5xx. To test an error write `failOnStatusCode: false`.

### cy.task: leave the browser
A test runs in the browser and can't read a database. `cy.task('db', 'SELECT ...')` calls a function in `cypress.config.js`, which runs in Node and can do it.

### Page objects in Cypress?
Possible, and for big projects fine. The Cypress team recommends small **functions** and custom commands instead, because the app can be prepared directly through the API. In an interview explain both and say which one you used, and why.
@@ yaad cypress-data
- Loop ke liye `require('../fixtures/x.json')`, kyunki `cy.fixture` sirf test ke **andar** chalta hai.
- `.type('')` error deta hai, khali value ke liye `if` lagao.
- **baseUrl** config mein, phir sirf `cy.visit('/login')`.
- `cy.request` 4xx par khud fail hota hai. Error test karna hai to **`failOnStatusCode: false`**.
- Database / file ke liye **cy.task** (Node mein chalta hai).

@@ lesson cypress-ci | Debugging, stability and CI | should | 25
### Find the reason
`npx cypress open` shows each step on the left. Put the mouse on a step, and you see the page **as it was at that moment**. This time travel answers most questions in seconds.

More tools: `cy.pause()` stops, `.debug()` opens the developer tools, `cy.log('text')` writes into the list, and `cy.screenshot()` saves a picture.

### Reading Cypress errors
| Message | Meaning |
|---|---|
| `Timed out retrying after 4000ms: Expected to find element` | Wrong locator, or the page is not ready |
| `element is detached from the DOM` | The page was drawn again between find and click. Find it again, and check a final state first |
| `is being covered by another element` | Banner or animation |
| `No request ever occurred` | The intercept came too late, or the address doesn't match |
| `uncaught exception` from the application | The **page** has a JavaScript error. Often a real bug! |

Many teams switch the last one off for all tests with `Cypress.on('uncaught:exception', () => false)`. Then nobody sees real errors any more. Ignore only the one message that you understand.

### Retries
`retries: { runMode: 1 }` repeats a failed test once in CI. Cypress marks such tests as flaky in its report. Look at this list each week. Otherwise you collect problems silently.

### GitHub Actions
```yaml
- uses: cypress-io/github-action@v6
  with:
    start: npm start
    wait-on: 'http://localhost:4001'
- uses: actions/upload-artifact@v4
  if: failure()
  with: { name: screenshots, path: cypress/screenshots }
```
`wait-on` is important. The tests must not start before the shop answers.

### Make it faster
1. Log in with `cy.session` or the API.
2. Test rules through `cy.request` and not through the page.
3. Several machines: Cypress Cloud with `--record --parallel`, or split the files yourself with a matrix.
4. Delete duplicates.

### Component tests
Cypress can also show one single part, for example a date picker, without the whole application: `cy.mount(<DatePicker />)`. This is fast and belongs between unit and end-to-end tests.
@@ yaad cypress-ci
- `cypress open` mein step par mouse rakho = **time travel**, us waqt ka page dikhta hai.
- "detached from DOM" = page dobara bana. "No request ever occurred" = intercept der se likha.
- `uncaught:exception` ko sab ke liye band mat karo, **asli bug** chhup jate hain.
- CI mein **`wait-on`** zaroori, server ready hone se pehle test mat chalao.
- Retry theek hai, par **flaky list** har hafte dekho.

@@ quiz
? Why is `const total = cy.get('#total').text()` wrong?
+ Commands run later from a queue, and cy.get does not return the element
- Because total is a number
- Because text() needs a parameter
> Use should, or work inside then.
? `cy.wait('@add')` says "No request ever occurred". What is the usual reason?
- The server is too slow
+ cy.intercept was written after the action, or the address does not match
- Cypress needs a retry
> Register the intercept first, then click.
? Which option do you need to test a 404 with cy.request?
- retries: 2
+ failOnStatusCode: false
- force: true
> Without it, cy.request fails by itself for 4xx and 5xx.
@@ questions
Q[mid]: Why can't you save the result of cy.get in a variable?
A: Because Cypress commands are **asynchronous** and go into a **queue**. cy.get returns a **chainable** and not the element. I use **.then()**, an **alias**, or directly **should**.
Q[mid]: What is the difference between cy.request and cy.intercept?
A: **cy.request** **sends** its own request directly to the server, for setup or API tests. **cy.intercept** **watches** or **changes** requests that the **page** sends.
Q[mid]: How do you do data-driven testing in Cypress?
A: I keep the rows in a **JSON** fixture, load it with **require**, and create one **it** for each row in a **loop**. Each row has a **name**, so the report shows which data failed.
Q[mid]: What is cy.session?
A: It **saves** cookies and storage after the first **login** and **restores** them in later tests. So the suite is much **faster**, and each test is still **independent**.
@@ why cypress-1
Choose four points: place (inside against outside), language (JS/TS against many), waiting (automatic against your job), limits (tabs, domains, Safari, phones).

Then avoid religion: "For a modern web app with a JavaScript team I like Cypress. For Java teams, many browsers, or several windows I take Selenium or Playwright." Interviewers want to hear that you choose by situation.
Yaad: Cypress = andar, JS only, auto-wait. Selenium = bahar, kai bhasha, sab browser, wait khud likho.
@@ why cypress-2
Explain the three layers. Automatic: `get` + `should` repeats for 4 seconds. Network: `cy.wait('@alias')` waits for one real request. Long operations: a bigger timeout for exactly one command: `cy.get('#report', { timeout: 30000 })`.

Why is `cy.wait(5000)` bad? 100 tests × 5 seconds = 8 minutes of sleeping, and on a slow day 5 seconds are still not enough.
Yaad: Auto retry → alias wait → ek command ka lamba timeout. cy.wait(5000) kabhi nahi.
@@ why cypress-3
Tell one story for each use: "With a spy I found that the page sent the quantity as text. With a stub I checked the error page for a 500, which we could never create on the real server. With a delay I saw that the loading text was missing."

Add the danger: too many stubs, and the tests are green although the real server changed.
Yaad: Spy = dekho, Stub = nakli jawab, Modify = badlo, Delay = slow. Aur intercept pehle likho.
@@ why cypress-4
Show the numbers: a login through the page needs about 5 seconds. For 60 tests this is 5 minutes. `cy.session` needs 5 seconds once and then milliseconds.

The login page itself has its own tests: right, wrong password, empty, locked. So nothing is lost. Say where the token goes in your app: cookie or localStorage.
Yaad: Login page ek baar test karo, baaki jagah cy.session ya cy.request.
@@ why cypress-5
Honest limits: only JavaScript and TypeScript; one tab; other domains only with `cy.origin`; Safari only as an experiment with WebKit; no native mobile apps; no real hover.

Then the ways around: remove the `target` attribute for new tabs, test other sites by their API, use Playwright or Selenium where Safari is important. Knowing the limits makes you more believable than praising the tool.
Yaad: Ek tab, JS only, Safari experimental, native app nahi. Naya tab = target attribute hatao.
@@ why cypress-6
Name the steps: install with `npm ci` (exactly the versions of the lock file), start the application, **wait until it answers**, run, save screenshots on failure, publish the report. The forgotten step is the waiting.

For big suites: several machines in parallel, smoke on pull requests, and all tests at night.
Yaad: npm ci → app start → wait-on → cypress run → fail par screenshot artifact.
@@ why cypress-7
Draw the list: "get, type, click" are written down first, and they run afterwards. JavaScript has already reached the last line of the test when the first command starts. That is why `console.log` appears first.

Show the right way with an alias: `cy.get('#total').invoke('text').as('before')`, and later `cy.get('@before').then(before => { ... })`.
Yaad: Cypress ek to-do list banata hai. Value chahiye to .then() ya alias.
@@ why cypress-8
One sentence for the difference: request is *me talking to the server*, intercept is *me listening to the page*. `cy.request` does not appear in an intercept, because it doesn't come from the page.

Typical pair in one test: `cy.request` creates a user, then the page is opened, and `cy.intercept` waits for the list of orders.
Yaad: request = main khud bhejta hoon. intercept = page jo bhejta hai usko pakadta hoon.
@@ why cypress-9
Show that you know the trap: the loop runs while the file is loaded. At this moment no `cy` command works, so `cy.fixture` is too late. `require` or `import` reads the file at once.

With the name of the row in `it(name)` the report says "unknown user: failed" and not "login test 2: failed".
Yaad: Loop bahar hai isliye require. cy.fixture sirf it() ke andar.
@@ why cypress-10
Add the two details that people forget. First: the function inside should end with a check, for example that the user name is visible. Otherwise a failed login is saved. Second: with `validate` Cypress can test if the saved session is still good, and log in again if not.

After `cy.session` the page is empty, so you need `cy.visit` again.
Yaad: Session ke andar ant mein check karo ki login hua. Baad mein cy.visit dobara.
