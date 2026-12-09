function task15() {
  const a = getNumber("t15a"), b = getNumber("t15b");
  if (!Number.isFinite(a) || !Number.isFinite(b)) return showResult("o15", "Enter two valid numbers.", "error");
  const division = b === 0 ? "undefined (cannot divide by zero)" : (a / b).toFixed(2);
  showResult("o15", `Addition: ${a+b} | Subtraction: ${a-b} | Multiplication: ${a*b} | Division: ${division}`, "success");
}
function calculateTotal(transport, accommodation, food) { return transport + accommodation + food; }
function task16() {
  const values = ["t16a","t16b","t16c"].map(getNumber);
  if (values.some(n => !Number.isFinite(n) || n < 0)) return showResult("o16", "Enter valid non-negative amounts for all three expenses.", "error");
  showResult("o16", `Total travel cost: ${formatEuro(calculateTotal(...values))}`, "success");
}
function calculateAverage(total, days) { return total / days; }
function task17() {
  const cost = getNumber("t17cost"), days = getNumber("t17days");
  if (!Number.isFinite(cost) || cost < 0 || !Number.isInteger(days) || days < 1) return showResult("o17", "Enter a non-negative total cost and at least 1 whole travel day.", "error");
  showResult("o17", `Average daily expense: ${formatEuro(calculateAverage(cost, days))} per day`, "success");
}
function findMostExpensive(a,b,c) { return Math.max(a,b,c); }
function task18() {
  const prices = ["t18a","t18b","t18c"].map(getNumber);
  if (prices.some(n => !Number.isFinite(n) || n < 0)) return showResult("o18", "Enter three valid non-negative destination prices.", "error");
  const highest = findMostExpensive(...prices);
  const places = prices.map((price,i) => price === highest ? `Destination ${i+1}` : null).filter(Boolean);
  showResult("o18", `${places.join(" and ")} ${places.length > 1 ? "are tied" : "is"} most expensive at ${formatEuro(highest)}.`, "success");
}
function task19() {
  const start = getText("t19start"), end = getText("t19end");
  if (!start || !end) return showResult("o19", "Select both departure and return dates.", "error");
  const a = new Date(`${start}T00:00:00Z`), b = new Date(`${end}T00:00:00Z`);
  const days = Math.round((b-a)/86400000);
  if (days < 0) return showResult("o19", "Return date must be after departure date.", "error");
  showResult("o19", `Trip duration: ${days} day(s) between the selected dates.`, "success");
}
