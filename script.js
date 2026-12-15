const menu = document.querySelector(".hamburger");
const closeMenu = document.querySelector(".close-menu");
const overlay = document.querySelector(".overlay");

menu.addEventListener("click", () => {
  menu.classList.add("hidden");
  closeMenu.classList.add("active");
  overlay.classList.add("active");
});

closeMenu.addEventListener("click", () => {
  menu.classList.remove("hidden");
  closeMenu.classList.remove("active");
  overlay.classList.remove("active");
});
