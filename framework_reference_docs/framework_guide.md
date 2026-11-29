# Playwright + TypeScript Automation Framework

# Step-By-Step Guide

## Building a Test Automation Framework with Playwright and TypeScript

### Introduction

This guide walks you step by step through setting up a complete automated testing framework using Playwright and TypeScript, and using an AI coding agent to help generate configuration, utilities, and tests. It uses a demo project called `Opencart_UI_AI` as the running example, but the same approach can be adapted to other projects.

The original instructions, commands, configuration values, and overall flow from the source document are preserved. The AI prompts have been refined for clarity, consistency, and better results when used with an AI coding agent.

## How to Read This Document

- **PROMPT** sections contain text you can copy and paste into your AI coding agent, such as Claude Code, GitHub Copilot, CommandCode, or OpenCode.
- **Code** sections contain file contents or commands that you type or paste directly into your project.
- **Note** sections call out important warnings or clarifications.
- **Why this matters** sections explain the purpose behind a step so you understand not only how to do it, but why it is needed.

---

# Glossary: Key Terms Used in This Guide

If you're new to test automation, skim this section first. You can always come back to it as terms come up later in the guide.

| Term                             | What it means                                                                                                                                                                                          |
| -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Node.js**                      | A program that lets you run JavaScript/TypeScript code outside a web browser. It is required to install and run Playwright.                                                                            |
| **npm**                          | “Node Package Manager.” The tool installed together with Node.js that is used to download and install code libraries, such as the ones used in this framework.                                         |
| **Playwright**                   | An open-source tool by Microsoft that automates web browsers — it can open pages, click buttons, fill forms, and check results, which is exactly what automated tests need to do.                      |
| **TypeScript**                   | A version of JavaScript that adds type checking, which helps catch mistakes before you run your code. Playwright supports writing tests in TypeScript or plain JavaScript; this guide uses TypeScript. |
| **VS Code**                      | Visual Studio Code — a free, popular code editor used to write and run the project files in this guide.                                                                                                |
| **Coding agent / AI agent**      | An AI assistant, such as Claude Code, GitHub Copilot, CommandCode, or OpenCode, that can write or edit code when you give it a written instruction (a “prompt”).                                       |
| **Prompt**                       | The instructions you type or paste to an AI coding agent describing what you want it to build or change.                                                                                               |
| **Page Object Model (POM)**      | A common way of organizing test code where each web page, such as Login or My Account, has its own file describing how to interact with it. These files live in the `pages/` folder.                  |
| **Fixtures**                     | Reusable setup and clean-up code that multiple tests can share, for example logging in before a test starts. These live in the `fixtures/` folder.                                                     |
| **Playwright HTML Report**       | Playwright's built-in report for reviewing test results in a browser.                                                                                                                                   |
| **Allure Report**                | A report generated from Playwright test results with charts, history, and screenshots.                                                                                                                 |
| **CI/CD**                        | “Continuous Integration / Continuous Deployment” — automatically building and testing your code whenever it changes, typically using tools like GitHub Actions or Jenkins.                             |
| **MCP (Model Context Protocol)** | A way for AI agents to directly use tools such as a web browser through Playwright, allowing the AI to interact with a real page while generating tests.                                               |
| **`.env` file**                  | A plain-text file that stores configuration values and settings, such as URLs and test credentials, separately from your code.                                                                         |
| **`.gitignore`**                 | A file that tells Git which files or folders to exclude from version control, such as `node_modules` or generated reports.                                                                             |

---

# Prerequisites (Manual Actions/Steps)

Before you start building the framework, install the following tools on your computer. Each one plays a specific role in the setup.

## Install

1. **Node.js (latest)** — https://nodejs.org/en — required to run Playwright and npm commands.
2. **Visual Studio Code (latest)** — https://code.visualstudio.com/ — the code editor you'll use throughout this guide.
3. **Coding Agent** — Claude Code / GitHub Copilot / CommandCode / OpenCode or any other AI coding agent. This is the AI assistant that will generate files for you whenever a step includes a prompt.

> **Why this matters:** Node.js is the engine that runs everything else in this guide, VS Code is where you'll view and edit files, and the coding agent is what turns the written prompts into real code.

## Install Playwright Using the VS Code Terminal

Open a terminal inside VS Code:

