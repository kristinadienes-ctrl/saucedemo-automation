# SauceDemo Automation Project – Playwright

This repository contains a test automation suite for [SauceDemo](https://www.saucedemo.com), developed as part of a technical assessment. It uses **Playwright** with **JavaScript** to validate core business workflows.

## 📋 Test Strategy & Rationale

I have implemented 4 critical test cases that cover the primary user journey.


| Test Case | Description | Why it is Essential |
| :--- | :--- | :--- |
| **Standard Login** | Validates access for a standard user. | **Critical Path:** Login is the entry point. Any failure here blocks the entire user base. |
| **End-to-End Checkout** | Adds items to the cart and completes a full purchase. | **Revenue Impact:** This is the "Happy Path" for business. Ensuring users can pay is the top priority. |
| **Product Sorting** | Verifies "Price (Low to High)" sorting logic. | **UX & Logic:** Tests the application's ability to manipulate and display data correctly to the user. |
| **Error Handling** | Validates the "Locked Out User" error message. | **Security/UX:** Ensures the system correctly handles restricted accounts and provides clear feedback. |

---

## 🛠️ Tech Stack
Playwright – core framework
JavaScript (Node.js)
Built-in Playwright HTML Reports

---

## 📁 Project Structure

```
├── pages/ # Page Object Models
│ ├── LoginPage.js
│ ├── InventoryPage.js
│ └── CheckoutPage.js
│
├── tests/ # Test specifications
│ └── saucedemo.spec.js
│
├── playwright.config.js
├── package.json
└── README.md
```

## ⚙️ Setup

Install dependencies
```bash
npm install
```
Install Playwright browsers
```bash
npx playwright install
```

## ▶️ Run Tests
Run all tests in Headless mode (Background)
```bash
npx playwright test
```

Run tests in Headed mode (Visible Browser)
```bash
npx playwright test --headed
```

View the Test Results Report
```bash
npx playwright show-report
```

. Run a specific test in UI mode
```bash
npx playwright test --ui
```
