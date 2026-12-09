const slides = [...document.querySelectorAll(".slide")];
const profilePhoto = document.createElement("img");
profilePhoto.src = "profile-photo.jpg";
profilePhoto.alt = "Jea May E. Bonsobre profile photo";
document.querySelector(".home-orb")?.append(profilePhoto);
const counter = document.querySelector(".counter");
const menu = [...document.querySelectorAll(".nav-link")];
let current = 0;
const homeBackgrounds = [...document.querySelectorAll(".home-background-image")];
let backgroundIndex = 0;
function showBackground(index) {
  if (!homeBackgrounds.length) return;
  backgroundIndex = (index + homeBackgrounds.length) % homeBackgrounds.length;
  homeBackgrounds.forEach((image, i) => image.classList.toggle("active", i === backgroundIndex));
}
if (homeBackgrounds.length > 1 && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  window.setInterval(() => showBackground(backgroundIndex + 1), 5000);
}
document.querySelector(".background-previous").addEventListener("click", () => showBackground(backgroundIndex - 1));
document.querySelector(".background-next").addEventListener("click", () => showBackground(backgroundIndex + 1));

function syncSectionState() {
  slides.forEach((slide, i) => slide.classList.toggle("active", i === current));
  if (counter) counter.textContent = `${String(current + 1).padStart(2, "0")} / ${String(slides.length).padStart(2, "0")}`;
  menu.forEach((link) => {
    const active = Number(link.dataset.slide) === current;
    link.classList.toggle("active", active);
    if (active) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
}

function showSlide(index, scroll = true) {
  current = (index + slides.length) % slides.length;
  syncSectionState();
  if (scroll) slides[current].scrollIntoView({
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    block: "start",
  });
}

menu.forEach((link) => link.addEventListener("click", () => showSlide(Number(link.dataset.slide))));
showSlide(0, false);
let scrollUpdateQueued = false;
window.addEventListener("scroll", () => {
  if (scrollUpdateQueued) return;
  scrollUpdateQueued = true;
  window.requestAnimationFrame(() => {
    const viewportCenter = window.scrollY + window.innerHeight / 2;
    let nearest = 0;
    slides.forEach((slide, index) => {
      if (Math.abs(slide.offsetTop + slide.offsetHeight / 2 - viewportCenter) < Math.abs(slides[nearest].offsetTop + slides[nearest].offsetHeight / 2 - viewportCenter)) nearest = index;
    });
    current = nearest;
    syncSectionState();
    scrollUpdateQueued = false;
  });
}, { passive: true });

const projectPhotos = [
  { src: "project-images/stlkr-login.jpg", alt: "STLKR login screen" },
  { src: "project-images/mi-tarea-menu.jpg", alt: "Mi Tarea app menu" },
  { src: "project-images/xpensely-login.jpg", alt: "Xpensely login screen" },
];
let currentPhoto = 0;
const photoImage = document.querySelector(".skill-photo");
const photoCount = document.querySelector(".photo-count");
const photoDots = [...document.querySelectorAll(".photo-dot")];

function showPhoto(index) {
  currentPhoto = (index + projectPhotos.length) % projectPhotos.length;
  const image = projectPhotos[currentPhoto];
  photoCount.textContent = `${currentPhoto + 1} / ${projectPhotos.length}`;
  photoDots.forEach((dot, i) => {
    dot.classList.toggle("active", i === currentPhoto);
    if (i === currentPhoto) dot.setAttribute("aria-current", "true");
    else dot.removeAttribute("aria-current");
  });
  photoImage.src = image.src;
  photoImage.alt = image.alt;
}

document.querySelector(".photo-previous").addEventListener("click", () => showPhoto(currentPhoto - 1));
document.querySelector(".photo-next").addEventListener("click", () => showPhoto(currentPhoto + 1));
photoDots.forEach((dot, i) => dot.addEventListener("click", () => showPhoto(i)));
showPhoto(0);
