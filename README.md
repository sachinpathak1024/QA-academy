# QA Academy

Learn software testing by doing the real work: **manual testing, automation and AI testing, for web, Android and iOS**. Everything runs on your own laptop, and it works without internet after the first start.

![The Today page](docs/img/today.png)

| Find bugs and report them | Work with a team |
|---|---|
| ![A bug hunt](docs/img/bug-hunt.png) | ![The ticket board](docs/img/board.png) |
| **Code in the browser** | **Start page** |
| ![A lab with editor and terminal](docs/img/lab.png) | ![The login page](docs/img/login.png) |
| Career paths | Skill map |
| ![Career paths](docs/img/roles.png) | ![The skill map](docs/img/skills.png) |
| Exam practice | Talk practice |
| ![A practice exam](docs/img/exam.png) | ![A talk with a developer](docs/img/talk.png) |

## What is inside

| | |
|---|---|
| **131 lessons** | Manual testing, 28 testing types, Linux, Git, SQL, API, Python, Java, JavaScript, Selenium (Python and Java), Cypress, Playwright, mobile and Appium, CI/CD, AI in testing, hardware and IoT, career |
| **119 hands-on labs** | Real commands and real tests in a safe container. Your tests are checked against planted bugs. Each lab has three hints and a full solution. |
| **ShopLab** | A practice shop with a website, an API, a phone app and a chatbot. It has 33 bugs that the labs switch on and off. |
| **Notes** | Revision notes in points for all 19 topics, page by page with diagrams and Hinglish lines, printable |
| **Speak in interviews** | 50 answers in three lengths (30 seconds, 2 minutes, deep) with follow-up questions and mistakes to avoid, a timer with optional recording, five company types, and a plan for the night before |
| **Mind maps and flow diagrams** | 19 mind maps with a game to fill them from memory, 16 large diagrams that explain each step, and 42 pairs for "What is the difference?" |
| **Dashboard with a calendar** | Your week, the next weeks, your numbers, and one click to continue. Bookmarks for lessons, labs and questions. |
| **10 career paths** | Choose the job you want. You see its tools, the steps in order, and the skills that are still missing. |
| **Exam practice** | Two full practice exams with a clock and the split of the Foundation Level 4.0, with explanations. Our own questions. |
| **Talk practice** | Eight difficult talks at work: developer, product owner, customer, HR. |
| **Skill map, badges, challenges** | See what you can do, prove it under time pressure, and print one page for employers. |
| **Ticket board** | A simulated team: product owner, manager, lead, developer and DevOps. Stories, bugs, sprints, stand-ups and a burndown chart. |
| **DevOps room** | Environments, releases, monitoring, rollback and hotfix drills |
| **Interviews** | 210 questions, each with an easy answer in ticked points, a short answer to say, a detailed explanation and a Hinglish line to remember; timed mock interviews, HR rounds, CV builder, job tracker |
| **Study plans** | 12, 6, 3, 2 and 1 week. Paste a job description, and the plan adds the missing topics. |

An **AI mentor** is optional. It runs on your own laptop, for free, and nothing you write leaves the computer. Without it all lessons, labs, hints and solutions work as well.

## Start in three steps

**You need:** Windows 10/11 or Ubuntu 22.04 and newer, 8 GB of memory, 15 GB of free disk (30 GB with an AI model), and internet for the first start.

### 1. Install Docker

Docker runs the complete app in closed boxes, so you do not install Java, Python, browsers and databases yourself.

| Your computer | Guide for beginners, step by step |
|---|---|
| **Windows** | [Install on Windows](docs/install-windows.md): virtualization, WSL, Docker Desktop, Git |
| **Ubuntu** | [Install on Ubuntu](docs/install.md): the latest Docker Engine and Docker Compose |

You have Docker already? Check it: `docker compose version` must print version 2.20 or newer, and `docker --version` should print 28 or newer.

### 2. Get the app

```bash
git clone https://github.com/sachinpathak1024/qa-academy.git qa-academy
cd qa-academy
```

No Git? Click **Code → Download ZIP**, extract it, and open a terminal in that folder.

### 3. Start everything with one command

Choose **one** line by the memory of your laptop. It is the same in PowerShell and Ubuntu.

| Your laptop | Command | AI model |
|---|---|---|
| **any, without AI** | `docker compose up -d` | none |
| **8 GB** | `docker compose -f ai-8gb.yaml up -d` | Gemma 3, 1B: quick, simple answers |
| **12 GB** | `docker compose -f ai-12gb.yaml up -d` | Llama 3.2, 3B: better with code |
| **16 GB** | `docker compose -f ai-16gb.yaml up -d` | Qwen 3.5, 4B: good answers, also in Hinglish |
| **24 or 32 GB** | `docker compose -f ai-32gb.yaml up -d` | Gemma 4, E4B: the biggest one |

Not sure? Take the first line. You can change it at any time, and your progress stays.

The first start takes 10 to 40 minutes, because it downloads all tools. Then open **http://localhost:4000** and create your account. Inside the app, the page **How to use** shows where to start.

| Later | Command |
|---|---|
| stop, and keep everything | `docker compose stop` |
| start again | the same line as before |
| see what is running | `docker compose ps -a` |
| update | `git pull`, then your line with `--build` at the end |

More commands, backup and removing: [Docker guide](docs/docker.md). Which model is good for what: [AI models](docs/ai-models.md). Something is wrong: [Problems and solutions](docs/troubleshooting.md).

**Ubuntu and WSL** also have a helper: `./qa install` installs Docker, `./qa start auto` chooses the model for your laptop, and `./qa doctor` finds problems.

## Honest limits

- The phones in the labs are **simulated**. Appium scripts run against a program that answers like an Appium server. Try them on a real phone too: [real Android phone](docs/real-android-phone.md). Real iOS automation needs a Mac.
- Cypress tests are written in JavaScript. Cypress does not support Python or Java.
- The certificates show practice in this app. They are not official and not connected to ISTQB.
- `minici` runs the basic parts of GitHub Actions and Jenkins files. It is made for learning and does not replace them.

## Documentation

[Install on Windows](docs/install-windows.md) · [Install on Ubuntu and Mac](docs/install.md) · [Docker guide](docs/docker.md) · [AI models](docs/ai-models.md) · [Learner guide](docs/learner-guide.md) · [Problems and solutions](docs/troubleshooting.md) · [Architecture](docs/architecture.md) · [Write lessons and labs](docs/write-content.md) · [Contributing](CONTRIBUTING.md) · [Security](SECURITY.md)

## Licence

The code is under the [GNU AGPL v3 or later](LICENSE). The lessons, labs and questions in `content/` are under [CC BY-SA 4.0](content/LICENSE). The fonts Figtree and JetBrains Mono are under the SIL Open Font License. The 3D pictures are Fluent Emoji by Microsoft (MIT), and the photos are free to use: see [pictures](docs/pictures.md). The diagrams were made for this project.
