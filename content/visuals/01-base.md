@@ art start-app | 🎒 | diary | Ten minutes every day beat one long Sunday.
@@ fig start-app | cycle | How one topic gets into your memory
center: One topic
📖 Read | the lesson
🧪 Do | the lab yourself
📣 Explain | aloud, book closed
🔁 Repeat | after 1, 3, 7 days
@@ art start-terminal | 💻
@@ fig start-terminal | parts | Every command has the same three parts
ls | command: what to do
-l | option: how to do it
reports | argument: with what
@@ art manual-why | 🔍
@@ fig manual-why | flow | One mistake travels from a person to the customer | manual-18
🧑‍💻 Error | a person makes a mistake
🐛 Defect | the mistake is now in the code
💥 Failure | the customer sees a problem
@@ fig manual-why | nest | Testing is inside QC, and QC is inside QA
QA | improves the process
QC | checks the product
Testing | runs the product to find bugs
@@ fig manual-why | versus | Two questions that sound the same | manual-2
📐 Verification | Are we building it right?; Read documents and code; Nothing runs
✅ Validation | Are we building the right thing?; Run the product; The user decides
@@ fig manual-why | bars | The later a bug is found, the more it costs
Requirement | 5 | one question | 3
Development | 14 | a small fix | 1
Testing | 35 | fix and retest | 1
Production | 100 | money and trust | 2
@@ art manual-sdlc | 🗺️
@@ fig manual-sdlc | word | The six STLC steps: R P D E E C
R | Requirement | read and ask
P | Planning | who, what, when
D | Design | write the cases
E | Environment | prepare place and data
E | Execution | run and report
C | Closure | summary and lessons
@@ fig manual-sdlc | versus | Three ways to build software
🌊 Waterfall | One step after another; Testing at the end; Going back is expensive
📉 V-model | Each step has its own test; Tests planned early; Still one big release
🔁 Agile | Small pieces; Testing every day; A release every two weeks
@@ fig manual-sdlc | flow | Two gates around testing | manual-10
🚪 Entry criteria | build installed, data ready
🧪 Test | run the planned cases
🏁 Exit criteria | planned tests done, no critical bug open
@@ art manual-design | 🍛 | biryani | One spoon tells you about the whole pot. One value tells you about the whole group.
@@ fig manual-design | range | Boundary values for a quantity from 1 to 10 | manual-3
0 | no | just below
1 | ok | lowest
2 | ok | just above
5 | ok | middle
9 | ok | just below
10 | ok | highest
11 | no | just above
@@ fig manual-design | grid | Decision table: coupon SAVE10 from ₹500
 | Case 1 | Case 2 | Case 3 | Case 4
