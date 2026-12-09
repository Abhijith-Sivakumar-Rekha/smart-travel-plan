let destinations = [];
function task7() {
  const values = ["t7a","t7b","t7c","t7d","t7e"].map(getText);
  if (values.some(v => !v)) return showResult("o7", "Please fill in all five destination names.", "error");
  destinations = values;
  showResult("o7", `Array created: ${JSON.stringify(destinations)}`, "success");
}
function task8() {
  if (!destinations.length) return showResult("o8", "Create the list in Task 7 first.", "error");
  showResult("o8", `Third destination (index 2): ${destinations[2]}`, "success");
}
function task9() {
  const items = [];
  for (let i = 1; i <= 5; i++) {
    const value = prompt(`Enter destination ${i} of 5:`);
    if (value === null) return showResult("o9", "Input cancelled. No array was created.", "error");
    if (!value.trim()) return showResult("o9", "Every destination must contain a name. Please try again.", "error");
    items.push(value.trim());
  }
  showResult("o9", `Array: ${items.join(" → ")}. Final destination: ${items[items.length - 1]}`, "success");
}
function task10() {
  if (!destinations.length) return showResult("o10", "Create the list in Task 7 first.", "error");
  const search = getText("t10");
  if (!search) return showResult("o10", "Enter a destination to search for.", "error");
  const index = destinations.findIndex(item => item.toLowerCase() === search.toLowerCase());
  showResult("o10", index >= 0 ? `${search} found at array index ${index}.` : `${search} was not found in the array.`, index >= 0 ? "success" : "error");
}
function task11() {
  const amounts = parseNumberList(getText("t11"));
  const rate = getNumber("t11rate");
  if (!amounts || amounts.some(n => n < 0)) return showResult("o11", "Enter valid non-negative euro amounts separated by commas.", "error");
  if (!Number.isFinite(rate) || rate <= 0) return showResult("o11", "Enter a conversion multiplier greater than zero.", "error");
  const converted = amounts.map(amount => (amount * rate).toFixed(2));
  showResult("o11", `Converted values: ${converted.join(", ")} (multiplier: ${rate})`, "success");
}
function task12() {
  const prices = parseNumberList(getText("t12"));
  if (!prices || prices.some(n => n < 0)) return showResult("o12", "Enter valid non-negative prices separated by commas.", "error");
  prices.sort((a,b) => b-a);
  showResult("o12", `Highest to lowest: ${prices.map(n => formatEuro(n)).join(" · ")}`, "success");
}
function task13() {
  if (!destinations.length) return showResult("o13", "Create the list in Task 7 first.", "error");
  const position = getNumber("t13index"), replacement = getText("t13new");
  if (!Number.isInteger(position) || position < 1 || position > destinations.length || !replacement) return showResult("o13", "Enter a valid position and a replacement destination.", "error");
  const updated = [...destinations];
  updated.splice(position - 1, 1, replacement);
  destinations = updated;
  showResult("o13", `Updated itinerary: ${destinations.join(" → ")}`, "success");
}
function task14() {
  if (!destinations.length) return showResult("o14", "Create the list in Task 7 first.", "error");
  const position = getNumber("t14index"), removeCount = getNumber("t14remove"), insertText = getText("t14insert");
  if (!Number.isInteger(position) || position < 1 || position > destinations.length + 1 || !Number.isInteger(removeCount) || removeCount < 0) return showResult("o14", "Enter a valid start position and removal count.", "error");
  const inserts = insertText ? insertText.split(",").map(x => x.trim()).filter(Boolean) : [];
  if (!removeCount && !inserts.length) return showResult("o14", "Enter at least one destination to insert or remove.", "error");
  destinations.splice(position - 1, removeCount, ...inserts);
  showResult("o14", `Updated itinerary: ${destinations.length ? destinations.join(" → ") : "No destinations remaining."}`, "success");
}
