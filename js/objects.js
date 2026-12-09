let traveller = null;
let countdownInterval = null;
function task27() {
  const name = getText("t27name"), age = getNumber("t27age"), nationality = getText("t27nationality"), destination = getText("t27destination");
  if (!name || !Number.isInteger(age) || age < 1 || !nationality || !destination) return showResult("o27", "Enter a name, valid age, nationality and preferred destination.", "error");
  traveller = { name, age, nationality, preferredDestination: destination };
  showResult("o27", JSON.stringify(traveller, null, 2), "success");
}
function updateTraveller() {
  const newDestination = getText("t27update");
  if (!traveller) return showResult("o27", "Create the traveller object first.", "error");
  if (!newDestination) return showResult("o27", "Enter a new preferred destination.", "error");
  traveller.preferredDestination = newDestination;
  showResult("o27", JSON.stringify(traveller, null, 2), "success");
}
document.addEventListener("DOMContentLoaded", () => {
  const container = document.getElementById("destinationCards");
  if (container) {
    const places = [
      { name: "Lisbon, Portugal", type: "City & culture", detail: "Historic streets, viewpoints and coastal day trips.", image: "https://images.unsplash.com/photo-1555881400-74d7acaacd8b?auto=format&fit=crop&w=600&q=80" },
      { name: "Dolomites, Italy", type: "Mountain escape", detail: "Alpine scenery, walking trails and mountain villages.", image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=600&q=80" },
      { name: "Amalfi Coast, Italy", type: "Coastal break", detail: "Seaside towns, colourful views and relaxed days.", image: "https://images.unsplash.com/photo-1533587851505-d119e13fa0d7?auto=format&fit=crop&w=600&q=80" }
    ];
    places.forEach(place => {
      const card = document.createElement("article");
      card.className = "mini-destination";
      const img = document.createElement("img"); img.src = place.image; img.alt = `${place.name} travel destination`; img.loading = "lazy";
      const info = document.createElement("div");
      const title = document.createElement("h4"); title.textContent = place.name;
      const type = document.createElement("span"); type.textContent = place.type;
      const detail = document.createElement("p"); detail.textContent = place.detail;
      info.append(title, type, detail); card.append(img, info); container.append(card);
      card.addEventListener("mouseover", () => { card.style.background = "#eff9f5"; card.style.borderColor = "#168b83"; });
      card.addEventListener("mouseout", () => { card.style.background = "#fff"; card.style.borderColor = ""; });
    });
  }
});
function startCountdown() {
  const raw = getText("departureTimerDate");
  if (!raw) return showResult("o29", "Please choose a departure date and time.", "error");
  const target = new Date(raw).getTime();
  if (!Number.isFinite(target)) return showResult("o29", "Please enter a valid departure date and time.", "error");
  if (countdownInterval) clearInterval(countdownInterval);
  function update() {
    const difference = target - Date.now();
    if (difference <= 0) {
      ["cdDays","cdHours","cdMinutes","cdSeconds"].forEach(id => document.getElementById(id).textContent = "00");
      showResult("o29", "Your departure time has arrived!", "success");
      clearInterval(countdownInterval); countdownInterval = null; return;
    }
    const days = Math.floor(difference / 86400000);
    const hours = Math.floor((difference % 86400000) / 3600000);
    const minutes = Math.floor((difference % 3600000) / 60000);
    const seconds = Math.floor((difference % 60000) / 1000);
    document.getElementById("cdDays").textContent = String(days).padStart(2,"0");
    document.getElementById("cdHours").textContent = String(hours).padStart(2,"0");
    document.getElementById("cdMinutes").textContent = String(minutes).padStart(2,"0");
    document.getElementById("cdSeconds").textContent = String(seconds).padStart(2,"0");
    showResult("o29", "Countdown is running until your selected departure.", "success");
  }
  update(); countdownInterval = setInterval(update, 1000);
}
