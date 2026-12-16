{"module":"cicd"}
@@ deep cicd-why
### Life before and after CI
**Before:** eight developers work for three weeks. On Thursday they put everything together. Nothing works. Two days of searching, and the tester gets the build on Friday evening.

**After:** each developer brings small changes to main every day. Ten minutes later a machine says "green" or "red". If it is red, only the last small change can be the reason.

So CI is a **habit** (integrate often) plus a machine. A team that has Jenkins but merges once a month does not do CI.

### The stages with their reasons
1. **Lint** (seconds): style and simple mistakes. The cheapest check comes first.
2. **Build and unit tests** (minutes).
3. **API tests** against a fresh environment.
4. **Deploy to QA**, then **smoke**. If smoke is red, the next stages don't run.
5. **UI tests**, in parallel.
6. **Security scan** of the libraries.
7. **Approval** by a person (for continuous *delivery*), then production.

This order is called **fail fast**: find the most problems in the shortest time.

### Delivery or deployment?
One word of difference. Continuous **delivery**: the build is always ready, and a *person* presses the button. Continuous **deployment**: there is no button. Banks often use the first, and many web companies use the second.

### What a tester owns in the pipeline
Which tests run at which stage, how long it may take, the quality gate, and the list of flaky tests. Say in an interview "I looked after the test stages of the pipeline", and explain these four points.

### A gate that makes sense
"100% of the tests must pass" is good only if the tests are reliable. "Coverage must be above 80%" is easy to cheat with tests that check nothing. A better gate: no new critical bug, all smoke tests green, and coverage of the **changed** lines must not go down.
@@ yaad cicd-why
- **CI** = roz chhota change milao, machine turant check kare. **Continuous Delivery** = ready, **button insaan** dabata hai. **Continuous Deployment** = button hi nahi.
- Order = **fail fast**: lint → unit → API → deploy QA → smoke → UI → approval → production.
- Test fail pata chalta hai **exit code** se: 0 = green, baaki = red.
- PR par 10 minute se kam. Full regression **raat** ko.
- Quality gate = shart jo poori na ho to aage nahi jayega.
@@ deep cicd-github
### Read the file like a story
"**When** somebody opens a pull request, take a **fresh** Ubuntu computer, get the code, install Python, install the libraries, and run the tests. If they are green, start a second computer for the UI tests. If those fail, keep the screenshots."

Say the workflow aloud like this in an interview. Then nobody doubts that you understand it.

### More parts that you will meet
```yaml
on:
  schedule:
    - cron: "0 20 * * 1-5"      # 20:00 UTC = 01:30 in India
  workflow_dispatch:             # a button to start it by hand

jobs:
  ui:
    runs-on: ubuntu-latest
    timeout-minutes: 20          # otherwise a hanging test blocks 6 hours
    strategy:
      fail-fast: false           # let the others finish
      matrix:
        browser: [chrome, firefox]
        shard: [1, 2]
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-python@v5
        with: { python-version: "3.12", cache: pip }   # faster installation
      - run: pip install -r requirements.txt
      - run: pytest tests/ui --junitxml=report.xml
        env:
          BROWSER: ${{ matrix.browser }}
          SHOP_PASSWORD: ${{ secrets.SHOP_PASSWORD }}
      - uses: actions/upload-artifact@v4
        if: always()
        with:
          name: report-${{ matrix.browser }}-${{ matrix.shard }}
          path: report.xml
```
The **matrix** makes 2 × 2 = 4 jobs from one description.

### if: the small word with a big effect
| | Runs |
|---|---|
| (nothing) | only if all steps before were successful |
| `if: failure()` | only after a failure |
| `if: always()` | always, also after a failure |

The report step needs `always()`. Without it you get no report exactly when you need one.

