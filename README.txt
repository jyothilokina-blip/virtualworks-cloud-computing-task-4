VirtualWorks Cloud Computing internship
Task 4: CI/CD Pipeline with GitHub Actions
============================================================

A workflow template with TODOs, example tests for both starter apps, a CI/CD guide and a run
log.

WHAT IS INSIDE
--------------
- ci_cd_guide.md
    What CI and CD mean, the status badge, GitHub Secrets, the break-it-then-fix-it exercise
    and the optional deploy or image publish.
- ci_template.yml
    A workflow template: triggers and checkout done, with TODOs for setting up the language,
    installing, testing and building the Docker image.
- example_tests/node/health.test.js
    One complete node:test test for the Express app (/health) and two more to write.
- example_tests/python/test_app.py
    One complete pytest test for the Flask app (/health) and two more to write.
- run_log_template.md
    A table for the failed and the passing runs (links and what you changed).

USEFUL LINKS
------------
- GitHub Actions documentation: https://docs.github.com/en/actions
- Workflow syntax: https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax

HOW TO USE THESE FILES
----------------------
1. Add at least 3 tests to your app (start from example_tests/).
2. Copy ci_template.yml to .github/workflows/ci.yml in your repository and fill in the
   TODOs.
3. Push and watch the Actions tab until the run is green, then add the badge to your README
   (ci_cd_guide.md).
4. In a new branch, break a test on purpose, push, record the failed run, fix it and record
   the passing run (run_log_template.md).

GOOD TO KNOW
------------
- Never commit passwords, keys or .env files. Commit an .env.example with fake values
  instead.

These files were made by VirtualWorks for internship practice. You may use them in this
task and show your finished work in your portfolio.