**Terminal → New Terminal**

Run:

```bash
npm init playwright@latest
```

This command downloads Playwright and walks you through a short setup wizard.

Choose the following options when prompted:

1. **Do you want to use TypeScript or JavaScript?** → `TypeScript`
2. **Where to put your end-to-end tests?** → `tests`
3. **Add a GitHub Actions workflow? (Y/n)** → `true`
4. **Install Playwright browsers?** → `true`

> **Why this matters:** This wizard creates the basic Playwright project skeleton for you — the config file, an example test, and, if selected, a ready-made GitHub Actions workflow file — so you don't have to build it from scratch.

## Install Other Dependencies

Create a file named `env_setup.bat` in the project root.

This file contains the commands below so anyone on the team can install the required dependencies in one go instead of typing each command separately.

### Commands — place inside `env_setup.bat`

```bat
npm install dotenv
npm install @faker-js/faker
npm install ajv csv-parse xlsx
npm install @axe-core/playwright
npm install allure-playwright
npm install -D @types/node
npx playwright install
```

### Quick Reference — What Each Package Is For

1. `dotenv` — loads settings from your `.env` file into your code.
2. `@faker-js/faker` — generates realistic fake test data such as names, emails, and addresses.
3. `ajv`, `csv-parse`, `xlsx` — validate JSON data and read CSV/Excel test-data files.
4. `@axe-core/playwright` — adds accessibility checks to your tests.
5. `allure-playwright` — produces the Allure report used later in this guide.
6. `@types/node` — gives TypeScript awareness of Node.js built-in features.
7. `playwright install` — downloads the actual browsers Playwright will control.

Run the `env_setup.bat` file from the terminal.

> **Note:** You only need to run `env_setup.bat` once per machine, or again later if new dependencies are added to the list.

---

# Step by Step: Building the Framework

With the prerequisites installed, follow these 12 steps in order.

- Steps marked **Manual** are performed by you.
- Steps marked **Using Prompt** can be handed to your AI coding agent.

---

## Step 1 — Create the Project Folder Structure

**Manual or Using Prompt**

> **Why this matters:** A consistent folder structure keeps configuration, test data, page objects, and reports separated and easy to find as the project grows.

### PROMPT — Copy/Paste This to Your AI Coding Agent

```text
Create the required folder and file structure for the project root `Opencart_UI_AI`.

Use the target structure shown in the supplied project context/document.

Requirements:
- Create only the required folders and placeholder files.
- Preserve all existing project files unless they must be created or updated.
- Do not delete or overwrite existing implementation files unnecessarily.
- Keep the structure organized for Playwright + TypeScript UI and API testing.
- Use the existing project naming conventions.
- After creating the structure, show the final directory tree and briefly identify any files that were newly created.
```

**Target structure:**

```
Opencart_UI_AI/
├── .env
├── .gitignore
├── api/
│   ├── endpoints/
│   └── schemas/
├── fixtures/
├── pages/
├── prompts/
├── tests/
│   ├── web/
│   └── api/
├── testdata/
├── utils/
├── reports/

```

---

## Step 2 — Add or Update Configuration Files

**Manual**

Three configuration files control how the framework behaves:

- `playwright.config.ts` — Playwright test-runner settings
- `tsconfig.json` — TypeScript settings
- `.env` — environment values and secrets

### Create or update the following configuration files in the project:

```text
- playwright.config.ts
- tsconfig.json
- .env
```

> **Note:** Use the exact configuration values and settings provided in this guide.

## `playwright.config.ts`

This file tells Playwright how to run your tests — timeouts, browsers, retries, reporters, traces, screenshots, videos, and other execution settings.

```ts
import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  timeout: 30 * 1000, //30000 ms(30 secs)
  testDir: "./tests",
  fullyParallel: true,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: [
    ["html", { open: "never", outputFolder: "reports" }], // HTML Report
    ["allure-playwright", { outputFolder: "allure-results" }], // Allure Report
  ],
  use: {
    trace: "on-first-retry",
    screenshot: "only-on-failure",
    video: "retain-on-failure",
    headless: false,
    viewport: { width: 1280, height: 720 }, // Set default viewport size for consistency
    ignoreHTTPSErrors: true, // Ignore SSL errors if necessary
    permissions: ["geolocation"], // Set necessary permissions for geolocation-based tests
  },
  grep: /@master/,
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
    /*
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    }
    */
  ],
});
```