### Frequent mistakes
- Wrong indentation. YAML shows it as "mapping values are not allowed here".
- `continue-on-error: true` on the test step: the pipeline can never be red.
- Secrets in pull requests from forks are empty, on purpose, for safety.
- Printing a secret: GitHub hides it as `***`, but not if you changed it, for example encoded it.
- Version `@main` of an unknown action: someone else's change runs with your secrets. Use a fixed version.
@@ yaad cicd-github
- File: `.github/workflows/*.yml`. Structure: **on → jobs → steps**.
- Job = **alag fresh computer**. Parallel chalte hain, `needs` likho to ek ke baad ek.
- **matrix** = ek description se kai jobs (chrome, firefox).
- Report step mein **`if: always()`**, warna fail hone par report hi nahi milegi.
- Password **secrets** mein. YAML mein **tab nahi, 2 space**.
- `timeout-minutes` lagao, `continue-on-error` test par **kabhi nahi**.
@@ deep cicd-docker
### Write a Dockerfile for tests
```dockerfile
FROM python:3.12-slim            # start from a small image with Python
WORKDIR /tests                   # work in this folder
COPY requirements.txt .          # first only the list of libraries
RUN pip install --no-cache-dir -r requirements.txt
COPY . .                         # then the tests
CMD ["pytest", "-q"]             # what runs at the start
```
```
docker build -t shop-tests .
docker run --rm -e SHOP_URL=http://qa.shop.test shop-tests
```
Why copy the requirements first? Docker keeps each step as a **layer**. If only a test changed, the slow installation is taken from the cache. The order of lines makes the difference between five seconds and three minutes.

### docker compose: the whole test system
```yaml
services:
  db:
    image: postgres:16
    environment: { POSTGRES_PASSWORD: test }
    healthcheck:
      test: ["CMD", "pg_isready"]
      interval: 2s
  shop:
    image: shop:1.4.2
    ports: ["8080:80"]
    depends_on:
      db: { condition: service_healthy }
  tests:
    build: .
    environment: { SHOP_URL: "http://shop" }
    depends_on: [shop]
```
`docker compose up --exit-code-from tests` starts everything, runs the tests, and gives you their exit code. Inside, the services call each other by their **name**: `http://shop` and not `localhost`.

### The localhost trap
`localhost` inside a container means **the container itself**. A test in a container that opens `http://localhost:8080` finds nothing, although your browser does. This is the most frequent question of beginners.

### Containers are not virtual machines
A virtual machine has its own complete operating system, needs gigabytes and starts in minutes. A container shares the kernel of the host, needs megabytes and starts in a second.

### Clean up
`docker ps -a` shows stopped containers too. `docker system df` shows how much disk is used. `docker system prune` deletes unused things. Read its question before you say yes. Don't add `--volumes` if you need your databases.
@@ yaad cicd-docker
- **Image** = recipe se bana packet, **Container** = chalta hua packet. Ek image se kai container.
- "Mere laptop par chalta hai" ka ilaaj = **Docker**, sab jagah same.
- Container ke andar **localhost = container khud**. Doosri service ko **naam** se bulao: `http://shop`.
- Dockerfile mein pehle `requirements.txt` copy karo, phir code → cache se fast build.
- VM = poora OS, minutes. Container = kernel share, 1 second.
- Bug report mein `latest` nahi, **exact version** likho.
@@ deep cicd-jenkins
### A pipeline that you can explain line by line
```groovy
pipeline {
  agent { docker { image 'python:3.12' } }      // where it runs
  options { timeout(time: 30, unit: 'MINUTES') }
  parameters {
    choice(name: 'ENV', choices: ['qa', 'staging'], description: 'Where to test')
  }
  triggers { cron('H 1 * * 1-5') }              // each night
  environment {
    SHOP_PASSWORD = credentials('shop-password') // from the safe of Jenkins
  }
  stages {
    stage('Install') { steps { sh 'pip install -r requirements.txt' } }
    stage('Tests') {
      parallel {
        stage('API') { steps { sh 'pytest tests/api --junitxml=api.xml' } }
        stage('UI')  { steps { sh 'pytest tests/ui  --junitxml=ui.xml' } }
      }
    }
  }
  post {
    always  { junit '*.xml'; archiveArtifacts artifacts: 'reports/**', allowEmptyArchive: true }
    failure { echo 'send a message to the team' }
  }
}
```
Parameters give you the button **Build with Parameters**: choose the environment and press start. This is how many companies start regression tests.

### Words around Jenkins
- **Controller and agents**: the controller plans, and the agents work.
- **Job / project**: one thing that Jenkins can do. **Build**: one run of it.
- **Freestyle job**: made by clicking. **Pipeline**: written as code, in Git. Prefer the second, because it has a history and reviews.
- **Plugins**: extensions, for example JUnit, Docker, Allure. Too many old plugins are the most common problem of a Jenkins server.
- **Webhook**: GitHub tells Jenkins "there is a new commit".
- `H` in the cron line means "some minute that Jenkins chooses", so not all jobs start at the same second.

