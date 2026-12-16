{"module":"career"}
@@ deep career-cv
### The six-second test
Show your CV to somebody for six seconds, then take it away. Ask: "What is my job, and what can I do?" If they can't answer, the important things are in the wrong place. They belong in the upper third of page one.

### A summary that works
> QA engineer with 3 years in manual and API testing of a billing product. Strong in SQL and Postman. Since 2026 building automated tests with Selenium and Python ([GitHub link]). Looking for a role with both.

Four facts: experience, strength, what is new, what you want. No "hard-working team player seeking a challenging position".

### How to find numbers if you think you have none
| Question | Possible line |
|---|---|
| How many test cases did you run in a release? | Ran about 200 regression cases in each monthly release |
| How many bugs did you report? | Reported about 15 bugs per month, most of them fixed in the same sprint |
| Did something become faster? | Reduced the smoke test from 3 hours to 40 minutes with a checklist |
| How big was the team? | Only tester in a team of 6 developers |

Write "about" if you don't know the exact number. Never invent one: "How did you measure it?" is a normal next question.

### Moving from manual to automation
Don't hide the manual years, and don't call yourself a senior automation engineer after one course. Put the skills in groups: **Professional**: manual, API, SQL, Jira. **Project work**: Selenium, Python, GitHub Actions. This is honest, and it's a good story too.

### Mistakes that cost the interview
A spelling mistake in "Selenium". A list of 40 tools. The photo, the religion, the father's name and the passport number (they are not needed, and it's private data). An email address such as `coolboy1999@`. A GitHub link to an empty profile.

### Adapt it in ten minutes
Keep one long master CV. For each job mark the important words of the description, move the fitting points up, and take the same words. Send it as `Firstname-Lastname-QA.pdf`.
@@ yaad career-cv
- Recruiter **6 second** dekhta hai. Page 1 ke **upar wale hisse** mein sab important.
- Har point: **kaam + result + number**. "Responsible for testing" mat likho.
- Number invent mat karo, "kaise naapa?" zaroor poochenge.
- Manual ke saal **chhupao mat**. Professional skills aur project skills alag likho.
- **JD ke shabd** use karo (agar sach hai), ATS wahi dhoondhta hai.
- Photo, father's name, religion, passport number ki zaroorat **nahi**.
@@ deep career-rounds
### What really happens in each round
**Screening call.** It often comes without warning. If you are on the bus, say: "I'm interested. Can we talk at 5 pm?" Keep three notes on your phone: your 30-second introduction, your notice period, and your salary range. The recruiter isn't technical. They have a list with words, so use the words: "Yes, Selenium with Python, and API tests with Postman."

**Online test.** Usually 60 minutes: multiple choice about testing, SQL, and one or two easy coding tasks. Read all questions first, do the easy ones, then come back.

**Technical round 1.** Typical order: introduction → your project → bug life cycle, severity and priority → test cases for an everyday thing → a SQL query → API status codes → a small coding task. Every one of these topics is in this platform.

**Technical round 2.** They go deep in one place. You say "I handled flaky tests", and they ask "How? Show me." So mention only what you can explain.

**Manager round.** It's about how you work with people. They want to hear examples.

**HR round.** It's not a formality. People fail here because of a wrong notice period, a salary shock, or bad words about the last employer.

### When you don't know the answer
Three honest steps: say it, show your thinking, offer something near.
> "I haven't used JMeter. I know the goal: many users at once, then look at p95 and errors. I did it with k6 in a practice project. I would start with the JMeter documentation for a simple HTTP test."

### Read the room
Short answers for short questions. After two minutes ask: "Shall I go deeper?" If the interviewer writes a lot or looks away, it doesn't mean that you are bad.

### After each interview: ten minutes
Write down every question you remember. Mark the ones where you were weak. After five interviews you have the best question list for your market, and it belongs only to you.
@@ yaad career-rounds
- Rounds: **Screening → Online test → Tech 1 → Tech 2 → Manager → HR → Offer**.
- Screening call achanak aata hai: **intro, notice period, salary range** phone mein note rakho.
- Sirf wahi bolo jo **samjha sakte ho**. Har shabd par sawaal aa sakta hai.
- Nahi aata? **Maan lo → soch dikhao → paas ki cheez batao**.
- HR round bhi **fail** ho sakta hai. Purani company ki burai mat karo.
- Har interview ke baad **sab sawaal likho**. 5 interview baad wahi sabse best list hai.
@@ deep career-star
### Build a story step by step
Start with a raw memory: "Once I found a bug in the invoice."

