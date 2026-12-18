@@ note cypress
# 🌲 How Cypress works
- **Cypress**: runs inside the browser, next to the app. JavaScript or TypeScript only.
- **Commands** go into a **queue** and run one after the other. They are not normal values.
- **Retry-ability**: queries and assertions try again until they pass or time runs out (4 seconds by default).
- `cy.visit('/')`, `cy.get('[data-cy=pay]')`, `cy.contains('Pay')`, `.click()`, `.type('text')`.
- **Test runner**: `npx cypress open` with a window, `npx cypress run` without one.
fig: cypress-first 0
fig: cypress-first 1
yaad: Cypress command queue mein jaata hai, isliye variable mein result mat rakho, .then() use karo.
# 🎯 Find and check
- **cy.get**: by selector. **cy.contains**: by text. **.find**: inside an element. **.within**: all commands inside.
- **data-cy** attributes: made for tests, do not change with design.
- **should**: `should('be.visible')`, `should('have.text', 'Paid')`. Tries again.
- **expect**: checks once, inside `.then()`.
- **Aliases**: `.as('row')`, then `cy.get('@row')`.
fig: cypress-queries 0
yaad: should khud dobara koshish karta hai, expect ek baar.
# 🌐 Network and data
- **cy.intercept**: watch or fake a network answer. `cy.intercept('GET', '/api/cart', { fixture: 'cart.json' }).as('cart')`.
- **cy.wait('@cart')**: wait for this request, never for fixed time.
- **cy.request**: call the API directly, for example to log in or create data.
- **cy.session**: keep a login between tests.
- **Fixtures**: test data files in `cypress/fixtures`.
- **Custom commands**: `Cypress.Commands.add('login', ...)`, then `cy.login()`.
fig: cypress-network 0
> cy.intercept = watch or fake. cy.request = call it yourself.
yaad: intercept beech mein khada hota hai, request khud call karta hai.
# 🚦 Limits and CI
- **Limits**: hard with several tabs; another domain needs **cy.origin**; JavaScript only.
- **Settings**: `cypress.config.js` with **baseUrl**, timeouts, retries.
- **In CI**: `cypress run`, **video** and **screenshots** on failure, **retries** in run mode, parallel with Cypress Cloud.
fig: cypress-ci 0
yaad: Retries madad karte hain, par flaky test ka kaaran fir bhi dhoondho.
