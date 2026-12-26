# Loan Calculator

**Live Demo: https://aungKphyo.github.io/Loan-Calculator/**

A simple loan calculator built with HTML, CSS and JavaScript — all in a single `index.html` file.

Enter the loan amount, the interest rate and the number of months to pay, press **Calculate**, and it shows the total amount to repay.

## How it works

Simple interest over the loan period:

```
total = loan + loan × (interest rate % / 100) × (months / 12)
```

For example, a $1,000 loan at 12% interest over 12 months → $1,120 total.

## Features

- Loan amount, interest rate and months inputs
- One-click calculation with an inline JavaScript `calculate()` function
- Result shown instantly on the page — no reload, no server
- Clean card layout with a green calculate button

## Tech Stack

- **HTML / CSS / JavaScript** — no framework, CSS and JavaScript inline in `index.html`

## Project Structure

```text
Loan-Calculator/
└── index.html
```

## Run Locally

Just open `index.html` in a browser — no build step, no server needed.

```bash
git clone https://github.com/aungKphyo/Loan-Calculator.git
cd Loan-Calculator
# open index.html
```

## Author

**Aung Khant Phyo** — Computer Science applicant, Fall 2027

- Portfolio: https://aungKphyo.github.io
- GitHub: https://github.com/aungKphyo
