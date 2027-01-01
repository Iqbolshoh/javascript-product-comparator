const cards = document.querySelectorAll(".card");

// Sync every card's button with the current highlight.
function render() {
  cards.forEach(card => {
    const btn = card.querySelector("button");
    const selected = card.classList.contains("highlight");
    btn.textContent = selected ? "Selected ✓" : "Select";
    btn.setAttribute("aria-pressed", String(selected));
  });
}

cards.forEach(card => {
  card.querySelector("button").addEventListener("click", () => {
    cards.forEach(c => c.classList.remove("highlight"));
    card.classList.add("highlight");
    render();
  });
});

render();
