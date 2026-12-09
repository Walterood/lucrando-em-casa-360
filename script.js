// Cole aqui o endereço completo do checkout (por exemplo, o link fornecido pela sua plataforma).
// Deixe vazio até ter um checkout válido: nenhum endereço de pagamento é inventado pela página.
const CHECKOUT_URL = "";

const menuButton = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");

if (menuButton && siteNav) {
  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Abrir menu" : "Fechar menu");
    siteNav.classList.toggle("is-open", !isOpen);
  });

  siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Abrir menu");
      siteNav.classList.remove("is-open");
    });
  });
}

document.querySelectorAll("[data-checkout]").forEach((link) => {
  if (CHECKOUT_URL.trim()) {
    link.href = CHECKOUT_URL.trim();
    link.target = "_self";
    return;
  }

  link.addEventListener("click", (event) => {
    event.preventDefault();
    const note = document.querySelector(".checkout-note");
    if (note) {
      note.textContent = "Antes de divulgar, adicione seu link de pagamento na variável CHECKOUT_URL, no arquivo script.js.";
      note.classList.add("is-visible");
      note.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  });
});

const year = document.querySelector("#current-year");
if (year) year.textContent = String(new Date().getFullYear());
