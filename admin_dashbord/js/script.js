// start navbar script

const menuBtn = document.getElementById("menuBtn");
const closeBtn = document.getElementById("closeBtn");
const navMenu = document.getElementById("navMenu");
const notificationIcon = document.getElementById("notificationIcon");
const notificationModel = document.getElementById("notificationModel");

menuBtn.addEventListener("click", () => {
  navMenu.classList.remove("hidden");
  menuBtn.classList.add("hidden");
  closeBtn.classList.remove("hidden");
});

closeBtn.addEventListener("click", () => {
  navMenu.classList.add("hidden");
  menuBtn.classList.remove("hidden");
  closeBtn.classList.add("hidden");
});

// start notification script
notificationIcon.addEventListener("click", () => {
  notificationModel.classList.toggle("hidden");
});

// end navbar script