### Blue, yellow, red
Red = failed. Yellow = **unstable**: the build worked, but tests failed. The `junit` step sets this. If your company deploys on yellow, failed tests are ignored. Ask about it, it is a good finding.

### sh hides failures
`sh 'pytest | tee log.txt'` is green even when tests fail, because the exit code comes from `tee`. Write `sh 'set -o pipefail; pytest | tee log.txt'` with bash, or don't use the pipe.
@@ yaad cicd-jenkins
- `Jenkinsfile`: **pipeline → agent → stages → stage → steps → post**.
- **Controller** = manager, **Agent** = kaam karne wala.
- "Build with Parameters" = environment chun ke start karo.
- Red = fail, **Yellow (unstable)** = build theek, par tests fail.
- `post { always { junit } }` = report hamesha.
- Pipeline red? **Pehla red step** dekho, aakhri nahi.
- Freestyle = click se. Pipeline = **code**, Git mein. Pipeline behtar.

@@ lesson cicd-reports | Test reports, artifacts and flaky tests in CI | should | 25
### JUnit XML: the common language
Nearly all tools can write it, and nearly all CI systems can read it:
```xml
<testsuite name="cart" tests="3" failures="1" errors="0" skipped="1" time="2.41">
  <testcase classname="test_cart" name="test_limit" time="0.8">
    <failure message="assert 11 == 10">...</failure>
  </testcase>
  <testcase classname="test_cart" name="test_total" time="0.5"/>
  <testcase classname="test_cart" name="test_hindi" time="0"><skipped/></testcase>
</testsuite>
```
- **failure**: an assertion was wrong. Probably the product or the test.
- **error**: the test could not run, for example the browser did not start. Probably the environment.
- **skipped**: did not run. Look at this number! A suite with 200 tests and 150 skipped is green, too.

### What belongs in the artifacts
The report, screenshots of failures, videos or traces, the log of the application, and the version that was tested. With them you can find the reason without running it again. Set a time after which they are deleted (for example `retention-days: 14`), because videos are big.

### A message that people read
Bad: "Build #4711 failed." Good:
> **Regression QA 1.5.2: 3 of 212 failed** (yesterday 0)
> New: coupon_twice, delivery_limit. Known flaky: search_slow.
> Report: link. Changes since yesterday: 4 commits.

If each night brings an email with 30 failures that everyone ignores, the suite is dead. Repair it or delete tests.

### The life of a flaky test
1. **Discover**: the same commit is once green and once red.
2. **Mark**: move it to a quarantine group. It still runs, but doesn't stop anybody.
3. **Ticket** with an owner and a date.
4. **Repair** the reason, and prove it with 30 runs.
5. **Back** into the normal suite, or delete it.

A quarantine without step 3 is a cemetery.

### Test time is money
Measure the ten slowest tests: `pytest --durations=10`. Often two tests need 30% of the time. Repair these first.
@@ yaad cicd-reports
- **JUnit XML** = sab tools ki common report language.
- **failure** = check galat (product/test). **error** = test chal hi nahi paaya (environment). **skipped** ko bhi dekho!
- Artifacts: report + screenshot + log + **version**.
- Flaky: **pakdo → quarantine → ticket + date → theek karo → 30 baar chalao → wapas**.
- Roz 30 fail wali mail jise sab ignore karein = mari hui suite.
- `pytest --durations=10` = sabse slow 10 tests.

@@ lesson cicd-deploy | Ways to deploy, and a little Kubernetes | good | 25
### Four ways to bring a new version to customers
| Way | How | Good | Not so good |
|---|---|---|---|
| **Recreate** | Stop the old, start the new | Simple | Minutes without service |
| **Rolling** | Server by server | No break | For some time both versions run |
| **Blue-green** | Two complete systems. Switch the traffic | Back in seconds | Costs double |
| **Canary** | 5% of the users first | Problems hit few people | Needs good monitoring |

### What it means for your tests
**Rolling and canary**: the old and the new version work at the same time **with the same database**. So test the mix: a customer starts the order in version 1.4, and the next click goes to 1.5. Is the cart still valid?