Valid coupon | +Yes | +Yes | -No | -No
₹500 or more | +Yes | -No | +Yes | -No
Discount? | +10% off | -Refuse | -Refuse | -Refuse
@@ fig manual-design | flow | State transition: test the arrows, also the ones that are not allowed
🛒 Placed | can be cancelled
📦 Packed | can be cancelled
🚚 Shipped | cancel must be refused
🏠 Delivered | only return is possible
@@ art manual-cases | 📝 | desk | If another person can run it without a question, it is a good test case.
@@ fig manual-cases | versus | Scenario and test case | manual-16
🎯 Scenario | What to test; One line; "Log in with a wrong password"
📋 Test case | How to test it; Steps, data, expected result; Another person can run it
@@ fig manual-cases | grid | A traceability matrix shows the empty row | manual-17
Requirement | TC-1 | TC-2 | TC-3
Log in | +covered | |
Cart limit 10 | | +covered | +covered
Cancel order | -nothing | -nothing | -nothing
@@ art manual-bugs | 🐞
@@ fig manual-bugs | matrix | Severity is the damage, priority is the hurry | manual-1
x | Low priority | High priority
y | High severity | Low severity
🗓️ Crash in an old report | used once a year
🔥 Payment fails | fix it now
🫧 Small colour difference | some day
🏷️ Company name wrong on the home page | no damage, but everyone sees it
@@ fig manual-bugs | parts | A title that explains the bug | manual-4
Delivery costs ₹49 | what is wrong
in the cart | where
when the total is exactly ₹499 | when
@@ art manual-reqs | 🧊 | iceberg | The text shows the tip. Your questions find the part under the water.
@@ fig manual-reqs | versus | Ask these for every requirement | manual-9
🧑 Who? | Guest, customer, admin
🕐 When? | Before login, after payment, at midnight
🔢 How many? | 0, 1, the limit, one more
❓ What if? | No network, two clicks, wrong data
@@ art manual-estimate | ⚖️
@@ fig manual-estimate | matrix | Risk = chance × damage. Test the red corner first | manual-8
x | Small chance | Big chance
y | Big damage | Small damage
🟠 Test second | data export
🔴 Test first | payment, login
🟢 Test last | help page
🟡 Test third | search filter
@@ fig manual-estimate | parts | The three-point formula | manual-19
(Best | everything goes well: 2 days
+ 4 × Normal | the usual case: 4 days
+ Worst) | many problems: 12 days
÷ 6 | the answer: 5 days
@@ art manual-reporting | 📊
@@ fig manual-reporting | flow | A report in three lines | manual-14
📍 Where are we? | 42 of 50 tests done
⚠️ What is the risk? | UPI was not tested
🙋 What do I need? | a decision before 4 pm
@@ fig manual-reporting | bars | Defect leakage: 5 of 50 bugs reached the customer | manual-20 manual-15
Found by testing | 90 | 45 bugs | 3
Found by customers | 10 | 5 bugs = 10% | 2
@@ art manual-jira | 🗂️
@@ fig manual-jira | tree | How tickets belong together
- Epic: Checkout
  - Story: Pay with UPI
    - Task: Build the payment page
      - Sub-task: Write the API test
    - Bug: Amount is wrong
  - Story: Use a coupon
@@ art manual-data | 🧫
@@ fig manual-data | flow | A test is red. Check in this order
🌐 Environment | right address and version?
🧾 Data | did someone change it?
🧪 Test | is the test itself wrong?
🐛 Product | now report a bug
@@ art manual-checklists | ☑️
@@ fig manual-checklists | word | "How would you test ...?" Answer in seven groups | manual-12 manual-22
F | Functional | does it work?
L | Limits | 0, 1, max, max + 1
E | Errors | wrong input, no network
S | Security | rights, scripts
U | Usability | easy to understand?
P | Performance | fast enough?
C | Compatibility | phones and browsers
@@ art manual-pairwise | 🎲
@@ fig manual-pairwise | bars | The same risk, far fewer tests
All combinations | 100 | 54 tests
Pairwise | 17 | 9 tests
@@ fig manual-pairwise | grid | Every pair of values appears at least once
 | Browser | Payment | User
