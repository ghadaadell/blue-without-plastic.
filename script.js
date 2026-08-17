const page = document.querySelector(".page-shell");
const themeButton = document.querySelector(".theme-toggle");
const menuButton = document.querySelector(".menu-button");
const navigation = document.querySelector(".site-header nav");
const weeklyInput = document.querySelector("#weekly-items");
const weeklyValue = document.querySelector("#weekly-value");
const annualValue = document.querySelector("#annual-value");
const pledgeForm = document.querySelector("#pledge-form");
const pledgeSuccess = document.querySelector("#pledge-success");
const pledgeCount = document.querySelector("#pledge-count");
const resetPledge = document.querySelector("#reset-pledge");

themeButton.addEventListener("click", () => {
  const dark = page.dataset.theme === "dark";
  page.dataset.theme = dark ? "light" : "dark";
  themeButton.textContent = dark ? "Moon" : "Sun";
  themeButton.setAttribute("aria-label", `Switch to ${dark ? "dark" : "light"} mode`);
});

menuButton.addEventListener("click", () => {
  const open = navigation.classList.toggle("nav-open");
  menuButton.setAttribute("aria-expanded", String(open));
});

navigation.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navigation.classList.remove("nav-open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

weeklyInput.addEventListener("input", () => {
  const weekly = Number(weeklyInput.value);
  weeklyValue.textContent = String(weekly);
  annualValue.textContent = (weekly * 52).toLocaleString();
});

pledgeForm.addEventListener("submit", (event) => {
  event.preventDefault();
  pledgeForm.hidden = true;
  pledgeSuccess.hidden = false;
  pledgeCount.textContent = "1,285";
});

resetPledge.addEventListener("click", () => {
  pledgeForm.reset();
  pledgeForm.hidden = false;
  pledgeSuccess.hidden = true;
  pledgeCount.textContent = "1,284";
});
