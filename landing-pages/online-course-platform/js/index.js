const menu = document.querySelector(".main-menu");
const menuDetail = document.querySelector(".off-canvas-detail");
const closeMenu = document.querySelector(".close-menu");
const toggler = document.querySelector(".toggler");

const showMenu = () => {
  menu.classList.toggle("off-canvas");
  menuDetail.classList.toggle("hidden");
};

if (toggler && menu) {
  toggler.addEventListener("click", showMenu);
}
if (closeMenu && menu) {
  closeMenu.addEventListener("click", showMenu);
}
