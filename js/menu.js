const menuBtn = document.getElementById("menu-btn");
const closeBtn = document.getElementById("close-menu");
const sidebar = document.getElementById("sidebar");

menuBtn.addEventListener("click", () => {
    sidebar.classList.add("active");
});

closeBtn.addEventListener("click", () => {
    sidebar.classList.remove("active");
});