// start navbar script

const menuBtn = document.getElementById("menuBtn");
const closeBtn = document.getElementById("closeBtn");
const navMenu = document.getElementById("navMenu");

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

// end navbar script

// start slider script
const slider = document.getElementById("slider");
let currentSlide = 0;

const images = slider.getElementsByTagName("img");

setInterval(() => {
  images[currentSlide].classList.add("hidden");
  currentSlide = (currentSlide + 1) % images.length;
  images[currentSlide].classList.remove("hidden");
}, 5000);

// end slider script

// start full screen
const fullscreenIcon = document.querySelector("#fullscreen-icon");

fullscreenIcon.addEventListener("click", () => {
  if (document.documentElement.requestFullscreen) {
    document.documentElement.requestFullscreen();
  } else if (document.documentElement.mozRequestFullScreen) {
    // Firefox
    document.documentElement.mozRequestFullScreen();
  } else if (document.documentElement.webkitRequestFullscreen) {
    // Chrome, Safari, and Opera
    document.documentElement.webkitRequestFullscreen();
  } else if (document.documentElement.msRequestFullscreen) {
    // Internet Explorer and Edge
    document.documentElement.msRequestFullscreen();
  }
});

// start display comments scripts
const slideshow = document.getElementById("slideshow");
const slides = document.getElementsByClassName("slide");
let currentSlideIndex = 0;

function showSlide(slideIndex) {
  for (let i = 0; i < slides.length; i++) {
    if (i === slideIndex) {
      slides[i].classList.remove("hidden");
    } else {
      slides[i].classList.add("hidden");
    }
  }
}

function changeSlide() {
  currentSlideIndex++;
  if (currentSlideIndex >= slides.length) {
    currentSlideIndex = 0;
  }
  showSlide(currentSlideIndex);
}

showSlide(currentSlideIndex);
setInterval(changeSlide, 5000);
