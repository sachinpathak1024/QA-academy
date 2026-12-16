@@ chapter 1 | Fundamentals of testing
? What is a typical objective of testing?
+ To reduce the risk that the software fails in use
- To prove with many test cases that the software has no defects
- To find out which developer made a mistake
- To repair the failures that users report
> Testing lowers risk and gives information. It can never prove that no defects are left.
? A tester finds a wrong total. The developer then looks for the cause and repairs the code. Which words fit?
+ Testing, then debugging
- Debugging, then testing
- Validation, then verification
- Quality control, then quality assurance
> Testing shows the failure. Debugging finds, analyses and removes its cause.
? A team runs the same 200 tests for two years, and they find almost no new defects. Which principle explains this?
+ Tests wear out
- Defects cluster together
- Early testing saves time
- Testing depends on the context
> The same tests become less useful over time. New and changed tests are needed.
? A developer misunderstands a rule and writes a wrong condition. A user then sees a wrong price. What is the order?
+ Error, defect, failure
- Failure, defect, error
- Defect, error, failure
- Error, failure, defect
> A person makes an error, it puts a defect into the code, and the defect can cause a failure.
? What belongs to test analysis?
+ Deciding what to test by finding test conditions
- Writing the prepared test data into the database of the test system
- Comparing the actual and the expected results
- Writing the test completion report
> Analysis answers "what to test". Design answers "how to test".
? Why is traceability between requirements and test cases useful?
+ It shows which requirements a failed test affects
- It makes every test case shorter and easier to read for a new tester
- It replaces the review of requirements
- It makes sure that all tests pass
> With traceability you see coverage, and the effect of a change or a failure.
? Which statement about the two main roles in testing is correct?
+ The test management role plans and controls, the testing role analyses, designs and runs
- The test management role writes the code and the unit tests, the testing role approves them
- One person may never do both roles
- The testing role decides the budget of the project
> These are roles, not job titles. One person can do both at different times.
? What is an advantage of a tester who is independent of the developers?
+ They often see other kinds of mistakes than the author
- They carry the complete responsibility for the quality of the product
- They need no information from the developers
- They make component tests unnecessary
> Another view finds other defects. A risk is distance: developers may feel less responsible.
? Which sentence describes quality assurance?
+ It works on good processes, so that good results follow
- It is another word for testing
- It looks only at the finished product
- It means repairing defects quickly
> Quality assurance is about the process and prevents defects. Testing is a form of quality control and looks at the product.
? 80% of the defects come from 3 of 20 modules. Which principle is this?
+ Defects cluster together
- Exhaustive testing is impossible
- Tests wear out
- Absence of defects is a fallacy
> A small part of the system usually contains most of the defects. Test there more.
? All tests pass, but nobody uses the new app, because it does not solve the users' problem. Which principle was forgotten?
+ Absence-of-defects fallacy
- Testing shows the presence of defects
- Early testing saves time and money
- Testing depends on the context
> Correct software can still be the wrong software. Validation is needed too.
? When are test cases and test data put together into test procedures and the test environment checked?
+ During test implementation
- During test monitoring
- During test analysis
- During test completion
> Implementation prepares everything that is needed to run the tests.
? Which item is created by test execution?
+ Test log
- Test plan
- Test charter
- Risk register
> Execution creates logs and defect reports. The other items exist before.
? What does the "whole team" approach mean?
+ Everyone with the needed skill can do a task, and everyone is responsible for quality
- The whole team must stop its other work and test together on the last day of a sprint
- Only testers decide when a story is finished
- Testers are not needed any more
> Quality is a shared responsibility. Testers help others and pass on their knowledge.
? Why can testing of a requirement start before code exists?
+ Because a static test needs no running software
- Because the test tool writes a first version of the code
- Because requirements never change
- Because acceptance tests come first in each project
> A review of a requirement is static testing. It finds defects early, when they are cheap.
? A tester must tell a developer about a serious defect. What is the best way?
+ Describe neutrally what happened, with facts and steps
- Say who made the mistake, so that it does not happen again
- Wait until the release meeting, so that everybody hears it at the same time
- Write only a short message that the feature is broken
> Good communication is neutral, based on facts and about the product, not about the person.
@@ chapter 2 | Testing in the software life cycle
? Which good practice is true for every software life cycle model?
+ Each development activity has a matching test activity
- Testers start when the code is finished and the developers have free time
- All tests are automated from the first day
- Each test level has the same objective
> Test activities belong to every development activity, and they begin early.
? What does "shift left" mean?
+ To test earlier in the life cycle
- To move tests from the server to the laptop
- To give the testing to the customer
- To skip the system test
> Examples are reviews of requirements, and tests that are written before the code.
? In test-driven development, what comes first?
+ A test that fails, because the code does not exist yet
- The code that the story needs, followed by a test that passes
- A performance test of the old version
- A report about the coverage
> Test first, then just enough code, then improve the code.
? The payment service of another company is connected to your shop. Which level checks the connection between the two systems?
+ System integration testing
- Component testing
- Component integration testing
- Maintenance testing
> System integration testing looks at the interfaces to other systems and external services.
? A defect is repaired. What are the two checks, in this order?
+ Confirmation testing, then regression testing
- Regression testing, then smoke testing
- Acceptance testing, then confirmation testing
- Static testing, then dynamic testing
> First check that the repair works. Then check that nothing else broke.
? Which event is a reason for maintenance testing?
+ The shop moves to a new database version
- A new project is planned
- A developer joins the team
- The first sprint begins
> Changes, migrations and retirement of a running system trigger maintenance testing.
? What is a benefit of DevOps for testing?
+ Quick feedback on each change through the pipeline
- Manual tests are never needed again
- The test environment is no longer important
- Testers do not have to know the product or its users any more
> The pipeline gives quick feedback, but it needs care, and manual testing stays important.
? Which test is a non-functional test?
+ Measuring how long the search takes with 500 users
- Checking that a wrong password is refused
- Checking that the total of the order contains the correct delivery price
- Checking that an order can be cancelled
> Non-functional testing asks how well the system behaves: speed, usability, security and more.
? What is the main purpose of acceptance testing?
+ To show that the system is ready and meets the needs of the users
- To find as many defects as possible in single functions of the code
- To test the interfaces between components
- To measure the statement coverage
> Acceptance testing is about validation and readiness. User acceptance testing is one form of it.
? What is a retrospective good for?
+ To find improvements for the next iteration, also in testing
- To show the finished stories to the customer and to collect feedback
- To give points to the stories
- To report the hours of each person
> The demo belongs to the review. The retrospective improves the way of working.
? Who usually does component testing?
+ The developers, in their own environment
- The users, in production
- The operations team, after the release
- An independent test team, at the customer
> Component tests check parts alone, and developers usually write them.
? A small change in the login was made. How do you decide how much regression testing is needed?
+ With an impact analysis of the change
- By running only the test that failed before
- By asking the users after the release
- By always running exactly the same ten tests
> The impact analysis shows which parts the change can affect.
@@ chapter 3 | Static testing
? Which defect is easier to find with static testing than with dynamic testing?
+ Code that can never be reached
- A slow answer under heavy load
- A memory problem after ten hours
- A wrong colour in one browser
> Unreachable code never runs, so a dynamic test cannot show it.
? What can be checked with static testing?
+ Almost every work product that people can read and understand
- Only source code
- Only programs that can run
- Only documents that the customer has already read and approved
> User stories, code, test plans, contracts and models can be reviewed.
? Who leads a review meeting and makes sure that it works well?
+ The moderator
- The author
- The scribe
- The manager
> The moderator, also called facilitator, leads the meeting. The scribe writes down the findings.
? Which type of review is the most formal one?
+ Inspection
- Informal review
- Walkthrough
- Technical review
> An inspection follows the complete process and collects measurements.
? What is the difference between static and dynamic testing?
+ Static testing finds defects directly, dynamic testing causes failures that point to defects
- Static testing needs a running system, dynamic testing does not
- Static testing is always done by tools only, dynamic testing is always done by people only
- Static testing comes after the release, dynamic testing before it
> In static testing nothing is executed, so you see the defect itself.
? What helps a review to be successful?
+ Small parts and enough time to prepare
- Many pages in one long meeting
- A judgement of the author by the manager
- No clear goal, so that everybody stays open
> Small chunks, clear objectives, time and a good atmosphere make reviews work.
? In which review does the author usually lead the others through the work product?
+ Walkthrough
- Inspection
- Audit
- Static analysis
> In a walkthrough the author explains the work product. This is also good for learning.
? What is a benefit of early and frequent feedback from stakeholders?
+ Misunderstandings about requirements are found before they become expensive
- Testers do not need to write test cases, because the stakeholders test everything
- The scope of the project can never change
- Reviews become unnecessary
> Early feedback avoids rework and shows the team what brings the most value.
@@ chapter 4 | Test analysis and design
? An age field accepts 18 to 60. Which set covers all equivalence partitions with the fewest values?
+ 10, 30, 70
- 18, 60
- 17, 18, 60, 61
- 20, 30, 40
> There are three partitions: below 18, 18 to 60, and above 60. One value from each is enough.
? A field accepts 1 to 100. Which values does 2-value boundary value analysis give?
+ 0, 1, 100, 101
- 1, 50, 100
- 0, 1, 2, 99, 100, 101
- 1, 2, 99, 100
> 2-value analysis takes each boundary and its closest neighbour in the next partition.
? A field accepts 1 to 100. Which values belong to 3-value boundary value analysis?
+ 0, 1, 2, 99, 100, 101
- 0, 1, 100, 101
- 1, 50, 100
- -1, 0, 1, 100, 101, 102
> 3-value analysis takes each boundary and both of its neighbours.
? A decision table has three conditions that are true or false. How many columns does the full table have?
+ 8
- 3
- 6
- 9
> Two values for each of three conditions: 2 × 2 × 2 = 8.
? An order goes from New to Paid to Sent. A New or a Paid order can be cancelled. How many valid transitions are there?
+ 4
- 3
- 5
- 2
> New to Paid, Paid to Sent, New to Cancelled, Paid to Cancelled.
? A test suite reaches 100% statement coverage. What is true?
+ Each statement ran at least once
- Each branch was taken
- The code has no defects in these statements
- All requirements are tested
> Statement coverage does not guarantee branch coverage, and it cannot see missing code.
? Code: IF a > 5 THEN print "big" ENDIF. How many tests do you need at least for 100% branch coverage?
+ 2
- 1
- 3
- 0
> One test where the condition is true and one where it is false. For statement coverage one test is enough.
? When is exploratory testing most useful?
+ When there are few specifications and little time
- When each step must be repeated exactly for an audit
- When only unskilled testers are available
- When a law asks for written test cases
> Exploratory testing uses the skill of the tester. Design, execution and learning happen together.
? What is error guessing?
+ Using experience to expect errors, defects and failures
- Trying random values until something breaks
- Guessing which developer made the mistake, to ask the right person
- Estimating the number of defects for the report
> It uses knowledge about how the system worked before and which mistakes are typical.
? What do the three C of a user story stand for?
+ Card, conversation, confirmation
- Code, check, commit
- Customer, cost, calendar
- Condition, case, coverage
> The card is the text, the conversation explains it, and the confirmation is the acceptance criteria.
? Which acceptance criterion is written in the scenario-oriented format?
+ Given a cart of 499, when I open the checkout, then delivery is free
- Delivery should be quick and cheap
- The checkout page has a green button at the bottom, next to the list of products in the cart
- Delivery price table, version 3
> Given, When, Then is the scenario-oriented format. Lists and tables are rule-oriented.
? A discount is 0% below 1000, 10% from 1000 to 4999, and 20% from 5000. Amounts are whole numbers. How many valid partitions are there?
+ 3
- 2
- 4
- 6
> Below 1000, from 1000 to 4999, and from 5000. Each one is handled in the same way inside.
? A password needs 8 to 20 characters. You already tested the lengths 8 and 20. Which lengths complete 2-value boundary value analysis?
+ 7 and 21
- 9 and 19
- 0 and 100
- 7, 9, 19 and 21
> The neighbours outside the valid partition are 7 and 21.
? Free delivery is for members, or for orders from 499. How many rules has the table after you join columns with the same result where one condition does not matter?
+ 3
- 4
- 2
- 1
> Member: free, the amount does not matter. No member and from 499: free. No member and below 499: not free.
? A login locks after three wrong passwords. Which technique fits best?
+ State transition testing
- Equivalence partitioning
- Statement testing
- Checklist-based testing
> The reaction depends on what happened before. This is a state.
? You ran tests through 3 of 4 states and 4 of 8 valid transitions. What is the valid transitions coverage?
+ 50%
- 75%
- 58%
- 100%
> 4 of 8 valid transitions are 50%. The states coverage is 75%.
? Why is white-box testing useful in addition to black-box testing?
+ It can find defects in code that the specification does not mention
- It finds the requirements that nobody has implemented yet
- It needs no knowledge of the code
- It makes reviews unnecessary
> White-box testing looks at the real code. Its weakness: it does not see missing requirements.
? How do you keep checklist-based testing useful for a long time?
+ Update the checklist after analysing new defects
- Never change it, so that the results of all releases can be compared
- Put every possible check into it
- Use only checks that a tool can do
> Checklists wear out. Entries that find nothing go, and new typical defects come in.
? What is a test charter?
+ The goals for a session of exploratory testing
- A contract between the tester and the customer about the dates
- A list of all test cases in a release
- A picture of the test results
> In session-based testing, the charter gives the direction and the session has a fixed time.
? In acceptance test-driven development, when are the test cases created?
+ Before the user story is implemented
- After the story has passed the complete system test
- During the retrospective
- When the first user reports a defect
> The team writes them together from the acceptance criteria. They also work as examples for the developers.
? Which letter of INVEST says that a story should be possible to check?
+ T
- I
- V
- E
> Independent, negotiable, valuable, estimable, small and testable.
? Ten of forty branches were not taken by your tests. What is the branch coverage?
+ 75%
- 25%
- 40%
- 90%
> 30 of 40 branches were taken, so 75%.
@@ chapter 5 | Managing the test activities
? Which of these is an entry criterion for system testing?
+ The test environment is ready
- 95% of the planned system tests were run
- The test report is finished
- All open defects are documented
> Entry criteria must be true before you start. Exit criteria say when you are done.
? Three-point estimation: best case 4 days, most likely 6 days, worst case 14 days. What is the estimate with E = (a + 4m + b) / 6?
+ 7 days
- 8 days
- 6 days
- 24 days
> (4 + 4 × 6 + 14) / 6 = 42 / 6 = 7.
? What is the level of a risk made of?
+ Its likelihood and its impact
- Its age and its owner
- The number of testers and the number of test cases
- The priority and the severity of a defect
> Risk level = how likely it is, together with how bad it would be.
? Which one is a product risk?
+ The discount is calculated wrong
- A tester becomes ill for two weeks
- The supplier delivers the server late
- The budget is too small
> Product risks are about the quality of the product. The others are project risks.
? Test A depends on test B. B has a low priority, A has a high priority. Which one runs first?
+ B, because A cannot run without it
- A, because a higher priority always comes before everything else
- Both at the same time
- Neither, until the priorities are equal
> Dependencies come before priorities.
? What does the test pyramid say?
+ Have many small, quick tests and few large, slow ones
- Run the most important tests last, after all the other tests have passed
- Write most tests at the level of the user interface
- Have the same number of tests at each level
> Tests at the bottom are quick and easy to maintain. Tests at the top cover much but are slow.
? In the testing quadrants, where do usability tests and exploratory tests belong?
+ Business-facing, they critique the product
- Technology-facing, and they support the team during the coding
- Technology-facing, they critique the product
- Outside the model, because they are manual
> This is quadrant 3. Component tests are quadrant 1, performance tests quadrant 4.
? What belongs in a test completion report?
+ A summary of the testing, with remaining risks and lessons learned
- Only the number of passed tests
- The source code of the automated tests
- The plan for the next day
> The completion report is written when a project, level or iteration ends.
? A defect report says only: "Checkout does not work." What is missing most?
+ The steps to reproduce it, with actual and expected result
- The name of the developer who wrote the code of the checkout page
- A proposal for the repair
- The number of hours spent on testing
> Without steps, data and results nobody can repeat the failure.
? During test control you see that testing is two days late. What is a control action?
+ Change the order of the tests, so that the riskiest ones run first
- Count the open defects
- Write the number of open tests into the dashboard, and send it to all managers
- Wait for the completion report
> Monitoring collects information. Control uses it to act.
? The team adds a second server, so that a failure of one has less effect. What kind of risk reaction is this?
+ Risk mitigation
- Risk acceptance
- Risk identification
- Risk monitoring
> Mitigation lowers the likelihood or the impact. Other answers are acceptance, transfer and a plan for emergencies.
? Why is configuration management important for testing?
+ You can say exactly which version was tested with which testware
- It finds defects in the code by itself
- It decides who may join the test team and which tasks each person gets
- It makes the tests run faster
> Every item is identified, has a version and is linked. So a test can be repeated.
? What is the idea behind risk-based testing?
+ Test first and deepest where a failure would hurt most
- Test every function with the same effort
- Test only what the developers find difficult
- Stop testing when the first serious defect appears
> The risk analysis decides about what, how deep, in which order and with which technique.
? Which one is a product metric of quality and not a metric of progress?
+ Mean time to failure
- Number of finished test cases
- Days until the deadline
- Hours used for testing
> Availability, response time and mean time to failure describe the product.
? What does planning poker help with?
+ Estimating together, with the knowledge of the whole team
- Finding the author of a defect without a long meeting
- Choosing the test tool
- Ordering the test cases by risk
> It is a form of Wideband Delphi: everyone estimates alone, and then the team discusses differences.
? Regression tests are ordered so that the one with the most coverage runs first. What is this called?
+ Coverage-based prioritization
- Risk-based prioritization
- Requirements-based prioritization
- Exit-based prioritization
> Risk-based uses the risk analysis, requirements-based the priority of the requirements.
? 100 tests are planned, 80 were run and 60 of them passed. What can you report?
+ 80% were run, and 75% of these passed
- 60% were run, and 80% of these passed
- 75% were run, and 60% of these passed
- 80% were run, and 60% of these passed
> 80 of 100 were run. 60 of 80 are 75%.
? Who can use a defect report?
+ Developers, testers and managers, each for a different purpose
- Only the developer who repairs the defect and the tester who found it
- Only the test manager
- Only the customer
> It helps to repair the defect, to follow the quality, and to improve the process.
@@ chapter 6 | Test tools
? What is a risk of test automation?
+ The effort to maintain the scripts is underestimated
- The tests run in exactly the same way each time they are started
- Results are ready more quickly
- Coverage can be measured
> Other risks are wrong expectations, wrong use and too much trust in the tool.
? Which tool supports static testing?
+ A tool that checks the code against rules without running it
- A tool that sends 1000 requests per second
- A tool that clicks through the shop and compares the pictures of the pages
- A tool that fills the test database
> Static analysis looks at the code without executing it.
? What is a benefit of test automation?
+ People save time with repeated work
- Unusual defects are always found, also without ideas from people
- Test cases need no expected results
- Testers do not need to think about risks
> Repeated checks become cheap and consistent, and people have time for new and deeper tests.
? Your team buys a tool, and after a month nobody uses it. What would have helped most?
+ A small trial, training and a realistic goal at the beginning
- A more expensive licence
- Automating all regression tests of the product in the first week
- Removing all manual tests
> A tool does not bring success by itself. People must be able to use it, and it must fit the work.
