@@ easy types-map
Four questions sort all the test types.
- **What?** Functional or non-functional.
- **How big?** Unit, integration, system, acceptance.
- **Why now?** Smoke, sanity, retest, regression.
- **Is the code known?** Black, white or grey box.
Example: One coupon: right price (functional), 500 users (load), someone else's coupon (security).
? Which one is non-functional?
+ The page opens in one second
- The discount is 10%
- The cart refuses 11 pieces
> It says how well the system works, not what it does.
@@ easy types-unit
Check one brick before you build the wall.
- **What**: one small function, alone.
- **Who**: mostly developers.
- **Pattern**: arrange, act, assert.
- **Mocks**: replace the outside world.
- **Speed**: hundreds in seconds.
Example: delivery_fee(499) must return 0.
? Your function needs a payment service. What does a unit test use?
+ A mock
- The real service
- A real credit card
> The test stays fast and checks only this function.
@@ easy types-integration
The tap is fine, the pipe is fine. Does water come out?
- **What**: two parts working together.
- **Typical bugs**: format, missing field, timeout.
- **Stub**: a fake part that is called.
- **Driver**: a fake part that calls.
Example: The cart sends "499" as text, and the payment service expects a number.
? Where do integration bugs live?
+ Between two parts
- In the colours of a page
- Only in the database
> Each part can be right alone, and the connection can still be wrong.
@@ easy types-system
The car is finished. Now drive the whole car.
- **What**: the complete product against its requirements.
- **Includes**: functional and non-functional checks.
- **Starts**: after the smoke test is green.
- **Where**: an environment close to production.
Example: All ShopLab rules, from login to refund, on the QA system.
? When does system testing start?
+ After the build passed the smoke test
- Before the first code is written
- After the customers complained
> A broken build would only waste your time.
@@ easy types-e2e
Follow one customer from the first click to the end.
- **Journey**: search, cart, login, pay, see the order.
- **Look further**: order list and database, not only "Thank you".
- **Few**: they are slow and break easily.
- **Choose**: only journeys that must never fail.
Example: "If this breaks, does someone get a call at night?" Yes: write the test.
? How many end-to-end tests are right?
+ A few, for the most important journeys
- One for each rule
- As many as possible
> Single rules are cheaper to test in unit and API tests.
@@ easy types-smoke
Switch it on. Smoke comes out? Switch it off.
- **Question**: is this build worth testing?
- **Wide**: a little of each important part.
- **Short**: 5 to 10 minutes.
- **Red?** Stop, and give the build back.
Example: Version right, login works, cart opens, checkout opens.
? The smoke test fails. What now?
+ Stop and give the build back
- Test everything else first
- Close the open bugs
> Results from a broken build can't be trusted.
@@ easy types-sanity
You changed a tyre. Check this wheel first.
- **Question**: is the changed area reasonable?
- **Narrow**: only this part and its neighbours.
- **Quick**: often without written cases.
- **Note it**: one line in the ticket.
Example: A coupon fix: test valid, expired and no coupon, and the total.
? What is the difference between smoke and sanity?
+ Smoke is wide, sanity is narrow
- Smoke is only for mobile apps
- There is no difference
> Smoke looks at the whole build, sanity at one changed area.
@@ easy types-regression
You repaired the kitchen tap. Does the shower still work?
- **Goal**: old features still work after a change.
- **Choose**: risk and what was changed.
- **Ask the developer**: "Where else is this used?"
- **Automate**: because it repeats all the time.
Example: The rounding of prices changed. Check cart, invoice and refund too.
? Why is regression good for automation?
+ The same tests run again and again
- It needs human opinion
- It runs only once
> What repeats often pays back the work of writing a script.
@@ easy types-retesting
The doctor looks at the same wound again.
- **Goal**: is this one bug really fixed?
- **First**: is the fix in this version?
- **Same**: the same steps and data.
- **Still broken**: reopen the ticket.
- **New problem**: a new ticket with a link.
Example: The cart took 11 pieces. Now try 11 again, and then 12.
? The old bug is fixed, but you see another one. What do you do?
+ Write a new ticket and link it
- Reopen the old ticket
- Say nothing
> One ticket is one bug, or nobody knows what is fixed.
@@ easy types-uat
Walk through the house before you buy it.
- **Who**: the customer or the business.
- **Question**: does this solve my problem?
- **Alpha**: people inside the company.
- **Beta**: real users outside.
- **Your part**: data, scenarios and help.
Example: All tests are green, but the accountant needs the invoice as a PDF.
? Who accepts the product in UAT?
+ The business or the customer
- The tester
- The developer
> They know if it fits their real work.
@@ easy types-exploratory
Learn, think and test at the same time, with a goal.
- **Charter**: explore what, with what, to find what.
- **Time**: for example 45 minutes.
- **Notes**: what you tried and saw.
- **Ideas**: too many, too fast, twice, backwards, interrupted.
Example: "Explore the cart with strange quantities to discover wrong totals."
? What makes it different from ad hoc testing?
+ It has a goal, a time limit and notes
- It is done by developers
- It needs a tool
> Without notes you can't show or repeat what you did.
@@ easy types-adhoc
Shake the box and see what falls out.
- **Free**: no plan and no documents.
- **Monkey**: random input.
- **Gorilla**: one function again and again.
- **Pair**: two people, one screen.
- **Tip**: record your screen.
Example: Click "Add to cart" twenty times very fast.
? Why should you record the screen?
+ You can repeat the steps when a bug appears
- The video looks good in the CV
- It makes the app faster
> Free clicking finds bugs, but the steps are quickly forgotten.
@@ easy types-api-type
Don't check the menu. Check the kitchen.
- **What**: the service behind the screen.
- **Fast**: no browser is needed.
- **Important**: the server must check the rules too.
- **Look at**: status, body, saved data, secrets.
Example: The screen stops 11 pieces. Send 11 directly to the API. It must refuse too.
? Why test a rule in the API when the screen already checks it?
+ Someone can send requests without the screen
- The API has better colours
- The screen is never right
> A check only on the screen is easy to go around.
@@ easy types-database
You have the receipt. Did the money arrive in the bank?
- **One row**: not zero, not two.
- **Right values**: total, status, date.
- **Links**: no order without a customer.
- **Old data**: still fine after an update.
Example: The page says "Order placed". The table must have exactly one new order.
? What do you compare in a database test?
+ What the screen says and what is stored
- Two screenshots
- The size of the server
> A friendly message doesn't prove that the data was saved.
@@ easy types-performance
Fast enough, for enough people, all day.
- **Target first**: for example 200 users, p95 under 1 second.
- **p95**: 95 of 100 requests are faster than this.
- **Average**: hides the slow ones.
- **Family**: load, stress, spike, soak.
Example: 94 requests take 0.2 s and 6 take 10 s. The average is about 0.8 s, but p95 is 10 s.
? Why is the average dangerous?
+ It hides the users who wait long
- It is difficult to calculate
- It shows only errors
> A few very slow requests disappear in an average.
@@ easy types-load
Saturday night in the restaurant: does it still work?
- **Goal**: the number of users that you expect.
- **Users**: visits per hour × minutes ÷ 60.
- **Stages**: go up slowly, stay, go down.
- **Threshold**: pass or fail with a number.
- **Permission**: never on a foreign site.
Example: 3600 visits of 2 minutes are 120 users at the same time.
? 1200 visits per hour, 3 minutes each. How many users at once?
+ 60
- 400
- 3600
> 1200 × 3 ÷ 60 = 60.
@@ easy types-stress
How many trucks until the bridge breaks, and how does it break?
- **Goal**: go above the limit.
- **Where**: which part breaks first?
- **How**: a clear message or a white page?
- **After**: does it recover by itself?
Example: 1000 users: the shop is slow and says "Please wait". No order is lost. That's a good failure.
? What is a good result of a stress test?
+ It fails in a controlled way and recovers
- It never becomes slow
- All data is deleted
> Every system has a limit. The way it fails is important.
@@ easy types-security
Try the door that isn't yours, with permission.
- **Change the ID**: can you see a foreign order?
- **Type `<b>`**: is it shown as text?
- **Log out**: is the old token dead?
- **Read errors**: no secrets inside.
- **Permission**: written, always.
Example: /orders/101 is yours. Open /orders/102. It must be refused.
? What is the difference between authentication and authorization?
+ Who you are, and what you are allowed to do
- Two words for a password
- One is for phones, one is for the web
> First the system knows you, then it decides what you may do.
@@ easy types-usability
Can a normal person do it without asking?
- **Give a goal**: not the way.
- **Be quiet**: don't help.
- **Watch**: where do they stop?
- **Few people**: about five find many of the big problems.
- **Errors**: say what to do next.
Example: "Buy a gift for less than ₹500." Then watch and say nothing.
? The test person is searching for the button. What do you do?
+ Stay quiet and write it down
- Show the button
- Stop the test
> The searching is the result that you want to see.
@@ easy types-accessibility
Everyone can use it: without a mouse, without seeing, without hearing.
- **Keyboard**: use only Tab and Enter.
- **Images**: need a text.
- **Fields**: need a label.
- **Contrast**: 4.5 to 1 for normal text.
- **Standard**: WCAG, level AA.
Example: Put the mouse away and buy a bottle. Where do you get stuck?
? The axe tool finds no problem. Is the page accessible?
+ Not sure, tools find only a part
- Yes, completely
- Only on phones
> Try the keyboard and a screen reader too.
@@ easy types-compatibility
It works on your laptop. And on the phone of your customer?
- **Choose**: by analytics, not by feeling.
- **Engines**: Blink, Gecko, WebKit.
- **Weak spots**: dates, sticky menus, keyboards, downloads.
- **Sizes**: small phone to large screen.
Example: Chrome and Edge use the same engine. Chrome, Firefox and Safari cover all three.
? Which set gives the best cover?
+ Chrome, Firefox and Safari
- Chrome, Edge and Opera
- Three versions of Chrome
> Three different engines. Chrome, Edge and Opera all use Blink.
@@ easy types-localization
Translated is not finished.
- **i18n**: the app is ready for many languages.
- **l10n**: the app fits one region.
- **Look at**: long words, dates, numbers, money.
- **Names**: D'Souza, Hindi names, emoji.
- **Meaning**: ask a native speaker.
Example: 03/04 is 3 April in India and March 4 in the USA.
? You don't speak the language. What can you still find?
+ Missing texts and broken layout
- Nothing
- Only wrong grammar
> For the meaning you need a native speaker.
@@ easy types-recovery
The power is back. Is the work still there?
- **Break it**: internet, app or server.
- **RTO**: how long may it be down?
- **RPO**: how much data may be lost?
- **Backup**: only real when you have restored it.
Example: Cut the internet after "Pay". Come back. Is there one order, none or two?
? The last backup is 4 hours old. Which number does this affect?
+ RPO, the data that can be lost
- RTO, the time it is down
- The number of users
> Everything since the last backup would be gone.
@@ easy types-installation
Installing is easy. Updating is where it breaks.
- **Install**: on a clean device.
- **Update**: from an old version, with data.
- **Interrupt**: no space, no power.
- **Remove**: is something left behind?
- **Again**: install once more.
Example: Version 1.2 with a full cart, update to 1.3. Is the cart still full?
? Which test do people forget most?
+ The update from an old version with data
- The first installation
- Opening the app
> Testers often start clean. Real users have old data.
@@ easy types-blackbox
Use the ATM without looking inside.
- **You see**: input and output.
- **You know**: the requirements.
- **Techniques**: groups, boundaries, tables, states.
- **Strong**: finds missing features.
- **Weak**: doesn't show code that never ran.
Example: Type 11 and expect "Maximum quantity is 10".
? What do you need for black box testing?
+ The requirements
- The source code
- A debugger
> You compare the behaviour with the rules.
@@ easy types-whitebox
Open the bonnet and look at the engine.
- **You see**: the code.
- **Statement coverage**: did each line run?
- **Branch coverage**: was each if both true and false?
- **Strong**: finds code without tests.
- **Weak**: doesn't see what was never built.
Example: if total >= 499: you need one test with 499 and one with 498.
? Coverage is 100%. Are there no bugs?
+ There can still be bugs
- Right, no bugs
- Only in the database
> Coverage shows that lines ran, not that the results were right.
@@ easy types-greybox
Test like a user, and look behind the curtain.
- **Outside**: click like a customer.
- **Inside**: check database, API and logs.
- **Benefit**: you find the reason faster.
- **Daily life**: many testers work like this.
Example: Place an order, then look at the network tab, the orders table and the log.
? What is a grey box check?
+ Order on the page, then check the row in the database
- Only read the code
- Only look at the colours
> You use a bit of knowledge about the inside.
@@ easy types-static
Check the plan before you build the house.
- **Static**: without running: reviews, linters.
- **Dynamic**: running the product.
- **Reviews**: from informal to inspection.
- **Tools**: find patterns, not wrong business rules.
Example: You read "from ₹500" in one place and "above ₹500" in another. A bug without any code.
? Which one is static testing?
+ Reading a requirement and finding a gap
- Clicking through the cart
- A load test
> Nothing is running, and you still find a bug.
@@ easy types-datadriven
One cake form, many cakes.
- **One test**: many rows of data.
- **pytest**: parametrize.
- **TestNG**: @DataProvider.
- **Choose rows**: with boundaries, not random.
- **Name them**: so the report is clear.
Example: Rows: 498 → ₹49, 499 → ₹0, 500 → ₹0.
? How do you choose the rows?
+ With a technique such as boundary values
- 500 random rows
- Only values that work
> Few good rows find more than many random ones.
