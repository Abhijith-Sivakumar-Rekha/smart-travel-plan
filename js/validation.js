function task20() {
  const reference = prompt("Enter your 8-character travel booking reference:");
  if (reference === null) return showResult("o20", "Reference entry cancelled.", "error");
  const valid = reference.trim().length === 8;
  showResult("o20", valid ? `Valid booking reference: ${reference.trim()}` : "Invalid reference. It must contain exactly 8 characters.", valid ? "success" : "error");
}
function task21() {
  const first = prompt("Enter the first value:");
  if (first === null) return showResult("o21", "Input cancelled.", "error");
  const second = prompt("Enter the second value:");
  if (second === null) return showResult("o21", "Input cancelled.", "error");
  const a = first.trim(), b = second.trim();
  if (a === "" || b === "") return showResult("o21", "Please enter two non-empty values.", "error");
  if (Number.isFinite(Number(a)) && Number.isFinite(Number(b))) {
    const x = Number(a), y = Number(b);
    showResult("o21", `Both values are numeric. Addition: ${x+y}; subtraction: ${x-y}; multiplication: ${x*y}; division: ${y === 0 ? "undefined (division by zero)" : x/y}.`, "success");
  } else if (!Number.isFinite(Number(a)) && !Number.isFinite(Number(b))) {
    showResult("o21", `Both values are strings. Concatenation: ${a + b}`, "success");
  } else {
    showResult("o21", "The values have different types. Enter two numbers or two strings.", "error");
  }
}
function task22() {
  const raw = document.getElementById("t22").value.trim();
  const budget = Number(raw);
  if (!raw || !Number.isFinite(budget) || budget <= 0) return showResult("o22", "Invalid budget. Enter a positive numeric value greater than zero.", "error");
  showResult("o22", `Valid travel budget: ${formatEuro(budget)}`, "success");
}
function task23() {
  const start = getText("t23start"), end = getText("t23end");
  if (!start || !end) return showResult("o23", "Please select both dates.", "error");
  if (new Date(`${start}T00:00:00`) < new Date(`${end}T00:00:00`)) showResult("o23", "Valid dates: departure is earlier than return.", "success");
  else showResult("o23", "Invalid dates: departure must be earlier than return.", "error");
}