**Blue-green**: before the switch, the green system is complete but has no customers. This is the perfect moment for a smoke test in the real environment.

**Feature flags**: the code is there but switched off. Test both positions, *and* what happens when somebody switches during an order. Old flags that nobody removes make chaos: 10 flags are 1024 combinations.

### Smoke tests in production
Yes, people do this, carefully: read-only checks, a special test customer, orders that are marked and don't go to the warehouse. This is also called *synthetic monitoring* when it runs every five minutes.

### Kubernetes for testers
Kubernetes starts and watches containers on many machines. Five words are enough for the beginning:
- **Pod**: one running copy of the program
- **Deployment**: "I want three copies of version 1.5"
- **Service**: one fixed address in front of the pods
- **Namespace**: a separated area, for example `qa`
- **Ingress**: the door from the internet

```
kubectl get pods -n qa                 # are they running?
kubectl logs shop-7d9f-x2x -n qa       # what does it say?
kubectl describe pod shop-7d9f-x2x -n qa   # why does it not start?
kubectl rollout undo deployment/shop -n qa # back to the old version
```
`CrashLoopBackOff` means: the program starts, crashes, and starts again. The log shows why. `ImagePullBackOff`: this version of the image doesn't exist, often a typing mistake.

A good question for your team: "What happens to a customer's order when a pod is stopped in the middle of it?" Then delete a pod on QA while you order, and look.
@@ yaad cicd-deploy
- **Rolling** = server ek-ek karke. **Blue-green** = do poore system, switch karo. **Canary** = pehle 5% users.
- Canary/rolling mein **purani aur nayi version saath** chalti hain, yeh mix test karo.
- **Feature flag**: ON aur OFF dono test karo.
- Kubernetes: **Pod** = chalti copy, **Deployment** = kitni copy, **Service** = pakka address, **Namespace** = alag area.
- `CrashLoopBackOff` = baar baar crash → `kubectl logs` dekho. `ImagePullBackOff` = image ka naam/version galat.

@@ quiz
? A test in a container can't open http://localhost:8080, but your browser can. Why?
+ localhost inside the container is the container itself
- Docker blocks port 8080
- The test needs a password
> Use the name of the service, for example http://shop.
? 200 tests, 150 skipped, 50 passed. The pipeline is green. What do you do?
- Nothing, green is green
+ Find out why 150 tests were skipped
- Delete the 50 tests
> Skipped tests check nothing.
? During a canary release ...
- all users get the new version at once
+ old and new version run at the same time
- the database is switched off
> So test what happens when a user changes between both versions.
@@ questions
Q[junior]: What is the difference between a Docker image and a container?
A: An **image** is the **package** with the program and all it needs, and it does not change. A **container** is a **running** copy of it. From one image I can start **many** containers.
Q[mid]: What is a matrix in GitHub Actions?
A: It creates **several jobs** from one description, for example for **browsers** and versions. They run in **parallel**. With **fail-fast: false** the others finish even when one fails.
Q[mid]: How do you handle flaky tests in a pipeline?
A: I **detect** them by the same commit with different results, move them to **quarantine** so they do not block, create a **ticket** with a date, repair the **cause**, and prove it with **many runs**.
Q[mid]: Explain blue-green and canary deployment.
A: **Blue-green**: two complete systems, and the traffic is **switched**, so going **back** takes seconds. **Canary**: first a **small part** of the users gets the new version, and we watch the **monitoring** before we continue.
Q[senior]: How do you design the test stages of a new pipeline?
A: **Fail fast**: lint and unit tests first, then API, deployment to QA with **smoke**, then UI in **parallel**. Pull requests stay under **ten minutes**, the full set runs at **night**. Reports are always saved, and there is one clear **gate** before production.
@@ why cicd-1
Say the three terms with one sentence each, and stress the small difference: in *delivery* a person presses the button, and in *deployment* nobody does. Then one line about the benefit: "Small changes every day instead of a big one every month, so a problem is easy to find."

Follow-up: "Which one does your company use and why?" A bank with fixed rules will use delivery with approval.
Yaad: CI = milao + test. Delivery = ready, button insaan. Deployment = automatic.
@@ why cicd-2
Walk along the path: pull request → workflow starts → fresh machine → dependencies → tests → exit code → report → green or red on the pull request → merge is allowed or not. Mention environment variables for the address and secrets for the password.

