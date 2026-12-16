@@ art types-map | 🧭
@@ fig types-map | pyramid | The test pyramid: many small tests, few big ones | types-5 selpy-16
E2E | few, slow, break easily
API | some, quick
Unit | very many, very fast
@@ fig types-map | versus | Four questions put every type in its place | types-1 types-10
🎯 What? | Functional: what it does; Non-functional: how well
📏 How big? | Unit; Integration; System; Acceptance
🕐 Why now? | Smoke; Sanity; Retest; Regression
📦 Do I see the code? | Black; White; Grey
@@ art types-unit | 🧱 | bricks | Check one brick before you build the wall.
@@ fig types-unit | flow | The same three steps in each unit test
🧰 Arrange | price 100, discount 10%
▶️ Act | call the function
🔍 Assert | result is 90
@@ art types-integration | 🚰 | tap | The tap is fine and the pipe is fine. But does water come out?
@@ fig types-integration | venn | The bugs live where two parts meet
A | Cart | works alone
B | Payment | works alone
AB | Bugs here | format, missing field, timeout
@@ fig types-integration | flow | Who is fake: the stub or the driver? | types-12
🎭 Driver | fake caller, above
🧩 Your part | is tested
🎭 Stub | fake helper, below
@@ art types-system | 🚗
@@ fig types-system | stack | Four levels, from the whole to one piece
Acceptance | is it what the customer needs?
System | the whole product
Integration | parts together
Unit | one function
@@ art types-e2e | 🛣️
@@ fig types-e2e | flow | One journey of a real user
🔍 Search | find a product
🛒 Cart | add it
🔐 Log in | as a customer
💳 Pay | test card
📦 Order | in the list and in the database
@@ art types-smoke | 💨
@@ fig types-smoke | flow | Ten minutes that save a day
📦 New build | right version?
🔐 Log in | opens?
🛒 Cart | works?
💳 Checkout | opens?
✅ Green | start testing
< Red? Stop, and give the build back
@@ fig types-smoke | versus | Wide, narrow, or everything? | manual-5
💨 Smoke | Wide and shallow; Can we start?; Each new build
🎯 Sanity | Narrow and deep; Is this change good?; After a small fix
🛡️ Regression | Wide and deep; Is the old part still good?; Before a release
@@ art types-sanity | 🛞 | tyre | New tyre? Check this wheel first, not the whole car.
@@ fig types-sanity | nest | How far do you look after a fix?
Regression | everything that could break
Sanity | the fix and its neighbours
Retest | only the failed step
@@ art types-regression | 🛡️
@@ fig types-regression | flow | Choose tests by the change | types-4
✏️ What changed? | the discount function
🔗 Who uses it? | cart, checkout, invoice
🔥 What is risky? | payment, login
🧪 Run these | and not all 900
@@ art types-retesting | 🩹 | bandage | The doctor looks at the same wound again.
@@ fig types-retesting | versus | Two different checks after a fix | manual-6
🩹 Retesting | The same failed test; Is this bug gone?; Always
🛡️ Regression | Other tests; Did the fix break something?; Good to automate
@@ art types-uat | 🏠 | keys | Before you buy the house, you walk through it.
@@ fig types-uat | flow | Who tries it first?
🧑‍💼 UAT | business people, test system
🏢 Alpha | people inside the company
🌍 Beta | some real users
🚀 Release | everyone
@@ art types-exploratory | 🧭
@@ fig types-exploratory | cycle | Learn, design and test at the same time | types-3
center: 60 minutes
🧠 Learn | what does it do?
💡 Idea | what could break?
🖱️ Try | do it now
📝 Note | write it down
@@ fig types-exploratory | parts | A charter in one sentence
Explore the cart | what
with two open tabs | how
to find wrong totals | what you hope to find
@@ art types-adhoc | 🎁
@@ fig types-adhoc | versus | Three kinds without a plan
🐒 Monkey | Random clicks everywhere
🦍 Gorilla | One function, again and again
👯 Pair | Two people, one screen
@@ art types-api-type | 🧑‍🍳 | kitchen | Don't only read the menu. Look into the kitchen.
@@ fig types-api-type | flow | The screen says no. Does the server say no too?
🖥️ Screen | refuses 11 pieces
📨 API | send 11 directly
🗄️ Server | must refuse too
@@ art types-database | 🧾
@@ fig types-database | versus | The screen says "Done". Look behind it
1️⃣ One row? | Not two, not zero
💰 Right total? | Same as on the screen
🔗 Connected? | Order has a customer
🔄 Right status? | Placed, then paid
@@ art types-performance | ⏱️
@@ fig types-performance | waves | Four shapes of traffic | types-9 types-2
Load | 1 4 6 6 6 6 4 1 | the crowd you expect
Stress | 1 2 4 5 7 8 10 10 | until it breaks
Spike | 1 1 1 10 10 1 1 1 | a sudden crowd
Soak | 1 5 5 5 5 5 5 5 | normal, but for hours
@@ fig types-performance | bars | Why the average lies
Average | 28 | 0.8 s looks fine | 3
p95 | 100 | 2.9 s: 5 of 100 people wait longer | 2
@@ art types-load | 👨‍👩‍👧‍👦 | crowd | Saturday evening. Is the shop still quick?
@@ fig types-load | parts | How many users at the same time? | types-14
1200 visits per hour | from the statistics
× 5 minutes | length of a visit
÷ 60 | minutes in an hour
= 100 users | at the same time
@@ art types-stress | 🌉 | bridge | How many trucks can the bridge carry?
@@ fig types-stress | flow | Three questions for each stress test | types-13
📍 Where? | at 800 users
💥 How? | slow with a message, or lost data?
🩹 And then? | is it fine again by itself?
@@ art types-security | 🔒
@@ fig types-security | versus | Four checks that each tester can do | types-7
🔢 Change the ID | /orders/41 → /orders/42; Other people's data?
✍️ Type <b>hi</b> | Is the text bold?; Then scripts can run too
🚪 Log out | Use the old token; Must be refused
🤫 Read the error | No password, no SQL
@@ fig types-security | flow | Two questions at the door
🪪 Authentication | who are you?
🛂 Authorization | what may you do?
@@ art types-usability | 🙂
@@ fig types-usability | flow | A small usability test
🧑‍🤝‍🧑 5 people | not from your team
🎯 Give a goal | "Buy a gift below ₹500"
🤐 Stay silent | don't help
📝 Watch | where do they stop?
@@ art types-accessibility | ♿
@@ fig types-accessibility | versus | One minute, four checks | types-6
⌨️ Keyboard | Only Tab and Enter; Can you buy something?
🖼️ Pictures | Alt text tells what it shows
🏷️ Fields | Each field has a label
🌗 Contrast | Text at least 4.5 : 1
@@ art types-compatibility | 🌐
@@ fig types-compatibility | tree | Test the engines, not all the names
- Browser engines
  - Blink
    - Chrome, Edge, Opera
  - Gecko
    - Firefox
  - WebKit
    - Safari, nearly all iPhone browsers
