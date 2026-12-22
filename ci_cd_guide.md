# CI/CD guide

## CI and CD in one line each
- Continuous Integration (CI): every push is tested automatically, so a broken change is caught within minutes.
- Continuous Delivery / Deployment (CD): a change that passes is packaged (and optionally deployed) automatically.
In your README, explain what each one means for YOUR project: what runs, when, and what it protects you from.

## Status badge
Add this line at the top of your README (replace OWNER and REPO):

    ![CI](https://github.com/OWNER/REPO/actions/workflows/ci.yml/badge.svg)

The badge shows the result of the latest run on the default branch.

## Secrets
Repository > Settings > Secrets and variables > Actions > New repository secret. Use it in the workflow as
${{ secrets.NAME }}. GitHub hides secret values in the logs; never print them on purpose, and never write a
password directly in the workflow file.

## Break it, then fix it
1. git switch -c break-a-test
2. Change one expected value in a test so it fails. Commit and push the branch.
3. Actions tab: the run is red. Open it and find the line that explains the failure. Screenshot it.
4. Fix the test, push again: green. Screenshot it. Open a pull request to see the checks on the PR page.

## Optional: CD
- Static site: deploy with GitHub Pages from the workflow (see the actions/deploy-pages action).
- Container image: log in to ghcr.io with the built-in GITHUB_TOKEN (give the job permissions: packages: write)
  and push the image built by your workflow. Use the docker/login-action and docker/build-push-action actions.
