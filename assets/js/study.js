(() => {
  const shell = document.querySelector(".study-layout");
  if (!shell) return;


  const content = document.getElementById("study-content");
  const toc = document.getElementById("study-toc-list");
  const search = document.getElementById("study-search");
  const results = document.getElementById("study-results");
  const progress = document.getElementById("study-progress");
  const progressCount = document.getElementById("study-progress-count");
  const topButton = document.getElementById("study-top");
  const layout = document.getElementById("study-layout");
  const sidebar = document.getElementById("study-sidebar");
  const sidebarToggle = document.getElementById("study-sidebar-toggle");
  const mobileLayout = window.matchMedia("(max-width: 900px)");
  const setSidebarOpen = (open) => {
    sidebar.hidden = !open;
    layout.classList.toggle("sidebar-closed", !open);
    sidebarToggle.setAttribute("aria-expanded", String(open));
    sidebarToggle.textContent = open ? "Hide question menu" : "Show question menu";
  };
  setSidebarOpen(!mobileLayout.matches);
  sidebarToggle.addEventListener("click", () => setSidebarOpen(sidebar.hidden));
  mobileLayout.addEventListener("change", (event) => setSidebarOpen(!event.matches));
  const entries = [];
  const ids = new Set();
  const slugify = (text) => text.toLocaleLowerCase().normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "question";

  Array.from(content.querySelectorAll("h2")).forEach((heading) => {
    const entry = document.createElement("section");
    entry.className = "study-entry";
    const baseId = slugify(heading.textContent);
    let id = baseId;
    let suffix = 2;
    while (ids.has(id)) id = `${baseId}-${suffix++}`;
    ids.add(id);
    entry.id = id;
    heading.before(entry);
    entry.append(heading);

    const answer = document.createElement("div");
    answer.className = "study-answer";
    answer.id = `${id}-content`;
    let node = entry.nextSibling;
    while (node && !(node.nodeType === Node.ELEMENT_NODE && node.tagName === "H2")) {
      const next = node.nextSibling;
      answer.append(node);
      node = next;
    }

    const tools = document.createElement("div");
    tools.className = "study-entry-tools";
    if (shell.dataset.mode === "qa") {
      const reveal = document.createElement("button");
      reveal.className = "study-reveal";
      reveal.type = "button";
      reveal.textContent = "Hide answer";
      reveal.setAttribute("aria-expanded", "true");
      reveal.setAttribute("aria-controls", answer.id);
      reveal.addEventListener("click", () => {
        answer.hidden = !answer.hidden;
        reveal.textContent = answer.hidden ? "Reveal answer" : "Hide answer";
        reveal.setAttribute("aria-expanded", String(!answer.hidden));
      });
      tools.append(reveal);
    }

    const reviewLabel = document.createElement("label");
    reviewLabel.className = "study-review-label";
    const review = document.createElement("input");
    review.type = "checkbox";
    reviewLabel.append(review, document.createTextNode(" Reviewed"));
    tools.append(reviewLabel);
    entry.append(tools, answer);

    const item = document.createElement("li");
    const link = document.createElement("a");
    link.href = `#${id}`;
    link.textContent = heading.textContent.trim();
    item.append(link);
    if (shell.dataset.mode === "sections") {
      const questions = answer.querySelectorAll("ol > li");
      if (questions.length) {
        const details = document.createElement("details");
        details.className = "study-toc-questions";
        details.open = entries.length === 0;
        const summary = document.createElement("summary");
        summary.textContent = `Questions (${questions.length})`;
        const questionList = document.createElement("ol");
        questions.forEach((question, questionIndex) => {
          const questionId = `${id}-question-${questionIndex + 1}`;
          question.id = questionId;
          const questionItem = document.createElement("li");
          const questionLink = document.createElement("a");
          questionLink.href = `#${questionId}`;
          questionLink.textContent = `Q${questionIndex + 1}: ${question.textContent.trim()}`;
          questionItem.append(questionLink);
          questionList.append(questionItem);
        });
        details.append(summary, questionList);
        item.append(details);
      }
    }
    toc.append(item);
    entries.push({ entry, item, review });
  });

  const pageKey = `interview-prep-reviewed:${window.location.pathname}`;
  let reviewed = new Set();
  try {
    reviewed = new Set(JSON.parse(localStorage.getItem(pageKey) || "[]"));
  } catch (_) {}

  function updateProgress() {
    const count = entries.filter((item) => item.review.checked).length;
    progress.max = Math.max(entries.length, 1);
    progress.value = count;
    progressCount.textContent = `${count} / ${entries.length}`;
  }

  entries.forEach(({ entry, review }) => {
    review.checked = reviewed.has(entry.id);
    review.addEventListener("change", () => {
      if (review.checked) reviewed.add(entry.id);
      else reviewed.delete(entry.id);
      try { localStorage.setItem(pageKey, JSON.stringify(Array.from(reviewed))); } catch (_) {}
      updateProgress();
    });
  });
  updateProgress();

  if (topButton) {
    const updateTopButton = () => { topButton.hidden = window.scrollY < 450; };
    window.addEventListener("scroll", updateTopButton, { passive: true });
    updateTopButton();
    topButton.addEventListener("click", () => {
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    });
  }

  function filterEntries() {
    const query = search.value.trim().toLocaleLowerCase();
    let visible = 0;
    entries.forEach(({ entry, item }) => {
      const match = entry.textContent.toLocaleLowerCase().includes(query);
      entry.hidden = !match;
      item.hidden = !match;
      if (match) visible++;
    });
    results.textContent = query ? `${visible} of ${entries.length} sections match` : `${entries.length} sections on this page`;
  }
  search.addEventListener("input", filterEntries);
  filterEntries();

  const toggleAll = document.getElementById("toggle-all-answers");
  if (toggleAll) {
    toggleAll.addEventListener("click", () => {
      const hide = toggleAll.getAttribute("aria-pressed") !== "true";
      content.querySelectorAll(".study-answer").forEach((answer) => {
        answer.hidden = hide;
        const button = answer.parentElement.querySelector(".study-reveal");
        button.textContent = hide ? "Reveal answer" : "Hide answer";
        button.setAttribute("aria-expanded", String(!hide));
      });
      toggleAll.setAttribute("aria-pressed", String(hide));
      toggleAll.textContent = hide ? "Show all answers" : "Hide all answers";
    });
  }
})();







