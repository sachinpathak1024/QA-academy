{"module":"seljava"}
@@ deep seljava-setup
### What Maven does for you
Without Maven you search the internet for 30 `.jar` files in the right versions. With Maven you write three lines, and it downloads Selenium *and everything that Selenium needs*.

```xml
<dependency>
  <groupId>org.seleniumhq.selenium</groupId>   <!-- who made it -->
  <artifactId>selenium-java</artifactId>        <!-- what it is -->
  <version>4.27.0</version>                     <!-- which version -->
</dependency>
```
The files land in `~/.m2/repository` and are used by all your projects.

### The life cycle
`mvn test` runs all steps before it: validate → compile → test-compile → **test**. Then come package, verify, install. `mvn clean test` first deletes the folder `target`. Plugins do the work: **Surefire** runs the tests and writes the XML reports to `target/surefire-reports`.

Useful commands:
```
mvn test -Dtest=LoginTest                 # one class
mvn test -Dtest=LoginTest#wrongPassword   # one method
mvn test -Dbrowser=firefox                # your own setting: System.getProperty("browser")
mvn test -Dsurefire.suiteXmlFiles=smoke.xml
```

### Names matter
Surefire runs only classes such as `*Test`, `Test*`, `*Tests`. A class named `LoginChecks` is silently ignored, and the build is green. If "Tests run: 0" appears, look at the name first.

### TestNG features you should know
```java
@Test(priority = 1, groups = "smoke", enabled = true,
      dependsOnMethods = "login", timeOut = 20000,
      expectedExceptions = IllegalArgumentException.class)
```
Use `dependsOnMethods` seldom: if the first test fails, all others are skipped, and you learn nothing about them.

**Soft assertions** collect several errors:
```java
SoftAssert soft = new SoftAssert();
soft.assertEquals(cart.subtotal(), 499);
soft.assertEquals(cart.delivery(), 0);
soft.assertAll();        // without this line nothing is ever reported!
```

### Maven or Gradle?
Both do the same job. Maven uses XML and is very common in testing projects. Gradle uses a short script language and is common in Android.
@@ yaad seljava-setup
- **Maven** = library lao + build karo + test chalao. Sab `pom.xml` mein.
- groupId = **kisne**, artifactId = **kya**, version = **kaunsa**.
- Class ka naam `*Test` hona chahiye, warna Surefire **chup-chaap ignore** karega. "Tests run: 0" dikhe to naam check karo.
- TestNG order: BeforeSuite → BeforeTest → BeforeClass → **BeforeMethod → Test → AfterMethod**.
- TestNG: `assertEquals(actual, expected)`. JUnit mein **ulta**.
- SoftAssert mein **`assertAll()`** bhoole = test kabhi fail nahi hoga.
@@ deep seljava-waits
### The three waits in code
```java
// Implicit: one time for the whole driver
driver.manage().timeouts().implicitlyWait(Duration.ofSeconds(5));

// Explicit: one condition
new WebDriverWait(driver, Duration.ofSeconds(10))
    .until(ExpectedConditions.elementToBeClickable(By.id("pay")));

// Fluent: you decide everything
Wait<WebDriver> wait = new FluentWait<>(driver)
    .withTimeout(Duration.ofSeconds(20))
    .pollingEvery(Duration.ofMillis(250))
    .ignoring(NoSuchElementException.class);
WebElement row = wait.until(d -> d.findElement(By.cssSelector("[data-testid='order']")));
```
`WebDriverWait` is itself a FluentWait with ready settings. Old examples write `new WebDriverWait(driver, 10)`. Since Selenium 4 it must be a `Duration`.

### Own conditions with a lambda
```java
wait.until(d -> d.findElements(By.cssSelector(".price")).size() == 6);
String text = wait.until(d -> {
    String t = d.findElement(By.id("message")).getText();
    return t.isEmpty() ? null : t;       // null or false means: not yet
});
```

### Lists of elements
```java
List<Integer> prices = driver.findElements(By.cssSelector(".price")).stream()
    .map(e -> Integer.parseInt(e.getText().replaceAll("[^0-9]", "")))
    .toList();
List<Integer> sorted = new ArrayList<>(prices);
Collections.sort(sorted);
Assert.assertEquals(prices, sorted);
```
This is the Java answer to the popular question "How do you check that a list is sorted?" Copy first, then sort the copy, then compare.