- **S**: "In my last job we had a billing module for 300 customers."
- **T**: "I tested the monthly invoice before each release."
- **A**: "I noticed that some invoices were one rupee too low. I didn't report it at once. I compared 50 invoices with a SQL query and saw that it happened only with three or more items and a discount. I wrote the rule into the ticket, so the developer found the rounding in ten minutes."
- **R**: "It was fixed before the release. I added the query to our regression checklist, and it found one more problem later."

The **A** has four sentences and the others have one or two. That is the right balance.

### Which story for which question?
| They ask about | They want to hear |
|---|---|
| Conflict | That you listen, use facts, and stay friendly |
| Mistake | That you admit it, act quickly, and change your way of working |
| Pressure | That you choose by risk and speak early |
| Leadership | That you helped others, even without a title |
| Learning | That you do it alone, with a plan |
| Failure | That you are honest, and what you would do differently |

### One story, several questions
The invoice story fits "a bug you are proud of", "attention to detail", "working with developers" and "using SQL". With five good stories you can answer twenty questions. Practise only changing the first and the last sentence.

### Common mistakes
"We did..." for the whole story: the interviewer doesn't know what *you* did. No result. Five minutes of situation. A "mistake" that is really praise ("I worked too hard"). Blaming a colleague by name.

### If you have no job experience
Use a practice project, studies, or volunteer work, and say so. "In my ShopLab project" is fully accepted. An invented job is not, and it ends the interview when they ask the third question.
@@ yaad career-star
- **STAR** = Situation, Task, Action, Result. **Action sabse lamba**, Situation sirf 1 line.
- "**Maine**" bolo, "humne" nahi.
- Result mein number + **kya seekha**.
- 5 achhi stories = 20 sawaalon ke jawab. Bas pehli aur aakhri line badlo.
- Mistake wali story: **maana → turant action → aadat badli**.
- Job experience nahi? "Mere **ShopLab practice project** mein..." bolo. Jhoothi company **kabhi nahi**.
@@ deep career-soft
### A stand-up in 30 seconds
Weak: "Yesterday I did testing, today I will do testing."

Strong: "Yesterday I finished the coupon tests and found two bugs, SHOP-211 and 212. Today I test the checkout. I need the new build for it. Arjun, when will it be ready?"

Ticket numbers, result, next step, and **one clear question to one person**.

### Write messages that get an answer
Bad: "Hi" ... (ten minutes later) "Are you there?"

Good:
> Hi Arjun, a question about SHOP-211. Should SAVE10 also work for products that are already reduced? Example: Yoga Mat, ₹799. I need it by 3 pm to finish today. If I hear nothing, I'll test it as "no".

Context, example, deadline, and what you will do without an answer. One message is enough.

### Saying no without the word no
Your lead brings a new task at 5 pm: "I can do it. Then the regression will be finished tomorrow at noon and not today. Which one is more important?" You show the price and let them decide.

### Bad news early
"The regression will not be finished by Friday. I see it now, on Tuesday: the environment was down for six hours. Option 1: we leave out the low-risk part. Option 2: Meera helps me for one day." News + reason + options. Managers love this.

### Feedback
When you receive criticism: breathe, say thank you, ask for an example, decide later. "Can you show me one bug report that was not clear?" When you give it: in private, about the thing and not the person, with a wish for the future.

### Pronunciation and speed
Your accent is fine. What people don't understand is **speed**. Make a short pause after each sentence. Speak the key word a little louder. Practise with the interview answers in this platform: read them aloud, then close the page and say them in your own words.

