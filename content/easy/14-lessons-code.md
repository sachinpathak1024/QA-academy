@@ easy prog-python
Read the code aloud, and it becomes English.
- **List**: values in order.
- **Dictionary**: values with names.
- **Set**: each value once.
- **Error**: read the last line first.
- **Text or number**: "499" is not 499.
Example: `for p in items:` means "for each p in items".
? Python shows a long error. Where do you look first?
+ At the last line
- At the first line
- Nowhere, you restart
> The last line says what went wrong. The lines above say where.
@@ easy prog-java
Java wants to know the type of everything.
- **Type**: `int price = 499;`
- **Text**: compare with equals().
- **Encapsulation**: private locators.
- **Inheritance**: extends BaseTest.
- **Polymorphism**: WebDriver can be any browser.
Example: `if (title.equals("Cart"))` and not `title == "Cart"`.
? How do you compare two Strings?
+ a.equals(b)
- a == b
- a = b
> == asks if it is the same object.
@@ easy prog-js
const, ===, await. Three habits save you hours.
- **const**: use it first, let only when needed.
- **===**: no surprises.
- **await**: wait for the result.
- **filter, map, find**: choose, change, get the first.
- **sort**: numbers need (a, b) => a - b.
Example: [10, 9, 100].sort() gives 10, 100, 9, because it compares texts.
? What is '5' === 5 in JavaScript?
+ false
- true
- An error
> The types are different.
@@ easy prog-pytest
Write the name of a fixture, and pytest brings it.
- **Fixture**: prepares and cleans up.
- **Scope**: how long it lives.
- **parametrize**: one test, many rows.
- **conftest.py**: shared fixtures, no import.
- **Handy**: `-k`, `-x`, `--lf`, `-m`
Example: `pytest --lf` runs only the tests that failed last time.
? Where do you put a fixture for many test files?
+ In conftest.py
- In each file again
- In README.md
> pytest finds it there without an import.
@@ easy prog-files
Data goes into files. Secrets go into the environment.
- **JSON**: loads reads text, dumps writes text.
- **CSV**: each value is text.
- **Path**: start from the file, not from the folder you are in.
- **utf-8**: for Hindi and emoji.
- **.env**: never in Git.
Example: int(row["qty"]), because the CSV gives you "5".
? What does bool("False") give in Python?
+ True
- False
- An error
> Each text that isn't empty counts as True.
@@ easy prog-interview
Talk while you think. Test when you finish.
- **Repeat**: the question in your words.
- **Ask**: empty input, capital letters?
- **Example**: one by hand.
- **Write**: simple first.
- **Test**: with your example and one edge case.
Example: Counting? Dictionary. Seen before? Set.
? You are stuck. What do you do?
+ Say what you are thinking
- Stay silent for five minutes
- Change the question
> The interviewer can help only when they hear your thoughts.
@@ easy selpy-first
Your test talks to a driver, and the driver moves the browser.
- **Open**: `driver.get(url)`
- **Find**: `driver.find_element(By.ID, "email")`
- **Do**: click, send_keys.
- **Check**: assert.
- **Close**: `driver.quit()`, always.
Example: Break your new test once on purpose. Only then do you know that it can fail.
? How do you read the text inside an input field?
+ get_attribute("value")
- .text
- .click()
> .text is empty for inputs, because the text is in the value.
@@ easy selpy-locators
A stable locator and a smart wait remove most problems.
- **Order**: ID, data-testid, CSS, XPath.
- **Avoid**: long paths and generated IDs.
- **Wait**: for a condition, not for seconds.
- **Click**: element_to_be_clickable.
- **Read**: visibility.
Example: Ask the developer for data-testid="pay". It takes a minute.
? Why is time.sleep(5) bad?
+ It is too long or too short, never right
- Python doesn't know it
- It closes the browser
> A condition goes on at the right moment.
@@ easy selpy-pom
The page knows how. The test says what.
- **One class**: for each page.
- **Inside**: locators and actions.
- **Asserts**: in the test.
- **BasePage**: click, type and wait for all.
- **Menu**: its own small class.
Example: The login button gets a new ID. You change one line, and 50 tests work again.
? Where do the asserts belong?
+ In the test
- In the page class
- In the README
> The page class can then be used by many different tests.
@@ easy selpy-more
Special things need a switch or a helper.
- **Dropdown**: the Select class.
- **New tab**: switch_to.window, then back.
- **iframe**: switch_to.frame, then back.
- **Alert**: accept or dismiss.
- **Stale element**: find it again.
Example: You see it, but Selenium doesn't find it? Look for an iframe.
? A click opens a new tab. What does Selenium see?
+ Still the old tab, until you switch
- Automatically the new tab
- Both tabs
> You must switch, and later switch back.
@@ easy selpy-xpath
CSS for the simple things, XPath for text and parents.
- **/**: direct child.
- **//**: anywhere below.
- **Text**: `//button[normalize-space()='Log in']`
- **Counting**: starts with 1.
- **Neighbours**: following-sibling, preceding-sibling.
Example: `//tr[td='Notebook']/td[2]`: the row with Notebook, second cell.
? What can XPath do that CSS selectors in Selenium can't?
+ Find an element by its text
- Find an element by its ID
- Find an element by its class
> By.CSS_SELECTOR has no selector for text.
@@ easy selpy-framework
Six drawers, and everything has its place.
- **Pages**: page objects.
- **Tests**: short and readable.
- **Data**: files, not code.
- **Config**: environment variables.
- **Reports**: with screenshots.
- **Pipeline**: runs it for you.
Example: Create the user through the API (fast), check the page in the browser.
? Tests fail only when they run in parallel. What is the likely reason?
+ They share the same data
- The monitor is too small
- Python is too old
> Two tests change the same user or cart at the same time.
@@ easy selpy-debug
Look at the screenshot before you read the code.
- **Four suspects**: product, test, data, environment.
- **One test red**: product or test.
- **All red**: environment or login.
- **Red only in CI**: window size, speed, version.
- **Fixed?** Run it 30 times.
Example: The screenshot shows a login page. The session was over, and the button was never wrong.
? Forty tests fail at the same time. Where do you look first?
+ At the environment or the login
- At each test one by one
- At the last test
> One common cause is much more likely than forty.
@@ easy seljava-setup
Maven brings the tools, TestNG runs the tests.
- **pom.xml**: your shopping list.
- **groupId, artifactId, version**: who, what, which one.
- **Names**: the class ends with Test.
- **@BeforeMethod**: open the browser.
- **@AfterMethod**: close it.
Example: "Tests run: 0"? Check if the class name ends with Test.
? What is the order in TestNG's assertEquals?
+ actual, expected
- expected, actual
- The order doesn't exist
> JUnit has the opposite order.
@@ easy seljava-waits
Say what you wait for, and how long at most.
- **WebDriverWait**: `Duration.ofSeconds(10)`
- **FluentWait**: your own interval.
- **DataProvider**: one test, many rows.
- **testng.xml**: which tests, how many threads.
Example: Sorted list? Copy it, sort the copy, compare both.
? Which line fits Selenium 4?
+ new WebDriverWait(driver, Duration.ofSeconds(10))
- new WebDriverWait(driver, 10)
- Thread.sleep(10000)
> Selenium 4 wants a Duration.
@@ easy seljava-framework
Each thread gets its own locker with its own browser.
- **ThreadLocal**: one driver per thread.
- **After the test**: quit() and remove().
- **Factory**: creates the right browser.
- **Listener**: screenshot for each failure.
- **Reports**: Allure or Extent.
Example: BROWSER=firefox mvn test, and the factory does the rest.
? Why do you use ThreadLocal?
+ Parallel tests don't share one browser
- The code becomes shorter
- Reports look better
> Without it two tests click in the same window.
@@ easy seljava-bdd
Write it so that the business can read it.
- **Given**: the situation.
- **When**: one action.
- **Then**: the check.
- **Background**: before each scenario.
- **Outline**: one scenario, many rows.
Example: "When I log in as Ravi" and not "When I click #login-btn".
? Which step is good Gherkin?
+ When I use the coupon SAVE10
- When I click the CSS selector #cpn
- When driver.findElement is called
> It says what happens, not how it is done.
@@ easy seljava-rest
given, when, then: prepare, send, check.
- **given()**: header and body.
- **when()**: the request.
- **then()**: status and values.
- **extract()**: take the token for later.
- **Debug**: `.log().ifValidationFails()`
Example: `then().statusCode(200).body("items[0].name", is("Pen"))`
? Where do you set the Authorization header?
+ In given()
- In then()
- In extract()
> It is part of the preparation.
@@ easy cypress-first
Cypress lives inside the browser and waits for you.
- **describe**: a group.
- **it**: one test.
- **beforeEach**: before each test.
- **Queue**: commands run later, in order.
- **should**: repeats until it is true or the time is over.
Example: `cy.get('#total').should('contain', '499')` needs no sleep.
? What does const x = cy.get('#total') give you?
+ A chainable, not the element
- The element
- The text of the element
> Commands are only collected. Use then, should or an alias.
@@ easy cypress-network
You control the post between page and server.
- **Watch**: which request is sent?
- **Stub**: send your own answer.
- **Wait**: cy.wait('@products')
- **First**: intercept, then visit.
- **cy.session**: log in only once.
Example: Answer with 500, and check the message on the page.
? Where do you write cy.intercept?
+ Before the visit or the click
- At the end of the test
- In the README
> Later the request is already gone.
@@ easy cypress-queries
Find the row by its text, then work inside it.
- **Row**: `cy.contains('tr', 'Notebook')`
- **Inside**: `.find('button')`
- **then**: runs once.
- **should**: runs until it is true.
- **not.exist**: first wait for the page.
Example: The error "doesn't exist" because the page is still empty. That's a false green.
? A button is covered by a banner. What do you do first?
+ Ask why it is covered
- Use {force: true}
- Delete the test
> A real user can't click it either. It may be a bug.
@@ easy cypress-data
Put the data in one file and the address in the settings.
- **Loop**: require the JSON file.
- **baseUrl**: in the configuration.
- **Errors**: failOnStatusCode: false.
- **cy.task**: for files and databases.
Example: Then you write only cy.visit('/login').
? You want to test that the API answers 400. What does cy.request need?
+ failOnStatusCode: false
- force: true
- timeout: 0
> Otherwise Cypress stops the test at each 4xx answer.
@@ easy cypress-ci
Wait for the server, then start the tests.
- **Time travel**: see the page at each step.
- **wait-on**: the server must be ready.
- **Detached from DOM**: the page was drawn again.
- **Exceptions**: don't switch them off for all.
- **Flaky list**: look at it each week.
Example: "No request ever occurred": the intercept was written too late.
? In CI the first test can't open the page. What is the likely reason?
+ The server wasn't ready yet
- Cypress can't run in CI
- The test is too short
> wait-on waits until the address answers.
@@ easy playwright-basics
A browser, a fresh private window, a tab.
- **Context**: each test has its own.
- **await**: before each action and expect.
- **expect(locator)**: repeats by itself.
- **Locator**: a description, so no stale element.
- **codegen**: gives a draft, you add the checks.
Example: `await expect(page.getByText('Thank you')).toBeVisible()`
? What is wrong with expect(await total.textContent()).toBe('499')?
+ It looks only once and doesn't repeat
- Nothing
- textContent doesn't exist
> Use await expect(total).toHaveText('499').
@@ easy playwright-asserts
Find things like a user: by role, by label, by text.
- **Order**: role, label, text, test id, CSS.
- **Lists**: toHaveText([...]) checks number and order.
- **Outside the page**: expect.poll
- **Fixture**: test.extend, clean up after use.
Example: `getByRole('button', { name: 'Pay' })` also helps accessibility.
? Which locator is the first choice?
+ getByRole
- A long CSS path
- An XPath from /html
> It sees the page like a user and survives new designs.
@@ easy playwright-api
Test the API, fake the network, save the login.
- **request**: API tests without a browser.
- **route**: catch and answer a request.
- **waitForResponse**: start it before the click.
- **storageState**: log in once.
- **Two users**: two contexts.
Example: The customer orders in one context, the admin sees it in the other.
? Where should the storageState file not be?
+ In Git
- On the CI machine
- On your laptop
> It contains a valid login, so treat it like a password.
@@ easy playwright-ci
Many browsers, many machines, and a film of each failure.
- **projects**: browsers and sizes.
- **workers**: parallel on one machine.
- **shard**: split over machines.
- **trace**: on-first-retry.
- **forbidOnly**: stops a forgotten test.only.
Example: `npx playwright show-trace trace.zip` plays the failed run.
? Someone commits test.only. What can happen without forbidOnly?
+ Only this one test runs, and CI is green
- All tests run twice
- The browser is deleted
> A green pipeline that tested almost nothing is dangerous.
