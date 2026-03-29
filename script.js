// CERRAR SI HACES CLICK FUERA
document.addEventListener("click", () => {
    document.querySelectorAll(".submenu-sub").forEach(menu => {
        menu.classList.remove("show");
    });
});

// SOLO SUBMENÚS INTERNOS (CLICK)
document.querySelectorAll(".dropdown-sub .toggle").forEach(btn => {
    btn.addEventListener("click", (e) => {
        e.stopPropagation();

        let submenu = btn.parentElement.nextElementSibling;

        if (submenu) {
            submenu.classList.toggle("show");
        }
    });
});

// Menú hamburguesa responsive
const hamburger = document.querySelector(".hamburger");
const menu = document.querySelector(".menu");

hamburger.addEventListener("click", () => {
    menu.classList.toggle("show");
});

function activarSubmenus() {
  document.querySelectorAll(".dropdown-sub .toggle").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      let submenu = btn.parentElement.nextElementSibling;
      if (submenu) submenu.classList.toggle("show");
    });
  });

  document.addEventListener("click", () => {
    document.querySelectorAll(".submenu-sub").forEach(menu => {
      menu.classList.remove("show");
    });
  });
}

window.addEventListener("load", () => {
    document.querySelector(".robot").style.animationPlayState = "running";
});