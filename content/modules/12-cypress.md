{"id":"cypress","title":"Cypress","icon":"🌲","group":"auto","about":"Fast browser tests in JavaScript. Cypress does not work with Python or Java."}
@@ lesson cypress-first | How Cypress works | must | 30
**Cypress** runs **inside** the browser, next to your app. So it sees the page, the network and the time, and it **waits by itself**.

You write Cypress tests in **JavaScript or TypeScript** only. For Python or Java, use Selenium or Playwright.

```js
describe('Cart', () => {
  beforeEach(() => cy.visit('/'));

  it('adds a product', () => {
    cy.contains('[data-testid="product"]', 'Notebook').find('button').click();
    cy.get('#cart-count').should('have.text', '1');
  });
});
```

- `describe` is a group. `it` is one test.
- `cy.get` finds an element, `cy.contains` finds text.
- `.should(...)` checks, and **tries again** for up to 4 seconds. You do not need waits.

### Two ways to run
`npx cypress open` shows the tests in a window, and you can go back in time step by step. `npx cypress run` runs without a window, for CI. The labs use `run`.
@@ lesson cypress-network | Network, login and custom commands | must | 35
### Wait for a request, not for time
```js
cy.intercept('GET', '**/api/products*').as('products');
cy.visit('/');
cy.wait('@products').its('response.statusCode').should('eq', 200);
```

### Replace an answer (stub)
Test an error that is hard to create:
```js
cy.intercept('GET', '**/api/products*', { statusCode: 500, body: { error: 'Server problem' } });
cy.visit('/');
cy.contains('Server problem');
```

### Use the API for setup
```js
cy.request('POST', `${Cypress.config('baseUrl')}/api/login`, { email: 'ravi@shoplab.test', password: 'Test@123' })
  .its('body.token').should('be.a', 'string');
```
Test the login screen **once**. All other tests log in through the API, which is much faster.

### Custom command
```js
Cypress.Commands.add('login', (email, password) => {
  cy.visit('/login');
  cy.get('#email').type(email);
  cy.get('#password').type(password);
  cy.get('#login-button').click();
});
```

### Traps
- Commands go into a **queue**. `const x = cy.get('h1')` does not give you the element. Use `.then()` or an alias.
- Do not use `async/await` with `cy`.
- One test visits one website. For a second website use `cy.origin`.
@@ quiz
? Which languages can you use for Cypress tests?
- Python
- Java
+ JavaScript and TypeScript
> Job offers sometimes say "Cypress with Python". Ask what they really use.
? Why do you rarely need waits in Cypress?
+ Commands and checks are tried again until a time limit
- Cypress is slower than the page
- It uses sleep
> The default limit is 4 seconds.
? What does cy.intercept do? (choose all)
+ Watches network requests
+ Can replace an answer
- Takes a screenshot
> You can test error screens without breaking the server.
? const title = cy.get('h1') gives you what?
- The h1 element
+ A chain of queued commands, not the element
- The text
> Use .then(el => ...) or .should().
@@ questions
Q[junior]: What is the difference between Cypress and Selenium?
A: **Cypress** runs **inside** the browser, uses only **JavaScript/TypeScript**, and **waits** by itself. **Selenium** controls the browser from **outside** through WebDriver, supports **many languages** and browsers, and needs explicit **waits**.
Q[junior]: How do you handle waits in Cypress?
A: Commands **retry** by themselves up to the **timeout**. For data I use **cy.intercept** with an alias and **cy.wait('@alias')**. I avoid `cy.wait(5000)`.
Q[mid]: What is cy.intercept used for?
A: To **watch** requests and to **stub** answers. I use it to wait for data, to check what the page **sends**, and to test **error** screens, such as a 500 answer.
Q[mid]: How do you log in quickly in many tests?
A: I test the login page **once**. For the others I use **cy.request** to get a token and store it, or **cy.session** to **reuse** the login.
Q[mid]: What are the limits of Cypress?
A: No Python or **Java**, no real **mobile apps**, limited **multiple tabs**, and different **domains** need cy.origin.
Q[mid]: How do you run Cypress in CI?
A: **npm ci**, start the app, **npx cypress run**, and save **screenshots** and videos as artifacts when a test fails. Big suites are split over **parallel** machines.
@@ notes
- JavaScript/TypeScript only. Runs **inside** the browser.
- `cy.visit`, `cy.get`, `cy.contains`, `.click()`, `.type()`, `.should()`.
- Retries by itself for 4 s. No `async/await`, no `cy.wait(5000)`.
- `cy.intercept().as('x')` + `cy.wait('@x')`. Stub errors.
- Log in through the API: `cy.request` / `cy.session`.
- `cypress open` = window. `cypress run` = CI.
