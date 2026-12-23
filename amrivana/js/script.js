const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });
  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  }));
}
document.getElementById("year").textContent = new Date().getFullYear();

const form = document.getElementById("wholesale-form");
if (form) {
  form.addEventListener("submit", event => {
    event.preventDefault();
    const data = new FormData(form);
    const message = [
      "AMRIVANA होलसेल चौकशी",
      `नाव: ${data.get("name")}`,
      `दुकान / कंपनी: ${data.get("business") || "-"}`,
      `शहर: ${data.get("city")}`,
      `मोबाईल: ${data.get("mobile")}`,
      `उत्पादने: ${data.get("products")}`,
      `संदेश: ${data.get("message") || "-"}`
    ].join("\\n");
    window.open(`https://wa.me/919822276824?text=${encodeURIComponent(message)}`, "_blank", "noopener");
  });
}