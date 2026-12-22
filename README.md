![CI](https://github.com/jyothilokina-blip/virtualworks-cloud-computing-task-4/actions/workflows/ci.yml/badge.svg)

# CI/CD Pipeline with GitHub Actions

## Project Overview
This project demonstrates a CI/CD pipeline for a Python Flask application using GitHub Actions, Pytest and Docker.

## Technologies Used
- Python 3.13
- Flask
- Pytest
- PostgreSQL
- Docker
- Gunicorn
- GitHub Actions

## Application Features
- Flask web application.
- Health endpoint at `/health`.
- PostgreSQL-backed visit counter.
- Graceful handling when the database is unavailable.

## Automated Tests
1. Health endpoint returns HTTP 200 and `ok`.
2. Unknown URL returns HTTP 404.
3. Home page responds successfully without a database.

## Run Locally
Install dependencies: `pip install -r requirements.txt pytest`

Run tests: `python -m pytest -v`

## CI Workflow
Workflow location: `.github/workflows/ci.yml`

The workflow runs on every push and pull request.

Steps:
1. Check out the repository.
2. Set up Python 3.13.
3. Install dependencies.
4. Run automated tests using Pytest.
5. Build the Docker image.

## Docker Instructions
Build: `docker build -t virtualworks-task4 .`

Run: `docker run -d -p 8081:8080 --name task4-app virtualworks-task4`

Health check: `http://localhost:8081/health`

Expected response: `ok`

## Failure Testing
An intentional test failure will be introduced in a separate branch named `break-a-test`. GitHub Actions will detect the failure. After fixing the test, the workflow should pass.

## Security
- Environment files are excluded using `.gitignore`.
- No passwords or API keys are committed.
- The Docker container runs as a non-root user.

## Conclusion
This project demonstrates automated testing and Docker image building using GitHub Actions.

## Project Screenshots

### 1. Successful CI Workflow
Shows the initial GitHub Actions workflow completing successfully.
<img width="764" height="431" alt="Screenshot 2026-12-22 211942" src="https://github.com/user-attachments/assets/538228b4-d4cc-4722-9de9-7cc229daaa4a" />



### 2. Workflow Configuration
Shows the GitHub Actions YAML configuration.
<img width="953" height="406" alt="Screenshot 2026-12-22 220547" src="https://github.com/user-attachments/assets/fd665c0d-e0ce-47f5-8203-eece726abdf3" />


### 3. CI Failure Detection
Shows the intentionally failing test detected by GitHub Actions.
<img width="938" height="407" alt="Screenshot 2026-12-22 221547" src="https://github.com/user-attachments/assets/083356e9-315f-4730-9839-486a65fff0e4" />


### 4. Failure Details
Shows the assertion error caused by the incorrect expected value.
<img width="959" height="434" alt="Screenshot 2026-12-22 221658" src="https://github.com/user-attachments/assets/4edaf1da-caf4-4f37-bb96-92d974670c14" />


### 5. Successful Test Recovery
Shows all three tests passing after fixing the test.
<img width="957" height="413" alt="Screenshot 2026-12-22 221907" src="https://github.com/user-attachments/assets/0a92a429-fd93-4607-acb9-b49b87d1df60" />


### 6. Successful pull request and Merge
Shows the pull request merged into main with successful checks.
<img width="929" height="425" alt="Screenshot 2026-12-22 222124" src="https://github.com/user-attachments/assets/51972d92-40ae-4e0d-8ca5-9dd3d7597f2d" />



