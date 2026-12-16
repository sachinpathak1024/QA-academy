@@ talk works-for-me | "It works on my machine" | Arjun | 🧑‍💻 | Developer | Get your bug accepted without a fight
You reported that the coupon is applied twice. Arjun closed the ticket with one line: "Cannot reproduce."
: Hey, I tried your coupon bug. Works fine on my machine. I closed it.
+2 Thanks for checking. It happens when I click Apply twice quickly. Can I show you on the QA system for two minutes? => Twice quickly? I only clicked once. Okay, show me. || You stay friendly, give the missing detail, and offer a short look together.
+1 I reopened it. Please read the steps in the ticket again. => I did read them. They only say "apply coupon". || Reopening is fine, but the detail that matters is still missing.
+0 Your machine is not production. You never test your code. => Wow. Then write better tickets. || Blame makes people defend themselves. The bug is still not fixed.
: Hm, I see it now. But who clicks twice? No real user does that.
+2 On a slow phone people do, when nothing happens. In this test 30 rupees became 60. That is lost money on each order. => Lost money… okay, that is a good point. || You connect the bug with real users and with money.
+1 Every bug must be fixed. => We have 40 open bugs. Not every one is fixed. || It is true that bugs matter, but you give no reason why this one does.
+0 I do, and I am a user. => You are a tester. That is different. || One opinion against another. Facts are stronger.
: I have two stories to finish by Thursday. Can this wait?
+2 Let us ask the product owner together. I would say severity high, because the price is wrong. Priority is their decision. => Fair. I will join you for the call. || You give the severity and leave the priority to the right person.
+1 It is critical. Please do it today. => Everything is critical for QA… || You push, but the decision about priority belongs to the product owner.
+0 Fine, then forget it. => Great, thanks! || The wrong price goes live, and nobody decided this.
: We agreed: I fix it tomorrow. Do you need anything from me?
+2 Please write the ticket number in the commit. I will retest it, and check other buttons for double clicks too. => Good idea. I think "Pay" has the same problem. || Traceability, confirmation test and a search for similar bugs.
+1 Just tell me when it is ready. => Will do. || This works, but you miss the chance to find the same bug in other places.
+0 Please test it yourself this time. => … || The last sentence stays in the memory. Do not destroy a good talk.

@@ talk release-push | "Can we release today?" | Meera | 👩‍💼 | Product owner | Give a clear risk picture, not a yes or no
It is 4 pm. The release is planned for 6 pm. You have 12 of 80 regression tests left, and one payment bug is open.
: The customer is waiting. Testing is done, right? Can we go live today?
+2 68 of 80 tests passed. 12 are open, and 5 of them are about payment. There is one open payment bug. => Okay. What does the bug do? || Numbers first. Now Meera can think with you.
+1 No, we are not ready. => That does not help me. What is missing? || It is honest, but she needs facts to decide.
+0 I think it should be fine. => Great, I tell the customer! || You hid the risk. If something breaks, nobody knew about it.
: And how bad is this payment bug?
+2 With an expired card the page stays white. No money is lost, but the buyer cannot try another card. About 3 in 100 payments were like this last month. => So a few buyers are stuck. Hm. || Effect, how often, and what does not happen. This is a complete answer.
+1 It is severity high. => High means what for the buyer? || Right, but a label does not explain the effect.
+0 You can read it in Jira. => I have ten minutes, not an hour. || People who decide need a short answer.
: What would you do in my place?
+2 I see two ways. Release at 6 without the new payment page, or finish the 5 payment tests first and release at 8. => I did not know that we can switch the page off! || Options with their price are the most helpful thing a tester can give.
+1 I would wait until tomorrow. => The customer will not like that. || A clear opinion, but only one option.
+0 That is not my job. => Then who can tell me? || The decision is hers, but your view is part of your job.
: Good. We switch the page off and release at 6. Please be reachable.
+2 I will run a smoke test right after the release and write the open points in the release note. => Perfect. Thank you. || You agree on the next step, and the risk is written down.
+1 Okay. => Thanks. || Fine, but nobody knows what happens after the release.
+0 If it breaks, I warned you. => That is not a nice ending. || A risk belongs in the release note, not in a threat.