## `tsconfig.json`

This file configures how TypeScript compiles your code and defines shortcut import paths such as `@utils/` and `@pages/`.

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "Node16",
    "lib": ["ES2022", "DOM"],
    "moduleResolution": "node16",
    "types": ["node"],
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "resolveJsonModule": true,
    "isolatedModules": false,
    "outDir": "dist",
    "ignoreDeprecations": "6.0"
  },
  "include": ["playwright.config.ts"],
  "exclude": ["node_modules"]
}
```

## `.env`

This file stores URLs, login credentials, and other settings your tests need separately from your code.

> **Note:** Values shown below, including sample credentials, are demo/test values used for this OpenCart practice project. Replace them with your own project's values and do not commit real secrets to source control.

```dotenv
# 🌍 ENVIRONMENT
APP_ENV=qa # qa | prod | dev


### 🌐 WEB APP CONFIGURATION ###

# 🔗 WEB APP URL
WEB_APP_URL=http://localhost/opencart/upload/
#WEB_APP_URL=https://tutorialsninja.com/demo/
#WEB_APP_URL=https://awesomeqa.com/ui/
#WEB_APP_URL=https://naveenautomationlabs.com/opencart


# 🔐 WEB APP LOGIN CREDENTIALS
APP_EMAIL=email-mmt63788@gmail.com
APP_PASSWORD=FeSRnW@a3WCXcQm


### 🔌 API CONFIGURATION ###

# 🔗 API BASE URL
API_BASE_URL=https://fakestoreapi.com

# 👤 API USER DETAILS
USERNAME=mor_2314
PASSWORD=83r5^_
USER_ID=1

# 👤 API USER TEST VALUES
LIMIT=3


# 🔑 BASIC AUTHENTICATION CREDENTIALS (IF REQUIRED)
#BASIC_AUTH_USERNAME=YOUR_USERNAME
#BASIC_AUTH_PASSWORD=YOUR_PASSWORD


# 🔐 API KEY (IF REQUIRED)
#API_KEY=YOUR_API_KEY


# 🎟️ ACCESS TOKEN (IF REQUIRED)
#ACCESS_TOKEN=YOUR_PERSONAL_ACCESS_TOKEN


# 🔄 OAUTH2 CONFIGURATION (IF REQUIRED)
#CLIENT_ID=YOUR_CLIENT_ID
#CLIENT_SECRET=YOUR_CLIENT_SECRET
#AUTHORIZATION_CODE=YOUR_AUTHORIZATION_CODE
#TOKEN_URL=YOUR_TOKEN_URL


# 👨‍💼 ADMIN APP LOGIN CREDENTIALS
ADMIN_USERNAME=admin
ADMIN_PASSWORD=admin
```

> **⚠️ Important** For your project, keep the actual `.env` file in `.gitignore` because it contains credentials. And keep only placeholder values in `.env.example`

---

## Step 3 — Add Test Data Files

**Manually**

> **Why this matters:** Keeping test data, such as login credentials and user information, in separate files instead of hard-coding it into tests makes tests reusable and easy to update.

Place test data files inside the `testdata/` folder.

```
testdata/
├── opencart_logindata.json
├── opencart_logindata.csv
└── opencart_logindata.xlsx
```

---

## Step 4 — Add API Endpoints and Schemas Under the `api/` Folder

**Manually**

> **Why this matters:** Separating API route definitions (`endpoints/`) from the JSON “shapes” you expect responses to match (`schemas/`) keeps API tests organized and makes it easy to validate responses automatically.

```
api/
├── endpoints/
│   └── routes.ts                 # Centralized endpoint URL constants
└── schemas/
    └── user_api_schema.json       # JSON Schema for user responses
