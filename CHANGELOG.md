# Changelog

## 2.4.0
- **Speak in interviews:** 50 questions with an answer for 30 seconds, for 2 minutes, and the deep explanation. Each has follow-up questions and mistakes to avoid.
- **Practice with a timer:** answer aloud, then compare point by point. Recording is optional and never leaves the browser.
- **Company types:** service company, product company, startup, bank, and global centre, with rounds, questions, and what to ask them.
- **The night before the interview:** one calm page with a 90-minute plan, ten answers and a packing list. The study plan and the Today page link to it.
- New badge "Clear voice".
- **Notes:** all the theory as a book with pictures. One chapter for each topic, with the mind map, every lesson, "Do not mix up" and short interview answers. Short or full, and printable.

## 2.3.0
- **Mind maps:** each of the 19 topics on one page, with links to the lessons, and a game: fill the empty places from memory.
- **Large flow diagrams:** 16 pictures of real work, for example the life of a bug, a web request, a payment, a pipeline and an incident. Each step shows what happens, who does it, what can go wrong, and an interview question with its answer.
- **What is the difference?** 42 pairs side by side, with a sentence to say and a Hinglish line. With a mode to test yourself.
- Links from topics and lessons, in the search, and print for all of them.

## 2.2.0
- **New Today page:** a week calendar with the work of each day, the next weeks, your numbers in five cards, "Continue learning" with the next step of each topic, and quick links. Without a study plan it suggests 45 minutes a day.
- **Calendar button** at the top of every page.
- **Bookmarks** for lessons, labs and interview questions.
- **Career paths:** search, single topics, and all lessons and labs inside each step. Two new paths: IoT and device tester, QA lead.
- **New module "Hardware, IoT and robots":** 6 lessons, 5 labs, a quiz and 8 interview questions about firmware updates, MQTT, test benches, IP codes and robot safety. It is an extra: the full course certificate does not need it.
- **My skills** has an eleventh skill: devices and IoT.

## 2.1.0
- **Easy answers everywhere:** each of the 202 interview questions and 125 lessons now starts with one clear sentence, short ticked points and an example. The spoken answer, the diagram and the full detail follow below.
- **Quick check:** each lesson ends with one question. Wrong answers can be tried again, and nothing is counted.
- Flashcards and mock interviews show the easy answer too.
- For authors: the folder `content/easy/`.

## 2.0.0
- **Career paths:** eight jobs, from manual tester to SDET. Each one shows a normal day, the tools, the steps in the right order, your progress and the skills that you still need.
- **My skills:** a map of ten skills, measured by labs, quizzes and lessons, with the next best steps, your last 12 weeks, and one page that you can print for employers.
- **Exam practice:** two full exams with a clock and practice for each chapter. Number of questions, time, pass mark and split by chapter are those of the ISTQB Foundation Level 4.0. 80 own questions, each with an explanation.
- **Talk practice:** eight difficult talks, for example with a developer who cannot reproduce your bug, a product owner who wants to release today, an angry customer, and HR. Works without AI.
- **Challenges:** three labs, one clock, no hints.
- **Badges:** 24 badges for real work. You can save each one as a picture.
- Who knows a topic already can take its quiz first: from 80% its lessons count as done.
- The first page shows what is inside before you create an account. The menu has new groups: Prove it, Get the job.
- For authors: `content/exam.md`, `content/talks.md`, `content/roles.json`. For developers: `tests/growth.mjs`.

## 1.3.0
- The complete app starts with one command and without a settings file, in PowerShell, Ubuntu and on a Mac: `docker compose up -d`.
- Four AI sizes: `ai-8gb.yaml`, `ai-12gb.yaml`, `ai-16gb.yaml`, `ai-32gb.yaml`. The model downloads by itself. `ai-own.yaml` uses your own Ollama, and `gpu.yaml` an NVIDIA card.
- All lab tools are installed at the first start. For little disk space: `LAB_TIER=core`.
- The secrets are made by the stack itself and stay in Docker volumes. Older `.env` files continue to work.
- `./qa install` installs the latest Docker from docker.com. `./qa start auto` chooses the model for the laptop.
- An online AI service can be used for the mentor: set `AI_SERVICE_URL`, and add your own key in Settings.
- New guides for Windows, Ubuntu, Docker and AI models.
- Files keep Linux line endings on Windows, so the labs also work after `git clone` there.

## 1.2.0
- New page "How to use": first steps, a growth path of six levels with your own progress, a routine for one day, where to go for what, and help when you are stuck. Each module shows its steps in order and what comes next.
- Each lesson has a picture and diagrams: 175 in total, such as Venn diagrams, 3D pyramids and layers, cycles, timelines and memory words. Many interview questions and flashcards show the matching diagram.
- 27 photos for examples from daily life, and 3D pictures for lessons, modules and glossary words.
- The Hinglish summary is now a page of picture cards. "Test yourself" hides the meanings.
- The glossary has a picture for each word, letters and topics. Lessons have a list of their parts at the side.
- New fonts: Figtree for text, JetBrains Mono for code.

## 1.1.0
- Much more to learn: 125 lessons (was 79), 114 labs (was 68), 202 interview questions (was 128) and 36 new glossary words.
- Each lesson has a part "In detail" with examples, tables and code. Each interview question has a short answer to say and a detailed explanation.
- "Yaad rakho": each lesson and each question has a summary in Hinglish. The Revision page shows all of them, and you can print them.
- Study plans take the most important items first. What does not fit is listed as an extra, and more hours a day bring it into the plan.

## 1.0.1
- `./qa ai use` connects the mentor to a model that is already on the computer (Docker Model Runner or Ollama). Models that think aloud, such as Gemma 4, now answer directly. The mentor knows the open lesson or lab and uses the definitions of the course.
- With two Docker programs on one computer, `./qa` uses the one that has QA Academy.
- New design: light and friendly, with a search for lessons and labs (press `/`), a clear start page, and a button for light or dark colours. Light is the standard.
- Bug reports in simple words are understood much better. The form now asks "What did the shop do?", so a report of correct behaviour is not accepted as a bug. Reports can name the broken rule.
- A rejected bug report can be improved and sent again.
- Planted bugs stay after a restart, in the next sprint, and when two labs are open.
- Many lab checks are stricter about empty solutions and more open to other right solutions.
- `minici` understands `failure()`, `success()`, `cancelled()` and the post blocks of Jenkins.
- New lesson: Docker for testers. ShopLab's menu and buttons are complete in Hindi.
- Two learners who share one browser never see or change the work of each other. Changes are saved when the page closes or the login ends. Better keyboard use, phone layout and page titles.

## 1.0.0
First version: 79 lessons, 68 labs, ShopLab with 33 planted bugs, ticket board, DevOps room, API client, study plans, interview preparation, career tools, certificates, optional AI mentor.
