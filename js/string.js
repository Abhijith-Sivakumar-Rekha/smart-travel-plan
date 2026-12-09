function task1() {
  const value = getText("t1");
  showResult("o1", value ? `Reversed: ${[...value].reverse().join("")}` : "Please enter a destination.", value ? "success" : "error");
}
function task2() {
  const value = getText("t2");
  if (value.length < 3) return showResult("o2", "Please enter at least 3 characters.", "error");
  showResult("o2", `First 3: ${value.slice(0, 3)} | Last 3: ${value.slice(-3)}`, "success");
}
function task3() {
  const value = getText("t3");
  if (!value) return showResult("o3", "Please enter a travel description.", "error");
  const words = value.match(/[A-Za-zÀ-ÿ0-9'-]+/g) || [];
  const longest = words.reduce((best, word) => word.length > best.length ? word : best, "");
  showResult("o3", `Longest word: "${longest}" (${longest.length} characters)`, "success");
}
function task4() {
  const value = getText("t4");
  if (!value) return showResult("o4", "Please enter a travel description.", "error");
  const title = value.toLowerCase().replace(/\b([a-zà-ÿ])/g, char => char.toUpperCase());
  showResult("o4", title, "success");
}
function task5() {
  const sentence = getText("t5"), oldName = getText("t5old"), newName = getText("t5new");
  if (!sentence || !oldName || !newName) return showResult("o5", "Complete the sentence, destination to find and replacement.", "error");
  if (!sentence.toLowerCase().includes(oldName.toLowerCase())) return showResult("o5", `"${oldName}" was not found in the sentence.`, "error");
  const result = sentence.replace(new RegExp(oldName.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "gi"), newName);
  showResult("o5", result, "success");
}
function task6() {
  const value = getText("t6");
  if (!value) return showResult("o6", "Please enter a destination description.", "error");
  const matches = value.match(/[aeiou]/gi) || [];
  showResult("o6", `Number of vowels: ${matches.length}`, "success");
}
