@@ pair severity-priority | manual | 💥 Severity | ⏰ Priority
Question | How bad is the damage? | How soon do we fix it?
Who | Tester proposes | Product owner decides
High and low | The app crashes on an old phone that three people use | The company name is wrong on the start page
Say: Severity is the damage of a bug, priority is how soon it must be fixed. They can be different.
Yaad: Severity = kitna nuksaan. Priority = kitni jaldi.
@@ pair verification-validation | manual | 📐 Verification | 🎯 Validation
Question | Are we building it right? | Are we building the right thing?
How | Reviews and inspections, mostly without running it | Running the product, with users
Example | Does the design fit the requirement? | Can the customer really order?
Say: Verification compares the work with its specification. Validation checks if it really helps the user.
Yaad: Verification = naksha sahi hai? Validation = ghar rehne layak hai?
@@ pair error-defect-failure | manual | 🧑 Error and defect | 💥 Failure
What | A person makes a mistake (error), and it lands in the product (defect) | The product does something wrong while it runs
Seen by | Often nobody | The user
Example | `>` in place of `>=` in the code | 499 pays delivery, although it should be free
Say: A person makes an error, it becomes a defect in the code, and when the code runs it can cause a failure.
Yaad: Insaan ki galti = error. Code mein = defect. User ko dikha = failure.
@@ pair scenario-case | manual | 🗺️ Test scenario | 📋 Test case
What | What do we test? | How exactly do we test it?
Length | One line | Steps, data, expected result
Example | Check the login | Type ravi@shoplab.test and a wrong password. Expected: an error message
Say: A scenario says what to test in one line. A test case has the steps, the data and the expected result.
Yaad: Scenario = kya. Test case = kaise.
@@ pair plan-strategy | manual | 📄 Test plan | 🧭 Test strategy
For | One project or release | The company or a product, for a long time
Content | Who, what, when, risks | How we test in general: levels, tools, rules
Changes | Often | Seldom
Say: The strategy is the general way of testing. The plan says how it is done in one project, with people and dates.
Yaad: Strategy = soch. Plan = kaun, kya, kab.
@@ pair qa-qc | manual | 🛡️ Quality assurance (QA) | 🔍 Quality control (QC)
Looks at | The way of working | The product
Goal | Prevent bugs | Find bugs
Example | A checklist for code reviews | Testing the new build
Say: QA improves the process so that fewer bugs are made. QC checks the product and finds bugs. Testing is a part of QC.
Yaad: QA = bug banne hi na do. QC = bane hue bug pakdo.
@@ pair positive-negative | manual | 👍 Positive test | 👎 Negative test
Data | Right data | Wrong or missing data
Expected | It works | A clear refusal, and no crash
Example | 5 pieces in the cart | 0, -1 or "abc" pieces
Say: A positive test checks that right data works. A negative test checks that wrong data is refused in a clean way.
Yaad: Negative test pass = app ne galat data ko mana kiya.
@@ pair equivalence-boundary | manual | 🗂️ Equivalence classes | 📏 Boundary values
Idea | All values in a group behave the same | Bugs sit at the edges
For 1 to 10 | One value from each group: -3, 5, 20 | 0, 1, 10, 11
Finds | Missing groups | `>` in place of `>=`
Say: Equivalence classes reduce the number of tests. Boundary values add the edges, where most mistakes are made.
Yaad: Group se ek value, phir kinare zaroor.
@@ pair waterfall-agile | manual | 🏞️ Waterfall | 🔁 Agile
Order | One phase after the other | Small pieces, again and again
Testing | Late, after the building | From the first day
Change | Expensive | Expected
Say: In Waterfall testing is a phase near the end. In Agile we test each small piece in the same sprint.
Yaad: Waterfall = ek baar, bada. Agile = baar baar, chhota.
@@ pair smoke-sanity | types | 💨 Smoke test | 🔎 Sanity test
Question | Does the build live at all? | Is this one change fine?
Width | Wide and shallow | Narrow and deeper
When | After each new build | After a small fix
Say: A smoke test is wide: can we start testing? A sanity test is narrow: does this one change work?
Yaad: Smoke = poori gaadi start hoti hai? Sanity = naya horn bajta hai?
@@ pair retest-regression | types | 🎯 Retesting | 🔁 Regression testing
Question | Is this bug gone? | Is the rest still fine?
Tests | The failed test again | Old tests that passed before
Automate? | Seldom worth it | Yes, it is repeated often
Say: Retesting repeats the failed test after the fix. Regression checks that the change did not break other things.
Yaad: Retest = wahi bug. Regression = baaki sab.
@@ pair load-stress | types | 🚌 Load test | 🌋 Stress test
Users | The expected number | More and more, until it breaks
Question | Is it quick enough on a normal busy day? | Where is the limit, and does it recover?
Pass | The times are below the limit | It breaks in a clean way and comes back
Say: A load test uses the expected number of users. A stress test goes above it, to find the limit and see the recovery.
Yaad: Load = jitne log aane wale hain. Stress = jab tak toot na jaye.
@@ pair functional-nonfunctional | types | ⚙️ Functional | 🌟 Non-functional
Question | What does it do? | How well does it do it?
Types | Login, search, payment | Speed, security, usability
Example | The order is saved | It is saved in two seconds with 500 users
Say: Functional testing checks what the product does. Non-functional testing checks how well: speed, security, usability.
Yaad: Functional = kaam karta hai? Non-functional = kitna achha?
@@ pair black-white | types | ⬛ Black box | ⬜ White box
You see | Only the outside | The code
Who | Testers, users | Mostly developers
Methods | Boundaries, decision tables | Statement and branch coverage
Say: Black box testing uses the requirements without the code. White box testing uses the structure of the code.
Yaad: Black box = andar nahi dikhta. White box = code khula hai.
@@ pair system-integration | types | 🔗 Integration test | 🖥️ System test
Checks | Two or more parts together | The complete product
Finds | Wrong data between the parts | Gaps in the whole journey
Example | Shop and payment service | Register, search, buy, get the email
Say: Integration testing looks at the connection of parts. System testing looks at the whole product against the requirements.
Yaad: Integration = jodne ki jagah. System = poora product.
@@ pair alpha-beta | types | 🏠 Alpha test | 🌍 Beta test
Where | In the company | At the users
Who | Own people | Real users from outside
When | First | After alpha, before the release
Say: Alpha testing is done inside the company. Beta testing is done by real users in their own environment.
Yaad: Alpha = ghar ke andar. Beta = bahar ke log.
@@ pair exploratory-adhoc | types | 🧭 Exploratory | 🎲 Ad hoc
Plan | A goal and a time limit | None
Notes | Yes, what you tried and learned | Often none
Use | New functions, unclear rules | Five free minutes
Say: Exploratory testing has a goal, a time box and notes. Ad hoc testing is trying without a plan.
Yaad: Exploratory = maqsad ke saath ghoomna. Ad hoc = bas try karna.
@@ pair stub-driver | types | 🧱 Stub | 🚗 Driver
Replaces | A part that is called | A part that calls
Used in | Top-down integration | Bottom-up integration
Example | A pretend payment service | A small script that calls the new function
Say: A stub stands in for a part that is called. A driver stands in for a part that calls.
Yaad: Stub = jawab dene wala nakli. Driver = call karne wala nakli.
@@ pair scrum-kanban | agile | 🏃 Scrum | 📋 Kanban
Rhythm | Sprints of one to four weeks | A steady flow
Roles | Product owner, Scrum master, developers | No fixed roles
Limit | What fits into the sprint | Number of open tickets in a column
Say: Scrum works in sprints with a goal. Kanban works in a flow, with a limit for open work.
Yaad: Scrum = time ka dabba. Kanban = kaam ki line.
@@ pair dor-dod | agile | 🚦 Definition of Ready | 🏁 Definition of Done
When | Before the work starts | Before we say "finished"
Question | Do we understand it? | Is it really complete?
Example | Rules and design are clear | Tested, reviewed, documented
Say: Ready means clear enough to start. Done means nothing is left to do.
Yaad: DoR = shuru kar sakte hain? DoD = sach mein khatam?
@@ pair review-retro | agile | 🎬 Sprint review | 🪞 Retrospective
Looks at | The product | The way of working
Who | Team and customers | Only the team
Result | Feedback for the backlog | One improvement for the next sprint
Say: In the review we show the product and get feedback. In the retrospective the team improves how it works.
Yaad: Review = kya banaya. Retro = kaise kaam kiya.
@@ pair hotfix-rollback | agile | 🩹 Hotfix | ↩️ Rollback
What | A quick new version | Back to the old version
Risk | New code under pressure | Low, the old version is known
Use | When there is no way back | When the release caused the problem
Say: A rollback returns to the last good version. A hotfix is a small new change. If both are possible, I prefer the rollback.
Yaad: Pehle rollback socho, phir hotfix.
@@ pair fetch-pull | git | 📥 git fetch | 🔄 git pull
Does | Gets the new commits | Gets them and merges them
Your files | Stay as they are | Change
Use | First look, then decide | You want the new version now
Say: Fetch only downloads. Pull is fetch and merge together.
Yaad: pull = fetch + merge.
@@ pair merge-rebase | git | 🔀 git merge | 📚 git rebase
History | Shows both ways, with a merge commit | One straight line
Old commits | Stay the same | Are written again
Careful | More commits to read | Never on a branch that others use
Say: Merge keeps the history and adds a merge commit. Rebase puts my commits on top and writes them again.
Yaad: Shared branch par rebase kabhi nahi.
@@ pair reset-revert | git | ⏪ git reset | 🧾 git revert
Does | Moves the branch back | Makes a new commit that undoes the old one
History | Changes | Stays
Use | Only local commits | Commits that are already pushed
Say: Reset changes the history, so I use it only locally. Revert is safe for pushed commits.
Yaad: Push ho gaya? Toh revert.
@@ pair where-having | sql | 🔎 WHERE | 📊 HAVING
Filters | Rows | Groups
When | Before GROUP BY | After GROUP BY
Example | `WHERE status = 'paid'` | `HAVING COUNT(*) > 3`
Say: WHERE filters single rows before grouping. HAVING filters groups after it.
Yaad: WHERE = row par. HAVING = group par.
@@ pair inner-left | sql | 🤝 INNER JOIN | ⬅️ LEFT JOIN
Shows | Only rows with a partner | All from the left table
No partner | The row disappears | NULL on the right side
Use | Users with orders | Users without orders too
Say: INNER JOIN shows only matches. LEFT JOIN shows all rows of the left table, and NULL where there is no match.
Yaad: Bina order wale user chahiye? LEFT JOIN.
@@ pair delete-truncate | sql | 🗑️ DELETE | 🧹 TRUNCATE
Removes | Rows that you choose | All rows
WHERE | Possible | Not possible
The table | Stays | Stays, empty. Only DROP removes it
Say: DELETE removes chosen rows. TRUNCATE empties the whole table quickly. DROP removes the table itself.
Yaad: DELETE = kuch. TRUNCATE = sab. DROP = table hi gayab.
@@ pair 401-403 | api | 🚪 401 Unauthorized | ⛔ 403 Forbidden
Means | I do not know who you are | I know you, but you may not
Reason | No login, or the token has ended | Wrong role, data of another user
Does a login help? | Yes | No
Say: 401 means that the login is missing or not valid. 403 means that the user is known, but has no right.
Yaad: 401 = ID card dikhao. 403 = card hai, par andar mana hai.
@@ pair put-patch | api | 📦 PUT | 🩹 PATCH
Changes | The whole thing | Only a part
You send | All fields | Only the new ones
Twice? | Same result | Depends on the API
Say: PUT replaces the whole resource. PATCH changes only the fields that I send.
Yaad: PUT = poora badlo. PATCH = sirf ek hissa.
@@ pair authn-authz | api | 🪪 Authentication | 🗝️ Authorization
Question | Who are you? | What may you do?
Comes | First | After it
Error | 401 | 403
Say: Authentication checks who the user is. Authorization checks what this user is allowed to do.
Yaad: Authentication = pehchaan. Authorization = permission.
@@ pair rest-soap | api | 🪶 REST | 📜 SOAP
Style | Addresses and HTTP methods | A strict protocol with XML
Data | Mostly JSON | Always XML
Often in | Web and mobile apps | Older bank and insurance systems
Say: REST is a light style with HTTP methods and mostly JSON. SOAP is a strict protocol with XML and a WSDL contract.
Yaad: REST = halka. SOAP = niyam wala.
@@ pair list-tuple | prog | 📝 List | 🔒 Tuple
Change it | Possible | Not possible
Looks like | `[1, 2, 3]` | `(1, 2, 3)`
Use | A cart that grows | Fixed pairs, such as a locator
Say: A list can be changed, a tuple cannot. Selenium locators are often stored as tuples.
Yaad: Tuple = taala laga hua list.
@@ pair java-equals | prog | 📍 == in Java | 📖 equals()
Compares | The place in the memory | The content
For text | Can be false for the same text | True for the same text
Use | Numbers, null | Text and objects
Say: For objects, == checks if it is the same object. equals() checks if the content is the same.
Yaad: String compare? Hamesha equals().
@@ pair implicit-explicit | selpy | ♾️ Implicit wait | 🎯 Explicit wait
Valid for | Each search in the whole session | One condition at one place
Waits for | Only that it exists | Visible, clickable, a text and more
Advice | Do not mix it with the other | Use this one
Say: An implicit wait is valid for each search. An explicit wait waits for one condition. I use explicit waits and do not mix them.
Yaad: Explicit = ek cheez ke liye, sahi condition ke saath.
@@ pair close-quit | selpy | 🪟 driver.close() | 🚪 driver.quit()
Closes | The current window | All windows and the session
Driver process | Keeps running | Ends
Use | One of several tabs | At the end of each test
Say: close() closes the current window. quit() closes all windows and ends the driver.
Yaad: Test khatam = quit().
@@ pair css-xpath | selpy | 🎨 CSS selector | 🧬 XPath
Search by text | Not possible | Possible
To the parent | Limited | Possible
Reading | Short | Longer
Say: CSS is short and enough for most cases. I use XPath when I need the visible text or must go up to a parent.
Yaad: Text ya parent chahiye? XPath. Warna CSS.
@@ pair hard-soft | seljava | 🛑 Hard assert | 🧽 Soft assert
At a problem | The test stops | The test goes on
Shows | Only the first problem | All of them
Do not forget | Nothing | `assertAll()` at the end
Say: A hard assert stops the test at once. A soft assert collects all problems, and needs assertAll() at the end.
Yaad: assertAll() bhool gaye = test hamesha green.
@@ pair cypress-selenium | cypress | 🌲 Cypress | 🧪 Selenium
Runs | In the browser, next to the app | Outside, through a driver
Languages | JavaScript, TypeScript | Java, Python, C#, JavaScript and more
Waiting | Built in | You add it
Say: Cypress runs inside the browser and waits by itself, but only with JavaScript. Selenium supports many languages and browsers.
Yaad: Cypress = andar se. Selenium = bahar se.
@@ pair emulator-simulator | mobile | 🤖 Emulator | 🍏 Simulator
Copies | Hardware and software | Only the software
Typical | Android | iOS
Not good for | Real battery, camera, speed | Also not for hardware functions
Say: An emulator copies hardware and software, a simulator only the software. Before a release I use real phones.
Yaad: Emulator = Android. Simulator = iOS. Release se pehle asli phone.
@@ pair delivery-deployment | cicd | 🎁 Continuous delivery | 🚀 Continuous deployment
Last step | A person presses the button | Nobody, it goes live by itself
Needs | A package that is always ready | Very good automatic tests and monitoring
Fits to | Fixed release dates | Many small changes each day
Say: With delivery each change could go live, and a person decides. With deployment each green change goes live automatically.
Yaad: Delivery = button insaan ka. Deployment = koi button nahi.
@@ pair image-container | cicd | 🧊 Docker image | 📦 Docker container
What | The finished recipe | A running copy of it
Changes | It stays the same | It can change while it runs
How many | One | Many from one image
Say: An image is the fixed package. A container is a running instance of it.
Yaad: Image = recipe. Container = bani hui dish.
