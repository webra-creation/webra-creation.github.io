    const filtri = document.querySelectorAll("[data-filtro]");
const progetti = document.querySelectorAll("article");
const finestra = document.querySelector("dialog");

filtri.forEach(bottone => bottone.addEventListener("click", () => {
  filtri.forEach(b => b.setAttribute("aria-pressed", b === bottone));
  const scelta = bottone.dataset.filtro;
  progetti.forEach(p => p.hidden = scelta !== "tutti" && p.dataset.tipo !== scelta);
}));

document.querySelectorAll(".apri").forEach(bottone => bottone.addEventListener("click", () => {
  const progetto = bottone.closest("article");
  document.querySelector("#titolo").textContent = progetto.querySelector("h3").textContent;
  document.querySelector("#grande").replaceChildren(progetto.querySelector(".anteprima").cloneNode(true));
  finestra.showModal();
}));