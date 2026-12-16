{"id":"project","title":"Final project","icon":"🏁","group":"auto","about":"One complete project for your GitHub profile and your CV."}
@@ lesson project-plan | Your portfolio project | must | 30
Recruiters see many CVs with the same words. A real project makes you different. You already have all the parts.

### What to build
A repository named `shoplab-test-automation` with:

1. `README.md`: what it tests, how to run it, a picture of a green pipeline
2. `docs/test-plan.md`: one page, with scope, risks, entry and exit criteria
3. `docs/bugs.md`: three of your best bug reports
4. `tests/api/`: five API tests
5. `tests/ui/`: three browser tests with Page Objects (Selenium, Cypress or Playwright)
6. `.github/workflows/tests.yml`: runs the API and UI tests
7. `docs/ai-review.md`: what AI wrote, what you changed, and why

### Steps
1. Finish the lab **Final project**. It checks your repository in the lab.
2. Create a free GitHub account, and a new empty **public** repository.
3. Copy your files there. Use only practice data. Never copy code or data from your employer.
4. GitHub can't reach the ShopLab on your laptop. Start ShopLab inside the workflow: copy the `shoplab` folder into the repository, and add a step `node shoplab/server.mjs &` before the tests.

### How to talk about it
"I built a small framework with Page Objects and API tests. It runs in GitHub Actions. I checked my tests by planting bugs, so I know that they can fail." This is honest, and few beginners can say it.
@@ quiz
? What belongs in a public portfolio repository?
+ Your own tests for a practice app
- Test data from your employer
- Passwords for the QA server
> Never publish code or data that belongs to your company.
? What does a README need first?
+ What the project is and how to run it
- Your full life story
> A recruiter looks for less than a minute.
? Why do you plant bugs in your own project?
+ To prove that the tests can fail
- To annoy the reviewer
> A test that never fails gives no information.
@@ notes
- README, test plan, three bug reports, API tests, UI tests with Page Objects, workflow, AI review.
- Only practice data. Nothing from your employer.
- Say what you did, how you know it works, and what you would improve.
