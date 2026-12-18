@@ note selpy
# 🧪 How Selenium works
- **Selenium WebDriver**: controls a real browser from code.
- **Way of a click**: your test → Selenium library → W3C WebDriver protocol → browser driver (chromedriver) → browser.
- **Selenium Manager**: downloads the right driver by itself.
- **Selenium Grid**: runs tests on many machines and browsers at the same time.
- Selenium has **no checks and no reports**: pytest or TestNG add them.
fig: selpy-first 0
yaad: Test → library → driver → browser. Driver galat version = "session not created".
# 🎯 Locators
- **By.ID**, **By.NAME**, **By.CLASS_NAME**, **By.TAG_NAME**, **By.LINK_TEXT**, **By.PARTIAL_LINK_TEXT**, **By.CSS_SELECTOR**, **By.XPATH**.
- **Best order**: stable ID or test attribute → name → short CSS → XPath.
- **CSS**: `#id`, `.class`, `[data-test='pay']`, `form > button`.
- **XPath**: `//button[text()='Pay']`, `//tr[td='Asha']//button`, `contains()`, `starts-with()`, `..` for the parent.
- **Absolute XPath** `/html/body/div[2]/...` breaks easily. Use **relative** `//...`.
- **find_element**: one, error if none. **find_elements**: a list, empty if none.
fig: selpy-locators 0
yaad: Text ya parent chahiye to XPath, warna CSS. Copy kiya hua lamba XPath kabhi nahi.
# ⏳ Waits
- **Implicit wait**: one time for each search, only until the element exists.
- **Explicit wait**: `WebDriverWait(driver, 10).until(EC.element_to_be_clickable(...))`. Waits for one condition.
- **Fluent wait**: explicit wait with own polling time and ignored errors.
- **time.sleep**: fixed time, slow and shaky. Avoid it.
- Do **not mix** implicit and explicit waits.
fig: selpy-locators 1
> Wait for the condition, not for the clock
yaad: Explicit wait = ek cheez ke liye, sahi condition ke saath. sleep se bacho.
# 🏛️ Page Object Model
- **Page object**: one class for one page, with its locators and actions.
- The **test** knows WHAT to do and checks the result. The **page** knows HOW.
- **One change, one place**: a new ID is fixed in one line.
- **Base page**: common things such as wait and click.
- **Components**: a menu or cart that is on many pages gets its own class.
fig: selpy-pom 0
yaad: Test = kya karna hai, Page = kaise karna hai.
# 🖱️ Special cases
- **Dropdown**: `Select(el).select_by_visible_text("India")`.
- **Alert**: `driver.switch_to.alert.accept()`.
- **Frame**: `driver.switch_to.frame(...)`, back with `default_content()`.
- **New window or tab**: `driver.window_handles`, then `switch_to.window(...)`.
- **Hover, drag and drop**: `ActionChains`.
- **File upload**: `send_keys("/full/path/file.pdf")` on the file input.
- **JavaScript**: `driver.execute_script(...)` for scrolling, only when needed.
- **Screenshot**: `driver.save_screenshot("fail.png")`.
fig: selpy-more 0
yaad: Frame, window, alert: pehle switch karo, phir kaam karo.
# 🩺 Errors and framework
- **NoSuchElementException**: not found. Check the locator and the wait.
- **StaleElementReferenceException**: the page was redrawn. Find the element again.
- **TimeoutException**: the condition did not come in time.
- **ElementClickInterceptedException**: something lies on top.
- **close()**: closes one window. **quit()**: closes all and ends the driver.
## Framework parts
- Pages, tests, data, configuration, reports, pipeline.
- **Headless**: a browser without a window, for CI.
fig: selpy-debug 0
fig: selpy-framework 0
yaad: Framework = P T D C R P: Pages, Tests, Data, Config, Reports, Pipeline.
