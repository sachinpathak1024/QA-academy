{"id":"cicd","title":"CI/CD: tests in the pipeline","icon":"🚦","group":"auto","about":"How your tests run by themselves for each change, with GitHub Actions and Jenkins."}
@@ lesson cicd-why | What CI/CD is | must | 25
**Continuous integration (CI)**: each change is built and tested automatically. **Continuous delivery (CD)**: each good build *can* go to production with one click. **Continuous deployment**: it goes to production by itself.

An assembly line with a check after each station. A bad part never reaches the customer.

```
push → build → unit tests → deploy to QA → smoke tests → full regression → approval → production
```

### Which tests run when?
| Moment | Tests | Time |
|---|---|---|
| Each pull request | Lint, unit, API, small smoke set | Under 10 minutes |
| After merge | Deploy to QA, smoke, main journeys | 15 to 30 minutes |
| Every night | Full regression, more browsers | Hours are fine |
| Before release | Performance, security, UAT | Planned |

### A quality gate
A rule that stops the line: "All tests green, coverage above 70%, no critical bug." If the tests are red, nobody can merge.

### How does CI know that a test failed?
By the **exit code**. pytest, Maven, Cypress and Playwright return a number other than 0 when a test fails. This is the whole secret.
@@ lesson cicd-github | GitHub Actions | must | 35
Put a file in `.github/workflows/`, and GitHub runs it.

```yaml
name: tests
on:
  push:
    branches: [main]
  pull_request:

jobs:
  api-tests:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4          # get the code
      - uses: actions/setup-python@v5
        with: { python-version: "3.12" }
      - run: pip install -r requirements.txt
      - run: pytest -q
        env:
          SHOP_URL: ${{ secrets.QA_URL }}

  ui-tests:
    needs: api-tests                        # wait for the job above
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: npm ci && npx cypress run
      - uses: actions/upload-artifact@v4    # keep screenshots
        if: failure()
        with: { name: screenshots, path: cypress/screenshots }
```

| Word | Meaning |
|---|---|
| **on** | What starts it |
| **job** | Runs on its own fresh machine. Jobs run in parallel, unless you write `needs`. |
| **step** | One command or one ready-made action |
| **secrets** | Passwords, kept outside the code |
| **artifact** | A file you keep: report, screenshot, video |

YAML uses **spaces**, never tabs. Two spaces for each level.

In the lab, the command `minici` reads the same file and runs it on your laptop.
@@ lesson cicd-docker | Docker for testers | should | 20
"It works on my machine." Docker solves this problem. It packs a program with everything it needs, so it runs the same way everywhere.

| Word | Meaning |
|---|---|
| **Image** | The package: the program, its libraries and its settings. It never changes. |
| **Container** | A running copy of an image. You can start many, and delete them at any time. |
| **Dockerfile** | The recipe for an image |
| **Registry** | A shop for images, for example Docker Hub |
| **Volume** | A place for data that must stay when the container is deleted |
| **Port** `8080:80` | Port 80 in the container is port 8080 on your computer |

### The commands that a tester needs
```bash
docker run -d -p 8080:80 --name web nginx   # start a container in the background
docker ps                                   # which containers run?
docker logs web                             # what does the program say?
docker exec -it web sh                      # go inside
docker stop web && docker rm web            # stop and delete
docker compose up -d                        # start all parts of an app together
```

### Why testers like it
- You start exactly the **version** that you must test: `docker run shop:1.4.2`.
- Each test run gets a **fresh** database.
- The pipeline and your laptop use the same image.
- Browsers for Selenium come as images too, for example `selenium/standalone-chrome`.

QA Academy itself runs in Docker. Open your Ubuntu terminal (not the lab terminal), and type `docker ps`. You see the parts of this app.

> In a bug report, write the image version. "Latest" can be a different program tomorrow.
@@ lesson cicd-jenkins | Jenkins | must | 25
**Jenkins** is an older tool that companies run on their own servers. The pipeline is in a file named `Jenkinsfile`.