### DataProvider from another class
```java
@Test(dataProvider = "logins", dataProviderClass = LoginData.class)
```
So the data has its own file. With `@DataProvider(parallel = true)` the rows run at the same time. Then each thread needs its own driver.

### testng.xml
```xml
<suite name="regression" parallel="classes" thread-count="4">
  <test name="chrome">
    <parameter name="browser" value="chrome"/>
    <groups><run><include name="smoke"/></run></groups>
    <packages><package name="tests.*"/></packages>
  </test>
</suite>
```
@@ yaad seljava-waits
- Selenium 4 mein **`Duration.ofSeconds(10)`** likhna zaroori, sirf `10` nahi chalega.
- FluentWait = **timeout + polling + ignore** khud set karo. WebDriverWait usi ka ready-made roop hai.
- Lambda mein `null` / `false` return = "abhi nahi, phir dekho".
- Sorted check: **list copy karo → copy sort karo → dono compare karo**.
- **DataProvider** = ek test, kai rows. testng.xml = kaunse tests, kitne thread, kaunsa browser.

@@ lesson seljava-framework | A Java framework: driver factory, listeners, reports | should | 40
### The folders
```
src/main/java/   pages/BasePage.java, LoginPage.java, CartPage.java
                 core/DriverFactory.java, Config.java
src/test/java/   tests/LoginTest.java, CartTest.java, BaseTest.java
                 listeners/ScreenshotListener.java
src/test/resources/  config.properties, logins.csv, testng.xml
```

### DriverFactory with ThreadLocal
If four tests run at the same time and share one `static WebDriver driver`, they click in each other's browser. `ThreadLocal` gives each thread its own copy, like a locker for each person.
```java
public final class DriverFactory {
    private static final ThreadLocal<WebDriver> DRIVER = new ThreadLocal<>();

    public static WebDriver get() { return DRIVER.get(); }

    public static void start(String browser) {
        DRIVER.set(switch (browser) {
            case "firefox" -> new FirefoxDriver();
            case "edge"    -> new EdgeDriver();
            default        -> new ChromeDriver();
        });
    }
    public static void stop() {
        if (DRIVER.get() != null) { DRIVER.get().quit(); DRIVER.remove(); }
    }
}
```
`remove()` is important: thread pools use a thread again, and an old driver would stay inside.

### Design patterns that interviewers ask for
| Pattern | Where in your framework |
|---|---|
| **Page Object** | pages |
| **Factory** | DriverFactory decides which browser |
| **Singleton** | Config, read only once |
| **Builder** | `User.builder().name("Asha").city("Pune").build()` for test data |
| **Strategy** | different ways to log in: page or API |

### A listener: do something when a test fails
```java
public class ScreenshotListener implements ITestListener {
    @Override public void onTestFailure(ITestResult result) {
        File shot = ((TakesScreenshot) DriverFactory.get()).getScreenshotAs(OutputType.FILE);
        // copy it to target/screenshots/<name>.png
    }
}
```
Switch it on with `@Listeners(ScreenshotListener.class)` or in `testng.xml`.

### Run a failed test again
`IRetryAnalyzer` has one method: `retry()` returns true as long as it should try again. Use it with care: count the retries in the report. A test that needs a retry each day is broken.

### Reports
**Extent Reports** and **Allure** are the two usual ones. Allure reads the results and builds a website with steps, pictures and a history.

### Settings
```java
Properties p = new Properties();
p.load(Config.class.getResourceAsStream("/config.properties"));
String url = System.getProperty("baseUrl", p.getProperty("baseUrl"));
```
The value from the command line wins, and the file is the default. Passwords come from environment variables, never from this file.
@@ yaad seljava-framework
- Parallel ke liye **ThreadLocal<WebDriver>**: har thread ka apna locker, apna browser.
- Kaam ke baad `quit()` **aur** `remove()`.
- Patterns: **POM, Factory** (browser), **Singleton** (config), **Builder** (test data). Interview mein apne code se jodo.
- **ITestListener** → fail par screenshot. **IRetryAnalyzer** → retry (sambhal ke).
- Reports: **Extent** ya **Allure**.

