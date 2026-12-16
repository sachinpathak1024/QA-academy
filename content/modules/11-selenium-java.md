{"id":"seljava","title":"Selenium with Java","icon":"☕","group":"auto","about":"The same ideas in Java, with TestNG and Maven. Many large companies use this."}
@@ lesson seljava-setup | Maven, TestNG and the first test | must | 35
**Maven** downloads libraries and runs your tests. Its file is `pom.xml`. **TestNG** finds and runs test methods, like pytest does in Python.

```
project/
  pom.xml
  src/test/java/LoginTest.java
```

```java
public class HomeTest {
    WebDriver driver;

    @BeforeMethod public void start() {
        driver = new ChromeDriver(new ChromeOptions().addArguments("--headless=new", "--no-sandbox"));
    }
    @Test public void titleIsRight() {
        driver.get(System.getenv("SHOP_URL") + "/");
        Assert.assertEquals(driver.getTitle(), "ShopLab");
    }
    @AfterMethod(alwaysRun = true) public void stop() { driver.quit(); }
}
```

Run: `mvn test`. In the lab we add `-o` (offline) and `-q` (quiet).

### TestNG annotations in order
`@BeforeSuite` → `@BeforeTest` → `@BeforeClass` → `@BeforeMethod` → **`@Test`** → `@AfterMethod` → ... → `@AfterSuite`

`Assert.assertEquals(actual, expected)`: in TestNG the **actual** value comes first. In JUnit it is the other way round.
@@ lesson seljava-waits | Waits, locators and Page Objects in Java | must | 35
```java
WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(10));
wait.until(ExpectedConditions.visibilityOfElementLocated(By.id("thank-you")));
```

### A page class
```java
public class LoginPage {
    private final WebDriver driver;
    private final By email = By.id("email"), password = By.id("password"), button = By.id("login-button");

    public LoginPage(WebDriver driver) { this.driver = driver; }

    public LoginPage open(String base) {
        driver.get(base + "/login");
        new WebDriverWait(driver, Duration.ofSeconds(10)).until(ExpectedConditions.visibilityOfElementLocated(email));
        return this;
    }
    public void login(String user, String pass) {
        driver.findElement(email).sendKeys(user);
        driver.findElement(password).sendKeys(pass);
        driver.findElement(button).click();
    }
}
```

### Many values: DataProvider
```java
@DataProvider Object[][] wrong() { return new Object[][]{{"ravi@shoplab.test", "bad"}, {"nobody@x.test", "Test@123"}}; }

@Test(dataProvider = "wrong") public void refusesWrongLogin(String user, String pass) { ... }
```

### Groups and suites
`@Test(groups = "smoke")` marks a test. `testng.xml` chooses which groups, browsers and how many parallel threads run.
@@ quiz
? Which file lists the libraries of a Maven project?
+ pom.xml
- testng.xml
- package.json
> testng.xml chooses which tests run.
? Which annotation runs before each test method?
- @BeforeSuite
+ @BeforeMethod
- @Test
> A fresh browser for each test keeps tests independent.
? In TestNG, what is the first value in assertEquals?
+ Actual
- Expected
> In JUnit the expected value comes first.
? How do you run one test with many values in TestNG?
- Copy the test
+ @DataProvider
- @AfterSuite
> This is data-driven testing.
@@ questions
Q[junior]: What is Maven and why do you use it?
A: A **build** tool. It downloads **dependencies** listed in **pom.xml**, has a standard folder structure, and runs tests with **mvn test**, so the same command works locally and in **CI**.
Q[junior]: What are the TestNG annotations you use?
A: **@BeforeMethod** starts the browser, **@Test** is the test, **@AfterMethod** closes it, **@DataProvider** gives data, and @BeforeSuite prepares things for the **whole run**.
Q[mid]: What is the difference between TestNG and JUnit?
A: Both run tests. **TestNG** has **groups**, **DataProvider**, dependencies and parallel runs in **testng.xml**. **JUnit 5** has similar features through extensions and **parameterized** tests. The order in assertEquals is **different**.
Q[mid]: How do you run failed tests again in TestNG?
A: With **testng-failed.xml**, or an **IRetryAnalyzer**. But first I look for the **reason**, because a retry can **hide** a real bug.
Q[mid]: How do you run tests in parallel in Java?
A: In **testng.xml** with `parallel="methods"` and a **thread-count**. Each thread needs its own driver, so I keep it in a **ThreadLocal**. For many machines I use **Selenium Grid**.
Q[mid]: What is the difference between driver.close() and driver.quit()?
A: **close()** closes the **current** window. **quit()** closes **all** windows and ends the **session**. I use quit in the teardown, or old browsers fill the **memory**.
Q[senior]: What is PageFactory? Do you still use it?
A: It creates elements from **@FindBy** annotations. I prefer simple **By** fields with explicit **waits**, because PageFactory can give **stale** elements on modern pages.
@@ notes
- `pom.xml` = libraries. `testng.xml` = which tests run. `mvn test` runs them.
- `@BeforeMethod` → `@Test` → `@AfterMethod(alwaysRun = true)`.
- `new WebDriverWait(driver, Duration.ofSeconds(10)).until(ExpectedConditions...)`
- TestNG: `assertEquals(actual, expected)`.
- `quit()` ends everything. `close()` closes one window.
- Parallel needs `ThreadLocal<WebDriver>`.
