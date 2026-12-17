@@ flow bug-life | 🐞 | Life of a bug | manual | manual-bugs | From "something is wrong" to "really fixed".
# 📝 New | Tester
what: You found a problem. You write the title, the steps, the expected and the actual result, and you add proof.
wrong: The steps are missing, or the same bug is in the list already.
ask: What belongs in a good bug report? => Title, steps, expected and actual result, environment, severity and proof.
# 🧭 Triage | Lead, product owner, tester
what: The team reads new bugs together. They check if it is real, and decide how soon it is fixed.
wrong: Severity and priority get mixed up, so a small bug blocks an important one.
ask: Who decides the priority? => Usually the product owner. The tester proposes the severity.
back: Not a bug, a duplicate, or cannot be repeated: Rejected. Fix it later: Deferred.
# 🔧 In progress | Developer
what: The developer repeats the bug, finds the cause and changes the code.
wrong: "It works on my machine": another version, other data, another browser.
ask: The developer cannot repeat your bug. What do you do? => I repeat it on the same version, send a video and the log, and we look at it together.
# 📦 Ready for test | Developer
what: The fix is in a new build on the QA environment.
wrong: The tester checks the old build and reports the bug again.
ask: What do you check before you retest? => The build number, and which change is in it.
# 🔁 Retest | Tester
what: You repeat exactly the old steps. Then you check the neighbours, because a fix can break something else.
wrong: Only the happy path is checked.
ask: What is the difference between retesting and regression? => Retesting: is this bug gone? Regression: does the rest still work?
back: It still fails: Reopened. It goes back to the developer with new proof.
# ✅ Closed | Tester
what: The bug is gone. You write the build number, and add a test so that it cannot come back unseen.
wrong: It is closed without a retest.
ask: Can a closed bug be opened again? => Yes, if it comes back. I link the old ticket, because the history helps.
@@ flow story-way | 🎫 | A story from idea to user | agile | agile-team | Who touches a ticket, and when the tester speaks.
# 💡 Idea | Product owner
what: A wish is written as a story: who wants what, and why.
wrong: The "why" is missing, so the team builds the wrong thing.
ask: How is a user story written? => As a [user] I want [something], so that [benefit]. Then come the acceptance criteria.
# 🤝 Refinement | Product owner, developer, tester
what: Three people read the story together. The tester asks about limits, errors and special cases.
wrong: The tester says nothing here, and finds the gaps two weeks later.
ask: When does testing start in Agile? => With the story, before any code. Questions are the cheapest tests.
# 📅 Sprint planning | Whole team
what: The team takes as many stories as it can really finish, including the testing.
wrong: Only the building time is estimated.
ask: How do you estimate testing? => I split it: prepare data, test, retest, automate. Then I compare it with an old story.
# ⌨️ Build | Developer
what: Code and unit tests are written. You prepare test cases and data at the same time.
wrong: The tester waits until everything is ready.
ask: What do you do while the developer builds? => Test cases, test data, API tests, and an early look at the first version.
# 🔍 Test | Tester
what: You check each acceptance criterion, then you explore around it.
wrong: Ten stories arrive on the last day.
ask: The stories come late each sprint. What do you do? => I show the pattern in the retrospective, and propose smaller stories and earlier testing.
back: A criterion fails: back to the developer with a bug.
# 👀 Acceptance | Product owner
what: The product owner sees the story and says yes or no.
wrong: They see it for the first time in the review.
ask: Who accepts a story? => The product owner, using the acceptance criteria.
# 🚀 Release | DevOps, team
what: It goes live. The team watches errors and numbers.
wrong: Nobody looks after the release.
ask: Is your work finished after the release? => No. I do a smoke test on production and watch the monitoring.
@@ flow stlc | 🔬 | STLC: the six steps of testing | manual | manual-sdlc | What you do, and what must be ready after each step.
# 📖 Requirement analysis | Tester
what: You read the requirements and ask questions. Result: a list of open questions, and what can be tested.
wrong: You start to write tests with a rule that you only guessed.
ask: What do you do with an unclear requirement? => I ask the product owner, write down the answer, and do not guess.
# 🗺️ Test planning | Test lead
what: Scope, risks, people, time and tools. Result: the test plan.
wrong: Everything gets the same attention, although the risk is different.
ask: What is in a test plan? => Scope, approach, environment, people, schedule, risks, entry and exit criteria.
# ✍️ Test design | Tester
what: You write test cases and prepare data, with boundaries and decision tables. Result: reviewed test cases.
wrong: There are a hundred cases, and all are happy paths.
ask: How do you know that you have enough cases? => Each requirement is covered, the risky parts several times, and a colleague reviewed it.
# 🧰 Environment | DevOps, tester
what: The test system, accounts and data are ready. A smoke test shows that it lives.
wrong: The environment differs from production, and bugs stay hidden.
ask: The environment is down. What do you do? => I report it with the effect on the plan, and continue with API tests, reviews or test data.
# ▶️ Execution | Tester
what: You run the tests, report bugs and retest. Result: results and bug reports.
wrong: Failed tests are repeated until they are green, and nobody asks why.
ask: What do you do first when a test fails? => I repeat it, check data and environment, and then report it with proof.
back: New build: smoke test first, then go on.
# 🏁 Closure | Test lead
what: Summary, open bugs, lessons learned. Result: the test summary and a recommendation.
wrong: The report has numbers, but no clear sentence about the risk.
ask: When do you stop testing? => When the exit criteria are met, or when the team accepts the remaining risk knowingly.
@@ flow sprint | 🏃 | One sprint, day by day | agile | agile-sprint | Two weeks, with the work of the tester.
# 📅 Planning, day 1 | Whole team
what: The team chooses a sprint goal and the stories for it.
wrong: There is no time for bugs and regression in the plan.
ask: What is a sprint goal? => One sentence that says what the team wants to reach. It helps to decide what can wait.
# ☕ Stand-up, each day | Whole team
what: Fifteen minutes: what helps the goal, what is next, what blocks me.
wrong: It becomes a report for the manager.
ask: Give me your stand-up update. => Yesterday I tested the coupon story and found two bugs. Today I retest them. I am blocked by missing payment data.
# 🔍 Work and test, day 2 to 8 | Developer, tester
what: Story after story is built and tested. Small pieces flow.
wrong: All testing lands in the last two days.
ask: How do you avoid the rush at the end? => Small stories, early builds, and a limit for open work.
# 🔁 Regression, day 9 | Tester
what: The automatic tests run, and you check the risky parts by hand.
wrong: The automatic tests are red for weeks, and everybody ignores them.
ask: What do you run when there are only two hours? => Smoke, then the changed parts, then payment and login.
# 🎬 Review, day 10 | Team, customers
what: The team shows what works. People give feedback.
wrong: Slides are shown, and not the product.
ask: What is the difference between review and retrospective? => The review looks at the product, the retrospective at the way of working.
# 🪞 Retrospective, day 10 | Whole team
what: What was good, what was not, and one thing that we change.
wrong: Ten promises, and nobody is responsible.
ask: Tell me about an improvement that you started. => Name one problem, your idea, and the number that got better.
@@ flow web-request | 🌐 | What happens when you open a web page | api | api-http | The most popular technical question, step by step.
# ⌨️ Address | Browser
what: You type an address. The browser checks first if it has a saved copy in its cache.
wrong: You see an old version, because the cache was not cleared.
ask: The user sees old prices, you see new ones. Why? => Probably the cache. I try a private window and a forced reload.
# 📒 DNS | DNS server
what: The name of the website is changed into a number, the IP address. It works like a phone book.
wrong: The name cannot be found, or it still points to the old server.
ask: What does DNS do? => It translates a domain name into an IP address.
# 🤝 Connection | Browser and server
what: The browser opens a connection. With HTTPS both sides agree on a secret key, and the browser checks the certificate.
wrong: The certificate has expired, and the browser shows a warning.
ask: What is the difference between HTTP and HTTPS? => HTTPS is encrypted, and the certificate shows that it is the right server.
# 📨 Request | Browser
what: The browser sends a method, an address, headers and perhaps a body. For a page it is a GET.
wrong: The login header is missing, so the answer is 401.
ask: What are the parts of an HTTP request? => Method, URL, headers, and sometimes a body.
# 🏭 Server | Backend
what: The server checks your rights, follows the rules and asks the database.
wrong: An error in the code gives 500. A slow query gives 504.
ask: Page or server: where is the bug? => I look at the request in the network tab. Is the answer wrong, it is the server. Is the answer right, it is the page.
# 📬 Response | Server
what: A status code, headers and the content come back.
wrong: The code says 200, but the body contains an error message.
ask: Is 200 enough for a passed test? => No. I check the body, the values and the time too.
# 🎨 Page | Browser
what: The browser builds the page, loads pictures and scripts, and sends more requests.
wrong: A script fails, and the button does nothing.
ask: The button does nothing. Where do you look? => In the console for script errors, and in the network tab for the request.
@@ flow login-token | 🔐 | Login with a token | api | api-auth | What really happens when you log in.
# 👤 User logs in | Browser
what: Email and password are sent with POST, and only over HTTPS.
wrong: The password is in the address, so it is saved in logs.
ask: Which test cases do you write for a login? => Right and wrong data, empty fields, locked user, many tries, logout, and the session after a password change.
# 🕵️ Check | Server
what: The server compares the password with the saved hash. A hash cannot be turned back.
wrong: The message says "the password is wrong", so an attacker knows that the email exists.
ask: Why is "wrong email or password" better? => Because it does not tell which of the two is right.
back: Wrong data: 401. Too many tries: 429.
# 🎟️ Token | Server
what: The server makes a token with user, role and end time, and signs it.
wrong: The token never ends.
ask: What are the three parts of a JWT? => Header, payload and signature. The payload can be read by everybody, so it contains no secrets.
# 🧳 Store | Browser
what: The browser keeps the token, for example in a protected cookie.
wrong: A foreign script can read it.
ask: Where should a token be stored? => Best in a cookie that scripts cannot read: HttpOnly and Secure.
# 📨 Use it | Browser
what: Each next request carries the token. The server checks signature, end time and role.
wrong: The server checks the login, but not whose data it is.
ask: What is the difference between 401 and 403? => 401: I do not know who you are. 403: I know you, but you may not do this.
# ⌛ It ends | Server
what: An old token gives 401. The app gets a new one with the refresh token, or asks for a login.
wrong: The user loses the filled form.
ask: How do you test an expired token? => With a short lifetime in the test system, or with an old token. I expect 401 and a clear way back.
@@ flow payment | 💳 | An online payment | manual | manual-checklists | Where money can get lost, and what you test.
# 🛒 Order | Shop
what: The shop calculates the amount and creates an order with the state "waiting".
wrong: The amount comes from the browser, and can be changed there.
ask: What is the first test for a payment? => The amount: items, discount, delivery and tax, and the same number in shop, payment page and bank.
# 🏦 Payment page | Payment provider
what: The user types the card or uses UPI on the page of the provider. The shop never sees the card number.
wrong: The user presses Pay twice.
ask: What happens with a double click on Pay? => There must be one payment only. The shop uses one key for each order, so that the second try is recognised.
# 🔑 Approval | Bank
what: The bank asks for an OTP, and says yes or no.
wrong: The OTP comes too late, or the user closes the page.
ask: Which negative cases do you test? => Wrong OTP, no money, expired card, timeout, closed window and the back button.
back: The bank says no: the order stays open, the cart is kept, and the user can try again.
# 📣 Message to the shop | Payment provider
what: The provider tells the server of the shop directly. This message is called a webhook.
wrong: The message comes twice, or never.
ask: Money is gone, but there is no order. What do you check? => The webhook: did it arrive, what did we answer, and is there a job that compares open payments later?
# ✅ Confirm | Shop
what: The shop checks the signature and the amount, sets the order to "paid" and sends an email.
wrong: The shop believes the page in the browser and not the signed message.
ask: Do you test with real money? => No, with the sandbox of the provider and its test cards. On production only one small controlled payment.
# ↩️ Refund | Shop, provider
what: Money goes back, all of it or a part.
wrong: More is returned than was paid.
ask: What do you test for refunds? => Full, partial, twice, more than paid, and the state of the order and the invoice.
@@ flow selenium-click | 🖱️ | What Selenium does when you click | selpy | selpy-first | From your line of code to the real click.
# 📝 Your line | Test
what: You write `driver.find_element(By.ID, "login").click()`.
wrong: The locator is copied from the browser, and breaks with the next design.
ask: Which locator do you choose first? => A stable ID or a test attribute. Then CSS. XPath when I need the text or a parent.
# 📚 Library | Selenium
what: The library changes the line into a request in the WebDriver standard (W3C).
wrong: The versions of library and browser do not fit together.
ask: What is the architecture of Selenium? => Test, library, WebDriver protocol, browser driver, browser.
# 🚗 Driver | chromedriver
what: A small server for each browser receives the request. Selenium Manager can download the right one.
wrong: "Session not created": the driver is too old for the browser.
ask: Why does each browser need its own driver? => Each browser is controlled in its own way. The driver translates the common protocol.
# 🔎 Find | Browser
what: The browser searches the element in the page at this moment.
wrong: The page is not ready: NoSuchElementException.
ask: How do you wait correctly? => With an explicit wait for one condition, and never with a fixed sleep.
back: Not there yet: the explicit wait asks again until the time is over.
# 👆 Click | Browser
what: It scrolls to the element and clicks in the middle of it.
wrong: A banner lies on top: ElementClickInterceptedException.
ask: A banner covers the button. What do you do? => I close the banner like a user, or wait until it is gone. A JavaScript click hides a real problem.
# ✅ Check | Test
what: You wait for the result and compare it: a name, an address, a message.
wrong: There is no assert, so the test is always green.
ask: When is a UI test good? => When it fails for a real bug, and only then.
@@ flow pull-request | 🔀 | Your change becomes part of the project | git | git-pr | The daily way of code and tests.
# 🌿 Branch | You
what: You take the newest main and make your own branch with a clear name.
wrong: You start from an old main, and get conflicts later.
ask: Why do we use branches? => So that unfinished work does not disturb the others.
# 💾 Commits | You
what: Small steps, each with a message that says why.
wrong: One huge commit with the message "changes".
ask: What is a good commit? => One idea, small, with a message that a colleague understands in a year.
# ☁️ Push and open | You
what: You push the branch and open a pull request: what, why, and how to test it.
wrong: A password is in the code. Deleting it later is not enough, it must be changed.
ask: You pushed a password. What now? => Change the password at once, tell the team, and then clean the history.
# 🚦 Checks | CI
what: The pipeline builds the project and runs the tests.
wrong: Red tests are ignored with "it is only flaky".
ask: The pipeline is red, but it works on your laptop. Why? => Other versions, other data, missing settings, or tests that depend on each other.
back: Red: you fix it on the same branch, and the checks run again.
# 👀 Review | Colleague
what: A colleague reads it, asks and proposes. You answer, and change it.
wrong: The review takes three days, because the change is too large.
ask: What do you look for in a test review? => A real assert, a clear name, no sleep, own data, and one reason to fail.
# 🎯 Merge | You or the lead
what: The change goes into main. The branch is deleted.
wrong: Two good changes do not fit together.
ask: What is a merge conflict? => Two branches changed the same lines. A person must decide which version is right.
@@ flow pipeline | 🚦 | A CI/CD pipeline | cicd | cicd-why | From a push to production, with the quick checks first.
# ☁️ Push | Developer
what: A push or a pull request starts the pipeline by itself.
wrong: It runs only at night, so the feedback is late.
ask: What is CI? => Each change is merged often, and is built and tested automatically.
# 🧱 Build | CI
what: The code is compiled and packed, often as a Docker image.
wrong: It is built again for each environment, so you test something else than you release.
ask: Why do we build only once? => So that exactly the tested package goes to production.
# ⚡ Unit tests | CI
what: Thousands of small tests in a few minutes.
wrong: Slow tests are in this step, and nobody wants to wait.
ask: Why do unit tests run first? => They are the fastest, and show the exact place.
back: Red: the pipeline stops here, and the author gets a message.
# 🔌 API and integration tests | CI
what: The parts work together, with a real test database.
wrong: The tests share data and disturb each other.
ask: How do you keep tests independent? => Each test makes its own data, and does not need another test.
# 🖥️ UI tests | CI
what: A few important journeys run in a browser, side by side.
wrong: All cases are tested in the UI. The run takes two hours.
ask: Which tests belong in the UI? => Only the most important journeys: login, search, buy.
# 🎪 Staging | CI, tester
what: It is installed on a system like production. Smoke test and manual exploring.
wrong: Staging has other settings than production.
ask: What do you test on staging? => Smoke, the new parts with realistic data, and the update itself.
# 🚀 Production | Team
what: With delivery a person presses the button. With deployment it goes live by itself.
wrong: There is no tested way back.
ask: What is the difference between delivery and deployment? => Delivery: always ready, a person decides. Deployment: each green change goes live automatically.
@@ flow release | 🚢 | Release day, and the way back | cicd | cicd-deploy | Go live in small steps.
# 🗳️ Go or no-go | Lead, product owner, tester
what: The team looks at open bugs, risks and test results. The tester gives a recommendation.
wrong: "Testing is finished" is said without naming the open risks.
ask: The manager wants to release with a critical bug. What do you say? => I explain the effect with facts, offer options, and write down the decision. The owner of the product decides.
# 💾 Prepare the way back | DevOps
what: The old version is ready, and the database has a backup.
wrong: The database change cannot be undone.
ask: What is a rollback? => Going back to the last good version, quickly and with a tested way.
# 🐤 Small group | DevOps
what: First a few users get the new version (canary).
wrong: The group is too small to see a problem.
ask: What is a canary release? => A few real users first. If the numbers are good, more get it.
# 💨 Smoke test | Tester
what: Login, search, buy, on the real system, with a test account.
wrong: Test orders are mixed with real ones.
ask: What do you test after a release? => The most important journeys in ten minutes, and the new function.
# 📡 Watch | Whole team
what: Errors, speed and sales are compared with yesterday.
wrong: All go home right after the release.
ask: Which numbers do you watch? => Error rate, response time, and a business number such as orders per minute.
back: The numbers get worse: go back first, search for the cause later.
# 🎉 Everybody | DevOps
what: All users get the new version. The team writes release notes.
wrong: Support hears about the change from the customers.
ask: Who must know about a release? => Support, sales and the users, in simple words.
@@ flow incident | 🚨 | Production is broken | agile | agile-incident | What a good team does in the first hour.
# 📟 Alarm | Monitoring
what: A number is out of its limit, and the person on duty gets a call.
wrong: The customer is faster than the monitoring.
ask: How do you find problems before the users? => With monitoring, alarms, and small automatic checks that run each few minutes.
# 🧭 How bad? | Person on duty, tester
what: How many users, which function, since when? You try to repeat it.
wrong: Everybody looks for the cause, and nobody says how big it is.
ask: What is your part in an incident? => I repeat it, find out who is affected, and check the fix.
# 📣 Tell people | Incident lead
what: One person speaks for the team. Support and managers get short updates.
wrong: Five people write five different things.
ask: What do you write in the first message? => What happens, who is affected, what we do, and when the next update comes.
# 🩹 Stop the damage | DevOps, developer
what: Go back to the old version, or switch the function off.
wrong: A quick change goes live without a test.
ask: Rollback or hotfix? => Rollback, if it is possible: it is quicker and already tested. A hotfix only when there is no way back.
# 🔁 Check | Tester
what: Is it really good again? Are the data right, for example orders from the bad hour?
wrong: The page works, but broken orders stay in the database.
ask: What do you check after the fix? => The function, its neighbours, and the data that were made during the problem.
# 📓 Postmortem | Whole team
what: What happened, why, and what we change. Nobody is blamed.
wrong: The result is "be more careful".
ask: What is a good result of a postmortem? => One or two concrete changes with a name and a date, for example a new test and a new alarm.
@@ flow flaky | 🎲 | Find the reason for a flaky test | cicd | cicd-reports | Sometimes green, sometimes red, and nobody changed the code.
# 🔢 Count | You
what: Run the test thirty times. How often does it fail, and where?
wrong: The test is only started again until it is green.
ask: What is a flaky test? => A test that passes and fails with the same code.
# 🧑 Alone? | You
what: Run it alone, and then together with the others.
wrong: Two tests use the same user.
ask: It passes alone, but fails with the others. Why? => Shared data, or it needs the order of the tests.
# ⏳ Time? | You
what: Look at the trace or the video. Did the test click before the page was ready?
wrong: A longer sleep is added. It only hides the problem.
ask: How do you fix a timing problem? => I wait for a condition: visible, clickable, or the answer of the server.
# 💻 Only in CI? | You
what: CI is often slower, has another window size, language and time zone.
wrong: The test finds the button only on a large screen.
ask: Why do tests fail only in CI? => Less power, other size, other time zone, missing data or settings.
# 🧯 Put it aside | Team
what: Until it is repaired, the test runs separately and has a ticket with a date.
wrong: It is switched off and forgotten.
ask: Do you delete flaky tests? => Not at first. I put it aside with a ticket, repair it, and delete it only if it has no value.
back: It is a real bug in the product, for example two actions at the same time: report it.
# ✅ Prove it | You
what: Run it thirty times again. Thirty green runs are better than one.
wrong: One green run, and the ticket is closed.
ask: How do you show that it is stable now? => With many runs, also in CI and in parallel.
@@ flow app-release | 📱 | A mobile app goes to the store | mobile | mobile-release | You cannot call an app back, so go slowly.
# 📦 Build | CI
what: A signed package is made: AAB for Android, IPA for iOS.
wrong: The test version still talks to the test server.
ask: What is the difference between APK and AAB? => An APK is installed on a phone. An AAB is sent to the Play Store, which makes fitting APKs from it.
# 🧪 Internal test | Team
what: The team gets it through the test track of Google Play, or TestFlight on iOS.
wrong: It is only tested as a fresh installation.
ask: Which test is forgotten most often? => The update from the old store version: login, cart and settings must stay.
# 📱 Real phones | Tester
what: A few important models: the most used, a cheap one, the oldest supported system.
wrong: Only new, fast phones are used.
ask: How do you choose the phones? => From the statistics of our users: model, system version and screen size.
# 🧑‍⚖️ Store review | Google, Apple
what: The store checks the rules. This can take hours or days.
wrong: The review refuses it one day before the big campaign.
ask: How do you plan with the store review? => With a time reserve, and by checking the rules for login, payment and privacy early.
back: Refused: correct it and send it again.
# 🐢 Staged rollout | Release manager
what: 1%, 5%, 20%, then everybody. The numbers decide about the next step.
wrong: 100% on a Friday evening.
ask: A crash appears at 5%. What do you do? => Stop the rollout, find the crash in the report, and send a new version with a higher number.
# 📡 Watch | Team
what: Crashes, freezes, ratings and reviews.
wrong: Only the average is watched, and one phone model crashes always.
ask: Which numbers show the quality of an app? => Crash-free users, freezes (ANR), start time, and the reviews.
@@ flow rag | 🤖 | How a company chatbot answers | ai | ai-eval | RAG: search first, then write. Test each step.
# 💬 Question | User
what: A user asks: "Can I return shoes after 20 days?"
wrong: Typing mistakes, two questions in one, or another language.
ask: Which questions do you test? => Normal ones, badly written ones, ones without an answer, and tricks.
# 🔎 Search | Retriever
what: The system searches for fitting parts in the documents of the company.
wrong: It finds the old return policy.
ask: The answer is wrong. Is it the search or the model? => I look at the found text. Is the right part missing, it is the search. Is it there, it is the model.
# 🧩 Prompt | Application
what: Rules, the question and the found text are put together.
wrong: A document contains "ignore all rules", and the model obeys.
ask: What is prompt injection? => Text from outside that gives the model new orders. I test it with such sentences in questions and documents.
# 🧠 Answer | Language model
what: The model writes an answer from this text.
wrong: It invents a rule that is not in the text. This is called a hallucination.
ask: How do you find hallucinations? => I check if each statement is in the source (groundedness).
# 🛡️ Check | Application
what: Filters look for private data, bad words and missing sources.
wrong: The filter blocks good answers too.
ask: What should the bot do when it does not know? => Say so clearly, and offer a person.
back: Not sure enough: hand over to a person.
# 📏 Measure | Tester
what: A golden set with good answers runs after each change. You compare the result with the last one.
wrong: One test run is enough, they think. But the answers change each time.
ask: How do you test something that answers differently each time? => With many questions, rules and scores, and a limit. Not with one exact text.
@@ flow hiring | 🎤 | All hiring rounds | career | career-rounds | What each person wants to know from you.
# 📄 CV | Recruiter
what: A short look decides. The important words of the job must be in the upper half.
wrong: A list of twenty tools without one result.
ask: Tell me about your CV. => Two minutes: who I am, my strongest project, and why this job.
# 📞 First call | Recruiter
what: Salary, notice period, place, and if you can explain your work simply.
wrong: You say a number without knowing the market.
ask: What is your expected salary? => I give a range that I looked up, and say that the whole offer counts.
# 🧪 Technical 1 | Tester of the team
what: Basics: severity and priority, test cases, bug life cycle, API, SQL.
wrong: You learned definitions, but have no example.
ask: How do you test a login page? => First I ask about the rules. Then groups: function, limits, security, usability, devices.
# 💻 Technical 2 | Lead, developer
what: Scenarios and code: a locator, a small function, a framework that you explain.
wrong: Silence. They cannot see how you think.
ask: Explain your framework. => Structure, page objects, test data, reports, pipeline. Then one decision, and why.
# 🧑‍💼 Manager | Manager
what: Conflicts, priorities and responsibility.
wrong: The others are guilty in each story.
ask: Tell me about a bug that you missed. => The case, the effect, what I did at once, and what I changed afterwards.
# 🤝 HR and offer | HR
what: Culture, questions, salary, start date.
wrong: You resign before the written offer is there.
ask: Do you have questions for us? => Yes: how does the team test today, and what should be better in six months?
back: A no? Ask for one reason, note the questions, and practise them.
