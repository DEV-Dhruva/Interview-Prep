// Open source Markdown locally; use Jekyll-rendered pages on GitHub Pages.
    if (window.location.protocol !== "file:") {
      document.querySelectorAll("a[data-pages-href]").forEach((link) => {
        link.href = link.dataset.pagesHref;
      });
    }

    const search = document.getElementById("topic-search");
    const cards = Array.from(document.querySelectorAll("#topic-grid .card"));
    const buttons = Array.from(document.querySelectorAll(".filter-button"));
    const result = document.getElementById("topic-results");
    let activeFilter = "all";

    function updateTopics() {
      const query = search.value.trim().toLocaleLowerCase();
      let visible = 0;
      cards.forEach((card) => {
        const matchesFilter = activeFilter === "all" || card.dataset.status === activeFilter;
        const matchesSearch = card.textContent.toLocaleLowerCase().includes(query);
        card.hidden = !(matchesFilter && matchesSearch);
        if (!card.hidden) visible++;
      });
      result.textContent = `${visible} ${visible === 1 ? "topic" : "topics"} shown`;
    }

    search.addEventListener("input", updateTopics);
    buttons.forEach((button) => button.addEventListener("click", () => {
      activeFilter = button.dataset.filter;
      buttons.forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
      updateTopics();
    }));
    updateTopics();

