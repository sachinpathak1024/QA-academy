{"id":"career","title":"Career and interviews","icon":"🚀","group":"career","about":"From CV to first day: every hiring round, HR questions, soft skills and salary."}
@@ lesson career-cv | A CV and profiles that get calls | must | 30
A recruiter looks at a CV for a few seconds, and a program (**ATS**, applicant tracking system) often reads it first.

### Rules
- One or two pages, simple layout, no text inside pictures, saved as PDF.
- Use the **same words as the job description**, if they are true for you. Write "Selenium WebDriver" and not only "automation".
- Start each point with an action and end with a result.

| Weak | Better |
|---|---|
| Responsible for testing | Tested a payment module with 120 test cases and reported 45 bugs, 6 of them critical |
| Knows Selenium | Built 15 Selenium tests in Python with Page Objects, running in GitHub Actions |

Use only numbers you can explain in an interview.

### Order
Name and contact, two-line summary, skills, experience, projects (your GitHub link), education, certificates.

### LinkedIn and Naukri
- Headline: "QA Engineer | Manual and API testing | Selenium, Python | Learning AI testing"
- Use the important words in the summary and in the skills.
- On Naukri, update the profile often and set the notice period correctly. Recruiters filter by it.
- Write one short post each week about something you learned.

### A referral message
> Hi Neha, I saw that your team is looking for a QA engineer (job ID 4521). I have 2 years of manual testing and built a Selenium project: [link]. Would you be open to referring me, or telling me what the team looks for? Thank you either way.

Open the **CV builder** page to write your CV and compare it with a job description.
@@ lesson career-rounds | Every hiring round, in order | must | 25
| Round | Who | What they want to know | Your preparation |
|---|---|---|---|
| 1. **Screening call**, 10 to 20 minutes | Recruiter | Does the profile fit? Notice period, salary, place | Introduction, salary range, questions |
| 2. **Online test** | Computer | Basics, sometimes coding | Quizzes, easy coding tasks |
| 3. **Technical round 1** | Engineer | Test cases, SQL, API, Git, tools | Interview questions by topic |
| 4. **Technical round 2** | Senior or lead | Framework, scenarios, live coding | Your project, scenarios |
| 5. **Manager round** | Manager | Teamwork, priorities, conflict | STAR stories |
| 6. **HR round** | HR | Motivation, salary, start date | HR questions |
| 7. **Offer** | HR | Agreement | Compare, ask, get it in writing |

Small companies join rounds. Always ask: "What are the next steps?"

### On the day
Test camera, microphone and internet one hour before. Keep the CV, the job description and water near you. If you do not know something, say: "I have not used this yet. I know X, which is similar, and I would start by..." Guessing with confidence is worse than honesty.

### Ask them
- How is testing organised, and when does a tester join a story?
- How much is automated, and what is planned?
- What should the new person reach in the first three months?
@@ lesson career-star | Honest stories with STAR | must | 25
Managers ask: "Tell me about a time when..." Answer with **STAR**:

- **S**ituation: one sentence about the place
- **T**ask: what you had to do
- **A**ction: what **you** did (say "I", not "we"). This is the longest part.
- **R**esult: what changed, with a number if you have one, and what you learned

### Example
"**S**: Two days before a release the coupon feature was changed. **T**: I had to test it without a written rule. **A**: I asked the product owner three questions, made a decision table, and found that one coupon could be used twice. I showed it to the developer on a call. **R**: It was fixed the same day. Since then we write coupon rules as a table."

### Stay honest
Use real work or say clearly that it was a **practice project**: "In my ShopLab project I...". Do not invent companies, projects or years. Interviewers ask three more questions, and background checks are normal.

### Prepare five stories
1. A bug you are proud of
2. A conflict with a developer
3. A mistake, and what you learned
4. Too little time
5. Something new you learned alone
@@ lesson career-soft | English, stand-ups and difficult talks | should | 25
### Simple English is good English
Short sentences. One idea each. Useful phrases:

| Situation | Say |
|---|---|
| You did not understand | "Sorry, could you repeat the last part?" |
| You need time | "Good question. Let me think for a moment." |
| You disagree | "I see it differently. The requirement says..." |
| You are blocked | "I am blocked by SHOP-104. I need test data from the dev team." |
| You finish | "In short: the cart works, two bugs are open, and checkout is not tested yet." |

Practise aloud for five minutes a day. Record yourself, listen, and repeat.

### Talking to developers about bugs
Say "The cart shows a negative total when I enter -1", and not "Your code is wrong." Show it on a call. Thank them for the fix.

### Time management
Choose the three most important tasks in the morning. Work in blocks of 25 to 45 minutes. Tell your lead **early** when something will be late.

### Confidence
Keep a list of everything you finished: labs, bugs, tests. Read it before an interview. Being nervous is normal. Preparation is the only real help.
@@ lesson career-offer | After the interview: offer, salary, first 90 days | should | 25
### Same day: a thank-you email
> Subject: Thank you, QA Engineer interview
> Hi Rohit, thank you for your time today. I liked the discussion about your API tests. It confirmed that I want to join the team. Please tell me if you need anything else. Regards, Ravi

No answer after the promised date? Wait two working days, then send one friendly question.

