# Playwright 102 - TestMu AI Certification Assignment

Implements the three scenarios from the assignment against the TestMu AI Selenium Playground using Playwright + TypeScript + POM.

## Local setup

```powershell
npm install
npx playwright install chromium
```

Run all tests:

```powershell
npm test
```

Run individual scenarios:

```powershell
npm run test:scenario1
npm run test:scenario2
npm run test:scenario3
```

Type-check:

```powershell
npm run lint
```

Open report:

```powershell
npm run test:report
```

## HyperExecute

The supplied YAML uses a matrix for Windows + Chrome and Linux + Chrome, dependency caching, environment variables, Secret Management, pre steps, artifacts, mergeArtifacts, and an optional post step.

Create a HyperExecute secret named `TEST_FORM_PASSWORD` and give it a test-only password. Do not commit real credentials.

Validate:

```powershell
.\hyperexecute.exe --user <TESTMU_USERNAME> --key <TESTMU_ACCESS_KEY> --config hyperexecute.yaml --validate
```

Run:

```powershell
.\hyperexecute.exe --user <TESTMU_USERNAME> --key <TESTMU_ACCESS_KEY> --config hyperexecute.yaml
```

The assignment also requires network logs, video, screenshots and console logs through the desired capabilities generator, plus a private GitHub repository shared with `admin@testmuaicertifications.com` and TestMu AI Test Session IDs in the final submission.
