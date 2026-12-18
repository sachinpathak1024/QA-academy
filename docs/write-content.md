# Write lessons and labs

All content is text in `content/`. Run `./qa start` after a change. The app does not start when a file has a mistake, and `./qa logs app` shows the reason.

**Language:** short sentences, common words, one idea in each sentence. Explain a new word the first time, and add it to `glossary.json`.

## Lessons: `content/modules/NN-name.md`
The first line is JSON: `id`, `title`, `icon`, `group` (`base`, `auto`, `career`), `about`. With `"extra":true` the module is not needed for the certificate of the full course. Then parts that start with `@@`:

```
@@ lesson my-id | Title | must | 25
Markdown text. Tags: must, should, good. The number is minutes.
@@ quiz
? The question
- wrong answer
+ right answer
> Why it is right
@@ questions
Q[junior]: An interview question?
A: The answer. Put the **important words** in bold. The mock interview looks for them.
@@ notes
- One-page notes
```

Levels: `junior`, `mid`, `senior`. Add a round after a comma: `Q[mid,hr]`. Rounds: `technical`, `scenario`, `coding`, `screening`, `manager`, `hr`, `offer`.

## More detail and Hinglish: `content/deep/NN-name.md`
The first line is JSON with the module: `{"module":"api"}`. These files add to the lessons and questions of `content/modules/`:

```
@@ deep api-http
Markdown. It is shown below the lesson under "In detail", and its reading time is added.
@@ yaad api-http
- Hinglish points to remember. Use Latin letters, and put the **key words** in bold.
@@ lesson api-new | Title | should | 30
A new lesson. It comes after the other lessons of the module, and it needs its own `@@ yaad`.
@@ quiz
@@ questions
More questions, in the same format as above. The numbers continue: api-8, api-9 ...
@@ why api-1
The detailed answer to question 1.
Yaad: One Hinglish line to remember.
```

An unknown lesson or question ID is an error, and the app does not start.

## Easy answers: `content/easy/*.md`
Each lesson and each interview question needs one block. It is the first thing that a learner reads.

```
@@ easy api-2
401: who are you? 403: I know you, but no.
- **401**: no login or a bad token. Logging in helps.
- **403**: logged in, but not allowed.
Example: Admin page: no badge gives 401, the wrong badge gives 403.
```

The first line is the answer in one sentence. Then three to six points: a bold key word and a few words, one line each. Then one example from real life. A lesson also has one quick question at the end, in the quiz format, with three options and one right answer. Write numbers and statistics only when you can name the source.

## Pictures and diagrams: `content/visuals/*.md`
Each lesson has one picture and at least one diagram. The first diagram is also shown in the Hinglish summary.

```
@@ art api-http | 🍽️ | plates | The sentence on the photo
@@ fig api-http | flow | Title of the diagram | api-1 api-4
🔐 Log in | the answer has a token
📨 Ask | with the token
```

`art`: an emoji (shown as a 3D picture), then if you like a photo from `web/public/pics/photo/` and its sentence. `fig`: the kind, the title, and if you like the interview questions that show it too. One line is one box: `emoji Label | note`.

| Kind | Use it for | Lines |
|---|---|---|
| `flow`, `time` | Steps, dates | `emoji Label \| note`. In `time` the date comes first. In `flow` a line with `<` is the way back. |
| `cycle` | Something that repeats | Same, and `center: text` |
| `venn` | What two or three things share | `A \| Title \| note`, then `B`, `C`, and `AB` or `ABC` |
| `nest`, `stack`, `pyramid` | One inside the other, layers, amounts | `Label \| note`, from outside or top |
| `versus` | Comparing 2 to 4 things | `emoji Title \| point; point` |
| `matrix` | Two questions with two answers | `x \| left \| right`, `y \| top \| bottom`, then four boxes |
| `range` | Boundary values | `10 \| ok \| highest` or `11 \| no \| just above` |
| `word` | A word made of first letters | `R \| Role \| note` |
| `bars`, `waves` | Amounts, curves | `Label \| 0 to 100 \| text \| colour 0 to 5`, `Label \| 1 5 9 \| note` |
| `tree` | Parts of parts | `- text`, two spaces for each level |
| `talk` | Who sends what to whom | `who \| A \| B`, then `1>2 \| text` |
| `parts` | The parts of a command | `code \| meaning` |
| `grid` | A table. `+` is green, `-` is red | The first line is the heading |
| `sets`, `git` | SQL joins, branches | See `01-base.md` |

After a new emoji run `node web/pictures.mjs`. Where the pictures come from: [pictures.md](pictures.md). Add only photos that are free to use, and write them into that list.

In `glossary.json` each word has four parts: word, meaning, module, emoji.

