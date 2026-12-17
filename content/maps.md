@@ map start
# 📖 Learn | start-app
- Lesson | read it first
- Lab | do it with your hands
- Quiz | 70% is a pass
# 🃏 Remember | start-app
- Flashcards | five a day
- Yaad rakho | short Hinglish points
- Mistakes | wrong answers come back
# 💻 Terminal | start-terminal
- pwd | where am I?
- ls | what is here?
- cd | go to a folder
- cat | show a file
# 🪟 Windows | start-terminal
- WSL | Linux inside Windows
- Ubuntu | the Linux you use there
# 🛟 Stuck? | start-app
- Hint | three for each lab
- Solution | opens after the hints
@@ map manual
# 🎯 Why we test | manual-why
- Verification | are we building it right?
- Validation | are we building the right thing?
- Error | a person makes a mistake
- Defect | the mistake is in the product
- Failure | the user sees it go wrong
# 🔁 Life cycles | manual-sdlc
- SDLC | all steps of building software
- STLC | the steps of testing
- Waterfall | one phase after the other
- Agile | small pieces, quick feedback
# ✂️ Test design | manual-design
- Equivalence | one value for each group
- Boundary | values at the edge
- Decision table | combinations of conditions
- State transition | what may follow what
- Pairwise | each pair once
# 📋 Documents | manual-cases
- Scenario | what to test, one line
- Test case | steps, data, expected result
- Test plan | scope, people, time, risks
# 🐞 Bugs | manual-bugs
- Severity | how bad is the damage?
- Priority | how soon do we fix it?
- Steps | so that anybody can repeat it
- Evidence | screenshot, log, version
# 📊 Reporting | manual-reporting
- Coverage | what did we test?
- Open bugs | what is still broken?
- Recommendation | release, or not?
@@ map agile
# 👥 Team | agile-team
- Product owner | decides what is important
- Scrum master | removes what blocks the team
- Developer | builds it
- Tester | asks, tests, warns early
# 📅 Meetings | agile-sprint
- Planning | what do we take?
- Stand-up | 15 minutes each day
- Review | show the result
- Retrospective | how do we work better?
# 🎫 Work items | agile-team
- Epic | a big goal
- Story | one wish of a user
- Task | one piece of work
- Bug | something is wrong
# ✅ Ready and done | agile-sprint
- Definition of Ready | clear enough to start
- Definition of Done | really finished
- Acceptance criteria | the rules of one story
# 🚀 DevOps | agile-devops
- QA environment | testers work here
- Staging | almost like production
- Production | real users
- Rollback | back to the old version
# 🚨 Incident | agile-incident
- Alarm | monitoring sees it first
- Fix | stop the damage
- Postmortem | learn, do not blame
@@ map types
# 📏 Levels | types-map
- Unit | one function
- Integration | two parts together
- System | the whole product
- Acceptance | does the customer say yes?
# 🔁 After a change | types-regression
- Smoke | does it live at all?
- Sanity | is this one change fine?
- Retesting | is this bug gone?
- Regression | is the rest still fine?
# ⚡ Performance | types-performance
- Load | the expected number of users
- Stress | more, until it breaks
- Soak | normal load for many hours
- Spike | a sudden jump
# 👤 For people | types-usability
- Usability | is it easy?
- Accessibility | can everybody use it?
- Localization | right language, date, currency
- Compatibility | other browsers and devices
# 🔒 Safe | types-security
- Security | can somebody break in?
- Recovery | does it come back after a crash?
# 👀 What you see | types-blackbox
- Black box | only the outside
- White box | the code
- Grey box | a little of both
# 🔍 Without a script | types-exploratory
- Exploratory | learn, plan and test together
- Ad hoc | just try it
- Static | read, do not run
@@ map linux
# 📁 Files | linux-files
- ls | list files
- cp | copy
- mv | move or rename
- rm | delete, without a recycle bin
- find | search for files
# 📜 Logs | linux-logs
- tail -f | watch a log live
- grep | only the lines with a word
- less | read a long file
- wc -l | count lines
# ⚙️ System | linux-system
- ps | what is running?
- kill | stop a process
- chmod | change permissions
- df -h | how full is the disk?
# ✂️ Text | linux-text
- awk | work with columns
- sed | replace text
- sort | put in order
- uniq | remove doubles that follow each other
- jq | read JSON
# 🌐 Network | linux-remote
- curl | send a request
- ssh | work on another computer
- scp | copy to another computer
- cron | start a job at a time
@@ map git
# 💾 Save | git-basics
- git status | what changed?
- git add | choose what to save
- git commit | save it with a message
# 🌿 Branch | git-branches
- git switch | go to another branch
- git merge | bring two branches together
- Conflict | both changed the same line
- Rebase | put my commits on top
# ☁️ Server | git-pr
- git clone | copy the project
- git pull | get and merge the new work
- git fetch | get it, but do not merge
- git push | send my commits
- Pull request | please look at my change
# 🕵️ History | git-history
- git log | list of commits
- git blame | who wrote this line?
- git bisect | which commit broke it?
# 🛟 Rescue | git-rescue
- git stash | put work aside
- git revert | a new commit that undoes one
- git reset | move the branch back
- git reflog | find lost commits
@@ map sql
# 🔎 Read | sql-select
- SELECT | which columns?
- WHERE | which rows?
- ORDER BY | in which order?
- LIMIT | only the first ones
- LIKE | search for a part of a text
# 🔗 Join | sql-join
- INNER JOIN | only rows with a partner
- LEFT JOIN | all from the left table
- NULL | no value, not zero
# 📊 Group | sql-group
- GROUP BY | make groups
- HAVING | filter the groups
- COUNT | how many?
- SUM | add them up
- CASE | if and else in SQL
# 🪆 Inside | sql-sub
- Subquery | a query in a query
- CTE | a query with a name
- ROW_NUMBER | number the rows
# 🧪 Test the data | sql-testing
- Primary key | each row is unique
- Foreign key | points to a real row
- Duplicates | the same thing twice
- Transaction | all, or nothing
@@ map api
# 📨 Methods | api-http
- GET | read
- POST | create
- PUT | replace all
- PATCH | change a part
- DELETE | remove
# 🔢 Codes | api-http
- 2xx | it worked
- 3xx | go to another address
- 4xx | your request is wrong
- 5xx | the server has a problem
# 🔐 Login | api-auth
- API key | one fixed secret
- Session | the server remembers you
- JWT | a signed token that you carry
- OAuth | log in with another service
# 🧪 Test cases | api-cases
- Happy path | right data, right answer
- Missing field | leave one out
- Wrong type | text where a number belongs
- No rights | data of another user
- Boundary values | just inside and outside
# 📐 Contract | api-schema
- Schema | which fields and types?
- Mock | a pretend server
- REST | addresses and methods
- SOAP | XML with strict rules
- GraphQL | ask only for what you need
# 🧰 Tools | api-postman
- Postman | send and save requests
- Python requests | API tests as code
- REST Assured | API tests in Java
@@ map prog
# 📦 Data | prog-python
- List | in order, can change
- Dictionary | a value for each key
- Set | no doubles
- Tuple | in order, cannot change
# 🔀 Logic | prog-python
- if | decide
- for | repeat for each item
- while | repeat as long as it is true
- Function | a block with a name
- try / except | catch an error
# ☕ Java | prog-java
- Class | the plan
- Object | made from the plan
- Inheritance | get things from a parent
- Interface | a promise of methods
- equals() | compare the text, not the place
# 🟨 JavaScript | prog-js
- const | cannot be set again
- === | compare value and type
- Promise | a result that comes later
- await | wait for it
# 🧪 pytest | prog-pytest
- assert | must be true
- Fixture | prepare and clean up
- parametrize | one test, many values
- Marker | a label for a test
# 🎤 Interview | prog-interview
- Ask | which input is possible?
- Example | do one by hand
- Code | the simple way first
- Check | empty, one, many
@@ map selpy
# 🎯 Find | selpy-locators
- ID | best, if it is stable
- Name | good for form fields
- CSS selector | short and quick
- XPath | by text, or to a parent
# ⏳ Wait | selpy-locators
- Explicit wait | until one thing is ready
- Implicit wait | one time for every search
- time.sleep | slow and shaky, avoid it
# 🖱️ Act | selpy-more
- click | press it
- send_keys | type text
- Select | a real dropdown
- switch_to | frame, window or alert
- ActionChains | hover, drag and drop
# 🏛️ Structure | selpy-pom
- Page object | one class for one page
- conftest.py | fixtures for all tests
- Test data | not in the test code
# 🩺 Errors | selpy-debug
- NoSuchElement | not found
- StaleElement | the page was redrawn
- Timeout | it did not come in time
- ClickIntercepted | something lies on top
# 📸 Proof | selpy-debug
- Screenshot | what did the browser see?
- Report | passed, failed, why
- Log | what happened before?
@@ map seljava
# 📦 Setup | seljava-setup
- Maven | downloads the libraries
- pom.xml | the list of libraries
- src/test/java | here are the tests
# 🧪 TestNG | seljava-setup
- @Test | this method is a test
- @BeforeMethod | before each test
- @DataProvider | many rows of data
- testng.xml | which tests run?
- SoftAssert | collects problems until assertAll
# ⏳ Wait and find | seljava-waits
- WebDriverWait | explicit wait
- FluentWait | with your own rhythm
- By | how to find an element
# 🏗️ Framework | seljava-framework
- Driver factory | makes the browser
- ThreadLocal | one browser for each thread
- Listener | reacts when a test fails
- Page object | locators in one place
# 🥒 BDD | seljava-bdd
- Feature file | Given, When, Then
- Step definition | the code for one sentence
- Hook | before and after a scenario
# 🔌 API | seljava-rest
- given | prepare the request
- when | send it
- then | check the answer
@@ map cypress
# 🌲 How it works | cypress-first
- In the browser | runs next to the app
- Retry | tries again by itself
- Command queue | runs one after the other
- cy.visit | open a page
# 🎯 Find | cypress-queries
- cy.get | by selector
- cy.contains | by text
- data-cy | an attribute made for tests
- within | search only inside
# ✅ Check | cypress-queries
- should | check, and try again
- expect | check once
- then | work with the result
# 🌐 Network | cypress-network
- cy.intercept | watch or fake an answer
- cy.request | call the API directly
- cy.wait | wait for a named request
- cy.session | keep the login
# 🗂️ Data | cypress-data
- Fixture | test data in a file
- Custom command | your own cy.login()
- baseUrl | the address in the settings
# 🚦 In CI | cypress-ci
- cypress run | without a window
- Video | see what happened
- Retries | helps, but find the reason
@@ map playwright
# 🎭 Basics | playwright-basics
- Auto-wait | waits until it can click
- Browser | one real browser
- Context | a fresh profile
- Page | one tab
# 🎯 Find | playwright-asserts
- getByRole | like a user sees it
- getByLabel | form fields
- getByText | by visible text
- getByTestId | an ID made for tests
# ✅ Check | playwright-asserts
- toBeVisible | can I see it?
- toHaveText | right text?
- toHaveURL | right page?
- Fixture | ready things for each test
# 🌐 Network | playwright-api
- route | change or fake an answer
- request | API calls without a page
- storageState | saved login
# 🚦 In CI | playwright-ci
- Worker | tests side by side
- Project | Chrome, Firefox, WebKit
- Shard | split over machines
- Trace | a film with all details
@@ map mobile
# 📱 Kinds of apps | mobile-basics
- Native | Kotlin or Swift
- Hybrid | one code for both
- Mobile web | in the browser
# 🌧️ Special tests | mobile-basics
- Interruption | a call comes
- Network | weak or gone
- Rotation | turn the phone
- Permission | the user says no
- Battery | almost empty
# 🤖 Appium | mobile-appium
- Appium server | between test and phone
- UiAutomator2 | for Android
- XCUITest | for iOS, needs a Mac
- Accessibility ID | works on both systems
# 🔌 adb | mobile-adb
- adb devices | is the phone connected?
- adb install | put the app on it
- adb logcat | read the log
# 🏪 Release | mobile-release
- Staged rollout | 1%, then more
- Crash-free rate | how many have no crash?
- Update test | from the old version
# 🎒 Devices | mobile-strategy
- Emulator | daily work
- Real phone | before the release
- Device farm | many phones in the cloud
@@ map cicd
# 🚦 Idea | cicd-why
- CI | each change is built and tested
- Delivery | ready, a person presses the button
- Deployment | goes live by itself
- Quality gate | red means stop
# 🐙 GitHub Actions | cicd-github
- Workflow | one YAML file
- Trigger | push, pull request, time
- Job | runs on its own machine
- Step | one command
- Secret | passwords, never in the code
# 🐳 Docker | cicd-docker
- Image | the recipe, finished and fixed
- Container | a running image
- Dockerfile | how to build it
- Compose | several containers together
# 🤵 Jenkins | cicd-jenkins
- Jenkinsfile | the pipeline as code
- Stage | build, test, deploy
- Agent | the machine that works
- post | always at the end
# 📊 Results | cicd-reports
- Artifact | a file that stays after the run
- JUnit XML | the result for machines
- Flaky test | sometimes red, without a change
# 🚀 Go live | cicd-deploy
- Blue-green | two systems, switch over
- Canary | a few users first
- Feature flag | switch it on later
@@ map ai
# 🧑‍💻 AI helps you | ai-use
- Test ideas | more cases in a minute
- Test data | names, addresses, edge cases
- Explain | what does this log mean?
- Your check | you stay responsible
# 👀 Review | ai-tests
- No assert | the test checks nothing
- Invented | a function that does not exist
- Wrong rule | it guessed the requirement
# 🤖 Test AI products | ai-products
- Hallucination | sounds right, but is wrong
- Prompt injection | a trick in the text
- Bias | not fair to all people
- Privacy | secrets in the answer
# 📏 Measure | ai-eval
- Golden set | questions with good answers
- RAG | search first, then answer
- Judge | a model gives points
- Groundedness | is it in the source?
# ✍️ Prompts | ai-prompts
- Role | who should it be?
- Context | rule, screen, data
- Format | table, steps, Gherkin
# 🕹️ Agents | ai-agents
- Agent | plans and uses tools
- MCP | a common plug for tools
- Limits | what it must not do
@@ map project
# 🎯 Plan | project-plan
- Scope | small, but finished
- Risk | test the dangerous parts first
- Test plan | one page is enough
# 🧪 Tests | project-plan
- API tests | quick and many
- UI tests | few and stable
- Bug report | one real example
# 🚦 Pipeline | project-plan
- GitHub Actions | runs on each push
- HTML report | a link that opens
# 📘 README | project-readme
- What | one sentence
- How to run | three commands
- Picture | of the report
- Decisions | why did I do it like this?
@@ map device
# 🧱 Layers | device-basics
- Hardware | motor, battery, sensor
- Firmware | the program inside
- Cloud | passes commands on
- App | shows the state
# 📡 IoT | device-iot
- MQTT | a light post office
- Broker | passes messages on
- QoS | lost, twice, or exactly once
- Pairing | the first connection
- Offline | the main work goes on
# 🔄 Update | device-update
- OTA | update through the network
- Checksum | is the file complete?
- Signature | is it from the maker?
- Rollback | back to the old version
# 🧰 Bench | device-bench
- Simulator | all is software
- HIL | real board, simulated sensors
- Real device | radio, heat, battery
# 🌧️ Physical | device-methods
- Drop test | it falls from the table
- IP code | dust and water
- Endurance | thousands of times
# 🤖 Robots | device-robot
- Emergency stop | works from each position
- Safe state | when a sensor is lost
- Cobot | works next to people
@@ map career
# 📄 CV | career-cv
- One page | for up to five years
- Numbers | what changed through you?
- Keywords | from the job description
- GitHub link | show your work
# 🚪 Rounds | career-rounds
- Recruiter | salary, notice period, interest
- Technical | basics, tools, scenarios
- Coding | a small task, think aloud
- Manager | how do you decide?
- HR | culture and offer
# ⭐ STAR | career-star
- Situation | where was it?
- Task | what was your job?
- Action | what did you do?
- Result | what came out?
# 🛗 "Test this lift" | career-manual-round
- Questions | who uses it, how many?
- Groups | function, limits, safety
- Order | most dangerous first
# 🗣️ Talk | career-soft
- Stand-up | done, next, blocked
- Bad news | fact, effect, proposal
# 💰 Offer | career-offer
- Fixed pay | comes each month
- Variable pay | perhaps
- Probation | the first months
- Written offer | before you resign
