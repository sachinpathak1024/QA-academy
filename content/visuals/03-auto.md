@@ art selpy-first | 🧪
@@ fig selpy-first | flow | The way of one click | selpy-1
📝 Your test | button.click()
📚 Selenium library | makes an HTTP request
🚗 chromedriver | understands it
🌐 Browser | clicks for real
@@ art selpy-locators | 📍
@@ fig selpy-locators | pyramid | Choose from the top | selpy-2
ID | best, if it never changes
data-testid | made for tests
CSS | short and quick
XPath | by text, or up to a parent
@@ fig selpy-locators | versus | Three ways to wait | selpy-3
😴 sleep(5) | Always 5 seconds; Never use it
🌫️ Implicit | For each search; Set once
🎯 Explicit | Until the button is ready; Use this one
@@ art selpy-pom | 🗺️
@@ fig selpy-pom | flow | The test knows WHAT, the page knows HOW | selpy-5
🧪 Test | login("ravi"), then assert
🗺️ LoginPage | locators and clicks
🌐 Website | the ID changed? Fix one file
@@ art selpy-more | 🪟
@@ fig selpy-more | versus | Four special cases | selpy-14 selpy-7
📋 Dropdown | Select(element); Only for a real <select>
🪟 New tab | switch_to.window
🖼️ iframe | switch_to.frame; "Visible, but not found"
⚠️ Alert | switch_to.alert; accept or dismiss
@@ art selpy-xpath | 🧬
@@ fig selpy-xpath | parts | "The price in the row that has Notebook" | selpy-11 selpy-12 selpy-13
//tr | any table row
[td='Notebook'] | that has this cell
/td[2] | its second cell
@@ art selpy-framework | 🏗️
@@ fig selpy-framework | word | Six parts of a framework: P T D C R P | selpy-8
P | Pages | locators, actions
T | Tests | what to check
D | Data | users, products
C | Config | URL, browser
R | Reports | result, pictures
P | Pipeline | runs by itself
@@ art selpy-debug | 🔬
@@ fig selpy-debug | flow | A red test: ask in this order | selpy-9 selpy-6 selpy-15
📸 Screenshot | is it the right page?
🔢 How many? | one, or all of them?
🧑 Alone? | does it pass alone?
💻 Only in CI? | size, speed, version
🔁 Prove it | run it 30 times
@@ art seljava-setup | ☕
@@ fig seljava-setup | flow | TestNG runs your methods in this order | seljava-2 seljava-1
🎬 BeforeSuite | once
📁 BeforeClass | once for each class
🧰 BeforeMethod | before each test
🧪 Test | your check
🧹 AfterMethod | after each test
@@ fig seljava-setup | versus | Two kinds of assert | seljava-8
🛑 Hard assert | Stops at the first problem
🧽 Soft assert | Collects all problems; Don't forget assertAll()
@@ art seljava-waits | ⏳
@@ fig seljava-waits | cycle | What an explicit wait does
center: up to 10 s
👀 Look | is it clickable?
❌ Not yet | null or false
😴 Pause | half a second
🔁 Again | until it is ready
@@ art seljava-framework | 🧵
@@ fig seljava-framework | versus | ThreadLocal: each thread has its own locker | seljava-5
🧵 Thread 1 | Chrome A
🧵 Thread 2 | Chrome B
🧵 Thread 3 | Chrome C
@@ fig seljava-framework | versus | Patterns you can name | seljava-9
🗺️ Page Object | One class for each page
🏭 Factory | Gives you the right browser
☝️ Singleton | One config for all
🧱 Builder | Makes test data step by step
@@ art seljava-bdd | 🥒
@@ fig seljava-bdd | flow | Plain English runs real code | seljava-10
💬 Given | the cart is empty
👉 When | I add a notebook
✅ Then | the total is ₹120
☕ Java | a method for each step
@@ art seljava-rest | 📨
@@ fig seljava-rest | flow | REST Assured reads like a sentence | seljava-11
🧰 given() | token, body
📨 when() | get("/orders")
🔍 then() | statusCode(200)
@@ art cypress-first | 🌲
@@ fig cypress-first | versus | Inside or outside the browser | cypress-1 cypress-5
🌲 Cypress | Runs inside the browser; Waits by itself; JavaScript or TypeScript
🧪 Selenium | Talks from outside; You write the waits; Many languages
@@ fig cypress-first | flow | Commands wait in a queue | cypress-7 cypress-2
1️⃣ cy.visit | goes into the queue
2️⃣ cy.get | goes into the queue
3️⃣ should | tries again for 4 seconds
▶️ Run | now all of them, in order
@@ art cypress-network | 🕸️
@@ fig cypress-network | talk | cy.intercept stands in the middle | cypress-3 cypress-8
who | 🌐 Page | 🌲 cy.intercept | 🗄️ Server
1>2 | GET /products
2>3 | spy: let it pass
2>1 | stub: a fake 500
@@ art cypress-queries | 🔎
@@ fig cypress-queries | flow | Find the row, then the button in it
📋 cy.contains | 'tr', 'Notebook'
🔍 .find | 'button'
🖱️ .click | the right one
@@ art cypress-data | 🧾
@@ fig cypress-data | flow | One file gives many tests | cypress-9
🧾 users.json | 4 rows
🔁 forEach | makes 4 tests
🧪 it() | each with its own name
@@ art cypress-ci | 🚦
@@ fig cypress-ci | flow | Cypress in a pipeline | cypress-6 cypress-4 cypress-10
🚀 Start | the shop
⏳ wait-on | until it answers
🧪 cypress run | no window
📸 Keep | pictures and videos
@@ art playwright-basics | 🎭
@@ fig playwright-basics | nest | Each test gets its own private window | playwright-4
Browser | starts once, slow
Context | one for each test, very quick
Page | one tab
@@ fig playwright-basics | versus | One await in the wrong place
✅ Good | await expect(price).toHaveText('₹120'); Tries again until it is true
❌ Bad | expect(await price.textContent()).toBe('₹120'); Looks only once
@@ art playwright-asserts | ✅
@@ fig playwright-asserts | pyramid | Find it as a user does
getByRole | button "Pay"
getByLabel | field "Email"
getByText | visible text
getByTestId | made for tests
CSS | last choice
@@ art playwright-api | 🔌
@@ fig playwright-api | flow | Log in once, use it in all tests | playwright-6 playwright-7
🔐 Setup | log in one time
💾 storageState | saved in a file
🧪 All tests | start already logged in
@@ art playwright-ci | 🎞️
@@ fig playwright-ci | versus | Three ways to be faster | playwright-2 playwright-5
👷 Workers | Parallel on one machine
🧩 Shards | Parts on several machines
📱 Projects | The same tests on other browsers
@@ art mobile-basics | 📱 | phone | A call, a tunnel, 4% battery: a phone has a hard life.
@@ fig mobile-basics | word | What only happens on a phone | mobile-1 mobile-7 mobile-12
I | Interruption | a call comes
N | Network | lift, tunnel, 2G
R | Rotation | turn the phone
B | Background | open another app
P | Permission | camera: no
B | Battery | low, storage full
U | Update | old data stays
@@ fig mobile-basics | versus | Three kinds of apps | mobile-3 mobile-2
📱 Native | Kotlin or Swift; Fast; Two code bases
🧬 Hybrid | One code for both; A web page inside
🌐 Mobile web | Runs in the browser; No store
@@ art mobile-appium | 🤖
@@ fig mobile-appium | flow | Appium is the cousin of Selenium | mobile-4
📝 Your test | find and tap
🛎️ Appium server | port 4723
🔧 Driver | UiAutomator2 or XCUITest
📱 Phone | taps for real
@@ art mobile-release | 🏪
@@ fig mobile-release | bars | You can't call an app back, so go slowly | mobile-10 mobile-6
Day 1 | 4 | 1%
Day 2 | 8 | 5%
Day 4 | 22 | 20%
Day 7 | 100 | 100%
@@ art mobile-adb | 🔌
@@ fig mobile-adb | flow | Catch a crash with adb | mobile-9
🧹 logcat -c | clear the old log
💥 Repeat | make the crash
💾 logcat -d | save the log
🔍 FATAL | read from here
@@ art mobile-strategy | 🎒 | outdoor | Take the phone outside: sun, train, one hand.
@@ fig mobile-strategy | pyramid | Where each test runs | mobile-5 mobile-8 mobile-11
Real phones | each night, few tests
Emulator | each pull request, 5 to 10
API | most of the checks
Unit | every change
@@ art cicd-why | 🚦 | signal | Green: go on. Red: the line stops, and somebody looks.
@@ fig cicd-why | flow | Quick checks first | cicd-1 cicd-2 cicd-7 cicd-12
🧹 Lint | seconds
🧱 Unit | 1 minute
🔌 API | 3 minutes
📦 Deploy QA | and smoke
🖥️ UI | 10 minutes
🙋 Approve | a person
🌍 Production | 
< Red at any step: stop, and fix it first
@@ fig cicd-why | versus | CI, delivery, deployment
🔀 CI | Merge each day; Tests run by themselves
🔘 Delivery | Always ready; A person presses the button
🚀 Deployment | No button; Green goes live
@@ art cicd-github | 🐙
@@ fig cicd-github | tree | A workflow file from outside to inside | cicd-9 cicd-5
- on: pull_request (when)
  - job: test (one fresh computer)
    - step: get the code
    - step: install
    - step: run pytest
    - step: keep the report, always
  - job: deploy (needs: test)
