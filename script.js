const currentDateTime = document.getElementById("currentDateTime");
const tripTypeValue = document.getElementById("tripTypeValue");
const departValue = document.getElementById("departValue");
const returnValue = document.getElementById("returnValue");
const tripTypeSelect = document.getElementById("tripTypeSelect");
const departDate = document.getElementById("departDate");
const returnDate = document.getElementById("returnDate");
const routeButtons = document.querySelectorAll(".route-card");

function formatDateTime(date) {
  const options = {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  };
  return new Intl.DateTimeFormat("en-GB", options).format(date).replace(",", "");
}

currentDateTime.textContent = formatDateTime(new Date("2026-04-14T12:00:00"));

tripTypeSelect.addEventListener("click", () => {
  tripTypeValue.textContent = tripTypeValue.textContent === "One Way" ? "Round Trip" : "One Way";
});

departDate.addEventListener("click", () => {
  departValue.textContent = departValue.textContent === "15 Apr 2026" ? "16 Apr 2026" : "15 Apr 2026";
});

returnDate.addEventListener("click", () => {
  returnValue.textContent = returnValue.textContent === "15 Apr 2026" ? "16 Apr 2026" : "15 Apr 2026";
});

routeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    routeButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
  });
});
