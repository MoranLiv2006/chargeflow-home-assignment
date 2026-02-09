## 🛠️ Chargeflow Home Assignment

#### Submitted by:

- **Name:** Moran Liv
- **Phone:** 054-4426668
- **Email:** moran.liv2006@gmail.com

---

### Prerequisites:

Make sure to install all the dependencies using the command:

```bash
npm install
```

Install playwright:
```bash
npm init playwright@latest
```
---
### How to run tests:

To run all the tests:

```bash
npx cucumber-js
```

To run a specific feature:

```bash
npx cucumber-js features/"<name of the feature>".feature
```

To run a specific scenario:

```bash
npx cucumber-js --name "<name of the scenario>"
```

To run tagged scenarios:

```bash
npx cucumber-js --tags "@<tag>" 
```

I created these tags:

1. smoke
2. negative
3. accessibility

To run tests in a parallel way, just add the following suffix to the command you're wish to run: `--parallel 4`, for
example:
`npx cucumber-js --parallel 4`

---
The project is divided into logical layers to separate test intent from implementation details:

* `features/`: Contains Gherkin .feature files defining business requirements in Given/When/Then format.
* `src/pages/`: Implements the Page Object Model (POM). BasePage handles shared logic, while specific classes like
  LoginPage encapsulate element locators and actions.
* `src/components`: Same the POM but only for components, including the usage of a Base.
* `src/steps/`: Maps Gherkin steps to Page Object methods.
* `src/support/`: Infrastructure glue, including the CustomWorld (fixture management) and Hooks (setup/teardown).
* `test-results/`: Storage for HTML reports and failure screenshots.

---

### Bonus challenges

This project includes the following bonus challenges:

1. **Custom Playwright Fixtures** Used CustomWorld in src/support/custom-world.ts to manage Page Object instances.
2. **Accessibility Testing** Integrated axe-playwright into LoginPage.ts to scan for WCAG violations.
3. **Environment Config** Used dotenv to load BASE_URL and login credentials.
4. **Parallel Execution** Configured cucumber.js to support multi-worker runs.
5. **Custom Reporter** Created src/support/reporter.ts using cucumber-html-reporter.			