```

---

## Step 5 — Place Prompt Files in the `prompts` Folder

**Manually**

These are the written instructions you will later provide to your AI coding agent in Step 7 to generate the actual tests.

Add the following files:

1. `opencart_web_test_prompts.md`
2. `fakestore_api_test_prompts.md`
3. `utilitis_prompt.md`

```
promtps/
|── opencart_web_test_prompts.md
|── fakestore_api_test_prompts.md
└── utilitis_prompt.md
```

---

## Step 6 — Create Helper & Utility Files

**Manually or Using Prompt**

> **Why this matters:** Helper and utility files, such as data readers, generators, and common helpers, provide reusable building blocks that your tests and page objects can call instead of repeating the same logic everywhere.

Supply the `utilitis_prompt.md` file to the AI agent and give it the prompt below.

### PROMPT — Copy/Paste This to Your AI Coding Agent

```text
Read and follow all instructions in `prompts/utilitis_prompt.md`.

Create or update the required helper and utility files under the `utils/` folder.

Requirements:
- Follow every requirement defined in `utilitis_prompt.md`.
- Reuse existing utilities when appropriate instead of creating duplicate functionality.
- Keep the implementation compatible with Playwright + TypeScript.
- Use the existing project structure, aliases, naming conventions, and dependencies.
- Do not modify unrelated files.
- Do not create unnecessary utilities.
- If a required utility already exists, update it only when necessary.
- After implementation, list the utility files created or updated and briefly explain their purpose.
```

```
utils/
├── dataGenerator.ts
├── DataReader.ts
└── helper.ts
```

---

## Step 7 — Generate Tests Using the Prompts Stored in the `prompts` Folder

You can give the AI coding agent each prompt one at a time, or all of them at once.

> **Note:** Make sure Playwright MCP is configured and available to the coding agent before proceeding. Use Playwright MCP for browser interaction.

Attach `playwright_mcp_context.md`, then provide the test prompts from the following files:

1. `opencart_web_test_prompts.md`
2. `fakestore_api_test_prompts.md`

## Prompt 1 — Web

### PROMPT — Copy/Paste This to Your AI Coding Agent

```text
Use the supplied Playwright MCP setup and the attached `playwright_mcp_context.md` as the implementation context.

Read and follow the web test requirements in `prompts/opencart_web_test_prompts.md`.

Generate the required Playwright + TypeScript web tests.

Requirements:
- Follow the supplied test prompt exactly.
- Use Playwright MCP for browser interaction.
- Inspect the application when browser interaction is required.
- Follow the framework structure and conventions defined in the supplied context.
- Use Page Object Model and fixtures where required by the framework/context.
- Reuse existing utilities, test data, configuration, and fixtures whenever applicable.
- Do not duplicate existing framework functionality.
- Do not modify unrelated files.
- Add appropriate test tags and assertions based on the supplied test requirements.
- Keep tests maintainable, readable, and suitable for repeated execution.
- After implementation, list the files created or updated and explain what was implemented.
```

## Prompt 2 — API

### PROMPT — Copy/Paste This to Your AI Coding Agent

```text
Use the supplied Playwright MCP setup and the attached `playwright_mcp_context.md` as the implementation context.

Read and follow the API test requirements in `prompts/fakestore_api_test_prompts.md`.

Generate the required Playwright + TypeScript API tests.