Test 1 | Chrome | UPI | New
Test 2 | Chrome | Card | Old
Test 3 | Safari | UPI | Old
Test 4 | Safari | Card | New
@@ art agile-team | 🧑‍🤝‍🧑
@@ fig agile-team | flow | Who does what | agile-3
💡 Product Owner | WHAT to build
🧭 Team Lead | HOW to build it
🧑‍💻 Developer | builds it
🔍 Tester | checks it
🚀 DevOps | brings it to production
@@ fig agile-team | flow | The life of a bug | agile-1
🆕 New | you report it
⚖️ Triaged | the team decides
🧑 Assigned | a developer takes it
🔧 Fixed | in the code, not yet on QA
🔁 Retest | you check the new version
✅ Closed | the fix works
< Still broken? Reopened, and back to the developer
@@ art agile-sprint | 🏃
@@ fig agile-sprint | cycle | One sprint, two weeks | agile-2 agile-6
center: 2 weeks
🗓️ Planning | choose the stories
☀️ Daily | 15 minutes, every day
🧹 Refinement | prepare the next stories
🎬 Review | show the result
🪞 Retro | improve one thing
@@ fig agile-sprint | flow | Two doors of a story | agile-5
🚪 Ready (DoR) | clear rules, questions answered
🔨 Work | build and test together
🏁 Done (DoD) | tested, reviewed, no open critical bug
@@ art agile-devops | ♾️
@@ fig agile-devops | cycle | The DevOps cycle never stops
center: DevOps
🧭 Plan | 
⌨️ Code | 
🏗️ Build | 
🧪 Test | 
📦 Release | 
🚀 Deploy | 
⚙️ Operate | 
📈 Monitor | 
@@ fig agile-devops | flow | The same build moves through four environments | agile-7
🧑‍💻 Dev | developers try it
🔍 QA | you test it
🎭 Staging | a copy of production
🌍 Production | real customers
@@ art agile-triage | 🚑
@@ fig agile-triage | versus | Three answers to a new bug | agile-8
🔥 Now | Payment, login, lost data; Goes into this sprint
🗓️ Later | Real, but there is another way; Goes into the backlog
🙅 No | Works as planned, or a duplicate; Close it with a reason
@@ art agile-incident | 🚨
@@ fig agile-incident | flow | First stop the fire, then look for the cause | agile-9 manual-11
🚨 Alarm | customers can't pay
↩️ Rollback | back to the old version
✅ Verify | does it work again?
📣 Tell | users and team
🔎 Root cause | ask "why?" five times
🧪 Test and fix | it must not come back
@@ art agile-estimation | 🤝
@@ fig agile-estimation | venn | The three amigos talk before the code | agile-11
A | Business | why we need it
B | Developer | how it can be built
C | Tester | what can go wrong
ABC | Clear story | 
@@ fig agile-estimation | matrix | The four testing quadrants
x | Helps the team build | Judges the product
y | Business view | Technical view
📗 Q2 Examples | story tests, prototypes
🧑‍🤝‍🧑 Q3 People | exploratory, UAT
🧱 Q1 Code | unit tests
⚡ Q4 Tools | performance, security
@@ art linux-files | 📁
@@ fig linux-files | tree | Everything starts at /
- / (the top)
  - home
    - ravi = ~ (your home)
      - projects
        - report.txt
  - var
    - log (log files)
  - etc (settings)
@@ art linux-logs | 📜
@@ fig linux-logs | stack | Log levels, the serious ones on top
FATAL | the program stops
ERROR | something failed
WARN | strange, but it continues
INFO | normal steps
DEBUG | details for developers
@@ fig linux-logs | flow | A pipe gives the result to the next command | linux-2 linux-7
📜 cat app.log | the whole file
🔍 grep ERROR | only the errors
🔤 sort | same lines together
🔢 uniq -c | count them
@@ art linux-system | 🖥️
@@ fig linux-system | flow | The server does not answer. Check in this order | linux-3 linux-5
📡 ping | is the machine there?
⚙️ ps | is the program running?
🚪 ss | is the port open?
🌐 curl | does it answer?
💾 df | is the disk full?
📜 log | what does it say?
@@ fig linux-system | grid | chmod 755 is just adding numbers | linux-6
 | Read 4 | Write 2 | Run 1 | Sum