@@ lesson seljava-bdd | Cucumber and BDD | should | 30
Many Java job descriptions ask for **Cucumber**. It connects simple sentences with code.

### The feature file
```gherkin
Feature: Coupon

  Background:
    Given I am logged in as "ravi@shoplab.test"

  @smoke
  Scenario: A coupon works at the limit
    Given my cart has a subtotal of 500
    When I apply the coupon "SAVE10"
    Then the discount is 50

  Scenario Outline: Coupons that must be refused
    Given my cart has a subtotal of <subtotal>
    When I apply the coupon "<code>"
    Then I see the message "<message>"

    Examples:
      | subtotal | code   | message                         |
      | 499      | SAVE10 | needs a subtotal of ₹500        |
      | 900      | OLD50  | This coupon has expired         |
```
`Background` runs before each scenario. `Scenario Outline` with `Examples` is data-driven testing.

### The step definitions
```java
public class CouponSteps {
    private final CartPage cart = new CartPage(DriverFactory.get());

    @When("I apply the coupon {string}")
    public void applyCoupon(String code) { cart.applyCoupon(code); }

    @Then("the discount is {int}")
    public void discountIs(int expected) { Assert.assertEquals(cart.discount(), expected); }
}
```
Cucumber finds the method by the text. `{string}` and `{int}` become parameters. The steps use your normal page objects.

### Hooks and tags
`@Before` and `@After` from `io.cucumber.java` start and stop the browser for each scenario. `@smoke` marks scenarios: `mvn test -Dcucumber.filter.tags="@smoke and not @slow"`.

### Good and bad steps
| Bad: how | Good: what |
|---|---|
| When I click on "#email" and type "ravi@..." and click on "#login-button" | When I log in as "ravi@shoplab.test" |

A feature file should still be true when the page gets a new design.

### The honest view
BDD is a way to talk **before** coding: business, developer, tester. If testers alone write feature files afterwards, you only have one more layer to maintain. In an interview say both: how it works technically, and when it is worth it.

In Python the same idea is called behave or pytest-bdd.
@@ yaad seljava-bdd
- **Cucumber** = simple English (Gherkin) + Java code ka jod.
- Given = situation, When = action, Then = check. **Background** = har scenario se pehle.
- **Scenario Outline + Examples** = data-driven.
- Step mein **KYA** likho ("I log in as Ravi"), **KAISE** nahi ("I click #email").
- BDD ka asli faida = coding se pehle **baat-cheet**. Sirf tester likhe to extra kaam.

@@ lesson seljava-rest | API tests in Java with REST Assured | should | 30
**REST Assured** is the usual library for API tests in Java. It reads like Given/When/Then.

### The first test
```java
import static io.restassured.RestAssured.*;
import static org.hamcrest.Matchers.*;

@Test
public void productsAreListed() {
    given()
        .baseUri(System.getenv("SHOP_URL"))
        .queryParam("search", "lamp")
    .when()
        .get("/api/products")
    .then()
        .statusCode(200)
        .time(lessThan(1000L))
        .body("items.size()", is(1))
        .body("items[0].name", equalTo("Desk Lamp"))
        .body("items.price", everyItem(greaterThan(0)));
}
```
The text `items[0].name` is a path into the JSON. `is`, `equalTo`, `hasItem`, `everyItem` are **Hamcrest matchers**.

### Log in, then use the token
```java
String token = given().contentType(ContentType.JSON)
    .body(Map.of("email", "ravi@shoplab.test", "password", "Test@123"))
    .post("/api/login")
    .then().statusCode(200)
    .extract().path("token");

given().header("Authorization", "Bearer " + token)
    .get("/api/orders/1001")
    .then().statusCode(404);          // Meera's order
```
`extract()` takes a value out of the answer. This is *request chaining* in Java.

### Don't repeat yourself: specifications
```java
RequestSpecification asRavi = new RequestSpecBuilder()
    .setBaseUri(System.getenv("SHOP_URL"))
    .setContentType(ContentType.JSON)
    .addHeader("Authorization", "Bearer " + token)
    .build();

given().spec(asRavi).get("/api/profile").then().statusCode(200);
```

### From JSON to an object
```java
public record Product(int id, String name, int price) {}
Product p = get("/api/products/2").as(Product.class);
```
Turning JSON into an object is **deserialization**, and the other direction is **serialization**. It needs Jackson or Gson in the `pom.xml`. If the API sends more fields than the record has, configure Jackson to ignore unknown ones.