### Email phrases
"Please find attached...", "Could you please confirm...?", "Just a short reminder about...", "Thank you for the quick reply." With these four you can write most emails.
@@ yaad career-soft
- Stand-up: **kya khatam + ticket number → aaj kya → blocker kisse chahiye**.
- "Hi" likh ke mat ruko. Ek hi message mein **context + example + deadline**.
- "No" ki jagah: "Kar dunga, par phir **X late** hoga. Kaunsa zyada zaroori hai?"
- Buri khabar **jaldi** do: khabar + kaaran + **2 option**.
- Accent theek hai, bas **dheere** bolo. Har sentence ke baad chhota pause.
- Bug bolo code ke baare mein, **insaan** ke baare mein nahi.
@@ deep career-offer
### Read the offer like a requirement
| Point | Question |
|---|---|
| Fixed and variable | What part is guaranteed? Was the variable part really paid last year? |
| CTC and in-hand | What arrives in the bank each month after deductions? |
| Joining bonus | Must I pay it back if I leave early? |
| Notice period | 30 or 90 days? A long one makes your next change difficult |
| Bond or training agreement | What exactly do I sign, and for how long? |
| Probation | How long, and what is different in this time? |
| Place and shifts | Office days, night shift, possible transfer |
| Title | QA engineer or support? It stays on your CV |

Two offers with the same CTC can differ by many thousands per month in hand. Ask HR for a sample calculation.

### A negotiation, word by word
**HR**: "We can offer 7 lakh."
**You**: "Thank you, I'm happy about the offer. For the skills we discussed, and the market in Pune, I hoped for 8. Is there room to move?"
(Now be quiet. The silence feels long. Let HR speak first.)
**HR**: "Our limit is 7.5."
**You**: "That helps. Could we also agree on a salary review after six months? Then I accept."

Know two numbers before the call: your **goal** and your **limit** (below it you say no, politely).

### Resign well
1. Get the signed offer.
2. Tell your manager in person.
3. Send the short email.
4. Work well until the last day, and hand over in writing.
5. Keep contact. You will meet these people again.

Never take code, data or customer lists with you. Take your knowledge.

### Counteroffer from your old company
They offer more money so that you stay. Ask yourself: did the reason for leaving change? If it was only the salary, it can be fine. If it was learning or the boss, nothing changed.

### Warning signs
Fees for training or a laptop, interviews only by chat, an offer without any interview, pressure to sign today, email addresses from free providers, a request for original certificates or an OTP. Stop, and call the company through the number on its official website.
@@ yaad career-offer
- CTC ≠ bank mein aane wala paisa. **In-hand** poochho.
- Negotiation: **thank you → number + reason → chup ho jao**.
- Do number pehle tay karo: **goal** aur **limit**.
- **Likhit offer** milne se pehle resign **mat** karo.
- Bond, notice period, variable part dhyan se padho.
- Koi **paisa, OTP ya original certificate** maange = **fraud**. Ruk jao.
- Pehle 30 din seekho, 60 tak ek module lo, 90 tak ek cheez automate karo.

@@ lesson career-manual-round | The manual testing round: "Test this lift" | must | 30
"How would you test a pen? A lift? A login page? Google Pay?" They don't want 100 test cases. They want to see **order in your head**.

### The method: Q-F-N-U-E
1. **Q**uestions: for whom, where, which limits? Two or three questions, always first.
2. **F**unction: what it must do, the main journeys.
3. **N**egative: wrong use, limits, failures.
4. **U**sers: usability, accessibility, languages, rights.
5. **E**nvironment: speed, load, security, devices, network.

### Example: a lift
**Questions:** "How many floors? How many people? Is it in a hospital or in an office?"

**Function:** It comes when I press the button. It stops at the right floor. The door opens and closes. The display shows the floor.

**Negative:** Press all buttons. Press the floor where I already am. Stop the door with the hand. One person more than allowed. Power cut between two floors. Emergency button.

**Users:** Braille and voice for blind people. Can a wheelchair user reach the buttons? A child?

**Environment:** Morning at nine, 50 people wait. How long is the waiting time? 24 hours without a break. Two lifts together: does only one come?

Two minutes. Then: "Shall I go deeper into one part?"

### Example: a payment app
**Questions:** limits per day, which banks, offline?

**Function:** send to a number, scan a QR code, history, receipt.

**Negative:** wrong PIN three times, not enough money, amount 0, network is lost **after** the PIN, double tap on Pay, the receiver's account is closed.

The most important case, always: **money leaves, but the receiver gets nothing.** Say how you would check it: transaction ID, status "pending", automatic refund, database of both sides.

**Security:** screenshot of the PIN screen, another phone with the same account, app in the background.

### Things that score
- Ask before you answer.
- Name a technique: "Here I use boundary values: 0, 1, the limit, and one more."
- Set priorities: "With only ten minutes I would test these three."
- Finish with a risk: "The worst case is a lost payment, so I'd begin there."

