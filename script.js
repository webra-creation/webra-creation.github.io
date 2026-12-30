const filtri = document.querySelectorAll("[data-filtro]");
const progetti = document.querySelectorAll("article");
const finestra = document.querySelector("dialog");

filtri.forEach(bottone => bottone.addEventListener("click", () => {
  filtri.forEach(b => b.setAttribute("aria-pressed", b === bottone));
  const scelta = bottone.dataset.filtro;
  progetti.forEach(p => p.hidden = scelta !== "tutti" && p.dataset.tipo !== scelta);
}));

const cornice = document.querySelector("iframe");
document.querySelectorAll(".apri").forEach(b => b.addEventListener("click", () => {
  cornice.src = b.dataset.sito;
  finestra.showModal();
}));
finestra.addEventListener("close", () => cornice.removeAttribute("src"));