Requirements:
- Follow the supplied test prompt exactly.
- Use the existing API configuration, endpoint definitions, schemas, utilities, and fixtures where applicable.
- Reuse existing framework components instead of duplicating functionality.
- Validate HTTP status codes, response data, and schemas wherever required by the supplied test prompt.
- Keep API tests independent unless the supplied test requirements explicitly define a dependency or sequence.
- Do not hard-code environment-specific values that belong in `.env` or test-data files.
- Do not modify unrelated files.
- Add appropriate test tags.
- After implementation, list the files created or updated and briefly explain the API coverage implemented.
```

> **Note:** Page Object classes (`pages/`) and fixtures (`fixtures/`) are not created manually — the coding agent generates them automatically as it builds each test, based on the context supplied in `playwright_mcp_context.md`.

---

## Step 8 — Update `package.json` With Custom Test Commands

**Manually**

> **Why this matters:** Custom npm scripts let you or your CI pipeline run a specific group of tests — such as only `@sanity` tests — with one short command instead of typing the full Playwright command every time.

Update `package.json` to add the following custom scripts for running tagged test suites:

```json
"scripts": {
    "test:api": "playwright test --grep @api",
    "test:web": "playwright test --grep @web",
    "test:master": "playwright test --grep @master",
    "test:sanity": "playwright test --grep @sanity",
    "test:regression": "playwright test --grep @regression",
    "test:e2e": "playwright test --grep @e2e",
    "test:datadriven": "playwright test --grep @datadriven",
    "test:master:headed": "playwright test --grep @sanity --headed",
    "test:sanity:debug": "playwright test --grep @sanity --debug"
}
```

## Example Commands to Run the Tests

| Command                      | Description                                   |
| ---------------------------- | --------------------------------------------- |
| `npm run test:api`           | Run tests tagged with `@api`                  |
| `npm run test:web`           | Run tests tagged with `@web`                  |
| `npm run test:master`        | Run tests tagged with `@master`               |
| `npm run test:sanity`        | Run tests tagged with `@sanity`               |
| `npm run test:regression`    | Run tests tagged with `@regression`           |
| `npm run test:e2e`           | Run tests tagged with `@e2e`                  |
| `npm run test:datadriven`    | Run tests tagged with `@datadriven`           |
| `npm run test:master:headed` | Run tests taggedwith `@master` in headed mode |
| `npm run test:sanity:debug`  | Run tests tagged with `@sanity` in debug mode |

## Run the Tests

```bash
npm run test:master
```

## Generate and View the Playwright HTML Report

The HTML reporter was registered in `playwright.config.ts` in Step 2.

```bash
npx playwright test
npx playwright show-report ./reports
```

## Generate and View the Allure Report

The Allure reporter was registered in `playwright.config.ts` in Step 2.

```bash
allure generate ./allure-results -o ./allure-report --clean
allure open ./allure-report
```

---

## Step 9 — Push the Project to GitHub

**Using Prompt or Manually**

> Make sure you create and configure a `.gitignore` file before adding, committing, and pushing your code to GitHub.

### Git Workflow -Using _git_ commands

The most commonly used commands are:

```bash
git init
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"

git status
git add .
git commit -m "Initial commit"

git remote add origin https://github.com/USERNAME/REPOSITORY.git
git push -u origin master

git pull
```

### PROMPT — Copy/Paste This to Your AI Coding Agent

```text
Add, commit, and push the latest project changes to the configured GitHub repository.

Follow these steps:

1. Review the current Git status and identify all project changes.
2. Ensure appropriate files are staged. Do not commit secrets, `.env` files, generated files, dependencies, or other files excluded by `.gitignore`.
3. Stage the required changes.
4. Create a clear and descriptive commit message based on the actual changes.
5. Commit the changes to the current branch.
6. Push the commit to the configured GitHub remote repository.
7. If there are no changes to commit, do not create an empty commit. Report that the working tree is clean.
8. If the push fails, report the exact reason and do not claim that the push was successful.

After completion, report:
Commit message,Branch,Push result (Successful or Failed or No changes to push)

```

---

# CI / CD (Continuous Integration & Delivery)

## Step 10 — Playwright GitHub Actions Workflow

**Manually**

> **Why this matters:** A GitHub Actions workflow automatically runs your tests, for example on every push or pull request, and stores the resulting reports without anyone needing to run them manually.

This project uses a Windows x64 self-hosted runner because FakeStoreAPI returns HTTP 403 to GitHub-hosted runners. Register a runner in the repository's **Settings → Actions → Runners** page, ensure it has the `self-hosted`, `windows`, and `x64` labels, and keep it online for jobs to run. Since self-hosted runners can execute repository code, fork pull requests are skipped to protect the runner from untrusted changes.

## `.github\workflows\playwright.yml`

```text
#To run manually: go to your repo → Actions → Playwright Tests → Run workflow → choose your parameters → Run.

name: 🎭 Playwright Tests

on:
  push:
    branches: [master]
  pull_request:
    branches: [master]
  workflow_dispatch:
    inputs:
      test_suite:
        description: "Select test suite"
        type: choice
        options:
          - test:master
          - test:sanity
          - test:regression
          - test:api
          - test:web
        default: "test:master"
      browser:
        description: "Select browser"
        type: choice
        options:
          - chromium
        default: "chromium"
      mode:
        description: "Run mode"
        type: choice
        options:
          - headless
          - headed
        default: "headless"

