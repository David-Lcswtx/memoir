const openMenu = document.getElementById("openMenu");
const closeMenu = document.getElementById("closeMenu");
const sidebarMenu = document.getElementById("sidebarMenu");

openMenu.addEventListener("click", () => {
    sidebarMenu.classList.add("active");
});

closeMenu.addEventListener("click", () => {
    sidebarMenu.classList.remove("active");
});