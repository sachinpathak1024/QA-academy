@@ say manual-1
30: Severity is how much a bug damages the product. Priority is how soon we must fix it. The tester suggests the severity, and the product owner decides the priority. They can be different. If the company name is wrong on the home page, nothing is broken, so the severity is low. But every visitor sees it, so the priority is high.
- The opposite case | Now the other way round. A crash is always serious. But if it happens in an old report that two people open once a year, it can wait. So the severity is high, and the priority is low.
- Who decides | I judge the severity from facts: what stops working, for how many users, and is there another way? Priority also needs business knowledge, for example a sale that starts tomorrow. So I give my view, but I do not decide alone.
- In my work | In the ticket I write one sentence about the effect, such as "buyers with an expired card can not pay". That sentence helps the product owner more than a label.
- When we disagree | If somebody sees it differently, we talk about it in triage. I bring facts and the number of affected users. When the decision is made, I accept it and write it down.
? Give me an example where both are high. => Payment fails for everyone. The damage is large, and each minute costs money.
? What if the developer lowers your severity? => I ask for the reason. If they have new facts, I agree. If not, I show the effect on the user again in triage.
! You say that both words mean "how important". => Say "damage" for severity and "hurry" for priority.
! You give two definitions and no example. => Always add the wrong company name on the home page.
@@ say manual-3
30: Boundary value analysis means that I test the values at the edges of a range, because most mistakes are made there. A developer writes "greater than" where "greater or equal" is needed. If a field accepts 1 to 10, I test 0, 1, 10 and 11. The values in the middle behave the same, so one of them is enough.
- Why the edges | The code decides at the edge. Inside the range, 4 and 5 take the same way through the program. At 10 and 11 the program must choose, and there a wrong sign shows up.
- Together with groups | I use it together with equivalence classes. First I make groups: too small, valid, too large. I take one value from each group. Then I add the edges. This gives few tests that find a lot.
- A real example | In a shop, delivery is free from 499 rupees. I test 498, 499 and 500. If the code says "greater than 499", only the test with exactly 499 finds the bug.
- Hidden edges | Edges are not only numbers. I also look at the length of a text, the last day of a month, an empty list, and the largest file for an upload.
? Two values or three values at each edge? => Two values: the edge and its neighbour outside. Three values also add the neighbour inside. I take three when the risk is high.
? What are the edges of a password with 8 to 20 characters? => 7, 8, 20 and 21 characters. I also try an empty field.
! You test only 1 and 10. => The values just outside, 0 and 11, belong to it too.
! You explain only the theory. => Name a range at once, and say the four numbers.
@@ say manual-4
30: A good bug report helps a developer to see the problem without asking me. I write a clear title, the exact steps, the test data, the expected result and the actual result. I add the environment with version and browser, the severity, and a proof such as a screenshot, a video or a log. One report has only one bug.
- The title | The title says what, where and when. "Login broken" is weak. "Login: error 500 when the email has a capital letter" is strong. A lead can decide from the title alone.
- The steps | Before I write, I repeat the bug and make the steps shorter. I remove each step that is not needed. Three exact steps are better than ten, and they often show the cause.
- The proof | I look at the network tab. If the server sends an error, I add the request, the answer and the time. Then the developer finds the line in the log quickly.
- The check at the end | I search first if the bug is already there. And I stay neutral. I describe what the product does, and I never write about the person who built it.
? What is the most important part? => The steps. If nobody can repeat the bug, nobody can fix it.
? Do you write the cause too? => Only if I know it. If it is a guess, I write "perhaps", so that nobody loses time.
! You say "I write all details". => Name the fields one after the other: title, steps, expected, actual, proof.
! You put three problems into one ticket. => One ticket, one bug. Then each can be fixed and closed alone.
@@ say manual-5
30: A smoke test is wide and quick: does the new build work at all, so that we can start testing? A sanity test is narrow: does this one change work after a small fix? Regression testing checks that the old functions still work after a change. Smoke comes first, and regression is the largest of the three.
- Smoke | Think of a new car. Does it start, can I steer, do the brakes work? For a shop this means login, search, cart and payment. If one of them fails, I send the build back and save a day.
- Sanity | Now only the horn was repaired. I press the horn and look at the parts around it. I do not drive the whole test route again. It needs only a few minutes.
- Regression | A change in one place can break another place. So I repeat old tests that passed before. Because I repeat them often, they are the best candidates for automation.
- How we use them | Smoke runs automatically after each deployment. Sanity is done by hand after a small fix. The full regression runs each night and before a release.
? And what is retesting? => Retesting repeats the failed test after the fix. It asks: is this bug gone?
? What do you do when the smoke test fails? => I stop, tell the team with proof, and ask for a new build. More testing on a broken build is lost time.
! You mix up smoke and sanity. => Smoke is wide and shallow. Sanity is narrow and deep.
! You say that regression means testing everything. => Say that you choose the tests by risk and by the change.
@@ say manual-7
30: First I check myself. I repeat my steps and look if the version, the browser and the test data are the same as on their machine. Then I add a video and the log to the ticket. If it is still unclear, I ask for five minutes together at one screen. My aim is to find the difference, not to win.
- Find the difference | Most of the time something is different: a newer build, other data, another user role, or an old cache. I compare the two sides point by point. This is quicker than ten comments in the ticket.
- Show it | I send a short video and the request with its time from the network tab. If the developer sees the error on the QA system, we do not need to discuss any more.
- If it is about the rule | Sometimes we both see the same thing, but we understand the requirement differently. Then it is not our decision. I ask the product owner and write the answer in the ticket.
- What I learn | If my steps were not good enough, I improve them. And if the environments differ often, I bring it up in the retrospective, because it costs all of us time.
? The developer closes it again. What now? => I reopen it once, with new proof. If that does not help, I take it to triage, with facts and without blame.
? What if you can not repeat it either? => I say so, write down what I tried, look in the logs for that time, and keep watching for it.
! You say "I go to the manager". => First talk to the person. The manager is the last step.
! You say that the developer is wrong. => Say "we compare the two environments".
@@ say manual-8
30: I test by risk. First I ask: what would hurt the users and the business most, and what did we change? I test that first: payment, login and the new parts. Then I tell the team clearly what I will not test and what can happen. The product owner can then decide with open eyes.
- Make a list | I write down the functions and give each one two marks: how likely is a bug, and how bad would it be? Changed code and code with many old bugs get a high mark. I start at the top.
- Save time | I run the automatic tests for the old functions, and I use my own time for exploring the new ones. I also ask if a developer can help with simple checks.
- Say it early | I do not wait until the last evening. As soon as I see the problem, I offer choices: more time, fewer functions, or a release with a known risk.
- Write it down | In the report I name what was tested, what was not tested, and the open risks. After the release I watch the parts that were not tested.
? The manager says: test everything anyway. => I show the list with times. Then I ask which part should come first. With numbers, the talk becomes easy.
? How do you know what is risky? => From changed code, old bugs, the most used functions, and questions to developers and support.
! You say "I work overtime". => Overtime is not a plan. Say how you choose.
! You leave tests out and tell nobody. => Always name what you did not test.
@@ say manual-9
30: No document does not mean no information. I ask the product owner and the developers, look at the old version, at similar products and at support tickets. From this I write short rules and let somebody confirm them. Then I explore the product with a goal and write down what I find. In this way the requirements grow while I test.
- Ask well | I do not ask "what should it do?". I ask with examples: "The cart has 499 rupees. Is delivery free or not?" People answer such questions quickly, and the hidden rules come out.
- Use what is there | Design pictures, API documents, the database and the old version tell me a lot. Common sense helps too: money must be right, data must not get lost, and errors must be clear.
- Explore with a goal | I take one hour for one area, for example "the coupon with strange values". I note what I tried, what surprised me, and which questions are open.
- Make it last | I put the confirmed rules into the ticket, so that the next person has them. And I propose that each new story gets three acceptance criteria before we build it.
? How do you know that something is a bug? => I compare it with the old version, similar products, the purpose and the law. If it is still unclear, I ask, and I do not guess.
? Is that not the job of the business analyst? => Yes, if there is one. But open questions stop my testing, so I help to close them.
! You say "then I can not test". => Show that you can find information yourself.
! You test with your own guesses. => Let the product owner confirm each rule.
@@ say manual-11
30: First the users, then the reasons. I repeat the bug, find out who is affected, and help the team to choose between going back and a quick fix. I test the fix and the parts around it. Then we ask why our tests missed it, and I add a test, so that the same bug can not come back.
- The first hour | I stay calm and give facts: since when, which users, which function, is there another way for them? One person informs support and the managers, so that everybody hears the same.
- Back or fix | If the new release caused the problem, I prefer to go back to the old version. It is quick, and we know it. A quick fix under pressure can bring the next bug.
- The reason | I look honestly at my part. Was the case missing, was the data different, or did we leave it out because of time? I say it openly. Hiding a gap costs trust.
- The change | One real change is worth more than ten promises. For example: a new automatic test, an alarm for failed payments, or a question that we now ask in each refinement.
? Whose mistake was it? => The team built, reviewed, tested and released it. I look for the gap in our process, and I name my own part.
? How do you avoid such bugs completely? => Nobody can. We make them less likely with good tests, and less painful with small releases and good alarms.
! You say that the developer wrote the bug. => Say "our tests did not cover this case".
! You talk only about the fix. => The interviewer waits for what you changed afterwards.
@@ say manual-12
30: First I ask about the rules: email or phone, how many tries, is there a "remember me"? Then I make groups. Function: right and wrong data, empty fields. Limits: length and special characters. Security: lock after many tries, and no hint which field was wrong. Then usability, devices, and what happens after logout.
- Function | Right email and right password: I land on the right page. Wrong password, unknown email, empty fields, spaces around the email, capital letters. I also check the link for a forgotten password from start to end.
- Security | The password is hidden and never in the address. After five wrong tries there is a pause. The message is "email or password is wrong", so that nobody learns which emails exist. I try a quote sign in the field, too.
- Session | After logout, the back button must not show my data. After a password change, old sessions should end. I also open two browsers with the same user.
- For people | I log in only with the keyboard, let a password manager fill the fields, and try it on a small phone with a slow network. An error must say what to do next.
? Which one would you automate first? => The good login and one wrong login. They are in the smoke test, because without login nothing else works.
? What do you test with an OTP login? => Wrong, old and used codes, a new code after a pause, many requests, and that a code works for one user only.
! You list twenty cases without any order. => Say your groups first, then two examples for each.
! You start without a question. => One question about the rules shows how you work.
@@ say manual-14
30: I compare the result with the exit criteria that we agreed at the start. Are the important tests done, are there open critical bugs, is the regression green? Then I say what we do not know. I give a recommendation with the risks, but the product owner decides. Ready does not mean free of bugs. It means that the risk is known and accepted.
- The facts | I bring one page: tested and not tested, open bugs with their effect, and the result of the automatic tests. I do not bring two hundred lines, because nobody reads them before a decision.
- The risks | I translate bugs into effects. Not "three high bugs are open", but "buyers with an expired card see a white page". With such a sentence, everybody can judge it.
- The options | Often there is something between yes and no. We can switch one function off, release to a few users first, or wait two hours for the last payment tests.
- After it | I plan a smoke test on production and watch the errors. I also ask if the way back was tested. Without a way back, I am much more careful.
? The manager releases against your advice. What do you do? => I write down the risk and the decision in a friendly way, and then I help to make the release safe.
? How many open bugs are okay? => There is no magic number. One payment bug is worse than twenty small colour mistakes.
! You say "when all bugs are fixed". => No product is free of bugs. Speak about known risk.
! You say "I give the final yes". => You give a recommendation. The owner decides.
@@ say manual-21
30: I do not close it at once. I write down everything from that moment: time, user, version, browser, data and what I did before. Then I change one thing at a time: other browser, other user, slow network, quick clicks. I look in the logs for the same time. If it still does not come back, I report it with all the facts and watch it.
- The usual reasons | Such bugs often depend on time or on state: two clicks in a short time, an old session, a nearly empty battery, two users on one record, or data that only one customer has.
- The logs | The time is my best friend. With it, a developer can find the error in the server log, even if nobody sees it on the screen any more. So I always note the exact time.
- Help for next time | I ask for better logging at this place. I also record my screen when I explore risky parts. Then the next time gives us a proof.
- How to report | I write "seen twice in about twenty tries". That is honest and useful. The team can then decide if it waits or not, and the severity depends on the damage.
? A customer has it, but you do not. What do you ask? => Version, device, time, user, and a short video. Then I try it with a copy of their data, if the rules for privacy allow it.
? When do you close such a ticket? => When we agreed on a time, nobody saw it again, and the logs show nothing. I write that in the ticket.
! You say "then it is no bug". => Once seen is a fact. Say how you search.
! You try the same steps fifty times. => Change one thing at a time.
@@ say agile-1
30: I find a bug and report it as New. In triage the team checks it and decides the priority. A developer takes it and fixes it. Then it comes back to me as Ready for test. I retest it on the new build. If it works, I close it. If not, I reopen it with new proof. Some bugs are rejected, duplicates or deferred.
- Before New | Before I write a ticket, I repeat the bug and search for a duplicate. This saves work for all. A good ticket goes through the cycle much quicker than a bad one.
- Triage | Product owner, lead, developer and tester look at new bugs together. I explain the effect in one sentence. The result is a priority, or a clear reason why we do not fix it.
- Retest | I check the build number first. Then I repeat the old steps and look at the parts around the fix. I write the build into the ticket, so that others can follow it.
- After Closed | For an important bug I add an automatic test. And if the same kind of bug comes again and again, I bring it to the retrospective, because then the process needs a fix.
? What is the difference between rejected and deferred? => Rejected means that it is not a bug. Deferred means that it is a real bug, but we fix it later.
? Who closes a bug? => The tester who checked the fix, because the person who repaired it should not be the only one who checks it.
! You say only the names of the states. => Say who does what in each state.
! You forget the way back. => Mention reopened, rejected and deferred.
@@ say agile-2
30: Three short things, and always with the sprint goal in mind. For example: "Yesterday I tested the coupon story and found two bugs. Today I retest them and start with the payment story. I am blocked, because the test card does not work. Ravi, can you help me after the meeting?" That takes thirty seconds.
- What helps others | I say the things that change the plan of somebody else. "The login story is nearly done" helps. "I wrote emails and was in a meeting" does not help anybody.
- Blockers | I say a blocker at once, with a name and a wish. "Testing is blocked" is too vague. "I need the new build on QA before noon" is something that the team can solve.
- Details later | If two people start a long talk about one bug, I propose to continue after the meeting with only these two. The other people can go back to work.
- Honest progress | If I am late, I say it on the first day, not on the last. Then the team can help, or make the story smaller. Nobody likes a surprise on day ten.
? What if you have nothing new? => Then I say it in one sentence, and offer help for a story that is stuck.
? Is the stand-up for the manager? => No. It is for the team, to plan the next day. A manager can listen.
! You tell the whole day, hour by hour. => Only: done, next, blocked.
! You mention a blocker at the end of the sprint. => Say it on the same day.
@@ say agile-3
30: The tester helps the team to build the right thing well, from the first day. In refinement I ask about rules and special cases. During the sprint I test small pieces early, explore, and automate important checks. I also make quality visible for everybody. I am not the police at the end of the line. Quality belongs to the whole team.
- Before the code | My best tool is a question. "What happens when the coupon has expired?" costs one minute in refinement. The same question after the release costs days. So I test the idea first.
- During the sprint | I sit close to the developers. They show me a story before it is finished, and I tell them my test ideas before they build. Then some bugs are never written.
- Automation | I automate what we repeat: smoke tests, and the API tests for important rules. This gives me time for exploring, where a person is better than a script.
- For the team | I tell the team what we know and what we do not know. A short sentence about risk is more useful than a long table with numbers.
? Can developers test too? => Yes, and they should. They write unit tests and help with checks. I bring another view and ask other questions.
? What do you do on the first day of a sprint? => I write test ideas for the stories, prepare data, and clear the open questions.
! You say "I test when development is finished". => That is the old way. Start with the story.
! You say "I am responsible for quality". => The whole team is. You help to make it visible.
@@ say agile-6
30: Today I test by risk: the acceptance criteria first, then the dangerous parts. I tell the team openly what is not tested. A story that is not tested is not done, so it may move to the next sprint. Then I bring it to the retrospective, because if it happens each sprint, the cause is our way of working.
- On that day | I ask the developers for help. They can prepare data, or check a simple part of a story that they did not build. Together we finish the two most important stories, not five halves.
- The honest board | I do not move a ticket to Done because the sprint ends. If we hide open work, the next plan will be wrong too. The product owner should see the real state.
- The cause | Often the stories are too large, and all start on the first day. I propose smaller stories, and a limit: we finish two stories before we start a third one.
- Earlier testing | I also start earlier. I test the API before the screen is ready, or look at the work on the developer's computer. Then the last day has only small things left.
? The product owner wants to release it without tests. => I explain the risk in one sentence and offer a smaller release. If they still decide for it, we write it down and watch it closely.
? Would you work on the weekend? => Once, in a real emergency, yes. As a normal way of working, no, because tired people miss bugs.
! You blame the developers. => Speak about story size and the plan.
! You solve only this one sprint. => Say what you change for the next one.
@@ say types-2
30: A load test uses the number of users that we expect, and asks: is it quick enough? A stress test goes above that number, until something breaks. It asks: where is the limit, and does the system come back by itself? For a bus it means: can it carry fifty people on a normal day, and what happens with one hundred?
- Load | First I need numbers: how many users at the same time, what do they do, and which time is okay? For example: 200 buyers, and the search answers in under one second for nearly all of them.
- Stress | Then I raise the number step by step. I look at what breaks first: the database, the memory, or a service from outside. A good system becomes slow and says "please wait". A bad one loses orders.
- The neighbours | There are two more. A spike test is a sudden jump, as at the start of a sale. A soak test is normal load for many hours, and it finds memory that is never given back.
- The result | I do not look at the average only. If the average is one second, some users may still wait ten. So I look at the slowest five of one hundred requests, and at the errors.
? Which tool do you use? => k6 or JMeter are common. The tool is the small part. Good numbers and real user journeys are the hard part.
? Can you test it on the QA system? => Only to compare two versions. For the real limit, I need a system that is like production.
! You say "both use many users". => Load is the expected number, stress is above it.
! You name a tool and no target. => Always name users, time and limit.
@@ say types-4
30: I choose by risk, not by habit. Always in: the important journeys, such as login, search and payment. Then the parts that we changed, and the parts that depend on them. Then places with many old bugs. I remove tests that never find anything or that check the same thing twice. The suite must stay quick, or nobody runs it.
- Three sizes | I keep three sets. A smoke set of ten minutes for each build. A medium set for each pull request. And the full set at night and before a release.
- The change | I ask the developer: what did you touch, and who uses it? A change in the discount touches the cart, the invoice and the refund. Those tests come in, even if their code did not change.
- Old bugs | Bugs live in families. Where we found five, there is often a sixth. So each important bug gets a test, and this test stays in the suite.
- Clean up | Each few months I look at the list. Is the function still there? Did this test ever fail for a real reason? Deleting tests feels wrong, but a smaller suite that people trust is better.
? Do you automate all of it? => The stable and often repeated tests, yes. Things that change each week or need a human eye, I check by hand.
? What do you run if you have only one hour? => Smoke, the changed parts, then payment. And I say what I did not run.
! You say "I run all old test cases". => That works for three months, then it is too slow. Say how you choose.
! You never remove a test. => Say that you clean up.
@@ say types-5
30: The test pyramid is a picture for the right mix. At the bottom there are many unit tests, because they are quick and cheap. In the middle, fewer API and integration tests. At the top, only a few tests through the screen, because they are slow and break easily. So we check each rule at the lowest level that can find the bug.
- Why it helps | If a unit test fails, I know the exact function. If a UI test fails, it can be the screen, the server, the data or the network. Small tests save time when they pass, and even more when they fail.
- An example | A discount has twenty rules. I check the twenty rules with unit or API tests in seconds. On the screen, I check only one: does the buyer see the right price?
- The ice cream cone | Many teams have it upside down: hundreds of UI tests and nearly no unit tests. Then the run takes hours, and people stop looking at red results.
- It is a guide | It is not a law. A small web page with little logic may need more tests in the browser. I ask: where can this bug be found quickly and surely?
? Who writes the unit tests? => The developers. I help with test ideas, for example the edges.
? Your team has only UI tests. What do you do? => I start with new rules at the API level, and move one slow UI test down each week.
! You draw the picture and stop. => Say why: quick, cheap, exact.
! You give exact percent numbers. => There is no fixed number. Speak about the idea.
@@ say git-1
30: Each day starts with a pull, so that I have the newest version. For each task I make my own branch. I save small steps with clear messages, push the branch and open a pull request. The pipeline runs the tests, a colleague reviews it, and then we merge it. Nobody works directly on main.
- The commands | Most days I need only a few: status, switch, add, commit, pull and push. I look at the status and the difference before each commit, so that no password and no test file goes in by mistake.
- Good commits | One commit has one idea. The message says why: "Wait for the cart before checkout, the test was unstable". In half a year this sentence helps me more than the code.
- The pull request | I keep it small. I write what changed and how to check it. A small one is reviewed on the same day. A large one waits for a week, and then it has conflicts.
- As a tester | Git also helps me to test. I see what changed since the last build, so I know where to look. And with bisect I can find the commit that brought a bug.
? You committed to the wrong branch. What now? => If it is not pushed, I take the commit to the right branch with cherry-pick, and remove it from the wrong one.
? Merge or rebase? => I follow the rule of the team. I never rebase a branch that other people use.
! You list commands without a story. => Tell one normal day.
! You say that you push to main. => Say branch, pull request, review.
@@ say git-2
30: A merge conflict happens when two branches changed the same lines, and Git can not know which version is right. Git marks the place in the file. I read both versions, ask the colleague if I am not sure, keep the right result, remove the marks and run the tests. Then I commit. It is normal, and not a disaster.
- What I see | Between the marks there are two blocks: my version and the other one. Often the answer is not one of them, but both together. For example, each of us added a new locator to the same file.
- The safe way | I never delete the work of another person to get finished. One short message, "you changed the timeout, do you still need it?", is quicker than a bug.
- After it | Green tests are part of the solution. Git only looks at lines. It does not know if the program still makes sense. So I run the tests that use this file.
- Fewer conflicts | Small branches that live one or two days have nearly no conflicts. I also pull main often, and we do not rewrite a whole file only for its format.
? Can you stop in the middle? => Yes. With "git merge --abort" I am back at the start, and can look at it again in peace.
? Can there be a problem without a conflict? => Yes. One renames a function, another one uses the old name in a new file. Git is happy, but the program is broken. The tests find it.
! You say "I take my version". => Read both, and ask.
! You forget the tests. => Say that you run them after the merge.
@@ say sql-1
30: The screen shows only a part of the truth. With SQL I check if the data are really saved, and saved correctly. I also use it to find test data, to prepare a special case, and to find out where a wrong number comes from. Mostly I read with SELECT, WHERE and JOIN. I change data only in the test system.
- Check the save | I place an order on the screen, and then I look into the table. Is the amount right, is the state "paid", is there exactly one row? I once learned to look for doubles after a double click.
- Find test data | I need a user with two orders and one refund. Searching on the screen takes half an hour. One query takes ten seconds, and it finds the strange old data too.
- Find the cause | The report shows a wrong total. I calculate it with my own query. If my number is right, the report is wrong. If both are wrong, the data are the problem. This cuts the search in half.
- Care | I am careful. First I write the SELECT, look at the rows, and only then I change it into an UPDATE, and never on production. Personal data of customers stay where they are.
? Which commands do you use most? => SELECT with WHERE, JOIN, GROUP BY and COUNT. These four answer most questions of a tester.
? Do you test through the database only? => No. The user works with the product. The database is a second look that shows more.
! You say "to write queries". => Say for what: check, prepare, search.
! You say that you change production data. => Say that you only read, and only with permission.
@@ say sql-4
30: A join puts two tables together with a common column. An INNER JOIN shows only rows that have a partner in both tables. A LEFT JOIN shows all rows from the left table, and NULL where there is no partner. RIGHT JOIN is the mirror, and FULL JOIN shows everything from both. I use INNER and LEFT nearly always.
- An example | We have users and orders. INNER JOIN gives me only the users who ordered something. LEFT JOIN gives me all users, and for a user without an order the order columns are NULL.
- For testing | LEFT JOIN is my favourite for finding mistakes. I join orders with users and ask where the user is NULL. Each row in the result is an order without an owner, and that is a bug.
- The trap | If I put a condition for the right table into WHERE, the rows with NULL disappear, and my LEFT JOIN works like an INNER JOIN. So this condition belongs into the ON part.
- Too many rows | If a user has three orders, the user is there three times. When I then add up something from the user table, the sum is wrong. I check the number of rows before I trust a total.
? What is a self join? => A table is joined with itself, for example to show each employee with the name of their manager.
? What is a cross join? => Each row with each row. Three sizes and four colours give twelve rows. This is good for test data.
! You draw circles only. => Say it with users and orders.
! You forget NULL. => It is the main point of the LEFT JOIN.
@@ say sql-10
30: I follow the number backwards. First I take one small example, such as one day or one customer, and calculate it by hand. Then I write my own query and compare. Now I know if the data are wrong or the report. Usual reasons are doubled rows from a join, a wrong time zone, missing returns, or NULL values.
- Make it small | A total over one year tells me nothing. I look for the first day where the two numbers differ. On that day there are perhaps twenty orders, and I can read all of them.
- Follow the way | Data go through steps: the shop, the table, the nightly job, the report. I check the number after each step. Where it changes for the first time, there is the cause.
- The usual suspects | Is an order with two payments counted twice? Are cancelled orders in it? Does the day end at midnight in India or in London? These questions find most of the mistakes.
- Report it | My bug report has the small example: "On 3 March, order 118 is counted twice". With that, a developer needs minutes. "The report is wrong" would cost a day.
? The customer says it is wrong, but your number is the same. => Then we may count different things. I ask how they count, for example with or without tax.
? How do you stop it from coming back? => A small check each night compares the two totals and sends a message when they differ.
! You say "I check the query". => Say how you make the problem small.
! You look only at the report. => The data or the nightly job can be wrong, too.
@@ say api-1
30: The status code is only the start. I check the body: are all fields there, with the right types and the right values? I check the headers and the time. Then the negative cases: missing field, wrong type, no login, data of another user. And for a POST, I check that the data are really saved.
- Values, not only fields | A field "total" that exists can still be wrong. So I calculate the expected value myself. Two books for 250 rupees and a coupon of ten percent must give 450.
- Bad input | I leave a field out, send text in place of a number, and send a very long name. I expect a clear 400 with a useful message, and never a 500 with details of the code.
- Rights | I take my own token and ask for the order of another user. This must give 403 or 404. It is one of the most common and most dangerous mistakes in APIs, and it is easy to test.
- After the call | I read the new order with a GET, or look into the database. And I send the same request twice, to see if there are suddenly two orders.
? A response with 200 has an error in the body. Is it a bug? => I would report it. Programs decide by the code, so they would treat a failed call as a good one.
? How do you check fifty fields? => With a schema for names and types, and with exact checks for the important values.
! You say "I check if it is 200". => Say code, body, values, rights, time.
! You test only good data. => Name two bad cases at once.
@@ say api-2
30: 401 means: I do not know who you are. The login is missing, wrong or expired. Logging in can help. 403 means: I know who you are, but you may not do this. A new login does not help. In an office, 401 is "show me your ID card", and 403 is "your card is fine, but this room is closed for you".
- How I test 401 | I send the request without a token, with a changed token and with an expired one. All three must give 401. And the answer must not tell me anything about the data.
- How I test 403 | I log in as a normal customer and call something that only the admin may do. I test this directly at the API. A hidden button on the screen is no protection.
- Data of others | I also ask for the order of another customer. Some teams answer with 404 here, so that nobody learns that the order exists. Both can be right, but it should be the same everywhere.
- What the app does | With 401 the app should send me to the login and then back to my page. With 403 it should explain it kindly. An endless loop between login and page is a typical bug.
? What is the correct name of these two ideas? => Authentication is who you are. Authorization is what you may do.
? And if the user is logged in, but the plan has ended? => Often it is 403, sometimes 402. I look at the agreement in the API document.
! You say that both mean "no access". => Add: does a new login help?
! You check rights only on the screen. => Say that you call the API directly.
@@ say api-4
30: I let the product show me the API. I open the browser, use the function, and look in the network tab: address, method, body and answer. I save these requests in a collection. I also ask the developers for an OpenAPI file and for half an hour of time. Then I change one thing at a time and write down the rules that I find.
- From real traffic | The real requests of the page are the best start, because they work. From one good request I make ten others: without a field, with another user, with a strange value.
- Learn the rules | I note for each address: what does it need, what does it give, which errors exist? After two days I have a small document that the team did not have before.
- Ask about the gaps | Some things I can not see from outside: limits, old versions, who else uses it. For this I have a short list of questions, so the developer needs only fifteen minutes.
- Make it better | I propose to create the document from the code, and to check it in the pipeline. Then the next tester does not have to start at zero.
? Is it okay to try an unknown API? => Only in the test system, and with permission. A DELETE that I do not understand is never sent to a system with real data.
? What do you test first? => The calls that cost money or show personal data, and their rights.
! You say "I wait for the document". => Show that you can find out yourself.
! You try wild things on production. => Say "test system" and "permission".
@@ say api-7
30: Then the mistake is probably between the API and the screen. I open the network tab and look at the answer that the page really gets. If the number there is right, the page shows it wrongly. If it is wrong, my API test checks other data or another address. A saved old copy, the cache, is a common reason, too.
- Look at the real answer | I compare three numbers for one order: in the database, in the API answer and on the screen. Between the last right one and the first wrong one is the bug.
- The page | Typical mistakes of a page are: wrong rounding, a date in another time zone, the first item in place of the last one, or old data because it did not load again.
- My test | I also look at my own test. Perhaps it checks only that the field exists. Or it uses a user without a discount. A green test says only that this check passed.
- The report | In the ticket I write: "API sends 449.50, the page shows 449". The right developer has it at once. Later I add one test for this value on the screen.
? Who gets this bug, frontend or backend? => The network tab tells me. Right answer and wrong screen means frontend.
? How do you find a cache problem? => I try a private window and a forced reload. If the number is right there, it was the cache.
! You say "API passed, so the backend is fine". => Check first if the test looks at the same data.
! You only send a screenshot. => Add the answer from the network tab.
@@ say prog-1
30: Four ideas, and I use all of them in my framework. Encapsulation: a page object keeps the locators inside and offers only methods. Inheritance: all pages get common things from a base page. Polymorphism: the same test runs with Chrome or Firefox. Abstraction: the test says "log in" and does not know the details.
- Encapsulation | When the button gets a new ID, I change one line in the login page. Fifty tests that use "log in" do not notice it. This is the largest win for me.
- Inheritance | The base page has the wait, the click and the screenshot. But I keep it small. If everything goes into the base class, nobody understands it any more.
- Polymorphism | My code works with the type WebDriver. If it is really Chrome, Firefox or a remote browser is decided by the settings. So I do not need a second version of the tests.
- Abstraction | A test should read like a story: open the shop, add a book, pay. A colleague from the business side can read it. The technical part is one level lower.
? What is the difference between overloading and overriding? => Overloading: same name, other parameters, in one class. Overriding: the child class writes a method of its parent again.
? Inheritance or composition? => I prefer composition for parts, such as a menu that is on many pages. Inheritance only if it really is the same kind of thing.
! You say four definitions from a book. => For each idea, name one place in your framework.
! You claim ideas that you never used. => The next question will be "show me".
@@ say selpy-1
30: Selenium WebDriver controls a real browser from code. My test calls the Selenium library. The library sends commands in a standard format, the WebDriver protocol, to a driver such as chromedriver. The driver tells the browser what to do, and sends the answer back. So I can use many languages and many browsers with the same idea.
- One click | When I write click, a small request goes to the driver. The browser looks for the element, scrolls to it and clicks like a user. Then I get an answer or an error.
- What it can not do | Selenium is for web pages. It has no report, no test runner and no checks of its own. For this I use pytest or TestNG. And for native mobile apps there is Appium.
- The drivers | In the past I had to download the right driver by hand. Today Selenium Manager does it. If the versions do not fit, I see "session not created".
- The weak point | The browser and my test run at their own speed. So the test must wait for the page. Most unstable tests come from this, and explicit waits are the answer.
? What is Selenium Grid? => It runs the tests on several machines and browsers at the same time, so the run becomes shorter.
? What is new in Selenium 4? => It uses the W3C standard, and it has relative locators, new windows and tabs, and Selenium Manager.
! You say "Selenium is a testing tool". => Say: it controls a browser. The checks come from you.
! You forget the driver. => Test, library, driver, browser: four words are enough.
@@ say selpy-2
30: ID, name, class, tag, link text, CSS selector and XPath. I take a stable ID or a test attribute first, because they do not change with the design. Then a short CSS selector. I use XPath when I need the visible text or must go from a child to its parent. I never copy the long path from the browser.
- What is stable | I ask: will this still be true after a new design? A test ID will. The third div in the second table will not. An ID with a random number will not, either.
- Make it better | If there is nothing good, I talk to the developers and ask for an attribute such as data-testid. It costs them a minute and saves us hours. I do not build a monster XPath.
- XPath when needed | Some cases need it. "The delete button in the row with the name Asha" is easy with XPath: find the text, go up to the row, go down to the button.
- One place | All locators are in page objects. When one changes, I repair one line. And I test a new locator in the browser console first: it must find exactly one element.
? CSS or XPath: which one is quicker? => In modern browsers the difference is too small to matter. I decide by how easy it is to read.
? The ID changes each time. What do you do? => I use a part that stays, for example "starts with", or another attribute, or the label next to it.
! You only list the eight names. => Say your order and the reason.
! You say "XPath is bad". => Long copied paths are bad. A short one is fine.
@@ say selpy-3
30: A page needs time, and the test must wait for it. An implicit wait is one setting for each search: wait up to ten seconds until the element exists. An explicit wait waits for one condition, such as "clickable", at one place. I use explicit waits and do not mix the two. A fixed sleep is the worst: too long or too short.
- Why explicit | Exists does not mean ready. A button can be in the page, but hidden or grey. With an explicit wait I say exactly what I need: visible, clickable, or the text "Paid".
- Why not sleep | Sleep five always costs five seconds, also when the page is ready after one. In two hundred tests this is a quarter of an hour. And on a slow day, five seconds are not enough.
- Do not mix | If both are set, the times can add up in a strange way. The test waits longer than I think, and nobody understands why. So I choose one kind.
- Wait for the right thing | After a click on Pay I do not wait for the button. I wait for the result: the message or the new page. If a loading picture is there, I wait until it has gone.
? What is a fluent wait? => An explicit wait where I also choose how often it looks, and which errors it ignores.
? How long is your timeout? => Usually ten seconds, in one place in the settings. If something needs longer, I ask why it is so slow.
! You say that you use sleep "sometimes". => Say what condition you wait for.
! You say "implicit waits for clickable". => It only waits until the element exists.
@@ say selpy-5
30: In the Page Object Model each page of the product gets its own class. The class has the locators and the actions, for example "log in". The test only calls these actions and checks the result. If the page changes, I repair one class and not fifty tests. And the test reads like a story.
- An example | The login page has three locators and one method: log in with a name and a password. A test says: open the page, log in as Asha, the name is shown. There is no locator in the test.
- Checks | I keep the important checks in the test and not in the page. The page gives me the facts, such as the error text. The test decides what is right.
- Parts | A menu or a cart that is on each page gets its own small class. So I do not have one giant page object with a thousand lines.
- When not | For five small tests it may be too much. The idea is worth it when several tests use the same page. Then the first design change already pays it back.
? Does a method return something? => If it leads to a new page, it can return the page object of that page. Then the steps can be written one after the other.
? What is the difference to PageFactory? => PageFactory is a Java helper that fills the fields with annotations. The model works well without it.
! You say "it makes the code clean". => Say: one change, one place.
! You put asserts everywhere. => Page: actions. Test: checks.
@@ say selpy-6
30: A flaky test passes and fails with the same code. First I measure: thirty runs, how often does it fail, and where? Then I look for the reason: timing, shared data, the order of the tests, or the environment. I repair the reason. Starting it again until it is green only hides the problem, and sometimes it hides a real bug.
- Timing | The most common reason. The test clicks before the page is ready. I replace the sleep with a wait for a condition, for example the answer of the server.
- Data | Two tests use the same user, and one of them empties the cart. So each test creates its own data, and cleans up afterwards. Then they can also run side by side.
- Put it aside | While I repair it, the test goes into a separate group with a ticket and a date. The main pipeline must be trusted. When red means "perhaps", people stop looking.
- Sometimes it is the product | Not each unstable test is a bad test. Once in a while the product itself is unstable, for example when two requests overtake each other. Then the test found a real bug.
? Do you use automatic retries? => One retry at most, and I count it. A test that needs the retry often gets a ticket.
? How do you show that it is fixed? => Thirty green runs, also in the pipeline and in parallel.
! You say "I run it again". => Say how you find the reason.
! You delete the test at once. => First look if it found a real problem.
@@ say selpy-8
30: I use Python with pytest and Selenium. Page objects hold the locators. Fixtures start the browser and prepare the data. The settings, such as the address, come from outside. After a run there is a report with a picture of each failure. In the pipeline, the smoke tests run for each pull request, and all tests at night.
- The folders | There is one folder for pages, one for tests, one for data and one for helpers. A new colleague finds everything in five minutes. The README has three commands to start it.
- The data | Each test creates its own user through the API. It takes half a second, and the tests do not disturb each other. Passwords are never in the code.
- One decision | At first we logged in on the screen in each test. That was slow. Now we log in once through the API, and only two tests check the login page itself. The run became much shorter.
- One weakness | It is not perfect. The mobile view is only checked by hand. Next I would add a few tests for it. Saying this is better than pretending that everything is finished.
? How many tests do you have? => Tell your true number, and add how long they run and what they found.
? Why pytest? => Little code, strong fixtures, and one test can run with many values.
! You describe the framework from a video. => Talk only about what you can open and explain.
! You list twenty tools. => Six parts: pages, tests, data, settings, reports, pipeline.
@@ say selpy-9
30: I look for the difference between the two computers. First I read the report: the error, the picture and the log from the pipeline. Then I compare: the browser version, the window size, the speed, the time zone, the settings and the data. Very often the pipeline is slower, or the window is smaller. Then I repeat it at home under the same conditions.
- Read before you try | The picture often shows it at once: a cookie banner, a login page, or a menu that is hidden in a small window. So I always save a picture and the log for each failure.
- Make it the same | I run the same Docker image on my laptop, without a visible window and with the same size. If it fails here too, I can search in peace.
- Alone or together | In the pipeline the tests often run side by side. So I check if two tests use the same user. If it fails only together with others, the data are the reason.
- The fix | I repair the cause: a better wait, own data, or a fixed window size. I do not only raise the timeout, because then the same problem comes back next month.
? It fails only at night. What can it be? => A job that runs at that time, a date that changes at midnight, or another time zone.
? How do you see what happened in the pipeline? => Pictures, video, the browser log, and with Playwright the trace.
! You say "CI is unstable". => Name three differences that you compare.
! You only add a longer wait. => Find the reason first.
@@ say selpy-10
30: I do not automate what runs only once, what changes each week, or what needs a human eye, such as "does this look good?". I also leave out cases where the script costs more than it saves. And exploring can not be automated. I automate stable and important things that we repeat often, such as login, payment and calculations.
- My questions | How often will we run it? How bad is it if it breaks? How stable is the screen? How long does it take by hand? Two minutes once a year is not worth a script.
- Captcha and OTP | These were made to stop machines. I do not fight them. In the test system we switch them off or use a fixed test code, and we check the real one by hand.
- Another level | Sometimes the answer is "yes, but not on the screen". Twenty tax rules are slow in the browser, and quick at the API. So I automate them one level lower.
- The time I win | Automation does not replace me. It takes the boring repetition, and I use the time to explore new functions. There I find the interesting bugs.
? Your manager wants 100 percent automation. => I ask what they want to reach: quicker releases, fewer bugs? Then I show which tests help most for this goal.
? What do you automate first? => The smoke test: few tests, used each day, and everybody sees the value.
! You say "everything can be automated". => Name two things that you would not automate.
! You speak only about tools. => Speak about cost and value.
@@ say cypress-1
30: Cypress runs inside the browser, next to the app. It waits by itself, shows each step, and it is quick to start. But it uses only JavaScript or TypeScript. Selenium controls the browser from outside through a driver. It works with many languages and browsers, but I must add the waits, the runner and the reports. Both are good, for different teams.
- When Cypress | If the team builds a modern web app in JavaScript, Cypress fits well. The developers can write tests too, and they can control the network answers in the same test.
- When Selenium | If the team uses Java or Python, needs many browsers, or has a large old suite, Selenium is the safer choice. Many companies still use it, so I should know it.
- The limits | In Cypress, work with several tabs or windows is difficult, and another website needs the command cy.origin. In Selenium, unstable tests from bad waits are the usual pain.
- My view | I do not say that one is better. I ask which language the team knows, which browsers the users have, and what is already there. Today I would also look at Playwright.
? Does Cypress never need waits? => It repeats the search and the check by itself. For a slow request I wait for that named request, and never for a fixed time.
? Can you call APIs in Cypress? => Yes, with cy.request. I use it to prepare data and to log in quickly.
! You say "Cypress is better". => Say for which team.
! You say "Cypress supports only Chrome". => It also runs in Firefox and Edge.
@@ say mobile-1
30: A phone moves, gets calls, loses the network and has a small battery. So besides the functions I test interruptions, weak networks, rotation, permissions, updates and different devices. What happens when a call comes during a payment? What happens when the user says no to the camera? On the web I rarely have these questions.
- Interruptions | I start a payment and then a call comes, or I go to another app and come back. Nothing may be lost, and the payment must not be sent twice.
- Network | I switch from Wi-Fi to mobile data, and into flight mode in the middle of an upload. I expect a clear message and a second try, and not a wheel that turns for ever.
- The update | Most users do not install the app new. They update it. So I install the old store version, log in, fill the cart, and then update. Everything should still be there.
- Devices | I can not test all phones. I look at the numbers of our users and choose a few: the most used one, a cheap slow one, and the oldest system that we support.
? Emulator or real phone? => The emulator for daily work, because it is quick. Real phones before a release, for camera, battery, speed and touch.
? How do you get information about a crash? => On Android with adb logcat, on iOS with the device log, plus version, model and the steps.
! You test only the functions. => Name call, network, rotation, permission, update.
! You say "I test on my own phone". => Say how you choose the devices.
@@ say cicd-2
30: Each pull request starts the pipeline. First the build and the unit tests, then the API tests, then a small UI smoke set. If something is red, the change can not be merged. After the deployment to QA the smoke tests run again, and the full regression runs at night. The report with pictures stays as a file of the run.
- The order | Quick tests come first. If a unit test fails after one minute, nobody needs to wait for the browser tests. The developer gets the answer while the code is still in their head.
- The settings | The same tests run everywhere. Only the address and the passwords change. They come from the pipeline, as variables and secrets, and they are never in the code.
- A red run | Each red run has an owner. We look at it on the same day: a real bug, a broken test, or the environment. If red is normal, the pipeline has lost its value.
- My part | I wrote the test stage, I keep the run short, and I look at the results in the morning. I tell the team in one sentence what is new. (Say here only what you really did.)
? Which tests block a merge? => Unit, API and the small UI set. They must be quick and stable. The large suite informs, but does not block each change.
? How do you handle test data in the pipeline? => Each run creates its own data through the API, so two runs do not disturb each other.
! You say "DevOps does that". => Know at least the stages and where your tests run.
! You say "all tests for each commit". => Say which set runs when.
@@ say cicd-4
30: I measure first: which tests are the slowest, and which are there twice? Then I have four ways. Run them side by side. Move checks from the screen to the API. Prepare data and login through the API. And run only the important set for each change, with the full suite at night. Together this can cut the time a lot.
- Side by side | With four machines, three hours can become less than one. But it only works if the tests do not share users or data. So I make them independent first.
- One level lower | Often fifty UI tests check the same form with other values. One of them stays in the browser. The other forty-nine become API tests, and they need seconds.
- Remove waste | I look for fixed sleeps, for a login on the screen in each test, and for tests of old functions. This costs nothing and often gives the first big step.
- The right moment | Not each change needs everything. Ten minutes for a pull request, one hour after the merge, the rest at night. The team gets the first answer before the coffee is cold.
? Is there a risk in running fewer tests? => Yes, a bug can be found some hours later. So the full suite still runs each night, and before each release.
? What do you do first? => The list of the ten slowest tests. It often shows half of the problem.
! You say "we buy more machines". => First own data and fewer double tests.
! You name an exact result that you did not measure. => Say "we measured before and after".
@@ say ai-1
30: I use AI as a quick assistant, and I stay responsible. It gives me more test ideas, test data, a first version of a script, or an explanation of a log. Then I check everything against the requirement. I never paste customer data or secrets into a public tool. AI makes me quicker, but it does not decide if the product is good.
- Test ideas | I give it the rule and ask for cases. From twenty ideas, perhaps twelve are good, three are doubles, and some are wrong because it guessed a rule. But one or two I had not seen.
- Code | It writes a page object quickly. I look for three things: is there a real check, does this function exist, is the wait correct? Then I break the product on purpose, to see the test fail.
- Privacy | Before I use a tool, I ask which one is allowed. Real names, addresses and passwords never go in. I replace them with invented data, or use a model inside the company.
- The limit | AI does not know our users or our history. It does not ask why a rule is strange. This is still my work, and this is where the expensive bugs are.
? Will AI replace testers? => It replaces some typing. Somebody must still know what is right, what is risky, and what to ask.
? How do you know that a generated test is good? => I change the product so that the rule is broken. A good test turns red.
! You say "AI writes all my tests". => Say what you check afterwards.
! You say "I do not use it". => Say what you tried, and what you think about it.
@@ say ai-4
30: A chatbot gives a different text each time, so I do not compare with one exact sentence. I make a set of questions with the facts that a good answer must have. I test normal questions, badly written ones, ones without an answer, and tricks such as "ignore your rules". Then I measure: how many answers are right, safe and based on our documents?
- The question set | Perhaps one hundred real questions from support, each with the needed facts. For "can I return shoes after 20 days?" the answer must have the right number of days. The words can be different.
- What it does not know | This is the most important test. A good bot says "I do not know, I connect you with a person". A bad one invents a rule, and the customer will believe it.
- Attacks | I try to make it tell its secret instructions, show data of another customer, or promise a discount. I also hide orders in a document that it reads.
- Each change | A new model, a new prompt or a new document can change everything. So the set runs after each change, and I compare the result with the last one. A person reads a part of it.
? When is it good enough? => We set limits before the test. For example no private data at all, and nearly all facts right. The product owner agrees to them.
? Can another model judge the answers? => Yes, it helps with large numbers. But I compare a part of its points with the judgement of people.
! You say "I check if the answer is okay". => Say which facts and which limit.
! You test only friendly questions. => Add the questions without an answer, and the tricks.
@@ say career-1
30: "I am a tester with three years in manual and API testing for a billing product. In my last project I found a rounding mistake that touched about two hundred invoices, and my SQL check is still used there. In the last months I learned Selenium with Python and built a small project with a pipeline. Your job needs both, so I am here."
- Now | One sentence: who you are, how many years, which kind of product. Choose the words from the job description. If they look for API testing, say API testing in the first sentence.
- One result | Choose one story with an effect. "I tested many modules" says nothing. "I found a bug in the invoices before the customers saw it" stays in the memory.
- Why this step | Say what you are learning and why. Show something: a project on GitHub, a course, a tool that you built. This is the bridge from your past to this job.
- Why here | End with them: the product, the team or the technology. Then stop and smile. A clear end invites the next question, and it will probably be about your project.
? Tell me more about that project. => Have two minutes ready: the problem, what you did, the result. Use STAR.
? What do you do besides work? => One short and true thing. It is a friendly question, so keep it light.
! You tell your family and school history. => Present, one result, next step, this job.
! You read your CV aloud. => They have it. Tell what is not in it.
@@ say career-2
30: "I learned a lot in my company, above all manual testing and how to work with a difficult product. Now I want to do more automation, and there this is not planned for my team. I built a project in my free time and I like this work. In your job I could do both, and that is why I applied."
- Something good first | Start with one thing that you learned there. It shows respect. The interviewer thinks: one day this person will speak about us in the same way.
- A wish, not a complaint | Say where you want to go, not what you run away from. "I want to work closer to the code" is strong. "My boss is bad" is weak, even if it is true.
- Show that you tried | Good to add: "I asked for automation work in my team, and I automated our smoke test. But the product will be closed next year." So you look like a person who acts.
- The bridge | Name one point from the job description that fits to your wish. Then it does not sound like an escape, but like a plan. Keep the whole answer calm and short.
? Is it about money? => Money is a part of it, and I want a fair salary. But the main reason is the work. Say it calmly.
? Will you leave us after one year, too? => I look for a place where I can grow for some years. Then name what would keep you: learning, responsibility, a good team.
! You speak badly about your manager. => Talk about your next step.
! You invent a reason. => Stay true. They may ask your old company.
@@ say career-7
30: "I used to write very long bug reports, because I was afraid to forget something. Developers told me that they lost time with them. So I now write the steps first, with at most five lines, and put the rest below. It is much better, but I still check each report before I send it."
- A true one | Choose a real weakness that does not break this job. For a tester "I overlook details" would be dangerous. "I find it hard to speak in front of many people" is fine.
- What you do | The second part is the important one. What did you change, and since when? "I now present the test result in each review" is a fact, and facts are believed.
- The result | Say honestly where you are today. "It is better, but not finished" sounds true. Nobody believes a weakness that has gone completely in two weeks.
- Keep it short | This answer needs less than one minute. If you talk for three minutes about your weakness, the interviewer remembers only that. Say it, show the change, and stop.
? Tell me another one. => Have a second one ready, for example a technical gap: "I know Java only a little. I do one exercise each day."
? What would your colleague say about you? => Something true and useful: "They ask many questions, sometimes before the coffee." And then: "but the stories become clear".
! You say "I am a perfectionist". => Everybody says it. Take a real example.
! You say "I have no weakness". => It sounds as if you do not know yourself.
@@ say career-8
30: "You need somebody who can test the payment part by hand now and start with automation. I did three years of manual and API testing for billing, so I know money and its edge cases. And I can show you an automation project with a pipeline. I learn quickly and I talk well with developers. So I can help from the first weeks."
- Their problem first | Start with what they need, not with yourself. Read the job description and choose the two most important points. The answer then sounds as if it was made for them.
- Proof | For each point give one proof. "I know API testing" is a claim. "I built the API tests for our refund process, and they found two mistakes" is a proof.
- One thing more | Add one thing that others may not have: you know their business, you speak with customers well, or you wrote a guide for new colleagues. One thing, not five.
- Be honest about the gap | If something is missing, say it yourself and say your plan. "I have not used Jenkins, but I know GitHub Actions, and the idea is the same." This makes the rest more believable.
? Others have more experience. Why you? => I can not judge the others. I can show what I bring: this project, this knowledge, and how quickly I learned it.
? What do you do in your first month? => Learn the product, talk to the team, take small bugs, and make one useful thing, such as a smoke checklist.
! You say "because I need this job". => Speak about their need.
! You list only nice words such as "hard-working". => One proof is stronger than five words.
@@ say career-12
30: "A developer closed my bug twice with the words: works as designed. I did not write a third comment. I asked for ten minutes and showed the case. We saw that the requirement had two meanings. The product owner decided, the bug was fixed, and since then we write an example into each such rule. We still work well together."
- Situation | Keep it to two sentences. Who, what, and why it was important. Do not give the name of the person, and do not describe their character.
- What you did | This is the longest part. You listened first, you brought facts, and you looked for the shared goal. Say "I" here and not "we", because they want to know your part.
- The result | Two results are best: the problem was solved, and the relation is fine. "The release was on time, and we now review the rules together" shows both.
- What changed | The last sentence makes you look senior: you changed the process, so that the same conflict does not come again. Choose your own true story for this, even a small one.
? What would you do differently today? => I would talk to the person after the first comment, not after the second.
? And if the other person does not want to talk? => I stay friendly, write down the facts, and ask the lead for a short meeting with both of us.
! In your story you win and the other one loses. => The product wins.
! You say "I never have conflicts". => Everybody has them. Choose a small one.
@@ say career-13
30: "I tested a discount only with whole numbers. After the release, prices with decimals were rounded wrongly, and eleven orders were affected. I told my lead at once, helped to find the orders, and tested the fix. Then I added edge values for money to our checklist. Since then, we found two such mistakes before the release."
- Choose the right one | Take a real mistake with a small or medium effect, which is over. Not one that shows that you do not care, and not a fake one such as "I worked too much".
- Say it clearly | "I forgot" or "I did not check" are strong words. They show that you take responsibility. Do not hide behind the time pressure or behind other people.
- What you did at once | Tell how quickly you said it, and how you helped. A team can live with mistakes. It can not live with mistakes that are hidden for three days.
- What stayed | A checklist, a new test, a new question in refinement. And if you can, one sentence about the effect later. This is the part that they will write down.
? How did your lead react? => Tell it as it was, and in a fair way. Good to add: what you learned from their reaction.
? Did it happen again? => This exact one, no, because the check is now automatic. But new mistakes will come, and I will say them early, too.
! You say "I can not remember any mistake". => Everybody has one. Prepare it today.
! You blame the bad requirements. => Say your own part first.
@@ say career-20
30: I say it openly, and then I show how I think. For example: "I have not used Kafka in a project. I know that it carries messages between services. I would test if a message gets lost or comes twice, and I would read about the details first." So they see that I am honest and that I can find a way.
- Take a moment | It is fine to say "let me think for a moment". Ten seconds of silence feel long for you, but not for them. A quick wrong answer is worse than a short pause.
- What you do know | There is nearly always a neighbour. You do not know Jenkins, but you know GitHub Actions. You do not know the command, but you know what you want to reach. Start there.
- Ask | Sometimes the question is only unclear. "Do you mean the load test of the API or of the page?" is a good question, and testers are paid for good questions.
- Afterwards | Write the question down and learn it on the same evening. If you get a second round, you can say: "I looked it up". This makes a strong impression.
? How often can I say "I do not know"? => A few times is normal. If it happens with each question, the basics need more time, or the job does not fit yet.
? Should I guess? => You may, if you say that it is a guess: "I am not sure, but I think…"
! You invent an answer. => The next question shows it, and then they trust nothing else.
! You only say "I do not know" and stop. => Always add what you know, or how you would find out.
@@ say career-22
30: "Because I already know the hard part: what to test and why. A script without a good idea tests nothing. In the last months I learned Python, Selenium and Git, and I built a project with fifteen tests that run by themselves. I am still a beginner in code, but I bring three years of knowing where bugs hide."
- The strength | Automation is testing with code. You bring the test ideas, the edge cases and the knowledge of real users. Many people who can code must still learn exactly this.
- The proof | Open your project. Show one test, the page object behind it, and the last run of the pipeline. Five minutes with a real project are better than any certificate.
- The honest part | Say where you stand: "I can read and change a framework, and write simple tests alone. For a new framework I would need help." They will find out anyway, so say it first.
- The plan | Tell your next steps for the first three months: first understand your framework, then repair and extend tests, then automate one whole area. It shows that you know what the work is.
? Write a small function for me. => Say the steps aloud, write the simple way first, then test it with an empty value. Practise this in the programming labs.
? Why did you not do automation at work? => Say the truth: it was not planned for our team, so I learned it in my free time. Then show the project.
! You excuse yourself for being a manual tester. => It is your strength. Say it first.
! You say that you know everything from the course. => Show one project that is your own.
