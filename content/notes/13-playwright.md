@@ note playwright
# 🎭 Basics
- **Playwright**: tests for Chromium, Firefox and WebKit with one API. JavaScript, TypeScript, Python, Java, .NET.
- **Browser**: one browser program. **Context**: a fresh private profile. **Page**: one tab.
- **Auto-wait**: waits until the element is visible, enabled and stable before it acts.
- **await**: each action returns a promise. A missing await makes strange errors.
fig: playwright-basics 0
yaad: Browser > Context > Page. await bhoole to test gadbad.
# 🎯 Locators and checks
- **getByRole('button', { name: 'Pay' })**: like a user sees it. The best choice.
- **getByLabel**, **getByPlaceholder**, **getByText**, **getByTestId**.
- **Web-first assertions** try again: `expect(locator).toBeVisible()`, `toHaveText`, `toHaveURL`, `toHaveCount`.
- **Fixtures**: `page`, `request`, or your own, prepared for each test.
fig: playwright-asserts 0
yaad: Pehle getByRole, aakhri mein CSS.
# 🌐 API, login and mocks
- **request** fixture: API calls without a page.
- **storageState**: save the login once in a file, use it in all tests.
- **page.route**: change or fake a network answer.
- **Codegen**: `npx playwright codegen` records actions as code.
fig: playwright-api 0
yaad: Login ek baar, storageState sab tests mein.
# 🚦 In CI
- **Workers**: tests side by side on one machine.
- **Projects**: the same tests in Chrome, Firefox and WebKit.
- **Shards**: split the tests over several machines.
- **Trace viewer**: a film of the test with DOM, network and console. Best for failures in CI.
- **HTML report**: `npx playwright show-report`.
fig: playwright-ci 0
yaad: CI mein fail hua? Trace kholo, sab dikh jaayega.