Owner | +4 | +2 | +1 | 7
Group | +4 | -0 | +1 | 5
Others | +4 | -0 | +1 | 5
@@ art linux-text | ✂️
@@ fig linux-text | versus | Four tools, four jobs
✂️ cut | takes out one column
🧮 awk | column + condition + total
🔁 sed | find and replace
🧩 jq | reads JSON
@@ art linux-scripts | 🤖
@@ fig linux-scripts | parts | Read a script line
#!/bin/bash | which program runs it
url="$1" | first argument, saved
curl -f "$url" | do the work
|| exit 1 | if it failed, say so
@@ art linux-remote | 🔐 | servers | Your test server lives in a room like this. SSH is the door.
@@ fig linux-remote | versus | A pair of SSH keys
🔒 Public key | the lock; Give it to every server
🔑 Private key | the key; Never give it to anyone
@@ fig linux-remote | parts | A cron line: 2 at night, Monday to Friday
0 | minute
2 | hour
* | every day
* | every month
1-5 | Monday to Friday
@@ art git-basics | 💾
@@ fig git-basics | flow | Three places of your work | git-1
📁 Working folder | you change files
📥 Staging | git add: you choose
📚 History | git commit: saved for ever
☁️ GitHub | git push: the team sees it
@@ art git-branches | 🌿
@@ fig git-branches | git | Work on a branch, then bring it back | git-2
main | oo..o.o
fix-login | ..oo.^
@@ fig git-branches | parts | Inside a conflict
<<<<<<< HEAD | your branch starts here
limit = 10 | your version
======= | the border
limit = 12 | the other version
>>>>>>> main | the other branch ends
@@ art git-pr | 🔀
@@ fig git-pr | flow | From your laptop to main | git-5
🌿 Branch | one task
💾 Commit | small steps
☁️ Push | to GitHub
🔀 Pull request | what, why, how tested
👀 Review | a colleague reads it
✅ Merge | tests are green
@@ fig git-pr | versus | Fetch or pull? | git-7
📬 git fetch | Brings the news; Your files stay the same
📥 git pull | Fetch + merge; Your files change
@@ art git-history | 🕵️
@@ fig git-history | flow | Bisect: cut the search in half each time | git-6
📚 200 commits | where is the bug?
✂️ 100 | test the middle
✂️ 50 | test again
✂️ 25 | and again
🎯 1 commit | after only 8 steps
@@ fig git-history | git | Cherry-pick copies one commit | git-8
main | oo.o*o
release | ..o..*
@@ art git-rescue | 🛟
@@ fig git-rescue | versus | How do I undo this? | git-4
🔒 Not pushed yet | git reset; History changes; Only you are affected
📣 Already pushed | git revert; A new commit undoes the old one; Safe for the team
@@ fig git-rescue | grid | Three kinds of reset
 | Commit | Staging | Your files
--soft | -removed | +kept | +kept
--mixed | -removed | -removed | +kept
--hard | -removed | -removed | -removed
@@ art sql-select | 🗄️
@@ fig sql-select | flow | The database works in this order | sql-2
📦 FROM | take the table
🚦 WHERE | choose rows
🗂️ GROUP BY | make groups
🚦 HAVING | choose groups
👀 SELECT | choose columns
🔤 ORDER BY | sort
@@ art sql-join | 🔗
@@ fig sql-join | sets | The coloured part is your result | sql-4
INNER JOIN | ab | only matches
LEFT JOIN | a ab | all left rows
RIGHT JOIN | ab b | all right rows
FULL JOIN | a ab b | everything
LEFT JOIN + IS NULL | a | customers without orders
@@ art sql-group | 🧮
@@ fig sql-group | flow | GROUP BY puts rows into boxes
🧾 6 orders | one row each
🗂️ 3 boxes | one for each city
➕ SUM, COUNT | one number for each box
📋 3 rows | the report
@@ art sql-sub | 🪟
@@ fig sql-sub | grid | Two products have the same price | sql-7 sql-5
Price | ROW_NUMBER | RANK | DENSE_RANK
900 | 1 | 1 | 1
900 | 2 | 1 | 1
500 | 3 | 3 | +2 = second highest
@@ art sql-testing | 🏦
@@ fig sql-testing | word | ACID: four promises of a transaction | sql-8
A | Atomic | all or nothing
C | Consistent | the rules always hold
I | Isolated | two people don't mix
D | Durable | safe after a power cut
@@ fig sql-testing | flow | Test a change in the database | sql-1
📸 SELECT | look before
🖱️ Change | in the app
📸 SELECT | look after
✅ Compare | only this row changed?
@@ art api-http | 🍽️ | plates | You order at the table. The waiter carries it to the kitchen and brings the plate back.
@@ fig api-http | talk | The API is the waiter
who | 🧑 You, the browser | 🛎️ API | 🧑‍🍳 Kitchen, the server
1>2 | GET /products
2>3 | find the products
3>2 | here they are
2>1 | 200 OK + JSON
@@ fig api-http | versus | The first number tells you who is responsible | api-2
✅ 2xx | It worked; 200 OK; 201 Created
🙋 4xx | Your request is wrong; 401 Who are you?; 403 You may not
💥 5xx | The server failed; 500 Error; 503 Too busy
@@ fig api-http | grid | Five methods | api-3 api-5
Method | Does | Twice = same result?
GET | reads | +yes
POST | creates | -no
PUT | replaces all | +yes
PATCH | changes a part | depends
DELETE | removes | +yes
@@ art api-cases | 🎯
@@ fig api-cases | tree | Ideas for one API request | api-1 api-4 api-13
- POST /orders
  - Each field
    - missing, empty, wrong type
    - limits: 0, 1, 10, 11
  - The whole request
    - no token, other user's token
    - sent twice
  - The answer
    - status and body
    - no password inside
