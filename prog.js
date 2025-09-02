document.addEventListener("DOMContentLoaded", () => {
    const menu = document.getElementById("menu-select");
  
    if (menu) {
      menu.addEventListener("change", () => {
        if (menu.value) {
          window.location.href = menu.value;
        }
      });
    }
  });
  