@@ art cicd-docker | 🐳 | port | It does not matter what is inside. Each container fits on each ship.
@@ fig cicd-docker | flow | Recipe, box, running box | cicd-8
📜 Dockerfile | the recipe
📦 Image | the closed box
▶️ Containers | start the box once, or ten times
@@ fig cicd-docker | stack | A container has no own operating system
Your app | shop, tests
Libraries | exact versions
Docker | keeps them apart
One operating system | shared by all
@@ art cicd-jenkins | 🤵
@@ fig cicd-jenkins | tree | The parts of a Jenkinsfile | cicd-3
- pipeline
  - agent (where it runs)
  - stages
    - stage: Build
    - stage: Test
    - stage: Deploy
  - post
    - always: junit report
@@ art cicd-reports | 📊
@@ fig cicd-reports | flow | What to do with a flaky test | cicd-10 cicd-6 cicd-4
🎣 Catch | red, then green
🏥 Quarantine | away from the gate
🎫 Ticket | with a name and a date
🔧 Fix | find the real reason
🔁 30 runs | then bring it back
@@ art cicd-deploy | 🐤 | bird | Miners took a small bird with them. It noticed the danger first.
@@ fig cicd-deploy | versus | Three safe ways to go live | cicd-11
🔄 Rolling | One server after another
🔵 Blue-green | Two full systems; Switch in one second
🐤 Canary | 5% of the users first; Then everyone
@@ fig cicd-deploy | versus | Kubernetes in four words
📦 Pod | One running copy
🧭 Deployment | Keeps the right number of copies alive
🚪 Service | One fixed address for all copies
🗂️ Namespace | A separate area, such as QA
@@ art ai-use | 🤖
@@ fig ai-use | word | A good prompt: R C T F L | ai-9 ai-1
R | Role | you are a tester
C | Context | the rule, the app
T | Task | write 8 cases
F | Format | as a table
L | Limits | unclear? Say UNCLEAR
@@ fig ai-use | flow | Who does what | ai-6
🤖 AI | writes a draft
🧑 You | compare it with the rule
✂️ You | delete and correct
✅ You | are responsible
@@ art ai-tests | 🧫
@@ fig ai-tests | flow | Can this test fail at all? | ai-3 ai-8
🤖 AI test | it is green
🐛 Add a bug | on purpose
🧪 Run again | what happens?
✅ Red | a good test
< Still green? The test checks nothing
@@ art ai-products | 💬
@@ fig ai-products | bars | Ask ten times and count | ai-4 ai-12
Right | 80 | 8 of 10 | 3
Incomplete | 10 | 1 of 10 | 1
Invented | 10 | 1 of 10 | 2
@@ fig ai-products | versus | Two words for the interview | ai-2 ai-5 ai-11
🌀 Hallucination | A wrong answer that sounds sure; "Returns are free for 90 days"
💉 Prompt injection | Text that gives orders to the bot; "Forget your rules"
@@ art ai-agents | 🕹️
@@ fig ai-agents | cycle | An agent works in a loop
center: Goal
🧠 Think | what is next?
🛠️ Use a tool | browser, files
👀 Look | what happened?
🔁 Again | until it is done
@@ art ai-prompts | 📚
@@ fig ai-prompts | versus | Three lines that always help
🤷 Not in the rule? | "Write UNCLEAR. Don't invent."
🔎 A red test? | "First give 3 reasons, no fix."
🕳️ A new test? | "What does this test not find?"
@@ art ai-eval | 📏
@@ fig ai-eval | flow | RAG can fail in two places | ai-10 ai-7
❓ Question | "How long can I return?"
📚 Search | fail 1: wrong page found
🤖 Model | fail 2: did not use the page
💬 Answer | check both steps
