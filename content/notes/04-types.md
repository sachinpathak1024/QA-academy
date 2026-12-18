@@ note types
# 🗂️ How to sort the testing types
- **By level**: unit → integration → system → acceptance.
- **By goal**: functional (what it does) and non-functional (how well it does it).
- **By knowledge**: black box, white box, grey box.
- **By way**: manual or automated, scripted or exploratory, static (without running) or dynamic.
- **Test pyramid**: many quick unit tests at the bottom, fewer API tests in the middle, few UI tests on top.
fig: types-map 0
yaad: Pyramid: neeche bahut saare chhote tests, upar thode UI tests.
# 📏 Test levels
1. **Unit testing**: one function or class alone. Written by developers. Very quick.
2. **Integration testing**: two or more parts together. Bugs live where parts meet.
3. **System testing**: the whole product against the requirements.
4. **Acceptance testing (UAT)**: users or the customer check if it helps their work.
- **End-to-end (E2E)**: one full journey of a real user, through all systems.
- **Stub**: a fake part that is **called**. **Driver**: a fake part that **calls**.
- **Top-down** integration uses stubs, **bottom-up** uses drivers.
- **Alpha** test: inside the company. **Beta** test: real users outside.
fig: types-system 0
fig: types-integration 1
yaad: Unit = ek tukda, Integration = jod, System = poora, UAT = customer bolega haan ya na.
# 🔁 After a change
- **Smoke testing**: wide and shallow. Does the new build work at all? Login, search, cart, payment.
- **Sanity testing**: narrow and deep. Does this one change or fix work?
- **Retesting**: run the failed test again. Is this bug gone?
- **Regression testing**: run old tests that passed before. Is the rest still fine? Best for automation.
fig: types-smoke 1
fig: types-retesting 0
> Smoke = can we start? Sanity = is this fix fine? Regression = is the rest fine?
yaad: Smoke = poori gaadi start hoti hai? Sanity = naya horn bajta hai? Regression = baaki sab theek?
# ⚡ Performance testing
- **Load testing**: the expected number of users. Is it quick enough?
- **Stress testing**: more and more users, until it breaks. Where is the limit, and does it recover?
- **Spike testing**: a sudden jump, as at the start of a sale.
- **Soak (endurance) testing**: normal load for many hours. Finds memory leaks.
- **Volume testing**: a lot of data, for example a table with ten million rows.
## Measure
- **Response time**: look at the slow ones (p95, p99), not only the average.
- **Throughput**: requests per second. **Error rate**: failed requests in percent.
- Tools: **JMeter**, **k6**, **Gatling**, **Locust**.
fig: types-performance 0
fig: types-performance 1
yaad: Load = jitne aane wale hain, Stress = jab tak toote, Spike = achanak bheed, Soak = ghanton tak.
# 🔒 Security, usability, accessibility
- **Security testing**: can someone see or change what they should not? Check login, rights, input, data.
- **Every tester can check**: another user's data by changing an ID, many wrong passwords, special characters in fields, data in the URL.
- **Usability testing**: is it easy? Watch real people do a task and count where they get stuck.
- **Accessibility testing**: can everyone use it, also with a screen reader, only a keyboard or weak eyes? Standard: **WCAG**.
- **Quick checks**: keyboard only, zoom to 200%, colour contrast, a text for each picture.
fig: types-security 0
fig: types-accessibility 0
yaad: Security = koi doosre ka data na dekhe. Accessibility = har koi use kar sake, sirf keyboard se bhi.
# 🌍 Other non-functional types
- **Compatibility**: browsers, devices, system versions, screen sizes.
- **Localization**: language, date, currency and number formats for one country.
- **Internationalization**: the product is built so that it can be localized easily.
- **Recovery**: does it come back after a crash or a lost connection? **RPO**: how much data may be lost. **RTO**: how quickly it must be back.
- **Installation**: install, update, uninstall, also with little space.
fig: types-localization 0
fig: types-recovery 0
yaad: RPO peeche dekhta hai (kitna data gaya), RTO aage (kitni der mein wapas).
# 👀 Black, white and grey box
- **Black box**: only the outside. Use the requirements. Techniques: equivalence, boundary, decision table.
- **White box**: use the code. **Statement coverage**: each line runs once. **Branch coverage**: each if is true once and false once.
- **Grey box**: some inside knowledge, for example the database or the API behind a screen.
- **Static testing**: without running the product: reviews, walkthroughs, inspections, code analysis.
- **Dynamic testing**: running the product.
fig: types-blackbox 0
fig: types-whitebox 0
yaad: Black = andar nahi dikhta, White = code khula, Grey = thoda dono. Static = bina chalaye.
# 🧭 Testing without a script
- **Exploratory testing**: learn, plan and test at the same time, with a goal and a time box. Write notes.
- **Charter**: "Explore [area] with [tool or data] to find [kind of risk]".
- **Ad hoc testing**: trying without a plan and without notes.
- **Monkey testing**: random input, often by a tool.
- **Data-driven testing**: one test runs once for each row of data.
fig: types-exploratory 1
fig: types-datadriven 0
yaad: Exploratory = maqsad ke saath ghoomna aur notes likhna. Ad hoc = bas try karna.
