(() => {
  const policies = Array.isArray(window.POLICIES) ? window.POLICIES : [];
  const grid = document.getElementById("policy-grid");
  const filters = document.getElementById("filters");
  const count = document.getElementById("policy-count");
  const empty = document.getElementById("empty-state");
  let activeCategory = "全部提案";
  const categories = ["全部提案", ...new Set(policies.map((item) => item.category))];
  count.textContent = String(policies.length).padStart(2, "0");

  categories.forEach((category, index) => {
    const button = document.createElement("button");
    button.className = `filter-chip${index === 0 ? " is-active" : ""}`;
    button.type = "button";
    button.textContent = category;
    button.setAttribute("aria-pressed", String(index === 0));
    button.addEventListener("click", () => {
      activeCategory = category;
      filters.querySelectorAll("button").forEach((chip) => {
        const selected = chip.textContent === category;
        chip.classList.toggle("is-active", selected);
        chip.setAttribute("aria-pressed", String(selected));
      });
      render();
    });
    filters.append(button);
  });

  function render() {
    grid.replaceChildren();
    const visible = policies.filter((item) => activeCategory === "全部提案" || item.category === activeCategory);
    empty.hidden = visible.length > 0;
    visible.forEach((item, index) => {
      const card = document.createElement("a");
      card.className = "policy-card";
      card.href = `policy.html?id=${encodeURIComponent(item.id)}`;
      card.setAttribute("aria-label", `${item.title}，查看政策詳情`);
      const top = document.createElement("div"); top.className = "card-top";
      const cat = document.createElement("span"); cat.className = "category-tag"; cat.textContent = item.category;
      const number = document.createElement("span"); number.className = "card-number"; number.textContent = String(index + 1).padStart(2, "0");
      top.append(cat, number);
      const title = document.createElement("h3"); title.textContent = item.title;
      const summary = document.createElement("p"); summary.className = "card-summary"; summary.textContent = item.summary;
      const bottom = document.createElement("div"); bottom.className = "card-bottom";
      const status = document.createElement("span"); status.className = "status-label"; status.textContent = item.status;
      const arrow = document.createElement("span"); arrow.className = "card-arrow"; arrow.setAttribute("aria-hidden", "true"); arrow.textContent = "↗";
      bottom.append(status, arrow); card.append(top, title, summary, bottom); grid.append(card);
    });
  }
  render();
})();