### Practise
Take one object each day: a traffic light, an ATM, WhatsApp, a water bottle, a food delivery app. Speak for two minutes, and record it.
@@ yaad career-manual-round
- "Pen test karo" ka matlab: dimag mein **order** hai ya nahi.
- Formula **Q-F-N-U-E**: Questions → Function → Negative → Users → Environment.
- **Pehle 2-3 sawaal poochho**, seedha test case mat bolna shuru karo.
- Technique ka naam lo: "yahan **boundary value**: 0, 1, limit, limit+1".
- Payment app ka sabse bada case: **paisa kat gaya, saamne wale ko nahi mila**.
- Ant mein bolo: "Sirf 10 minute ho to main **yeh 3** test karunga."

@@ lesson career-coding | The coding round for testers | should | 35
Testers get easier tasks than developers. About 15 patterns cover most of them. The way you **talk** counts as much as the code.

### Six steps for each task
1. **Repeat** the task: "So I get a text and return it reversed, right?"
2. **Ask** about special cases: empty? capital letters? spaces?
3. **Example** by hand: `"aba"` → true.
4. **Say the idea** before you write.
5. **Write** it, with good names.
6. **Test** it yourself: normal, empty, one element, duplicates. As a tester you must never forget this step!

### The classics in Python
```python
# 1. Reverse a text, check a palindrome
def is_palindrome(text):
    clean = [c.lower() for c in text if c.isalnum()]
    return clean == clean[::-1]

# 2. Count characters
def count(text):
    result = {}
    for c in text:
        result[c] = result.get(c, 0) + 1
    return result

# 3. First character that appears only once
def first_unique(text):
    counts = count(text)
    for c in text:
        if counts[c] == 1:
            return c
    return None

# 4. Duplicates in a list
def duplicates(items):
    seen, twice = set(), set()
    for x in items:
        (twice if x in seen else seen).add(x)
    return sorted(twice)

# 5. Second largest
def second_largest(numbers):
    unique = sorted(set(numbers))
    return unique[-2] if len(unique) > 1 else None

# 6. Missing number from 1 to n
def missing(numbers, n):
    return n * (n + 1) // 2 - sum(numbers)

# 7. Anagram
def anagram(a, b):
    return sorted(a.lower()) == sorted(b.lower())
```

### The same in Java: count characters
```java
Map<Character, Integer> counts = new LinkedHashMap<>();
for (char c : text.toCharArray()) {
    counts.merge(c, 1, Integer::sum);
}
```
`LinkedHashMap` keeps the order, so you find the first unique character easily.

### More topics to practise
FizzBuzz, prime numbers, factorial, sum of digits, swap two variables, sort without `sort()`, find the longest word, remove spaces, read a CSV, count status codes in a log.

### "Can you do it without the built-in function?"
Then they want a loop. Reverse: start with an empty text and add each character **in front**: `result = c + result`.

### How fast is it?
One loop over the data: O(n). A loop in a loop: O(n²). A set or dictionary often turns the second into the first. One sentence about it makes a good impression.

### When you are stuck
Speak. "I need to know if I've seen this number before... a set could help." The interviewer can only help if you talk. Silence for five minutes is the worst answer. A simple slow solution that works is much better than half of a clever one.
@@ yaad career-coding
- 6 step: **Repeat → Ask → Example → Idea bolo → Likho → Test karo**. Tester ho, **test karna mat bhoolo**!
- 15 pattern kaafi hain: reverse, palindrome, count, duplicate, second largest, missing number, anagram, FizzBuzz, prime...
- Ginti = **dictionary / Map**. "Pehle dekha hai kya?" = **set**.
- Built-in mana hai? Loop: `result = c + result`.
- Ek loop = O(n), loop ke andar loop = O(n²).
- Phans gaye to **bolte raho**. Simple chalta hua code > adhoora clever code.

@@ lesson career-firstmonth | Your first month in a new QA job | good | 20
You got the job. Now everything is new, and nobody expects miracles. They expect questions.

### Week 1: look and listen
- Get your access: email, Jira, Git, test environment, chat. Make a list, because something is always missing.
- Use the product like a customer. Write down everything you don't understand. **Your fresh eyes are worth a lot, and they last only for two weeks.**
- Ask each person in the team for 15 minutes: "What do you do? What is difficult at the moment? What do you want from a tester?"

