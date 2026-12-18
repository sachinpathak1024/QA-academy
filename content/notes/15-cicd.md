@@ note cicd
# 🚦 CI and CD
- **CI (continuous integration)**: each change is merged often, built and tested automatically.
- **Continuous delivery**: always ready to release; a person presses the button.
- **Continuous deployment**: each green change goes live automatically.
- **Pipeline**: build → unit tests → API tests → UI smoke → deploy to test → more tests → production.
- **Quality gate**: a rule that stops the pipeline, for example "a test is red" or "coverage is too low".
- **Quick checks first**: the fastest tests run first and give feedback in minutes.
fig: cicd-why 0
fig: cicd-why 1
yaad: Delivery = button insaan dabata hai, Deployment = koi button nahi.
# 🐙 GitHub Actions
- **Workflow**: a YAML file in `.github/workflows/`.
- **on**: the trigger: push, pull_request, schedule (cron), workflow_dispatch (by hand).
- **jobs** → **runs-on** (the machine) → **steps** (uses an action, or run a command).
- **Matrix**: the same job with several versions or browsers.
- **Secrets**: passwords in the settings, used as `${{ secrets.NAME }}`. Never in code.
- **Artifacts**: files that stay after the run, for example reports and screenshots.
fig: cicd-github 0
yaad: Workflow > jobs > steps. Password kabhi code mein nahi, secrets mein.
# 🐳 Docker
- **Image**: the fixed package, the recipe. **Container**: a running copy of an image.
- **Dockerfile**: how to build the image. **docker build**, **docker run**, **docker ps**, **docker logs**.
- **Docker Compose**: several containers together, from one YAML file.
- **Why for testing**: the same environment everywhere, quick to start, quick to throw away.
- A container shares the kernel of the host; it has no own operating system like a virtual machine.
fig: cicd-docker 0
fig: cicd-docker 1
yaad: Image = recipe, Container = bani hui dish.
# 🤵 Jenkins
- **Jenkinsfile**: the pipeline as code.
- **pipeline** → **agent** (where it runs) → **stages** → **steps**.
- **post**: always, success, failure: for reports and messages.
- **Declarative** pipeline: fixed structure, easy to read. **Scripted**: more free, Groovy.
- **Plugins** add tools, for example for reports.
fig: cicd-jenkins 0
yaad: Jenkins mein bhi wahi: stages ke andar steps, aakhri mein post.
# 📊 Reports, flaky tests and going live
- **JUnit XML**: a result format that CI tools understand. **Allure**, **HTML reports** for people.
- **Flaky test**: sometimes red, sometimes green without a change. Count it, find the cause, put it aside with a ticket.
- **Blue-green**: two production systems, switch the traffic. **Canary**: a few users first. **Rolling**: replace servers one by one.
- **Feature flag**: the code is live, but the function is switched on later.
- **Kubernetes**: runs many containers: pods, deployments, services, scaling.
fig: cicd-reports 0
fig: cicd-deploy 0
yaad: Canary = pehle thode log. Feature flag = code live, feature baad mein on.
