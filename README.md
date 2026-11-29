
# Tip Calculator

A simple web application that calculates restaurant tips, displays the total bill, and splits the payment equally among multiple people.

Developed as an individual project for CMPS 510: Principles and Concepts of Software Engineering.

**Live App:** https://sajani55.github.io/Tips-Calculator-/

## Application Screenshots

![Tip Calculator Interface](image.png)

![Tip Calculator Results](image-1.png)

## Features

- Enter the restaurant bill amount.
- Select a predefined or custom tip percentage.
- Calculate and display the tip and total bill.
- Split the bill between multiple people.
- Optionally round up the total to the nearest dollar.
- Validate invalid user inputs.

## Technologies Used

- HTML
- CSS
- JavaScript
- Node.js
- npm
- GitHub
- GitHub Pages

## Project Structure

- `index.html` – Main webpage.
- `style.css` – Application styling.
- `app.js` – User interactions.
- `calculator.js` – Calculation logic.
- `tests/calculator.test.js` – Automated tests.
- `package.json` – npm test configuration.
- `README.md` – Project documentation.

## Automated Testing

Automated testing was performed using Node.js and npm to verify the calculation logic, rounding feature, zero values, and invalid inputs.

To run the tests, open the terminal in the project directory and execute:

```bash
npm test
```

### Test Results

- Total tests: 9
- Passed: 9
- Failed: 0

![Automated Testing Results](111.png)

## Manual Testing

The application was tested using three example bills.

| Bill | Tip % | People | Round up | Tip | Total | Each |
|---|---|---|---|---|---|---|
| $50.00 | 15% | 2 | No | $7.50 | $57.50 | $28.75 |
| $82.40 | 20% | 4 | No | $16.48 | $98.88 | $24.72 |
| $45.00 | 18% | 3 | Yes | $8.10 | $54.00 | $18.00 |

### Testing Screenshots

**Test 1 – Standard Calculation**

![Test 1](qa1.png)

**Test 2 – Bill Splitting**

![Test 2](qa2.png)

**Test 3 – Rounding Feature**

![Test 3](qa3.png)

## AI Assistance

- **ChatGPT:** Used to understand the assignment requirements, clarify software engineering concepts, assist with coding, debugging, automated testing, and project documentation.
- **Grammarly:** Used to check grammar, improve sentence structure, and paraphrase project documentation.