### Week 2: follow a ticket
Take one story and follow it from refinement to release. Draw the way on paper: who does what, where does it wait? Compare it with what you learned in the module *Agile and the real process*.

### Week 3: small results
Run part of the regression. Improve three test cases that weren't clear to you. Report your first bugs in exactly the format of the team, even if you know a better one.

### Week 4: the first talk
Ask your lead: "What should I continue, and what should I change?" Do it before the official review.

### Questions are not a weakness
Try for 20 minutes by yourself. Then ask, with what you tried: "I want to log in on QA. I used the user from the wiki, and I get 403. Did the password change?" Write the answer down. Never ask the same question three times.

### Traps
- "In my old company we did it better." Wait a month. First understand why it is like this.
- Say yes to everything. Then nothing is finished.
- Hide a mistake. Tell it on the same day. Everybody has deleted a test database once.

### A 90-day goal that everybody sees
Find one boring thing that the team does by hand every week: create test data, check a report, compare two files. Automate it with 50 lines of Python, and show it in the demo. This will be remembered longer than 500 test cases.
@@ yaad career-firstmonth
- Week 1: access + product ko **customer ki tarah** use karo. Nayi nazar sirf **2 hafte** rehti hai, sab note karo.
- Week 2: **ek ticket** ko shuru se end tak follow karo.
- Pehle **20 minute khud** try karo, phir poochho (kya try kiya, saath mein batao).
- "Purani company mein behtar tha" **mat bolo**.
- Galti hui? **Usi din** batao.
- 90 din mein ek **boring kaam automate** karo aur demo mein dikhao.

@@ quiz
? "How would you test a lift?" What do you do first?
- Name 30 test cases quickly
+ Ask two or three questions about users and limits
- Say that you only test software
> They look for order and questions.
? You are stuck in a live coding task. What is best?
- Stay silent and think for ten minutes
+ Speak your thoughts aloud and begin with a simple solution
- Leave the call
> The interviewer can only help if you talk.
? When do you resign from your present job?
- After a good final round
- When HR calls with a number
+ After you have the signed written offer
> Spoken promises can change.
@@ questions
Q[junior,scenario]: How would you test a lift (elevator)?
A: First I **ask**: how many floors, how many people, hospital or office? Then **function**: buttons, doors, the right floor. **Negative**: overload, power cut, blocked door. **Users**: wheelchair, blind people. **Load**: the morning rush. I begin with **safety**.
Q[junior,scenario]: How would you test a payment app such as UPI?
A: Main journey: send, receive, **history**. Negative: wrong **PIN**, low balance, double tap. The highest risk: money is **taken** but not **received**, so I test a lost network after the PIN, the **pending** status and the **refund**. Then security and limits.
Q[junior]: What do you do when you don't know the answer in an interview?
A: I say it **honestly**, show how I **think**, and name something **similar** that I know. "I have not used JMeter, but I did load tests with k6. The idea is the same." Then I write the question down and **learn** it.
Q[junior]: Do you have any questions for us?
A: Always **two or three**. "How does a story come to the **tester**?" "How much is **automated**, and what is planned?" "What should I reach in the first **three months**?" I ask about salary and holidays only in the **HR** round.
Q[mid]: You have only manual experience. Why should we take you for automation?
A: I know what to test and **why**, and that is the difficult part. In the last months I **learned** Selenium and API testing and built a **project** with a pipeline. Here is the **link**. I need support at the start, and I **learn** quickly.
@@ why career-1
Time it: 60 to 90 seconds. A ready example:

"I'm Asha, a QA engineer with three years in manual and API testing of a billing product. In my last project I found a rounding error in the discount that affected about 200 invoices, and I added a SQL check that we still use. In the last four months I learned Selenium with Python and built a project with 15 tests that run in GitHub Actions. Your role has API testing and automation, so it fits exactly where I want to go."

Present, past with a result, future, connection. Practise until it sounds free and not read. This is the only question that you can be sure of.
Yaad: Present → Past (1 result + number) → Future → "isliye yeh role fit hai". 60-90 second, family history nahi.
@@ why career-2
The interviewer listens for two dangers: will you leave soon again, and do you speak badly about people?

Translate your real reason into a goal. "No raise for two years" → "I want to grow, and my present role has no next step." "Bad boss" → "I'm looking for a team where testers join early." "Only manual work" → "I want to use automation every day."

