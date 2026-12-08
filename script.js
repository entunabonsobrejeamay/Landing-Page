const slides = [...document.querySelectorAll(".slide")];
const profilePhoto = document.createElement("img");
profilePhoto.src = "profile-photo.jpg";
profilePhoto.alt = "Jea May E. Bonsobre profile photo";
document.querySelector(".home-orb")?.append(profilePhoto);
const dots = [...document.querySelectorAll(".dot")];
const counter = document.querySelector(".counter");
const menu = [...document.querySelectorAll(".nav-link")];
let current = 0;

function showSlide(index) {
  current = (index + slides.length) % slides.length;
  slides.forEach((slide, i) => {
    const active = i === current;
    slide.classList.toggle("active", active);
    slide.setAttribute("aria-hidden", String(!active));
  });
  dots.forEach((dot, i) => {
    dot.classList.toggle("active", i === current);
    if (i === current) dot.setAttribute("aria-current", "true");
    else dot.removeAttribute("aria-current");
  });
  if (counter) counter.textContent = `${String(current + 1).padStart(2, "0")} / ${String(slides.length).padStart(2, "0")}`;
  menu.forEach((link) => {
    const active = Number(link.dataset.slide) === current;
    link.classList.toggle("active", active);
    if (active) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
}

document.querySelector(".previous").addEventListener("click", () => showSlide(current - 1));
document.querySelector(".next").addEventListener("click", () => showSlide(current + 1));
dots.forEach((dot, i) => dot.addEventListener("click", () => showSlide(i)));
menu.forEach((link) => link.addEventListener("click", () => showSlide(Number(link.dataset.slide))));
document.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") showSlide(current - 1);
  if (event.key === "ArrowRight") showSlide(current + 1);
});
showSlide(0);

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