```groovy
pipeline {
  agent any
  stages {
    stage('API tests')   { steps { sh 'pytest -q tests/api' } }
    stage('UI tests')    { steps { sh 'mvn -q test' } }
    stage('Deploy to QA') { steps { sh './deploy.sh qa' } }
  }
  post {
    always { junit 'reports/*.xml' }
  }
}
```

| GitHub Actions | Jenkins |
|---|---|
| workflow | pipeline |
| job / step | stage / step |
| runner | agent |
| secrets | credentials |
| `if: always()` | `post { always { } }` |

Stages run **one after another**, unless you use `parallel`.

### Each tool in the pipeline
| Tests | Command in CI |
|---|---|
| Selenium + Python | `pytest --junitxml=report.xml` |
| Selenium + Java | `mvn test` |
| Cypress | `npx cypress run` |
| Playwright | `npx playwright test` |
| k6 | `k6 run load.js` (thresholds set the exit code) |
| Appium | Needs an emulator or a device farm |

### The pipeline is red. What now?
1. Open the **first** red step, not the last one.
2. Read the error from the bottom.
3. Product bug, test bug or environment problem?
4. Repeat it locally with the same command.
5. Never write "try again" and hope. Write down flaky tests and fix them.
@@ quiz
? How does the pipeline know that your tests failed?
- It reads the log with AI
+ The test command ends with an exit code other than 0
- A tester presses a button
> The same rule works for every tool.
? Where do passwords for the pipeline belong?
- In the YAML file
+ In the secret store of the CI tool
- In a comment
> Anyone who can read the code can read the YAML file.
? What does needs: api-tests do?
+ Waits until that job has passed
- Installs api-tests
- Runs both at the same time
> Without it, jobs run in parallel.
? Which tests run on each pull request?
+ Fast ones: lint, unit, API and a small smoke set
- The full regression for all browsers
- Only load tests
> People stop waiting after about 10 minutes.
@@ questions
Q[junior]: What is CI/CD?
A: **Continuous integration**: each change is **built and tested** automatically. **Continuous delivery**: each good build is **ready** for production. **Continuous deployment**: it goes live **without** a manual step.
Q[junior]: How are your automated tests connected to CI/CD?
A: The pipeline starts on each **pull request**. It installs the tools, runs **API** and **smoke** tests with one command, and the **exit code** decides. If a test fails, the **merge is blocked**. Reports and screenshots are saved as **artifacts**. The full **regression** runs at night.
Q[mid]: What is the difference between GitHub Actions and Jenkins?
A: **GitHub Actions** is a **hosted** service with YAML files in the repository. **Jenkins** runs on your **own server**, uses a **Jenkinsfile** and many **plugins**, and you must maintain it.
Q[mid]: The regression suite takes three hours. How do you make it faster?
A: Run tests in **parallel**, move checks from the UI to the **API**, log in through the API, remove **duplicates** and sleeps, and run only a **smoke** set on pull requests. The full set runs at **night**.
Q[mid]: How do you handle secrets in a pipeline?
A: In the **secret store** of the tool, given to the job as **environment variables**. Never in the **code** or the log. I change them if they **leak**.
Q[mid,scenario]: The pipeline is red, but the developers say the test is wrong. What do you do?
A: I open the **first** failed step and check if it is a **product**, **test** or **environment** problem. I repeat it **locally**. If the test is wrong, I fix it the same day. If the product is wrong, I show the **requirement**. I do not **switch off** the test without a ticket.
Q[senior]: Where do you place quality gates?
A: On the **pull request**: lint, unit and API tests, review. After the **deployment to QA**: smoke. Before **production**: regression, security scan and **approval**. After the release: **monitoring** with automatic **rollback**.
@@ notes
- CI = build and test each change. Delivery = ready. Deployment = automatic.
- **Exit code** decides red or green.
- GitHub: `.github/workflows/x.yml`: on, jobs, steps, `needs`, secrets, artifacts.
- Jenkins: `Jenkinsfile`: pipeline, agent, stages, steps, post.
- PR: fast tests. Night: full regression. Release: performance, security, UAT.
- Red? First red step → read → product, test or environment → repeat locally.
