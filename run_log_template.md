# Workflow Runs

| Run | Branch | Result | Commit | What Changed |
|---|---|---|---|---|
| 1 | main | Passed | 5683e90 | Initial CI workflow, tests and Docker build |
| 2 | break-a-test | Failed | f12b601 | Changed expected health response from ok to okay |
| 3 | break-a-test | Passed | de09ae8 | Restored the correct expected response |

## Workflow Steps

- Check out the code: Retrieves the repository source code.
- Set up the language: Configures Python 3.13.
- Install dependencies: Installs application and testing packages.
- Run the tests: Executes automated tests using Pytest.
- Build the Docker image: Builds the application container image.

## Conclusion

The CI pipeline successfully detected an intentionally failing test. After correcting the test, GitHub Actions executed successfully.
