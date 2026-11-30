(() => {
  const root = document.getElementById("policy-content");
  const id = new URLSearchParams(window.location.search).get("id");
  const policy = (window.POLICIES || []).find((item) => item.id === id);
  const el = (tag, className, value) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (value !== undefined) node.textContent = value;
    return node;
  };
  const back = el("a", "back-link", "← 返回所有提案"); back.href = "index.html#policies";
  root.append(back);
  if (!policy) {
    root.append(el("div", "not-found", ""));
    const message = root.lastElementChild;
    message.append(el("span", "eyebrow", "POLICY NOT FOUND"), el("h1", "", "找不到這項提案"), el("p", "", "這個連結可能已更新，或提案尚未加入。"));
    const link = el("a", "button-link", "回到政策列表 ↗"); link.href = "index.html#policies"; message.append(link);
    document.title = "找不到提案｜好好提案";
    return;
  }
  document.title = `${policy.title}｜好好提案`;
  const hero = el("section", "detail-hero");
  const label = el("div", "detail-label"); label.append(el("span", "category-tag", policy.category), el("span", "status-label", policy.status));
  hero.append(label, el("h1", "", policy.title), el("p", "detail-summary", policy.summary));
  const body = el("section", "detail-body");
  const problem = el("article", "detail-block"); problem.append(el("span", "detail-index", "01 / 為什麼需要"), el("h2", "", "先看見問題"), el("p", "", policy.problem));
  const proposal = el("article", "detail-block"); proposal.append(el("span", "detail-index", "02 / 政策怎麼做"), el("h2", "", "把想法變成行動"));
  const list = el("ol", "proposal-list");
  policy.proposal.forEach((text, index) => { const item = el("li", "", ""); item.append(el("span", "proposal-number", String(index + 1).padStart(2, "0")), el("p", "", text)); list.append(item); });
  proposal.append(list);
  const impact = el("article", "impact-box"); impact.append(el("span", "detail-index", "03 / 預期改變"), el("h2", "", "讓生活更好一點"), el("p", "", policy.impact));
  const source = el("p", "source-note", `資料來源：${policy.source}`);
  body.append(problem, proposal, impact, source); root.append(hero, body);
})();