@@ art types-localization | 🌍
@@ fig types-localization | grid | The same value in three countries
 | India | USA | Germany
Number | 1,00,000 | 100,000 | 100.000
Date | 03/04 = 3 April | 03/04 = March 4 | 03.04. = 3 April
Money | ₹499 | $4.99 | 4,99 €
@@ art types-recovery | 🕯️ | candles | The light goes out and comes back. Is your work still there?
@@ fig types-recovery | time | RPO looks back, RTO looks forward
10:00 | 💾 Last backup | work is safe until here
10:40 | 💥 Crash | RPO: 40 minutes of data are lost
11:10 | ✅ Works again | RTO: 30 minutes without the system
@@ art types-installation | 📲
@@ fig types-installation | flow | The life of an app on a phone
📥 Install | on a clean phone
🔄 Update | old data must stay
✋ Interrupt | stop in the middle
🗑️ Uninstall | nothing stays behind
@@ art types-blackbox | 🏧 | atm | You use the ATM. You never see the machine inside.
@@ fig types-blackbox | versus | How much do you see? | types-11
⬛ Black box | Only input and output; Finds missing features
◻️ White box | The code; Finds untested lines
🌫️ Grey box | A little: logs, database; What good testers do
@@ art types-whitebox | 🔧 | engine | Open the bonnet and look at the engine.
@@ fig types-whitebox | tree | One "if" needs two tests
- if (total >= 500)
  - true: test with ₹500, delivery is free
  - false: test with ₹499, delivery costs ₹49
@@ art types-greybox | 🔦
@@ fig types-greybox | stack | Follow one order through all layers
Screen | "Thank you"
Network | POST /orders: 201
Log | no error
Database | one new row
@@ art types-static | 📐 | blueprint | Check the plan before you build the house.
@@ fig types-static | stack | Four reviews, the strictest on top
Inspection | roles, rules, records
Technical review | experts discuss
Walkthrough | the writer explains
Informal | a colleague has a look
@@ art types-datadriven | 🧁 | tray | One tray, many cakes. One test, many rows.
@@ fig types-datadriven | grid | One test runs once for each row
Row name | Quantity | Expected
just below | 0 | -refused
lowest | 1 | +allowed
highest | 10 | +allowed
just above | 11 | -refused
