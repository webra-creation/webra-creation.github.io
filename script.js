const finestra = document.querySelector("dialog");

const cornice = document.querySelector("iframe");
document.querySelectorAll(".apri").forEach(b => b.addEventListener("click", () => {
  cornice.src = b.dataset.sito;
  finestra.showModal();
}));
finestra.addEventListener("close", () => cornice.removeAttribute("src"));