A detail that convinces: "The merge button is blocked by a branch protection rule until the job is green."
Yaad: PR → workflow → fresh machine → test → exit code → report → merge lock/unlock.
@@ why cicd-3
Compare them by the question "who looks after the server?" GitHub Actions: nobody, it is a service, and you pay by minutes. Jenkins: your DevOps team, with updates, plugins and security. In return Jenkins runs inside the company network and can do nearly everything.

The ideas are the same: stage and job, agent and runner, credentials and secrets. If you know one, you learn the other in a week. Say this if you know only one of them.
Yaad: Actions = hosted, YAML. Jenkins = apna server, Groovy, plugins. Concept same.
@@ why cicd-4
Show a calculation: 3 hours on one machine, split over 6 machines, is about 30 minutes plus the start. But first reduce: which tests are duplicates? Which can be API tests? Login by API saves 5 seconds × 600 tests = 50 minutes.

Order of your actions: measure (`--durations`), delete, move down to API, remove sleeps, then parallel. Parallel first only makes waste run faster.
Yaad: Naapo → hatao → API mein le jao → sleep hatao → phir parallel.
@@ why cicd-5
Mention the life of a secret: created in a vault or in the secret store, given only to the job that needs it, hidden in logs, changed regularly, changed *at once* after a leak. Test accounts only, never the account of a real person.

A subtle point: pull requests from outside get no secrets, or a stranger could print them.
Yaad: Secret store → env variable → log mein kabhi nahi. Leak hua = turant badlo.
@@ why cicd-6
The interviewer tests your character: do you give in, or do you get angry? Neither. You bring facts: "I ran it locally with the same version. The API returns 548 and the rule says 499. Here is the request."

If you were wrong, say thank you and repair the test the same day. Never accept "just deactivate it" without a ticket. A deactivated test is a promise that nobody keeps.
Yaad: Facts lao, ego nahi. Galat nikla to khud theek karo. Test disable = ticket zaroori.
@@ why cicd-7
Describe gates from cheap to expensive and say what each one stops. Pull request: wrong code. After QA deployment: broken builds. Before production: regressions and security holes. After production: monitoring with an automatic rollback.

Warn against too many gates: each one costs time, and people look for ways around it. A gate must be fast, reliable, and clear about the reason.
Yaad: PR gate → QA smoke gate → production gate → monitoring. Kam par bharosemand.
@@ why cicd-8
Use cooking: the image is the frozen meal with a label, and the container is the meal on the table. You can take ten equal meals from the same box. If you change something on the plate, the box stays the same. That is why data that must survive needs a *volume*.
Yaad: Image = packet, Container = khula hua packet. Data bachana hai to volume.
@@ why cicd-9
Show the multiplication: 3 browsers × 2 systems = 6 jobs. Mention `exclude` for combinations that make no sense, such as Safari on Linux, and that each job costs minutes. A clever team runs one browser on pull requests and the full matrix at night.
Yaad: matrix = multiplication. PR par 1 browser, raat ko sab.
@@ why cicd-10
Give numbers, they show experience: "If 1% of 300 tests fail by chance, then nearly each run is red: 0.99 to the power of 300 is about 5%. So even a small flaky rate destroys the trust in the pipeline."

Then your process with quarantine, owner and date. And the sentence: "A retry is a measurement for me, not a solution. Each retry is counted."
Yaad: 1% flaky × 300 tests = lagbhag har run red. Quarantine + ticket + date.
@@ why cicd-11
Add what the tester does in each case. Blue-green: smoke test on the green system before the switch. Canary: compare the error rate of both groups, and test the mix of versions with one database.

The weak point of both: changes in the database. If the new version renames a column, the old one can't work any more, and the way back is closed. Good teams make database changes in two steps.
Yaad: Blue-green = switch, mehnga, turant wapas. Canary = 5%, monitoring zaroori. Database change dono mein khatra.
@@ why cicd-12
Begin with a question: "How quickly do developers need an answer?" If the answer is ten minutes, this decides what fits into the pull request. Draw the line of stages and write minutes under each one.

Plan the failure too: who gets the message? Who may skip the gate in an emergency, and how is it documented? A senior thinks about people and emergencies, and not only about YAML.
Yaad: Feedback time pehle tay karo (10 min), phir stages banao. Fail hone par kisko message jayega?