If you were laid off, say it simply: "The project ended, and 20 people had to leave." It's common and no shame.
Yaad: Kahan **ja** rahe ho bolo, kis se **bhaag** rahe ho nahi. Burai = red flag.
@@ why career-3
Check your contract before the first call. Words to know: *serving notice* (you already resigned), *last working day*, *buyout* (you or the new company pays for the missing days), *leave adjustment*.

Never promise 15 days if the contract says 60. Offers are cancelled because of that. If you are free now, say "I can join immediately, or after one week." For many recruiters it's a big plus.
Yaad: Contract ke hisaab se **sach** bolo. Buyout ka option poochho. Jhootha waada = offer cancel.
@@ why career-4
Prepare the range from three sources: salary sites, two friends in the field, job advertisements. The lower end of your range must be a number you are happy with, because HR hears only this one.

If they ask about your present salary: say it honestly or move to the expectation: "I'd prefer to talk about the value of this role. My expectation is X to Y." Don't invent a higher present salary, because pay slips are checked.
Yaad: Range bolo, neeche wala number bhi **manzoor** ho. Pay slip check hoti hai, jhooth mat bolo.
@@ why career-5
It's a check if you will really come. If you are not sure, say what it depends on: "Moving is possible. I need about four weeks to find a flat."

Ask back: how many office days, fixed or free, which hours, night shifts for US customers? Better now than in the first week.
Yaad: Sach bolo aur ulta poochho: office kitne din, shift kaunsi, kab se.
@@ why career-6
Formula: strength + proof + use for this job. "I ask questions early. In the last sprint I asked about the refund rule in refinement, and we avoided two days of rework. In a team with short sprints this saves time."

Look in the job description for what they repeat. If it says "communication" three times, one of your two strengths should be this one.
Yaad: 2 strength + saboot + is job mein kaam kaise aayegi. JD dekh ke chuno.
@@ why career-7
Good examples for testers: you go too deep into details (and now you set a time limit), speaking in big meetings (and now you present in each demo), automation was new for you (and now you have a project).

Bad examples: something central to the job ("I'm not careful"), or fake modesty ("I'm a perfectionist"). Show the way: before → what you do → now. One minute is enough.
Yaad: Asli par khatarnak nahi + kya kar rahe ho + ab kitna behtar.
@@ why career-8
Before the interview draw a table with two columns: "They need" (from the job description) and "My proof". Choose the three strongest lines.

Speak about **them** and not about your wishes. "I want to learn" is good, but nobody is hired only for that. Finish with energy: "I could start with your regression tests from the first week."
Yaad: Unki 3 zaroorat + meri 3 saboot. "Mujhe seekhna hai" akela kaafi nahi.
@@ why career-9
Twenty minutes of preparation: the website, the product (install the app and use it!), the last news, LinkedIn pages of the interviewers, reviews of the app.

The best answer of a tester: "I used your app yesterday. The search is very fast. I noticed that the filter is lost when I go back. Is this on purpose?" Say it in a friendly way. It shows interest *and* skill. Almost nobody does it.
Yaad: Unki app **use karke** jao. Ek achhi baat + ek chhota sawaal = sab se alag candidate.
@@ why career-10
They check two things: will you stay for some time, and do you know the career paths? Paths for testers: automation engineer → SDET, test lead → QA manager, specialist (performance, security, AI testing), or product owner.

Avoid: "in your chair", "my own company", "I don't know". A direction is enough, and nobody can see five years ahead.
Yaad: Direction batao: SDET / Lead / Specialist. "Aapki kursi par" mat bolna.
@@ why career-11
Rule: one sentence for the reason, two sentences for what you did since, then back to the job. You don't have to tell medical or family details. "I had a health issue in the family. It's solved" is complete.

Don't hide a gap by changing dates. Background checks compare dates, and a lie is much worse than the gap. Courses, projects and commits from this time are your proof.
Yaad: 1 line kaaran, 2 line kya seekha, phir aaj. Dates mat badlo, background check hota hai.
@@ why career-12
The interviewer looks for: facts instead of feelings, a solution, and respect for the other person. The perfect last line is a change in the process, because it shows that you think further than one bug.

Don't win the story. "Then I proved that he was wrong" sounds bad. "We found that the requirement had two meanings" sounds good, and it's often the truth.
Yaad: Suna → facts dikhaye → PO se poocha → rule clear kiya. Kisi ko neecha mat dikhao.
@@ why career-13
Choose a mistake with a medium size. Not "I once forgot a comma", and not "I deleted the production database". The important part is the time after it: how fast did you tell somebody, and what is different today?

