const finestra = document.querySelector("dialog");
const cornice = finestra.querySelector("iframe");

document.querySelectorAll(".apri").forEach(b => b.addEventListener("click", () => {
  cornice.src = b.dataset.sito;
  finestra.showModal();
}));

finestra.addEventListener("close", () => cornice.removeAttribute("src"));

function aggiornaAnteprime() {
  const baseWidth = 1280;
  const ratio = 9 / 16;

  document.querySelectorAll(".anteprima-pulita").forEach(box => {
    const iframe = box.querySelector("iframe");
    if (!iframe) return;

    const boxWidth = box.clientWidth;
    if (!boxWidth) return;

    const scale = boxWidth / baseWidth;
    iframe.style.width = `${baseWidth}px`;
    iframe.style.height = `${Math.round(baseWidth * ratio)}px`;
    iframe.style.transform = `scale(${scale})`;
  });
}

window.addEventListener("load", aggiornaAnteprime);
window.addEventListener("resize", aggiornaAnteprime);
if (document.readyState !== "loading") {
  aggiornaAnteprime();
} else {
  document.addEventListener("DOMContentLoaded", aggiornaAnteprime);
}