### See what happens
`.log().all()` after `given()` or `then()` prints the request or the answer. `.log().ifValidationFails()` prints only when the test is red. This one is perfect for CI, but be careful with tokens in logs.

Use REST Assured when your UI tests are in Java: one language, one project, one report.
@@ yaad seljava-rest
- Format: **given()** (taiyari: header, body) → **when()** (call) → **then()** (check).
- JSON path: `items[0].name`. Check ke liye Hamcrest: `is`, `equalTo`, `everyItem`.
- Token nikalna: `.extract().path("token")` = **request chaining**.
- Baar baar same header? **RequestSpecBuilder**.
- JSON → object = **deserialization** (`.as(Product.class)`). Object → JSON = serialization.
- Debug: `.log().ifValidationFails()`.

@@ quiz
? Maven says "Tests run: 0" and the build is green. What is the most probable reason?
- All tests passed
+ The class name does not follow the pattern, for example *Test
- TestNG is too old
> Surefire ignores other names without a warning.
? Why does a parallel framework use ThreadLocal<WebDriver>?
+ Each thread gets its own browser
- The browser starts faster
- It saves memory
> With one shared driver the tests click in each other's browser.
? What happens if you forget `assertAll()` with SoftAssert?
- The test always fails
+ Failures are never reported, and the test is green
- TestNG calls it automatically
> This makes a test that can never fail.
@@ questions
Q[mid]: What is the difference between hard and soft assertions?
A: A **hard** assertion **stops** the test at the first failure. A **soft** assertion **collects** failures and reports them at **assertAll()**. I use soft ones for several values on **one** page, and I never forget assertAll.
Q[mid]: Which design patterns do you use in your framework?
A: **Page Object** for pages, **Factory** to create the right browser, **Singleton** for the configuration, and **Builder** for test data. Each one solves a problem: one place to change, easy browser choice, readable data.
Q[mid]: What is Cucumber, and what is a Scenario Outline?
A: Cucumber runs **Gherkin** sentences as tests. **Step definitions** connect each sentence with code. A **Scenario Outline** runs one scenario with many rows from an **Examples** table, so it is data-driven.
Q[mid]: How do you send a request with a token in REST Assured?
A: I log in and **extract** the **token** with `extract().path("token")`. Then `given().header("Authorization", "Bearer " + token)`. For many tests I put it in a **RequestSpecification**.
Q[mid,coding]: How do you check that a list of prices on the page is sorted?
A: I read the texts into a **list** of numbers, make a **copy**, **sort** the copy, and **compare** both. Important: remove the currency sign and compare **numbers** and not texts, because as text "1299" comes before "199".
@@ why seljava-1
Describe the life without it: every colleague has other versions, and the project runs only on one computer. With `pom.xml` a new colleague writes `git clone` and `mvn test`, and it works.

Know three words: *dependency* (a library), *plugin* (does work, e.g. Surefire runs tests), *repository* (Maven Central on the internet, `~/.m2` on your computer). And the trick question: `mvn clean` deletes the folder `target`.
Yaad: pom.xml = shopping list. Maven sab kharid ke laata hai aur test bhi chalata hai.
@@ why seljava-2
Explain with the life of a browser: `@BeforeMethod` starts it for each test, `@AfterMethod(alwaysRun = true)` closes it, also after a failure. `@BeforeClass` once per class, `@BeforeSuite` once at the very beginning, for example to read the settings or to check that the environment is healthy.

People often ask for the order, so learn: Suite → Test → Class → Method → the test → and back in the opposite order. `@BeforeTest` belongs to the `<test>` tag in testng.xml and *not* to each test method. Many candidates get this wrong.
Yaad: Suite > Test > Class > Method. @BeforeTest = XML ka <test> tag, har test method nahi!
@@ why seljava-3
Be fair to both. TestNG was made for larger tests: groups, data providers, dependencies, parallel runs, suite files. JUnit 5 has caught up: `@Tag`, `@ParameterizedTest`, parallel runs, `@BeforeEach`. Developers mostly use JUnit for unit tests, and Selenium projects in India mostly use TestNG.