### Salary
- Find the normal range for your city, experience and tools on salary sites.
- Let them name a range first, if possible. If you must, give a **range** with your goal near the bottom.
- "Based on my skills in manual, API and automation testing, I expect between X and Y. I am flexible for the right role."
- Look at the full package: fixed and variable part, insurance, notice period, remote days.
- Get the offer **in writing** before you resign.
- Be careful if a company asks you for money or documents such as original certificates. Real employers do not ask for a fee.

### After a "no"
Ask for one thing to improve. Add the questions you could not answer to your mistakes list the same day. A "no" is for one job on one day.

### First 90 days
- **Days 1 to 30**: learn the product and the people, run the test cases, ask questions, write down answers
- **Days 31 to 60**: own one module, improve its test cases, report good bugs
- **Days 61 to 90**: automate one boring task and show it to the team
@@ quiz
? What does the R in STAR mean?
- Reason
+ Result
- Review
> End with what changed and what you learned.
? You do not know the answer in an interview. What is best?
- Guess with a strong voice
+ Say it, and explain how you would find out
- Stay silent
> Interviewers test honesty and thinking.
? When should you resign from your current job?
- After a good interview
+ After you have the written offer
- Before you apply
> Spoken offers can change.
? A "company" asks for a fee before the interview. What do you do?
+ Stop, it is a typical fraud
- Pay quickly
> Real employers do not ask candidates for money.
@@ questions
Q[junior,screening]: Tell me about yourself.
A: One minute, in three parts. **Present**: "I am a QA engineer with ... years in manual testing." **Past**: one **result** with a number. **Future**: "Now I am learning automation, I built a **project** with ..., and your role **fits** because ..." No family history, no reading of the CV.
Q[junior,screening]: Why are you looking for a change?
A: Speak about the **future**, not about problems. "I learned a lot about manual testing. Now I want to work with **automation** and grow, and this role has both." Never speak **badly** about your employer.
Q[junior,screening]: What is your notice period?
A: Give the **exact** time from your contract and say if a **shorter** time is possible. "It is **60 days**. I can ask for an earlier release after I have the offer."
Q[junior,screening]: What is your expected salary?
A: Give a **range** based on the **market**: "For this role in this city I expect between X and Y. I am **flexible** for the right role. May I ask which **budget** you planned?"
Q[junior,screening]: Are you open to working from the office or moving to another city?
A: Be **honest** now, or it becomes a problem later. "Yes, from next month", or "I prefer **hybrid**. How many **days** in the office do you expect?"
Q[junior,hr]: What are your strengths?
A: Choose **two** that fit the job, with **proof**. "I am careful with **details**: I found a rounding error in an invoice that three people had missed." Not a list of ten words.
Q[junior,hr]: What is your weakness?
A: A **real** but not dangerous one, and what you **do** about it. "I was slow in **automation**. So I study two hours a day and finished 15 tests in my project." Not "I work too hard".
Q[junior,hr]: Why should we hire you?
A: Connect **three** of their **needs** with your proof. "You need manual testing, API testing and someone who can grow in automation. I do the first two **today**, and here is my **project** for the third."
Q[junior,hr]: Why do you want to work here?
A: Show that you **read** about them: the **product**, a recent feature, the way of testing in the job description. Then say what you can **add** and **learn**.
Q[junior,hr]: Where do you see yourself in five years?
A: A **realistic** direction: "I want to be a strong **automation** engineer who can also guide new **testers**." It should be possible **in this company**.
Q[mid,hr]: You have a gap in your career. What happened?
A: Short and **true**, without shame. "I took **eight months** for my family. Since March I have been studying automation every day. This is the **project** I built." Then move to the **present**.
Q[mid,manager]: Tell me about a conflict with a developer.
A: Use **STAR**. The bug was **rejected**; I **listened** first, showed the **steps** and the **requirement**, and asked the **product owner** about the unclear rule. Result: we agreed, and now we **clarify** such rules in refinement.
Q[mid,manager]: Tell me about a mistake you made.
A: Choose a **real** one with a **lesson**. "I closed a bug without testing the second browser. A customer **found** it. I **told** my lead the same day, and I added a browser **checklist**. It did not happen again."
Q[mid,manager]: You have three urgent tasks and time for one. What do you do?
A: I ask about **impact** and deadline, suggest an **order**, and let the **lead** or product owner confirm it. I say clearly what will be **late**, so nobody is surprised.
Q[mid,manager]: How do you learn something new?
A: Give a **real example** with a **plan**: "I learned Selenium in 12 weeks: **daily** practice, small tests, then one project. When I am stuck I use the documentation, then I **ask**."
Q[mid,hr]: Do you have other offers?
A: Be **honest**, without names if you like. "Yes, I am in the **final round** with one more company. Your role is my **favourite** because ... I must answer them by **Friday**."
Q[mid,offer]: The offer is lower than you expected. What do you say?
A: Thank them first. "I am **happy** about the offer. Based on my **skills** and the **market**, I hoped for X. Is there room to **move**?" Then be quiet and wait. Also ask about **review** dates and other **benefits**.
@@ notes
- **Introduction**: present → past result → future. One minute.
- **STAR**: situation, task, **action (I)**, result.
- Rounds: screening → test → technical 1 → technical 2 → manager → HR → offer.
- Weakness = real + what you do about it. Never speak badly about an employer.
- Salary: range from the market. Offer in writing before you resign.
- Five stories: proud bug, conflict, mistake, little time, learned alone.
- Thank-you email on the same day.
