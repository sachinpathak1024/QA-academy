@@ note seljava
# 📦 Maven and the project
- **Maven**: downloads libraries and builds the project. The list is in **pom.xml**.
- **Folders**: `src/main/java` (code), `src/test/java` (tests), `src/test/resources` (data and settings).
- `mvn test`: run the tests. **Surefire** plugin runs them.
- **Gradle**: another build tool, the same idea.
yaad: pom.xml = libraries ki list. mvn test = tests chalao.
# 🧪 TestNG
- **@Test**: this method is a test. **priority**, **groups**, **dependsOnMethods**, **enabled**.
- **@BeforeSuite, @BeforeClass, @BeforeMethod** and the **@After...** partners.
- **@DataProvider**: many rows of data for one test.
- **testng.xml**: which tests, groups and how many in **parallel**.
- **Assert**: hard assert stops at the first problem. **SoftAssert** collects all, needs **assertAll()**.
- **IRetryAnalyzer**: run a failed test again. **Listeners** (ITestListener): react on failure, for example take a screenshot.
- **JUnit 5**: @Test, @BeforeEach, @ParameterizedTest. TestNG has more built-in for grouping and parallel runs.
fig: seljava-setup 0
fig: seljava-setup 1
yaad: SoftAssert ke baad assertAll() bhoole = test hamesha green.
# ⏳ Waits and the framework
- **WebDriverWait** with **ExpectedConditions**: visibilityOf, elementToBeClickable.
- **FluentWait**: own polling time and ignored exceptions.
- **Driver factory**: one place that creates the browser.
- **ThreadLocal<WebDriver>**: each thread has its own browser in parallel runs.
- **Patterns**: Page Object, Factory, Singleton (one config), Builder (test data).
- **PageFactory**: fills fields with @FindBy. Optional and older.
fig: seljava-waits 0
fig: seljava-framework 0
yaad: Parallel mein har thread ka apna driver: ThreadLocal.
# 🥒 BDD with Cucumber
- **Feature file**: Gherkin in plain English: **Given** (state), **When** (action), **Then** (result).
- **Scenario Outline** with **Examples**: one scenario, many rows.
- **Step definitions**: the Java code for each sentence.
- **Hooks**: @Before and @After a scenario.
- **Tags**: `@smoke`, run with a tag filter.
fig: seljava-bdd 0
yaad: Given = halat, When = kaam, Then = nateeja.
# 🔌 REST Assured
- `given()` prepare: headers, token, body. `when()` send: get, post. `then()` check: statusCode, body.
- **Token**: `.header("Authorization", "Bearer " + token)` or `.auth().oauth2(token)`.
- **Extract**: `.extract().path("id")` to use a value later.
- **JSON schema**: `matchesJsonSchemaInClasspath("order.json")`.
fig: seljava-rest 0
yaad: given-when-then = taiyaari, bhejo, jaancho.