A detail that shows experience: the order of the parameters. TestNG: `assertEquals(actual, expected)`. JUnit: `assertEquals(expected, actual)`. If you mix them up, the error message says the opposite.
Yaad: TestNG = groups, DataProvider, testng.xml. JUnit5 = @Tag, @ParameterizedTest. assertEquals ka order ulta hai.
@@ why seljava-4
After each run TestNG writes `testng-failed.xml` in the output folder. Start this file, and only the failed tests run. This is useful after an environment problem.

`IRetryAnalyzer` repeats directly. Add your opinion: "I limit it to one retry, and the report shows each test that needed it. Otherwise we hide problems." This opinion is what separates you from people who only know the name of the class.
Yaad: testng-failed.xml = sirf fail wale dobara. IRetryAnalyzer = turant retry. Report mein dikhna chahiye.
@@ why seljava-5
Two parts: the setting and the safety. Setting: `parallel="methods|classes|tests"` and `thread-count="4"`. Safety: a separate driver for each thread with ThreadLocal, own test data for each test, and no static variables that change.

For many machines: Selenium **Grid** with a hub (or the new router) and nodes. With Docker it is started in a minute. Or a cloud service.
Yaad: testng.xml mein parallel + thread-count, code mein ThreadLocal, data alag alag. Bahut machine = Grid.
@@ why seljava-6
Explain the effect of a mistake: with only `close()` in the teardown the chromedriver process stays alive. After a day the CI server has 200 of them and no memory left. `ps aux | grep chromedriver` shows them.

`close()` has its place: you opened the invoice in a second tab, and you close only this one. Afterwards you must switch back to the first window.
Yaad: close = ek tab. quit = poora browser + driver. Teardown mein hamesha quit.
@@ why seljava-7
Show how it looks: `@FindBy(id = "email") WebElement email;` and `PageFactory.initElements(driver, this);`. The elements are searched when you use them (a proxy). It looks nice, but there is no explicit wait, and lists of elements are difficult.

Many teams, and also the Selenium people themselves, advise simple `By` fields today. Say that you can read and maintain PageFactory code, because many old projects have it.
Yaad: @FindBy + initElements = PageFactory. Aaj kal simple By field + explicit wait behtar.
@@ why seljava-8
Example: on the cart page you check subtotal, discount, delivery and total. With hard assertions you see only the first wrong number, repair it, and find the next one. With soft assertions you see all four at once.

Don't use soft assertions if the next step makes no sense after a failure: if the login failed, checking the cart is useless. The forgotten `assertAll()` is the most famous trap.
Yaad: Hard = pehli galti par stop. Soft = sab galtiyan ikatthi, par assertAll() zaroori.
@@ why seljava-9
For each pattern say the problem first. "We wanted to run on Firefox without changing the tests, so a factory decides which browser starts." "The test data had eight parameters, and nobody knew which one was the city, so we use a builder." A pattern without a problem sounds learned by heart.

Singleton is also a trap: a *singleton driver* destroys parallel runs. Use it for settings, not for the browser.
Yaad: Pattern ka naam nahi, pehle **problem** batao. Driver ko singleton mat banao, parallel tootega.
@@ why seljava-10
Write three lines of Gherkin and the matching Java method. Then show judgment: "The sentences should describe what the user wants, not which button is clicked."

Follow-up: difference between *Background* and *Hooks*? Background is visible in the feature file and important for the reader. Hooks are technical, such as starting the browser, and live in the code.
Yaad: Gherkin line → step definition → page object. Outline + Examples = kai rows.
@@ why seljava-11
Say the three words given, when, then, and what belongs in each one: preparation, call, check. Then `extract()` for the token. Then the specification, because nobody wants to write the header 80 times.

If they want to see more: `.auth().oauth2(token)` does the same as the header in a shorter form.
Yaad: extract().path("token") → header("Authorization", "Bearer " + token) → RequestSpec mein rakho.
@@ why seljava-12
Write the three steps: read, copy and sort, compare. Beginners sort the original list, and then they compare it with itself, so the test is always green.

Two special cases: equal prices (any order between them is fine), and several pages (the sorting must also be right from page 1 to page 2). ShopLab has a planted bug with text sorting: 120, 1299, 1799, 199. Try to find it.
Yaad: Original list sort mat karo, copy karo. ₹ hata ke number banao, text compare mat karo.