jobs:
  test:
    timeout-minutes: 60
    runs-on: [self-hosted, windows, x64]
    if: github.event_name != 'pull_request' || github.event.pull_request.head.repo.full_name == github.repository

    steps:
      - name: 📥 Checkout Repository
        uses: actions/checkout@v4

      - name: 🟢 Set up Node.js
        uses: actions/setup-node@v4
        with:
          node-version: lts/*

      - name: 📦 Install Dependencies
        run: npm ci

      - name: 🎭 Install Playwright Browsers
        run: npx playwright install --with-deps

      - name: ⚙️ Create .env File
        run: Copy-Item .env.example .env

      - name: 🧪 Run Playwright Tests
        run: |
          $suite = "${{ github.event.inputs.test_suite || 'test:master' }}"
          $browser = "${{ github.event.inputs.browser || 'chromium' }}"
          $mode = "${{ github.event.inputs.mode || 'headless' }}"
          $tag = $suite -replace 'test:', ''
          $browserFlag = "--project=$browser"
          $modeFlag = if ($mode -eq 'headed') { '--headed' } else { '' }
          npx playwright test --grep "@$tag" $browserFlag $modeFlag --reporter=dot --output=test-results
        env:
          CI: "1"

      - name: 📊 Upload Playwright HTML Report
        if: always()
        uses: actions/upload-artifact@v4
        with:
          name: playwright-report
          path: reports/
          retention-days: 30

      - name: 📈 Upload Allure Results
        if: always()
        uses: actions/upload-artifact@v4
        with:
          name: allure-results
          path: allure-results/
          retention-days: 30

```

---

## Step 11 — Jenkins Pipeline

**Manually**

> **Why this matters:** Jenkins is another common way, alongside or instead of GitHub Actions, to automatically run your test suite as part of a build pipeline, especially in company/enterprise environments.

### Pipeline Stages:

**1. Checkout:** Checks out the source code from the repository.

**2. Install Dependencies:** Installs project dependencies using npm ci.

**3. Install Playwright Browsers & Dependencies:** Installs Playwright browsers and copies the .env.example file to .env if it doesn't exist.

**4. Run Playwright Tests:** Executes the selected Playwright test suite with the specified browser and mode (headless or headed).

**5. Post Actions:** Archives the Playwright HTML report and Allure results, publishes both reports, and cleans up allure-results on success.

**6. Email Notification:** Sends an email notification with the build status and links to the reports.

**7. Parameters:** Allows users to select the test suite, browser, and mode for the test execution.

### `Jenkinsfile (Windows)`

```
pipeline {
  agent any
  tools {
    git 'Default'
  }
  options { timestamps() }
  parameters {
    choice(
      name: 'TEST_SUITE',
      choices: ['test:master', 'test:sanity', 'test:regression', 'test:e2e', 'test:api', 'test:web', 'test:datadriven'],
      description: 'Select the test suite to run'
    )
    choice(
      name: 'BROWSER',
      choices: ['chromium', 'firefox', 'webkit'],
      description: 'Select the browser for tests'
    )
    choice(
      name: 'MODE',
      choices: ['headless', 'headed'],
      description: 'Run tests in headless or headed mode'
    )
  }
  environment {
    NODE_ENV = 'test'
    CI = '1'
  }
  stages {
    stage('🔄 Checkout') {
      steps {
        checkout scm
      }
    }
    stage('📦 Install Dependencies') {
      steps {
         powershell 'npm ci'
      }
    }
    stage('🤖 Install Playwright Browsers & Dependencies') {
      steps {
        powershell 'npx playwright install --with-deps'
        powershell 'Copy-Item .env.example .env -ErrorAction SilentlyContinue'
      }
    }

    stage('▶️ Run Playwright Tests') {
      steps {
        script {
          def suite = params.TEST_SUITE
          def browserFlag = "--project=${params.BROWSER}"
          def modeFlag = params.MODE == 'headed' ? '--headed' : ''
          powershell "npm run ${suite} -- ${browserFlag} ${modeFlag}"
        }
      }
    }
  }
  post {
    always {
      archiveArtifacts artifacts: 'reports/**,allure-results/**', allowEmptyArchive: true
      allure includeProperties: false, results: [[path: 'allure-results']]
      publishHTML([
        allowMissing: true,
        alwaysLinkToLastBuild: true,
        keepAll: true,
        reportDir: 'reports',
        reportFiles: 'index.html',
        reportName: 'Playwright HTML Report'
      ])
      emailext(
        subject: "Jenkins Build: ${env.JOB_NAME} #${env.BUILD_NUMBER} - ${currentBuild.currentResult}",
        body: """
            <h2>Playwright Test Execution Report</h2>
            <p><b>Job:</b> ${env.JOB_NAME}</p>
            <p><b>Build:</b> #${env.BUILD_NUMBER}</p>
            <p><b>Status:</b> ${currentBuild.currentResult}</p>
            <p><b>Test Suite:</b> ${params.TEST_SUITE}</p>
            <p><b>Browser:</b> ${params.BROWSER}</p>
            <p>
              <a href="${env.BUILD_URL}">Open Jenkins Build</a> |
              <a href="${env.BUILD_URL}Playwright_20HTML_20Report">Open Playwright HTML Report</a>
            </p>
        """,
        to: "email-mmt63788@gmail.com",
        mimeType: "text/html"
      )
    }
    success {
      script {
        powershell 'Remove-Item -Recurse -Force allure-results'
      }
    }
  }
}


```

### `Jenkinsfile (Mac OS)`

```
pipeline {
  agent any

  tools {
    git 'Default'
  }

  options {
    timestamps()
  }

  parameters {
    choice(
      name: 'TEST_SUITE',
      choices: [
        'test:master',
        'test:sanity',
        'test:regression',
        'test:e2e',
        'test:api',
        'test:web',
        'test:datadriven'
      ],
      description: 'Select the test suite to run'
    )

    choice(
      name: 'BROWSER',
      choices: [
        'chromium',
        'firefox',
        'webkit'
      ],
      description: 'Select the browser for tests'
    )

    choice(
      name: 'MODE',
      choices: [
        'headless',
        'headed'
      ],
      description: 'Run tests in headless or headed mode'
    )
  }

  environment {
    NODE_ENV = 'test'
    CI = '1'
  }

  stages {

    stage('Checkout') {
      steps {
        checkout scm
      }
    }

    stage('Install Dependencies') {
      steps {
        sh 'npm ci'
      }
    }

    stage('Install Playwright Browsers') {
      steps {
        sh 'npx playwright install'

        sh '''
          if [ ! -f .env ] && [ -f .env.example ]; then
            cp .env.example .env
          fi
        '''
      }
    }

    stage('Run Playwright Tests') {
      steps {
        script {
          def suite = params.TEST_SUITE
          def browserFlag = "--project=${params.BROWSER}"
          def modeFlag = params.MODE == 'headed' ? '--headed' : ''

          sh "npm run ${suite} -- ${browserFlag} ${modeFlag}"
        }
      }
    }
  }

  post {

    always {

      archiveArtifacts(
        artifacts: 'reports/**,allure-results/**',
        allowEmptyArchive: true
      )

      allure(
        includeProperties: false,
        results: [
          [path: 'allure-results']
        ]
      )

      publishHTML([
        allowMissing: true,
        alwaysLinkToLastBuild: true,
        keepAll: true,
        reportDir: 'reports',
        reportFiles: 'index.html',
        reportName: 'Playwright HTML Report'
      ])

      emailext(
        subject: "Jenkins Build: ${env.JOB_NAME} #${env.BUILD_NUMBER} - ${currentBuild.currentResult}",
        body: """
          <h2>Playwright Test Execution Report</h2>

          <p><b>Job:</b> ${env.JOB_NAME}</p>
          <p><b>Build:</b> #${env.BUILD_NUMBER}</p>
          <p><b>Status:</b> ${currentBuild.currentResult}</p>
          <p><b>Test Suite:</b> ${params.TEST_SUITE}</p>
          <p><b>Browser:</b> ${params.BROWSER}</p>
          <p><b>Mode:</b> ${params.MODE}</p>

          <p>
            <a href="${env.BUILD_URL}">
              Open Jenkins Build
            </a>
            |
            <a href="${env.BUILD_URL}Playwright_20HTML_20Report">
              Open Playwright HTML Report
            </a>
          </p>
        """,
        to: "email-mmt63788@gmail.com",
        mimeType: "text/html"
      )
    }

    success {
      sh '''
        if [ -d allure-results ]; then
          rm -rf allure-results
        fi
      '''
    }
  }
}
```