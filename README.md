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