@@ art api-code | 🐍
@@ fig api-code | flow | Each API test has three steps | api-6
🧰 Arrange | token and data
📨 Act | requests.post(...)
🔍 Assert | status, body, saved?
@@ art api-auth | 🎫
@@ fig api-auth | parts | A JWT has three parts | api-10
header. | which method signs it
payload. | who you are, until when: everyone can read it
signature | proof that nobody changed it
@@ fig api-auth | talk | Log in once, then show the token
who | 📱 App | 🔐 Server
1>2 | email + password
2>1 | token
1>2 | GET /orders + token
2>1 | 200, your orders
1>2 | old token
2>1 | 401, log in again
@@ art api-postman | 📮
@@ fig api-postman | flow | Chaining: one answer feeds the next request | api-9
🔐 POST /login | the answer has a token
💾 Save | environment.set("token")
📨 GET /orders | uses {{token}}
✅ Test | status is 200
@@ art api-schema | 📜
@@ fig api-schema | versus | Three styles of API | api-11
🌐 REST | Many addresses; JSON; Status codes tell the result
📦 SOAP | XML envelope; Strict contract; Banks and old systems
🎯 GraphQL | One address; You choose the fields; Errors can come with 200
@@ fig api-schema | flow | A mock takes the place of the real service | api-12 api-8
📱 App | asks for a payment
🎭 Mock | always says "503"
👀 You | see the error screen
@@ art prog-python | 🐍
@@ fig prog-python | versus | Four boxes for data | prog-2 prog-10
📋 list | [3, 5, 3]; Keeps the order
🏷️ dict | {"qty": 2}; Find by name
🎱 set | {3, 5}; No duplicates
🔒 tuple | (3, 5); Can't change
@@ art prog-java | ☕
@@ fig prog-java | versus | Four OOP ideas in your own framework | prog-1
🔒 Encapsulation | private By loginButton; The test can't touch it
🧬 Inheritance | LoginTest extends BaseTest; Shared setup
🎭 Polymorphism | WebDriver d = new ChromeDriver(); Any browser fits
🧾 Abstraction | WebDriver interface; What, not how
@@ fig prog-java | versus | == or equals()? | prog-3
📦 == | Is it the same box?
🍎 equals() | Is the same thing in the box?
@@ art prog-js | 🟨
@@ fig prog-js | talk | A promise is a token for food that is still cooking | prog-5
who | ⌨️ Your code | 🍔 Counter
1>2 | order: fetch('/products')
2>1 | token: a Promise
1>2 | await: I wait here
2>1 | the food: real data
@@ fig prog-js | grid | Two or three equal signs? | prog-4
 | == | ===
'1' and 1 | -true (trap) | +false
1 and 1 | +true | +true
@@ art prog-pytest | 🧰
@@ fig prog-pytest | flow | A fixture is a sandwich around your test | prog-9
🍞 Set up | before yield
🧪 Test | uses what it gets
🍞 Clean up | after yield
@@ art prog-files | 🗃️
@@ fig prog-files | flow | Text becomes data, and data becomes text
📄 JSON file | text
📥 json.loads | text → Python
🐍 dict | work with it
📤 json.dumps | Python → text
@@ art prog-interview | 🧩
@@ fig prog-interview | flow | Five steps for each coding question
🔁 Repeat | the question
❓ Ask | about empty and big input
✏️ Example | on paper
⌨️ Write | and talk
🧪 Test | with your example
