const searchInput = document.querySelector("#searchInput");
const cards = document.querySelectorAll(".post-card");

if (searchInput) {
  searchInput.addEventListener("input", () => {
    const query = searchInput.value.trim().toLowerCase();

    cards.forEach((card) => {
      const title = card.dataset.title;
      card.hidden = !title.includes(query);
    });
  });
}
