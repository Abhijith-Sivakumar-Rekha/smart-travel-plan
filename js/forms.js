let bookings = [];
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("bookingForm");
  if (form) {
    form.addEventListener("submit", event => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const booking = {
        name: getText("travellerName"),
        email: getText("travellerEmail"),
        destination: getText("bookingDestination"),
        budget: getNumber("bookingBudget"),
        departure: getText("bookingDeparture"),
        returnDate: getText("bookingReturn")
      };
      if (!Number.isFinite(booking.budget) || booking.budget <= 0) return showResult("bookingMessage", "Budget must be a positive number.", "error");
      if (new Date(booking.departure) >= new Date(booking.returnDate)) return showResult("bookingMessage", "Return date must be later than departure date.", "error");
      bookings.push(booking);
      renderBookings();
      form.reset();
      showResult("bookingMessage", `Booking added for ${booking.destination}.`, "success");
    });
    form.addEventListener("reset", () => setTimeout(() => showResult("bookingMessage", "Form fields cleared. Existing booking records remain until you use Reset all booking data."), 0));
  }
  const reset = document.getElementById("resetBookings");
  if (reset) reset.addEventListener("click", () => {
    bookings = [];
    document.getElementById("bookingForm")?.reset();
    renderBookings();
    showResult("bookingMessage", "Booking form and records have been cleared.");
    showResult("resetMessage", "All entered booking data and displayed results have been cleared.", "success");
  });
});
function renderBookings() {
  const body = document.getElementById("bookingTableBody");
  if (!body) return;
  body.innerHTML = "";
  if (!bookings.length) {
    const row = body.insertRow(), cell = row.insertCell();
    cell.colSpan = 6; cell.className = "empty-cell"; cell.textContent = "No bookings yet. Submit the form above.";
    return;
  }
  bookings.forEach(booking => {
    const row = body.insertRow();
    [booking.name, booking.email, booking.destination, booking.departure, booking.returnDate, formatEuro(booking.budget)].forEach(value => {
      const cell = row.insertCell(); cell.textContent = value;
    });
  });
}
