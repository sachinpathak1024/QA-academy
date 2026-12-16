{"id":"playwright","title":"Playwright","icon":"🎭","group":"auto","about":"A modern tool from Microsoft. It works with JavaScript, Python, Java and C#."}
@@ lesson playwright-basics | Playwright basics | should | 30
**Playwright** controls Chromium, Firefox and WebKit (the engine of Safari). It waits by itself, runs tests in parallel and records a **trace** that you can replay.

```js
const { test, expect } = require('@playwright/test');

test('adds a product', async ({ page }) => {
  await page.goto(process.env.SHOP_URL + '/');
  const card = page.getByTestId('product').filter({ hasText: 'Notebook' });
  await card.getByRole('button', { name: 'Add to cart' }).click();
  await expect(page.locator('#cart-count')).toHaveText('1');
});
```

### Locators like a user
`getByRole('button', { name: 'Log in' })`, `getByLabel('Email')`, `getByText(...)`, `getByTestId(...)`. If `getByRole` can't find your button, a screen reader may not find it either.

### Do not forget `await`
Each action and each `expect` on a page needs `await`.

### Useful commands
- `npx playwright codegen <url>` writes a test while you click.
- `npx playwright test --ui` shows each step.
- `npx playwright show-trace` replays a failed CI run.

### Which tool should I choose?
| | Selenium | Cypress | Playwright |
|---|---|---|---|
| Languages | Many | JS/TS | JS/TS, Python, Java, C# |
| Waits by itself | No | Yes | Yes |
| Safari engine | Real Safari on a Mac | Experimental | WebKit |
| Tabs and domains | Yes | Limited | Yes |
| Many old projects | **Yes** | Some | Fewer |
@@ quiz
? Which locator is closest to how a user sees the page?
+ getByRole('button', { name: 'Log in' })
- locator('div > div:nth-child(3)')
> It also checks basic accessibility.
? What is a Playwright trace?
+ A recording of each step that you can replay
- A list of bugs
- A video only
> It has screenshots, network and console for each step.
? A Playwright test sometimes passes before the page is ready. What do you check first?
+ A missing await
- The colour of the button
> Without await the check does not wait.
@@ questions
Q[junior]: Why would a team choose Playwright?
A: It **waits** automatically, supports **Chromium, Firefox and WebKit**, several **languages**, **parallel** runs, tabs and domains, and has **traces** for failed runs.
Q[mid]: How do you debug a failed Playwright test from CI?
A: I open the **trace**: it shows each step with the **page**, **network** and **console**. Then I run the test locally with **--ui** or --debug.
Q[senior]: How would you move from Selenium to Playwright?
A: Step by step. **New** tests in Playwright, then the **flaky** or most valuable old ones. Both run in **CI** for some time. I measure **speed** and flaky rate, and I do not rewrite tests that nobody **needs**.
@@ notes
- JS/TS, Python, Java, C#. Chromium, Firefox, WebKit.
- `await` for each action and each `expect`.
- `getByRole`, `getByLabel`, `getByTestId`.
- Codegen writes a first draft. Trace replays a failure.
