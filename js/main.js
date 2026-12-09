document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.getElementById("menuToggle");
  const nav = document.getElementById("mainNav");
  if (toggle && nav) toggle.addEventListener("click", () => nav.classList.toggle("open"));

  const jumpGrid = document.getElementById("taskJumpGrid");
  if (jumpGrid) {
    for (let i = 1; i <= 30; i++) {
      const link = document.createElement("a");
      link.href = `#task${i}`;
      link.textContent = String(i).padStart(2, "0");
      link.setAttribute("aria-label", `Go to task ${i}`);
      jumpGrid.appendChild(link);
    }
  }
});
function showResult(id, message, type = "") {
  const el = document.getElementById(id);
  if (!el) return;
  el.textContent = message;
  el.className = `result ${type}`.trim();
}
function getText(id) { return document.getElementById(id)?.value.trim() || ""; }
function getNumber(id) {
  const value = document.getElementById(id)?.value;
  return value === "" || value === undefined ? NaN : Number(value);
}
function formatEuro(value) { return new Intl.NumberFormat("en-IE", { style: "currency", currency: "EUR" }).format(value); }
function parseNumberList(value) {
  const parts = value.split(",").map(x => x.trim());
  if (!parts.length || parts.some(x => x === "" || !Number.isFinite(Number(x)))) return null;
  return parts.map(Number);
}
