# Tip Calculator

Work out the tip and split the bill.

Live app:

Tip Calculator screenshot
![alt text](image.png)
![alt text](image-1.png)


## Project Overview
This is a simple web app called the Tip Calculator that figures out how much to tip at restaurants, shows the total bill, and divides the money evenly among multiple individuals.

The application was created as a standalone project for CMPS 510: Principles and Concepts of Software Engineering.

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
- `css/style.css` – Styling.
- `js/app.js` – User interface interactions.
- `js/calculator.js` – Calculation logic.
- `tests/calculator.test.js` – Automated tests.
- `package.json` – Test configuration.

## Testing
The application was tested using three example bills and additional automated tests.

Run the tests using:

`npm test`

The current test suite contains nine tests.

## Example Calculations

| Bill | Tip % | People | Round up | Tip | Total | Each |
|---|---|---|---|---|---|---|
| $50.00 | 15% | 2 | No | $7.50 | $57.50 | $28.75 |
| $82.40 | 20% | 4 | No | $16.48 | $98.88 | $24.72 |
| $45.00 | 18% | 3 | Yes | $8.10 | $54.00 | $18.00 |

## Tools & Techlogies
- HTML, CSS, and JavaScript: Used to develop the application.
- Node.js: Used to run automated tests.
- GitHub and GitHub Pages: Used for source code management and deployment.