Who says "I make no mistakes" has failed the question. Every tester has missed a bug. The question is what you learned from it.
Yaad: Medium size galti → usi din bataya → process badla. "Main galti nahi karta" = fail.
@@ why career-14
Show the calculation. "A: login is broken in production, all customers. B: a report for tomorrow. C: new test cases. I begin with A, tell the owner of B that it will come at 5 pm, and move C to tomorrow." 

Then the important sentence: "If two have the same importance, I don't decide alone. I ask my lead, because they know the business." Priorities are a decision of the team, and your job is to make them visible.
Yaad: Impact + deadline → order → sab ko batao kya late hoga. Barabar ho to lead decide kare.
@@ why career-15
Tell a true story with numbers: what, how long, how, and the visible result. "I learned SQL joins: one week, 20 minutes a day, 40 tasks. Now I check orders directly in the database."

Good signs for the interviewer: you build something and don't only watch videos, you use the official documentation, you write notes, and you teach others. Show them your GitHub.
Yaad: Kya + kitne din + kaise + result. Sirf video dekhna seekhna nahi hota.
@@ why career-16
Don't invent an offer to create pressure. Recruiters talk to each other, and some ask for proof. If you have none, say: "I'm in the process with two companies. Yours is the most interesting for me, because..."

If you really have one, name your date. It helps the recruiter to make the process faster. Say it in a friendly way and not as a threat.
Yaad: Sach bolo. Offer hai to date batao. Nahi hai to "do jagah process chal raha hai".
@@ why career-17
Silence is your best tool. After "Is there room to move?" count to ten in your head. Many people lose money because they fill the silence with "...but it's also okay".

If the salary is fixed, ask for other things: review after six months, joining bonus, more home office, a budget for courses, a shorter notice period. Get it in writing. And if it's below your limit: say no politely, and keep the contact.
Yaad: Thank you → number + reason → **chup**. Salary fix hai to review, bonus, WFH maango, likhit mein.
@@ why career-18
Time: two minutes, then offer to go deeper. The order counts more than the number. Many candidates start with "press button 1, press button 2", and forget safety, overload and power cut.

Connect it with software: "It is like our checkout. I also test the normal way, the limits, the interruption and many users at once." Then the interviewer sees that you transfer the method.
Yaad: Q-F-N-U-E. Safety pehle. Overload, power cut, wheelchair, subah ki bheed.
@@ why career-19
Explain the worst case in detail, because it separates you from others. After the PIN the network is lost. The app must not say "failed" if it doesn't know. It must say "pending", and ask the server again. The user must not pay twice. After some time the money comes back or arrives, and both sides show the same state.

Name your checks: transaction ID, the bank statement, the history of both users, the time of the refund. Also: a double tap must create one payment (the word is *idempotent*).
Yaad: PIN ke baad network gaya → "Pending" dikhe, "Failed" nahi → double payment na ho → refund aaye.
@@ why career-20
Interviewers sometimes ask difficult questions on purpose, to see this reaction. A confident wrong answer is a danger in a tester, because others rely on what you say.

At the end you can ask: "I didn't know the answer about contract testing. What is the short version?" It shows real interest, and you leave the room smarter.
Yaad: "Nahi pata" + soch + milti-julti cheez + baad mein seekhna. Tukka mat maaro.
@@ why career-21
"No, everything is clear" sounds like no interest. Write five questions before the interview, because some will be answered during the talk.

Very good questions: "What is the biggest quality problem at the moment?" and "Why is this position open?" Listen well. "The last three testers left" tells you more than the whole website. An interview works in both directions.
Yaad: Hamesha 2-3 sawaal. Best: "Abhi quality ki sabse badi problem kya hai?" Salary HR round mein.
@@ why career-22
Turn it around: many automation engineers write perfect code that checks the wrong things. Your manual years gave you the sense for risk. A true comparison: "Learning Selenium took me three months. Learning where bugs hide took me three years."

Then show and don't tell: open your repository and explain one test. Say openly what you haven't done: "I haven't worked with a framework of 1000 tests yet." Honesty makes the rest believable.
Yaad: Manual = **kya aur kyun** test karna aata hai. Project ka link dikhao. Kami bhi sach batao.
