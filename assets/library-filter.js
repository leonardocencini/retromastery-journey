"use strict";
(() => {
  const panel = document.getElementById("library-filters");
  if (!panel) return;
  const search = document.getElementById("library-search");
  const consoleSelect = document.getElementById("library-console");
  const reset = document.getElementById("library-reset");
  const result = document.getElementById("library-results");
  const empty = document.getElementById("library-empty");
  const groups = Array.from(document.querySelectorAll(".console-shelves .console-group"));
  const shortcuts = Array.from(document.querySelectorAll(".console-shortcuts a"));
  const normalise = value => String(value).normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g," ").trim();
  const data = groups.map(group => ({
    group,
    key: group.id.replace(/^console-/,""),
    name: group.querySelector("h3").textContent,
    counter: group.querySelector(".console-count"),
    games: Array.from(group.querySelectorAll(".library-game")).map(card => ({
      card, title: normalise(card.querySelector("h4").textContent)
    }))
  }));
  function applyFilters() {
    const terms = normalise(search.value).split(/\s+/).filter(Boolean);
    let shown = 0, consoles = 0, total = 0;
    for (const entry of data) {
      let count = 0;
      for (const game of entry.games) {
        total++;
        const match = (!consoleSelect.value || consoleSelect.value === entry.key) && terms.every(term => game.title.includes(term));
        game.card.hidden = !match;
        if (match) count++;
      }
      entry.group.hidden = count === 0;
      entry.group.dataset.visibleCount = String(count);
      if (entry.counter) entry.counter.textContent = count + (count === 1 ? " guide" : " guides");
      const shortcut = shortcuts.find(link => link.getAttribute("href") === "#" + entry.group.id);
      if (shortcut) {
        shortcut.hidden = count === 0;
        const label = shortcut.querySelector("small");
        if (label) label.textContent = count + (count === 1 ? " guide" : " guides");
      }
      shown += count;
      if (count) consoles++;
    }
    result.textContent = shown + " of " + total + " games · " + consoles + (consoles === 1 ? " console" : " consoles");
    empty.hidden = shown !== 0;
    reset.disabled = !search.value && !consoleSelect.value;
  }
  search.addEventListener("input",applyFilters);
  consoleSelect.addEventListener("change",applyFilters);
  reset.addEventListener("click",() => { search.value = ""; consoleSelect.value = ""; applyFilters(); search.focus(); });
  panel.hidden = false;
  applyFilters();
})();
