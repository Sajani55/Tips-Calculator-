# Tip Calculator

Work out the tip and split the bill.

Live app: https://sajani55.github.io/Tips-Calculator-/

## Application Screenshots

![Tip Calculator Interface](image.png)

![Tip Calculator Results](image-1.png)

## Project Overview
This simple web app, the Tip Calculator, calculates how much to tip at restaurants, shows the total bill, and divides the amount evenly among multiple people.

I created the application as a standalone project for CMPS 510: Principles and Concepts of Software Engineering.

## Features
- Enter the restaurant bill amount.
- Select a tip percentage (10%, 15%, 18%, 20%, or custom).
- Calculate and display the tip amount.
- Display the total bill.
- Split the total between multiple people.
- Optionally round up the total to the nearest dollar.
- Validate user inputs and display error messages.

## Technologies Used
- HTML – Webpage structure.
- CSS – Application styling.
- JavaScript – Calculation and user interactions.
- Node.js – Automated testing.
- GitHub – Source code management.
- GitHub Pages – Application deployment.

## Project Structure

- `index.html` – Main webpage.
- `style.css` – Application styling.
- `app.js` – User interface interactions.
- `calculator.js` – Calculation logic.
- `tests/calculator.test.js` – Automated tests.
- `package.json` – Test configuration.
- `README.md` – Project documentation.

## Testing
All nine automated tests passed successfully, including tests for normal calculations, rounding, zero values, and invalid inputs.

Run the tests using:

`npm test`

## Example Calculations

| Bill | Tip % | People | Round up | Tip | Total | Each |
|---|---|---|---|---|---|---|
| $50.00 | 15% | 2 | No | $7.50 | $57.50 | $28.75 |
| $82.40 | 20% | 4 | No | $16.48 | $98.88 | $24.72 |
| $45.00 | 18% | 3 | Yes | $8.10 | $54.00 | $18.00 |


## Testing Evidence

### Test 1
![Test 1](qa1.png)

### Test 2
![Test 2](qa2.png)

### Test 3
![Test 3](qa3.png)

## Tools and AI Assistance
- HTML, CSS, and JavaScript: Used to develop the application.
- Node.js: Used to run automated tests.
- GitHub and GitHub Pages: Used for source code management and deployment.
- Grammarly: Used to check grammar, improve sentence
  structure, and paraphrase project documentation.
- ChatGPT: Used to better understand the assignment  requirements, clarify software engineering concepts, and assist with project documentation and report writing.

