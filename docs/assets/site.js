// Tlačítko „Nahoru“ po odrolování a zavření mobilního menu klávesou Escape. Web funguje i bez JS.
(() => {
  const top = document.querySelector(".to-top");
  const toggle = document.getElementById("menu-toggle");
  const update = () => top.classList.toggle("visible", window.scrollY > 800);
  window.addEventListener("scroll", update, { passive: true });
  update();
  top.addEventListener("click", (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") toggle.checked = false;
  });
  // Na mobilu otevřít menu rovnou u aktuální stránky.
  toggle.addEventListener("change", () => {
    if (toggle.checked) document.querySelector(".sidebar .active")?.scrollIntoView({ block: "center" });
  });
})();
