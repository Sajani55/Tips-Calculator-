/* Logic layer: no DOM access, so it can be unit tested. */
function calculate(bill, tipPercent, people, roundUp) {
  if (!(bill >= 0) || !(tipPercent >= 0)) {
    throw new Error("Bill and tip must be 0 or more.");
  }
  if (!Number.isInteger(people) || people < 1) {
    throw new Error("People must be a whole number of at least 1.");
  }
  const billCents = Math.round(bill * 100);
  const tipCents = Math.round((billCents * tipPercent) / 100);
  let totalCents = billCents + tipCents;
  if (roundUp) totalCents = Math.ceil(totalCents / 100) * 100;
  return {
    tip: tipCents / 100,
    total: totalCents / 100,
    perPerson: Math.round(totalCents / people) / 100,
  };
}

if (typeof module !== "undefined") module.exports = { calculate };