@@ talk missing-rules | The story without rules | Meera | 👩‍💼 | Product owner | Ask questions that find the hidden rules
In refinement, a new story appears: "As a user I want to get money back, so that I am happy."
: This one is simple: the user presses "Refund" and gets the money back. Any questions?
+2 Yes, three: until how many days, for which order states, and is the delivery price included? => Oh. I never thought about the delivery price. || Limits, states and amounts: these questions find most of the hidden rules.
+1 Where are the acceptance criteria? => I will write some later. || The right wish, but your questions would help her to write them now.
+0 No, all clear. => Great, next story. || Now each person builds another refund in the head.
: Let us say 14 days. And delivery… hm, not included?
+2 Day 14 at 23:59 is still okay, and day 15 is not? And what do we show for a broken product? => For a broken product we pay everything back. Good that you ask. || You check the boundary and find an exception.
+1 14 days, okay. I write that down. => Good. || You note it, but 14 days from when? The boundary stays open.
+0 Why is it not included? Amazon does it. => We are not Amazon. || A discussion about another company does not make the rule clear.
: The developers say three points. Is testing included?
+2 Not yet. We need refunds in the test system of the payment company, so I would say five. => I did not know that. Then let us split it. || You make the hidden test work visible before the sprint starts.
+1 I need some time too. => How much? || Right, but without a number it is forgotten.
+0 I will manage it somehow. => Okay, three points! || At the end of the sprint you will be the one who is late.
: Can you help me with the criteria?
+2 Sure: Given an order from 14 days ago, when I press Refund, then I get the product price back within 5 days. => This is so much clearer than my text! || One example says more than a long description.
+1 Yes, I will send you a template. => Thanks, I will try. || Helpful, but you could do it together in two minutes.
+0 That is the job of the product owner. => Okay then… || It is, but the whole team wants a clear story.

@@ talk production-bug | A bug reached the customer | Ravi | 👨‍💼 | QA manager | Stay calm, take responsibility and learn
On Monday customers paid the delivery price twice. The bug was in production for three hours.
: I just had a call with the customer. How could testing miss this?
+2 Orders with two addresses were not in our tests. That is a gap in my test cases. I have added it already. => Okay. At least we know the reason. || Short, honest and with the first step. No excuse and no drama.
+1 I tested everything that was in the story. => And two addresses were not in it? || Maybe true, but it sounds like a defence.
+0 The developer wrote the bug, not me. => I did not ask who wrote it. || Blame does not help a customer.
: How many customers are affected?
+2 I have 41 orders from the database, from 9:10 to 12:15. I am checking now if all of them got the money back. => 41. Good, I can work with that. || A number, a time and the next check.
+1 Not so many, I think. => You think? || Guesses make a difficult call even more difficult.
+0 Please ask the support team. => I am asking you. || You have access to the data and can find out.
: The customer wants to know that it cannot happen again.
+2 Nobody can promise that for each bug. But this rule now has an automated test in the pipeline, and refinement gets the question "more than one address?". => Honest and concrete. I can tell them that. || No false promise, but a real improvement.
+1 We will test more carefully. => That is what everybody says. || "More carefully" is not an action. Nobody can check it.
+0 I promise that it will never happen again. => Are you sure? || You cannot keep this promise, and the next bug will cost your trust.
: Who should come to the meeting about the causes?
+2 The developer, the product owner, support and me. The topic is the process, not the person. => Good. I will send the invitation. || A blameless meeting finds real causes.
+1 I can write a report alone. => Okay, but the others know things too. || A report is good, but the other views are missing.
+0 Better nobody. It is fixed now. => Then we will have the same talk next month. || Without learning, the same gap stays open.

@@ talk standup | Your 60 seconds in the stand-up | Kavya | 👩‍🏫 | Scrum master | Say what the team needs to know
Daily stand-up, seven people, 15 minutes. It is your turn.
: Good morning! What about you?
+2 SHOP-104 is tested and closed. Today I test the coupon story. I am blocked: the QA system has been down since 9. => Down? I did not know that. || Result, plan and blocker in three sentences.
+1 Yesterday I tested, today I test more. => Okay… anything else? || Nobody can help you with this information.
+0 First I opened my laptop, then there was an update, then I read all my mails, and then… => Let us keep it short, please. || The stand-up is not a diary.
: Who can help with the QA system?
+2 Dev, could you look at it right after this? I can show you the error. => Sure, 9:45 at my desk. || A name, a time and a clear wish.
+1 Maybe somebody from DevOps? => Silence… || If everybody is asked, nobody answers.
+0 It will come back, I guess. => And your story? || Hope is not a plan. You lose the day.
: A developer starts to explain the error in detail. It already takes three minutes.
+2 Can we two continue after the stand-up? => Yes, good. Next person, please. || You protect the time of five other people, in a friendly way.
+1 You listen and say nothing. => It takes five more minutes. || Polite, but everybody waits.
+0 This is boring for everyone. => Uff. || Right in the matter, hurtful in the tone.
: Last question: will the coupon story be finished in this sprint?
+2 If the QA system is back by noon, yes. If not, I need help with the regression tests on Thursday. => Great, then we can plan. || A clear condition and a second plan.
+1 I hope so. => Hm, okay. || The team cannot plan with hope.
+0 Yes, of course. => Perfect! || You know that it is not sure. On Friday everyone is surprised.

