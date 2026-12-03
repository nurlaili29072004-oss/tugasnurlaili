const temaTersimpan = localStorage.getItem("tema");
const htmlElement = document.documentElement;
const btnToggleTheme = document.getElementById("themeicon");
document.getElementById("btn-theme").addEventListener("click", klikTema);

if (temaTersimpan == "dark") {
  htmlElement.setAttribute("data-bs-theme", "dark");
  btnToggleTheme.classList.remove("fa-moon");
  btnToggleTheme.classList.add("fa-sun");
} else {
  btnToggleTheme.classList.remove("fa-sun");
  btnToggleTheme.classList.add("fa-moon");
  localStorage.setItem("tema", "light");
}

function klikTema() {
  const temaAktif = htmlElement.getAttribute("data-bs-theme");
  if (temaAktif == "dark") {
    htmlElement.setAttribute("data-bs-theme", "light");
    btnToggleTheme.classList.remove("fa-sun");
    btnToggleTheme.classList.add("fa-moon");
    localStorage.setItem("tema", "light");
  } else {
    htmlElement.setAttribute("data-bs-theme", "dark");
    btnToggleTheme.classList.remove("fa-moon");
    btnToggleTheme.classList.add("fa-sun");
    localStorage.setItem("tema", "dark");
  }
}

const sidebar = document.getElementById("sidebar");
const btnToggleAside = document.getElementById("btn-Aside");
btnToggleAside.addEventListener("click", kliksidebar);

function kliksidebar() {
  sidebar.classList.toggle("collapsed");
}