**Study plans** take all `must` items first. `should` and `good` items fill the rest of the time, and what does not fit is listed as an extra. The plans for 3 weeks and less count only the main part of a lesson and not "In detail". After adding `must` items run `node tests/flows.mjs`: it checks that all five plans still fit.

## Labs: `content/labs/*.md`
```
@@ lab my-lab | module-id | Title | code | must | 30
@@ opts
{"run":"pytest -q","mutants":["qty-11"],"entry":"test_x.py"}
@@ brief
What to do.
@@ hint
@@ hint
@@ hint
@@ solution
Explanation and common mistakes.
@@ file test_x.py          (a starting file)
@@ solved test_x.py        (the solution)
```

| Kind | Needs |
|---|---|
| `exercise` | `@@ ask` with questions like in a quiz. `= answer \| other answer` is a text field. |
| `hunt`, `phone` | `opts.bugs` and `opts.find` |
| `terminal` | `@@ check`: a bash script. Exit code 0 means passed. Its output is shown to the learner. `@@ solve`: the solution as a script. `@@ setup`: prepares the folder. |
| `code` | `opts.run` and `opts.mutants`, or `@@ check` with `"noRunCheck":true` |

More options: `tier: "full"` (needs browsers or Java), `must` and `mustNot` (lists of `[regular expression, message]`), `timeout` in milliseconds, `after` (a command that runs after the test, for example to check that an order exists).

## Mind maps, flow diagrams, differences
`content/maps.md`: one map for each module. Each word may be there only once.
```
@@ map api
# 📨 Methods | api-http          (branch | lesson)
- GET | read                     (word | short note)
```
`content/flows.md`: each step needs all four parts. `back:` is for a way back.
```
@@ flow bug-life | 🐞 | Life of a bug | manual | manual-bugs | One sentence
# 📝 New | Tester
what: What happens.
wrong: What can go wrong.
ask: The question? => The answer.
back: Rejected, if it is a duplicate.
```
`content/pairs.md`: two to five rows.
```
@@ pair smoke-sanity | types | 💨 Smoke test | 🔎 Sanity test
Question | Does the build live at all? | Is this one change fine?
Say: One or two sentences for the interview.
Yaad: One Hinglish line.
```

## Notes: `content/notes/*.md`
One file for each topic. Each `#` heading is one page. Write short points: the key word in bold, then its meaning.
```
@@ note api
# 📨 Methods and status codes
- **GET**: read. **POST**: create.
## Status codes            (a small red heading)
1. Numbered steps work too.
> 4xx = your request is wrong      (a key line in the middle)
fig: api-http 1                    (diagram 1 of the lesson api-http)
yaad: One Hinglish line.
```

## Spoken answers and company types
`content/speak.md`: the id is an interview question that exists in a module. The short answer has 40 to 80 words. The long answer is the short one plus the parts.
```
@@ say manual-1
30: The answer for 30 seconds.
- Name of the part | Two or three spoken sentences.
? Follow-up question => Answer
! Mistake => What to say in its place
```
`content/companies.md`: `look:`, lists with `#` and `-`, `questions:` with ids from `speak.md`, and `ask:` for questions to the company.

## Exam questions: `content/exam.md`
Each chapter starts with `@@ chapter 1 | Title`. The questions use the quiz format with four options and one right answer. The first half of a chapter belongs to exam A, the second half to exam B, so each chapter needs exactly twice the official number: 16, 12, 8, 22, 18, 4. Write your own questions. Never copy real exam questions or the official sample exams. Make wrong answers about as long as the right one.

## Talks: `content/talks.md`
```
@@ talk my-id | Title | Name | 🧑‍💻 | Job | The goal of the learner
One or two sentences about the situation.
: What the other person says
+2 The best answer => The reaction || Why it is good
+1 An okay answer => The reaction || What is missing
+0 A bad answer => The reaction || What it destroys
```
Each line of the other person needs exactly one answer with 2, 1 and 0 points. The app mixes the order.

## Career paths: `content/roles.json`
`modules` is the order of the steps, `talks` are ids from `talks.md`, and `exam` adds the practice exam. `day` uses the format `🔍 Title | detail`.

After new emojis run `node web/pictures.mjs`.

## A new planted bug
1. Add it to `shoplab/bugs.json`. `rule` is the rule number. `did` lists the right choices for the question "What did the shop do?" (`allowed`, `refused`, `wrong`, `missing`, `leak`, `error`). `signs` is a list of patterns (regular expressions, small letters). A report must match all of them, and the last one describes what goes wrong. `fine` is an optional pattern for the right behaviour, for example "is refused". A report that matches it is not this bug. Add two or three sample reports to `tests/matching.mjs`, and run it.
2. Build it into `shoplab/server.mjs` with `has('my-bug')`. If the page needs to know it, add it to `ui-flags`.

## Check your work
```bash
node tests/verify-labs.mjs my-lab
```
