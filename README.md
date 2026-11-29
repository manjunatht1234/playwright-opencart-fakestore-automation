# 🎭 Playwright + TypeScript UI and API Automation Framework

> A test automation framework for OpenCart UI workflows and FakeStoreAPI user endpoints, built with Playwright Test and TypeScript.

[![Playwright](https://img.shields.io/badge/Playwright-1.65.1-45ba4b?logo=playwright)](https://playwright.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-source-3178C6?logo=typescript)](https://www.typescriptlang.org/)
[![Allure](https://img.shields.io/badge/Allure_Playwright-3.15.0-orange)](https://www.npmjs.com/package/allure-playwright)
[![Jenkins](https://img.shields.io/badge/Jenkins-CI%2FCD-red?logo=jenkins)](https://www.jenkins.io/)
[![Node](https://img.shields.io/badge/Node.js-LTS-339933?logo=node.js)](https://nodejs.org/)

---

## 📖 Table of Contents

- [Overview](#-overview)
- [Key Features](#-key-features)
- [Framework Architecture](#-framework-architecture)
- [Project Structure](#-project-structure)
- [Tech Stack](#-tech-stack)
- [Prerequisites](#-prerequisites)
- [Quick Start](#-quick-start)
- [Environment Configuration](#-environment-configuration)
- [Test Suites & Tags](#-test-suites--tags)
- [Running Tests](#-running-tests)
- [Test Execution Flow](#-test-execution-flow)
- [Page Object Model](#-page-object-model)
- [API Testing](#-api-testing)
- [Data-Driven Testing](#-data-driven-testing)
- [Reporting](#-reporting)
- [CI/CD with Jenkins](#-cicd-with-jenkins)
- [Utilities](#-utilities)

---

## 🎯 Overview

This framework automates customer registration, login, and logout on OpenCart, and authentication and user operations against FakeStoreAPI.

| Layer | Technology | Automated scenarios |
| --- | --- | --- |
| 🌐 **Web UI** | Playwright + Page Object Model | Customer registration, valid and invalid login, and logout |
| 🔌 **REST API** | Playwright `request` fixture + FakeStoreAPI | Authentication and user list, create, update, and delete requests |

The framework generates Playwright HTML and Allure reports and includes Jenkins and GitHub Actions workflows.

---

## ✨ Key Features

- ✅ **Page Object Model (POM)** — Reusable objects for the five automated UI pages
- ✅ **Custom Test Fixtures** — Type-safe injection of the UI page objects
- ✅ **UI and API Testing** — OpenCart customer workflows and FakeStoreAPI user operations
- ✅ **Tag-Based Test Suites** — `@sanity`, `@regression`, `@api`, `@web`, and `@master`
- ✅ **JSON Test Data** — JSON reader utility and login data file
- ✅ **Random Test Data Generation** — Powered by Faker.js
- ✅ **Reporting** — Playwright HTML reports are written to `reports/`; Allure results are written to `allure-results/`
- ✅ **Parallel Execution** — Fully parallel execution with CI-specific worker settings
- ✅ **CI/CD Ready** — Jenkins pipeline and GitHub Actions workflow
- ✅ **Retries & Artifacts** — Automatic retries, screenshots, videos, and traces on failure

---

## 🏗️ Framework Architecture

```mermaid
flowchart LR
    CI["CI/CD<br/>Jenkins · GitHub Actions"]
    Config["Configuration<br/>playwright.config.ts · .env · tsconfig.json"]
    Faker["Test data<br/>Faker, when needed"]
    Reports["Playwright HTML<br/>reports/<br/>Allure<br/>allure-results/"]

    subgraph TESTS["Playwright Test"]
        Runner["Test runner"]
        UITests["UI tests<br/>4 specs · @web"]
        APITests["API tests<br/>6 specs · @api"]
        Runner --> UITests
        Runner --> APITests
    end

    subgraph UI_FLOW["UI Automation"]
        Fixtures["fixtures/pageFixtures.ts"]
        Pages["pages/<br/>HomePage · LoginPage · RegisterPage<br/>MyAccountPage · LogoutPage"]
        OpenCart["OpenCart UI"]
        Fixtures --> Pages --> OpenCart
    end

    subgraph API_FLOW["API Automation"]
        Routes["api/endpoints/routers.ts"]
        FakeStore["FakeStoreAPI"]
        Routes --> FakeStore
    end

    CI --> Runner
    Config --> Runner
    Faker --> Runner
    UITests --> Fixtures
    APITests --> Routes
    Runner --> Reports

    classDef component fill:#f4efff,stroke:#a78bfa,stroke-width:1px,color:#222;
    class CI,Config,Faker,Reports,Runner,UITests,APITests,Fixtures,Pages,OpenCart,Routes,FakeStore component;
    style TESTS fill:#fffde7,stroke:#b39ddb,stroke-width:1px
    style UI_FLOW fill:#fffde7,stroke:#b39ddb,stroke-width:1px
    style API_FLOW fill:#fffde7,stroke:#b39ddb,stroke-width:1px
```

CI/CD and the project configuration feed the Playwright test runner. UI tests use the page fixtures and Page Objects to automate OpenCart; API tests use the FakeStoreAPI routes. Specs that need generated data use Faker, and test results are written for Allure.

The JSON reader and `testdata/opencart_logindata.json` are present, but current specs do not load that file.

---

## 📁 Project Structure

```mermaid
graph TD
    ROOT["📦 Opencart_UI_AI/"] --> CONF["⚙️ Configuration"]
    ROOT --> TESTS["🧪 tests/ui and tests/api"]
    ROOT --> PAGES["📄 pages/"]
    ROOT --> FIXTURES["🧩 fixtures/"]
    ROOT --> API["🌐 api/"]
    ROOT --> UTILS["🔧 utils/"]
    ROOT --> DATA["📁 testdata/"]
    ROOT --> REPORTS["📊 reports/ + allure-results/"]
    ROOT --> CI["🚀 CI"]

    CONF --> PC["playwright.config.ts"]
    CONF --> PKG["package.json / package-lock.json"]
    CONF --> TS["tsconfig.json"]
    TESTS --> UI["tests/ui/<br/>4 UI specs"]
    TESTS --> API_TESTS["tests/api/<br/>6 API specs"]
    PAGES --> PAGE_FILES["HomePage, LoginPage,<br/>RegisterPage, MyAccountPage,<br/>LogoutPage"]
    FIXTURES --> PAGE_FIXTURES["pageFixtures.ts"]
    API --> ROUTES["endpoints/routers.ts"]
    API --> SCHEMA["schemas/user_api_schema.json"]
    UTILS --> GENERATOR["dataGenerator.ts"]
    UTILS --> READER["DataReader.ts"]
    DATA --> JSON["opencart_logindata.json"]
    REPORTS --> HTML_REPORT["Playwright HTML report"]
    REPORTS --> ALLURE_RESULTS["Allure results"]
    CI --> JENKINS["Jenkinsfile"]
    CI --> ACTIONS[".github/workflows/playwright.yml"]
```

### 📂 Folder Breakdown

| Path | Purpose |
| --- | --- |
| `pages/` | Page objects for the implemented registration, login, account, and logout flows |
| `fixtures/pageFixtures.ts` | Loads environment settings and provides typed page-object fixtures |
| `tests/ui/` | Four OpenCart UI workflow specs |
| `tests/api/` | Six FakeStoreAPI authentication and user specs |
| `api/endpoints/routers.ts` | FakeStoreAPI base URL and authentication/user routes |
| `api/schemas/user_api_schema.json` | User schema file; current specs do not validate responses against it |
| `utils/dataGenerator.ts` | Faker-based UI and API data generation |
| `utils/DataReader.ts` | JSON data reader |
| `testdata/opencart_logindata.json` | JSON login data |
| `reports/` | Playwright HTML report generated by test runs |
| `allure-results/` | Allure result files generated by test runs |
| `.github/workflows/playwright.yml` | GitHub Actions workflow |
| `Jenkinsfile` | Jenkins pipeline |

---

## 🛠️ Tech Stack

| Technology | Version | Purpose |
| --- | --- | --- |
| [Playwright Test](https://playwright.dev/) | 1.65.1 locked (`^1.62.1` in `package.json`) | Browser and API testing |
| Playwright HTML reporter | Included with Playwright Test | HTML report generation |
| TypeScript | Version not pinned directly | Language used by test and framework source |
| Node.js | Not pinned; locked dependencies support 22.13+, 23.5+, or 24+ | Runtime |
| [Allure Playwright](https://www.npmjs.com/package/allure-playwright) | 3.15.0 locked (`^3.10.2` in `package.json`) | Allure integration |
| [Faker.js](https://fakerjs.dev/) | 10.6.0 locked (`^10.5.0` in `package.json`) | Generated test data |
| [dotenv](https://www.npmjs.com/package/dotenv) | 17.4.2 | Loads `.env` values |
| `@types/node` | 26.6.11 locked (`^26.2.0` in `package.json`) | Node.js type definitions |

---

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** 22.13+, 23.5+, or 24+; CI selects the current LTS release → [Download](https://nodejs.org/)
- **npm** 10+ (comes with Node.js)
- **Git** → [Download](https://git-scm.com/)
- **Chromium** for Playwright (installed in the browser setup step)
- **Allure CLI** (installed separately to generate and open a local Allure report)

---

## 🚀 Quick Start

### 1️⃣ Clone the Repository

```bash
git clone <repository-url>
cd Opencart_UI_AI
```

### 2️⃣ Install Dependencies

```bash
npm ci
```

### 3️⃣ Install Playwright Browsers

```bash
npx playwright install chromium
```

### 4️⃣ Configure Environment

Create a `.env` file in the project root and add the values required for the tests you plan to run (see [Environment Configuration](#-environment-configuration)). There is currently no `.env.example` file in the repository.

### 5️⃣ Run All Tests

```bash
npx playwright test
```

---

## 🔧 Environment Configuration

The UI fixture and API specs load settings from `.env`. Create the file in the project root and configure the values used by the tests:

```env
# Web Application
WEB_APP_URL=https://your-opencart-host/

# API (FakeStoreAPI)
API_BASE_URL=https://fakestoreapi.com
USERNAME=your-fakestore-username
PASSWORD=your-fakestore-password
USER_ID=1
```

`WEB_APP_URL` is required by the UI fixture. `API_BASE_URL` defaults to `https://fakestoreapi.com`. The successful-login API test accepts `FAKESTORE_USERNAME` and `FAKESTORE_PASSWORD` environment variables, or `USERNAME` and `PASSWORD` from `.env`. `USER_ID` is optional and defaults to `1` for the update and delete tests.

---

## 🏷️ Test Suites & Tags

Tests are organized using Playwright's tag system (`@tag-name` in test titles). Each tag maps to a reusable npm script:

| Tag | npm Script | Description |
| --- | --- | --- |
| `@master` | `npm run test:master` | All currently tagged UI and API tests |
| `@sanity` | `npm run test:sanity` | Smoke tests tagged for sanity |
| `@regression` | `npm run test:regression` | Regression-tagged tests |
| `@web` | `npm run test:web` | OpenCart UI tests |
| `@api` | `npm run test:api` | FakeStoreAPI tests |

Tests can carry **multiple tags** for flexible execution:

```typescript
test('User registration test @master @sanity @regression @web', async (...) => { ... });
test('GET - All Users @master @sanity @api', async (...) => { ... });
```

The package also defines `test:e2e` and `test:datadriven` scripts, but no current test spec uses those tags. The GitHub Actions workflow defaults to `test:master` and only offers suites with matching tests.

---

## ▶️ Running Tests

### Run All Tests

```bash
npx playwright test
```

### Run by Tag (npm scripts)

```bash
npm run test:sanity          # Sanity tests only
npm run test:regression      # Regression tests
npm run test:web             # Web UI tests
npm run test:api             # API tests
npm run test:master          # Master suite
```

### Run Sanity Tests in Headed Mode

```bash
npm run test:master:headed
```

This script filters on `@sanity` and runs headed, despite its `test:master:headed` name.

### Run with Debugging

```bash
npm run test:sanity:debug    # Opens Playwright Inspector
```

### Run a Single Test File

```bash
npx playwright test tests/ui/user-registration.spec.ts
```

### Run with Specific Project / Browser

```bash
npx playwright test --project=chromium
```

### Run with grep (custom tag filter)

```bash
npx playwright test --grep "@sanity"
npx playwright test --grep "@api|@web"    # Multiple tags
```

### Run in CI Mode (headless, 2 retries, 1 worker)

```bash
$env:CI = "1"
npx playwright test
```

---

## 🔄 Test Execution Flow

```mermaid
sequenceDiagram
    participant U as User / CI
    participant PW as Playwright Runner
    participant F as Fixtures
    participant POM as Page Objects
    participant APP as OpenCart
    participant REQ as Playwright Request
    participant API as FakeStoreAPI
    participant H as Playwright HTML
    participant A as Allure

    U->>PW: npx playwright test --grep @sanity
    PW->>PW: Read playwright.config.ts
    PW->>PW: Parse tags, filter tests

    loop UI test
        PW->>F: Create test context (page, fixtures)
        F->>POM: Inject page objects
        POM->>APP: Register, log in, or log out
        APP-->>POM: Render page and respond
    end

    loop API test
        PW->>REQ: Send user/authentication request
        REQ->>API: Call FakeStoreAPI
        API-->>REQ: Return response
        REQ-->>PW: Assert status and response data
    end

    PW->>H: Write HTML report to reports/
    PW->>A: Write Allure results
    A->>A: Store result files
    PW-->>U: Summary with links
```

---

## 📄 Page Object Model

The framework uses the **Page Object Model (POM)** pattern to separate test logic from page-specific implementation details.

### How It Works

Each automated UI page has a **Page Object class** that encapsulates:

- **Locators** — CSS selectors / Playwright getters for elements
- **Actions** — Methods that perform operations (click, fill, select)
- **Verifications** — Methods that check state (isVisible, getText)

### Available Page Objects

| Page Object | Responsibility |
| --- | --- |
| `HomePage` | Opens the customer registration and login pages |
| `LoginPage` | Submits login credentials and exposes the invalid-credentials warning |
| `RegisterPage` | Completes registration and continues to the account page |
| `MyAccountPage` | Checks signed-in state and logs out |
| `LogoutPage` | Checks the logout confirmation and returns to the home page |

### Custom Fixtures (Dependency Injection)

`fixtures/pageFixtures.ts` extends Playwright's `test` fixture with the five page objects above. It loads `.env`, requires `WEB_APP_URL`, and provides `expect` for UI specs.

---

## 🌐 API Testing

The framework tests the [FakeStoreAPI](https://fakestoreapi.com/) — a free REST API for e-commerce.

### API Layer Structure

```text
api/
├── endpoints/
│   └── routers.ts             # Authentication and user route definitions
└── schemas/
    └── user_api_schema.json   # User schema file
```

The current API specs do not load the schema file for response validation.

### Route Definitions

Authentication and user routes are defined in `api/endpoints/routers.ts`:

```typescript
export const Routes = {
  BASE_URL: "https://fakestoreapi.com",
  AUTH_LOGIN: "/auth/login",
  GET_ALL_USERS: "/users",
  GET_USER_BY_ID: "/users/{id}",
  CREATE_USER: "/users",
  UPDATE_USER: "/users/{id}",
  DELETE_USER: "/users/{id}",
};
```

### API Test Example

```typescript
// tests/api/get-all-users.spec.ts
import { test, expect } from "@playwright/test";
import { Routes } from "../../api/endpoints/routers";

test("GET - All Users @master @sanity @api", async ({ request }) => {
  const response = await request.get(`${Routes.BASE_URL}${Routes.GET_ALL_USERS}`);
  expect(response.status()).toBe(200);

  const users = await response.json();
  expect(Array.isArray(users)).toBe(true);
  expect(users.length).toBeGreaterThan(0);
});
```

### API Test Coverage

| Test File | Scenario |
| --- | --- |
| `successful-login.spec.ts` | Validates successful authentication and a non-empty token |
| `invalid-login.spec.ts` | Validates the invalid-login status and message |
| `get-all-users.spec.ts` | Validates that the user list is returned |
| `create-user.spec.ts` | Creates a user and checks the returned ID |
| `update-user.spec.ts` | Updates the configured user and checks the response |
| `delete-user.spec.ts` | Deletes the configured user and checks the response |

`GET_USER_BY_ID` is defined in `routers.ts`, but there is no current spec for that route.

---

## 📊 Data-Driven Testing

The project includes a JSON login data file at `testdata/opencart_logindata.json` and a JSON reader utility. The current UI specs generate unique customer details with Faker rather than loading the JSON file.

### Data Reader Utility

```typescript
// utils/DataReader.ts
import * as fs from "fs";

export class DataProvider {
  static readJson(filePath: string) {
    const fileContents = fs.readFileSync(filePath, "utf8");
    return JSON.parse(fileContents);
  }
}
```

### Random Data Generation

The active UI tests and API user create/update tests use the `RandomDataUtil` class powered by Faker.js:

```typescript
import { RandomDataUtil } from "../../utils/dataGenerator";

const firstName = RandomDataUtil.getFirstName();
const lastName = RandomDataUtil.getLastName();
const email = RandomDataUtil.getEmail();
const password = RandomDataUtil.getPassword(12);
const phone = RandomDataUtil.getPhoneNumber();
```

---

## 📊 Reporting

The framework generates Playwright HTML and Allure reports.

```mermaid
flowchart LR
    subgraph PW["Playwright Test Runner"]
        T1["Test 1"]
        T2["Test 2"]
        TN["Test N"]
    end

    PW --> H["Playwright HTML<br/>reports/"]
    PW --> A["Allure results<br/>allure-results/"]
    A --> AR["allure generate →<br/>allure-report/"]
```

### 1️⃣ Playwright HTML Report

The HTML reporter is configured to write to `reports/` without opening a browser automatically.

```bash
npx playwright test
npx playwright show-report reports
```

### 2️⃣ Allure Report

```bash
# Generate and open the Allure report
allure generate allure-results --clean -o allure-report
allure open allure-report
```

The Allure CLI must be installed separately; it is not included in the project dependencies. Jenkins uses its Allure integration to publish results from `allure-results/`.

---

## 🚇 CI/CD with Jenkins

The project includes a **declarative Jenkins pipeline** (`Jenkinsfile`) for Windows build agents and a GitHub Actions workflow (`.github/workflows/playwright.yml`) that runs for pushes and pull requests to `master`. The Actions job uses a Windows x64 self-hosted runner because FakeStoreAPI returns HTTP 403 to the GitHub-hosted runner; register a runner with the `self-hosted`, `windows`, and `x64` labels and keep it online. For safety, fork pull requests are skipped so untrusted code does not run on the self-hosted machine.

### Pipeline Stages

```mermaid
flowchart LR
    A["Checkout"] --> B["Install dependencies"]
    B --> C["Install Playwright browsers"]
    C --> D["Run tests"]
    D --> E["Archive Playwright HTML and Allure results"]
    E --> F["Email notification"]
```

### Pipeline Parameters

| Parameter | Active values | Description |
| --- | --- | --- |
| `TEST_SUITE` | `test:master`, `test:sanity`, `test:regression`, `test:api`, `test:web` | Selects matching tagged tests |
| `BROWSER` | `chromium` | Only configured Playwright project |
| `MODE` | `headless`, `headed` | Selects browser mode |

### Post-Build Actions

- ✅ Archives and publishes Playwright HTML and Allure reports
- ✅ Sends email notifications with build status
- ✅ Cleans up `allure-results` on success

GitHub Actions uploads `reports/` and `allure-results/` as workflow artifacts. The CI workflows create `.env` from `.env.example`; configure environment-specific values securely before running them.

---

## 🔧 Utilities

| Utility | File | Purpose |
| --- | --- | --- |
| `RandomDataUtil` | `utils/dataGenerator.ts` | Generate customer data and FakeStoreAPI user payloads with Faker.js |
| `DataProvider` | `utils/DataReader.ts` | Read JSON data from a file |
