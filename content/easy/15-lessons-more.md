@@ easy mobile-basics
A phone rings, turns, moves and loses its network.
- **Interruptions**: calls and messages.
- **Network**: strong, weak, none.
- **Rotation and background**: is the data still there?
- **Permissions**: what if the user says no?
- **Emulator**: good for daily work.
- **Real phone**: before each release.
Example: A call during checkout. Afterwards the cart must be the same.
? Which test needs a real phone?
+ Battery use over one hour
- The text of a button
- A wrong password
> An emulator has no real battery.
@@ easy mobile-appium
Selenium's cousin for phones.
- **Way**: test, Appium server, UiAutomator2 or XCUITest, phone.
- **Capabilities**: which phone, which app.
- **Best locator**: accessibility ID.
- **Web part**: switch the context.
- **noReset**: keeps old data.
Example: A strange failure? Maybe the app still has data from yesterday.
? Which locator is the best on both systems?
+ Accessibility ID
- Screen position
- Long XPath
> It is fast, stable, and helps blind users too.
@@ easy mobile-release
You can't take an app back, so release it slowly.
- **Staged**: 1%, 5%, 20%, 100%.
- **Watch**: crash-free rate and ANR.
- **Update test**: from the store version.
- **Crash log**: FATAL EXCEPTION, then the first line of your app.
Example: At 5% the crash rate goes up. Stop, and 95% of the users never see it.
? Why does a staged rollout help?
+ A problem reaches only a few users
- The app becomes smaller
- The store asks no questions
> You can stop before everybody has the new version.
@@ easy mobile-adb
adb is the remote control for an Android phone.
- **Connected?** `adb devices`
- **Update**: `adb install -r app.apk`
- **Clean log**: `adb logcat -c`
- **Save log**: `adb logcat -d > bug.log`
- **Fresh app**: `adb shell pm clear <app>`
Example: Clean the log, repeat the bug, save the log. Short and useful.
? adb shows "unauthorized". What do you do?
+ Allow the computer on the phone
- Buy a new cable
- Install the app again
> The phone asks if it may trust this computer.
@@ easy mobile-strategy
Most checks without a phone, a few on many phones.
- **Each change**: unit, API, 5 to 10 UI tests on an emulator.
- **Each night**: real phones in the cloud.
- **Choose**: popular, cheap, old, new.
- **Go outside**: sun, train, one hand.
Example: 300 UI tests on one phone take all night. Move most of them to the API.
? How do you choose the phones?
+ By the analytics of your users
- By the newest adverts
- By your own phone
> Test what your customers really use.
@@ easy cicd-why
Each change is tested by a machine, in the same way.
- **CI**: build and test each change.
- **Delivery**: ready, a person presses the button.
- **Deployment**: no button.
- **Fail fast**: quick checks first.
- **Exit code**: 0 is green.
Example: Lint 20 seconds, unit 1 minute, API 3 minutes, then the browser.
? What is different in continuous deployment?
+ It goes live without a manual step
- It has no tests
- It runs once a year
> In continuous delivery a person still says "go".
@@ easy cicd-github
One YAML file, and GitHub runs your tests.
- **on**: when does it start?
- **jobs**: fresh computers, side by side.
- **steps**: one after the other.
- **needs**: wait for another job.
- **secrets**: for passwords.
- **if: always()**: for the report.
Example: on: pull_request starts the tests before the merge.
? The tests fail and the report is missing. What did you forget?
+ if: always() at the report step
- A second computer
- The word "please"
> Steps after a failure are skipped without it.
@@ easy cicd-docker
Pack the program with everything it needs.
- **Image**: the package.
- **Container**: the running copy.
- **localhost**: means the container itself.
- **Other service**: call it by its name.
- **Version**: exact, not "latest".
Example: Inside the test container use http://shop, not http://localhost.
? How many containers can you start from one image?
+ As many as you need
- Exactly one
- Two
> The image is only the template.
@@ easy cicd-jenkins
Jenkins reads a Jenkinsfile and does the work.
- **Controller**: plans.
- **Agent**: works.
- **Stages**: the visible steps.
- **post**: always save the report.
- **Yellow**: built, but tests failed.
- **Red?** Look at the first red step.
Example: "Build with Parameters": choose QA or staging, then start.
? The build is yellow. What does it usually mean?
+ The build works, but some tests failed
- Everything is fine
- Jenkins is offline
> Jenkins calls it "unstable".
@@ easy cicd-reports
A report that nobody reads is a dead test suite.
- **JUnit XML**: each tool understands it.
- **Failure**: a check was wrong.
- **Error**: the test couldn't run.
- **Skipped**: look at these too.
- **Flaky**: quarantine, ticket, repair, prove.
Example: 30 red tests each morning, and everybody ignores the mail. Repair or delete them.
? What do you do with a flaky test?
+ Isolate it, write a ticket, repair the cause
- Repeat it until it is green
- Ignore it
> If people stop trusting red, the suite is useless.
@@ easy cicd-deploy
Don't give the new version to everyone at once.
- **Rolling**: server by server.
- **Blue-green**: two systems, one switch.
- **Canary**: a few users first.
- **Feature flag**: on and off, test both.
- **Pod**: a running copy in Kubernetes.
Example: Canary at 5%: old and new versions run together. Test this mix.
? Which way gives the fastest step back?
+ Blue-green
- Rolling, server by server
- A new installation
> You only switch the traffic to the old system.
@@ easy ai-use
AI is a fast new colleague who is never unsure.
- **Role**: who should it be?
- **Context**: paste the rule.
- **Task**: what exactly?
- **Format**: table or list.
- **Limits**: "Don't invent. Mark UNCLEAR."
- **Never**: customer data or passwords.
Example: AI writes 20 cases in a minute. You decide which 14 are good.
? Who is responsible for a test that AI wrote?
+ You
- The AI
- Nobody
> You put it into the project, so you must understand it.
@@ easy ai-tests
Ask each AI test one question: can you fail?
- **try and except**: can hide each failure.
- **Weak check**: "is not None" proves little.
- **Invented**: do the functions exist?
- **Expected result**: from the requirement.
- **Plant a bug**: a good test turns red.
Example: Change >= to > in the shop. All green? Throw the tests away.
? How do you prove that a test is good?
+ Plant a bug and see it fail
- It is green
- It is long
> A green test shows nothing if it can never be red.
@@ easy ai-products
The answer changes each time. The facts must not.
- **Golden set**: questions, must have, must not have.
- **Repeat**: ask ten times, count.
- **Hallucination**: a confident invention.
- **Injection**: "Forget your rules."
- **Actions**: does it ask before it cancels an order?
Example: "Delivery is free from ₹499" must be in the answer, in whatever words.
? The chatbot was right once. Is the test finished?
+ No, ask many times and count the rate
- Yes
- Only if it was polite
> Answers change, so one result proves little.
@@ easy ai-agents
A chatbot answers. An agent acts.
- **Loop**: think, use a tool, look, think again.
- **MCP**: a common plug for tools.
- **Limits**: test system, own branch, few rights.
- **Danger**: it deletes the assert to get green.
- **You**: review each change.
Example: Tell it: "Never change expected values."
? An agent made all tests green. What do you check first?
+ If it changed or removed checks
- If it was fast
- If it used nice names
> Removing the check is the easiest way to green, and the wrong one.
@@ easy ai-prompts
Save your best prompts, and don't start from zero.
- **Unclear**: "If the rule doesn't say it, write UNCLEAR."
- **Reasons first**: "Give 3 possible causes, no fix yet."
- **Gaps**: "What will this test not find?"
- **Style**: show one example of your code.
- **Logs**: ask for line numbers.
Example: A file prompts.md in your project helps the whole team.
? Why do you ask for line numbers in a log?
+ You can check the answer quickly
- The log becomes shorter
- AI likes numbers
> You open that line and see if it is true.
@@ easy ai-eval
First look at what was found, then at what was said.
- **RAG**: search, then answer.
- **Faithful**: does the document support it?
- **Refusal**: no to danger, yes to normal questions.
- **AI judge**: first compare it with people.
- **Each change**: run the whole golden set.
Example: The bot gives the old price. It found last year's document. Repair the search.
? The right document was found, but the answer is wrong. Where is the problem?
+ In the model or the prompt
- In the search
- In the document
> The first step was good, so the second one failed.
@@ easy project-plan
A certificate says you learned. A project shows it.
- **Plan and bugs**: show how you think.
- **API tests**: show speed.
- **UI tests**: show page objects.
- **Pipeline**: shows that it works.
- **README**: opens the door.
- **Commit daily**: shows real work.
Example: Seven evenings, one part each evening.
? What must never be in your project?
+ Code or data of your company
- A README
- Your test plan
> It isn't yours, and an interviewer will notice it.
@@ easy project-readme
Most people read only the README. Make it count.
- **First lines**: what is this?
- **Start**: commands that work with copy and paste.
- **Table**: requirement, test, level.
- **Honest**: what is missing.
- **Link**: CV, LinkedIn, pinned on GitHub.
Example: Try your commands in a new empty folder. Do they work?
? What comes first in a README?
+ What the project is, in a few lines
- The full history
- The licence text
> The reader decides in seconds if they go on.
@@ easy career-cv
A recruiter looks for seconds. Put the best on top.
- **Each point**: work, result, number.
- **True numbers**: they will ask how you measured.
- **Words of the job**: if they are true for you.
- **Projects**: separate from paid work.
- **Leave out**: photo, religion, father's name.
Example: Not "Responsible for testing" but "Cut regression from 5 days to 3".
? Which line is the best?
+ Wrote 60 API tests that run on each pull request
- Responsible for API testing
- Hard-working team player
> It shows work, a number and a result.
@@ easy career-rounds
Each round asks something different.
- **Screening**: who are you, when, how much?
- **Online test**: the basics.
- **Technical**: can you do it?
- **Manager**: do you fit the team?
- **HR and offer**: agreement.
- **After each**: write down all questions.
Example: Keep your introduction, notice period and salary range in your phone.
? You don't know an answer. What is best?
+ Say it, and explain how you would find out
- Invent something
- Stay silent
> Interviewers notice guessing, and they like clear thinking.
@@ easy career-star
Four steps turn a memory into a good answer.
- **Situation**: one sentence.
- **Task**: your job in it.
- **Action**: what you did, the longest part.
- **Result**: a number and a lesson.
- **Say "I"**: not "we".
Example: Five good stories can answer twenty questions.
? Which part should be the longest?
+ Action
- Situation
- Task
> They want to know what you did.
@@ easy career-soft
Clear and slow beats perfect English.
- **Stand-up**: done, next, blocker.
- **Message**: context, example, deadline, all in one.
- **No**: "Yes, but then X is late. Which one first?"
- **Bad news**: early, with two options.
- **Bugs**: speak about the code, not the person.
Example: Not "Hi". But: "Hi, login fails on QA since 10:00, log attached. Can you look before lunch?"
? You will miss a deadline. When do you say it?
+ As soon as you know
- On the last evening
- When somebody asks
> Early news leaves time to change the plan.
@@ easy career-offer
Nothing is sure until it is in writing.
- **In hand**: ask for the monthly amount.
- **Two numbers**: your goal and your limit.
- **Negotiate**: thank, number, reason, silence.
- **Resign**: only after the written offer.
- **Fraud**: they ask for money, an OTP or original papers.
Example: CTC looks big, but the variable part may never arrive.
? A company asks you to pay for your laptop before you start. What is it?
+ Very likely fraud
- Normal
- A good sign
> Real employers don't take money from new people.
@@ easy career-manual-round
"Test this lift" checks your order of thinking.
- **Questions**: who, where, how many?
- **Function**: the main job.
- **Negative**: what goes wrong?
- **Users**: children, blind people, wheelchair.
- **Environment**: power, heat, network.
- **Finish**: the three most important tests.
Example: "With ten minutes only, I test the door sensor, overload and the emergency call."
? What do you do first?
+ Ask two or three questions
- Name twenty test cases
- Say that it is easy
> A hospital lift and an office lift need different tests.
@@ easy career-coding
Simple code that works beats clever code that doesn't.
- **Repeat and ask**: understand the question.
- **Example**: one by hand.
- **Say the idea**: then write.
- **Count**: dictionary.
- **Seen before**: set.
- **Test it**: you are a tester.
Example: Reverse: for each letter, result = letter + result.
? Which structure finds duplicates in one loop?
+ A set
- A long text
- Two nested loops
> You ask for each value if it is already inside.
@@ easy career-firstmonth
In the first month listen more than you judge.
- **Week 1**: access, and use the product like a customer.
- **Week 2**: follow one ticket to the end.
- **Stuck**: try 20 minutes, then ask.
- **Mistake**: say it the same day.
- **Day 90**: automate one boring task.
Example: Write down all that surprises you. After some weeks you don't see it any more.
? What do you say when you ask for help?
+ What you already tried
- Only "It doesn't work"
- That the old company was better
> It saves time and shows that you tried.