@@ talk angry-customer | The angry user | Mr. Khanna | 😠 | Customer | Calm down the talk and get the facts
You help the support team for one day. A customer calls, because the app took the money twice.
: Your app is terrible! You took my money twice!
+2 I am sorry, that is really annoying. I will look at it with you now. May I have your order number? => Yes… wait. It is 4471. || First the feeling, then the help, then one simple question.
+1 What is your order number? => First tell me where my money is! || The right question, but too early. He does not feel heard.
+0 That cannot be. Our payment is tested. => Are you calling me a liar? || Never tell an angry person that the problem does not exist.
: I pressed Pay, nothing happened, so I pressed it again. What else should I do?
+2 You did nothing wrong. Did you use the app or the website, and about what time was it? => The app on my Android phone, at about 8 in the evening. || You take away the blame and collect platform and time.
+1 Which version of the app? => How should I know that? || Useful for you, but too technical for him.
+0 You should press it only once. => So it is my fault now? || The design is the problem, not the user.
: And when do I get my money back?
+2 I see two payments. I pass this to the payment team now, and you get a message today before 6 pm. => Today. Okay. I will wait for it. || You promise only what you can keep, with a time.
+1 I will pass it on. => To whom? When? || He still does not know what happens.
+0 In one hour, I promise. => I hope so for you. || You cannot decide about refunds. A broken promise makes it worse.
: The call is over. What do you do next?
+2 Write a bug report: Android app, 8 pm, two payments after a double press, order 4471. Link the call. => The developer finds the cause in 20 minutes. || A complaint is a free bug report, if somebody writes it down.
+1 Tell a developer at lunch. => He forgets it until Monday. || A good thought, but without a ticket it is lost.
+0 Take a break. The customer is calm now. => Next week, three more customers call. || The customer is calm, but the bug is still there.

@@ talk hr-round | The HR round | Ms. Fernandes | 👩‍💼 | HR manager | Answer honestly, shortly and with examples
You passed the technical round. Now the HR manager wants to get to know you.
: Please tell me something about yourself.
+2 I have tested web apps manually for two years. Last year I learned Python and automated 20 login tests. Now I want to do both in one job. => Nice and clear. Which project was that? || Now, past, future: less than one minute.
+1 It is all in my CV. => I would like to hear it from you. || You miss the easiest chance to lead the talk.
+0 I was born in Pune, my father is a teacher, and I like cricket… => Aha. And your work? || Private facts do not answer what she wants to know.
: Why do you want to leave your company?
+2 I learned a lot there. But there is no automation, and I want to grow in this direction. => That makes sense for this role. || Positive about the past, and a reason that fits to the new job.
+1 I need a change. => What kind of change? || Not wrong, but it sounds as if something is hidden.
+0 My boss is impossible, and the salary is a joke. => I see. || Who speaks badly about the old company will do it again.
: What is your weakness?
+2 I used to write very long bug reports. Now I use a template with five fields, and developers answer more quickly. => A good example. || A real weakness, and what you do about it.
+1 I work too much. => I hear that every day. || Everybody knows this answer. It says nothing about you.
+0 I have none. => Really? || Nobody believes it.
: What salary do you expect?
+2 For this role and city I found a range of 6 to 8 lakh. With my automation skills I think of 7.5. What is your budget? => We are close. Let me check. || A range with a reason, your number, and a question. Find the real range for your city first.
+1 What you think is fair. => Then we offer 5. || Friendly, but you give the decision away.
+0 At least double of now. => On which basis? || A number without a reason is hard to accept.
: Do you have questions for me?
+2 Yes. How does a tester work with the developers here, and what should I reach in the first three months? => Very good questions! || You show interest in the work and not only in the contract.
+1 How many days of leave are there? => 24. || Allowed, but better not as the first and only question.
+0 No. => Okay, then we are finished. || It looks as if you are not really interested.

@@ talk ai-tests | "The AI tested it already" | Arjun | 🧑‍💻 | Developer | Use AI results, but check them
Arjun used an AI tool to write 60 tests in ten minutes. He wants to skip your review.
: 60 tests, all green! We do not need a manual review any more.
+2 Nice, that is a good start. Can we break one rule in the code and see how many of them become red? => Hm, okay. Let us try it. || A test that never fails proves nothing. A planted bug shows the truth quickly.
+1 I want to read all of them first. => All 60? That takes all day. || Review is right, but a planted bug shows the problem faster.
+0 AI cannot test. => You are just afraid for your job. || A general opinion closes the talk.
: Interesting. I changed the discount, and only 2 tests failed.
+2 Then most of them probably check only that the page opens. Let us look for tests without a useful assertion. => You are right: "expect page to exist"… 38 times. || You look for the typical weakness of generated tests.
+1 So 58 tests are useless. => Not all of them! || Too quick. Some check other rules.
+0 I told you so. => Great. Thanks. || Being right is not the goal. Better tests are.
: How can I get better tests from it?
+2 Give it the rules with the limits: free from 499, and not at 498. And ask for one test for each rule. => Now it writes the boundary values too! || Good input: rules, limits and a clear form.
+1 Use another model. => Which one? || Maybe, but the input is usually the bigger problem.
+0 Write them by hand. => That takes me two days. || The tool is useful when the input is good.
: Can I put real customer data in, so that the tests are more realistic?
+2 No, please do not. Personal data must not leave the company. I will make realistic test data for you. => Good that I asked. || Protect the data and offer another way.
+1 Only a few rows, maybe. => Okay, ten rows. || Ten rows are also ten real people.
+0 Yes, then it is like production. => Done! || This can break the law and the rules of the company.
