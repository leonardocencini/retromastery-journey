"use strict";
(() => {
  const menus = document.querySelectorAll(".guide-quicknav, .guide-sidebar");
  function sync() {
    const target = location.hash || "#introduction";
    for (const menu of menus) {
      for (const link of menu.querySelectorAll("a[href^='#']")) {
        if (link.getAttribute("href") === target) link.setAttribute("aria-current","location");
        else link.removeAttribute("aria-current");
      }
    }
  }
  window.addEventListener("hashchange",sync);
  sync();
})();
