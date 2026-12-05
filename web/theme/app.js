(() => {
  const root = document.body.dataset.root || "";
  const sidebar = document.querySelector(".sidebar");
  const toggle = document.querySelector(".menu-toggle");
  const backdrop = document.querySelector(".nav-backdrop");

  // Mobile navigation.
  function closeNav() {
    document.body.classList.remove("nav-open");
    if (toggle) toggle.setAttribute("aria-expanded", "false");
  }

  if (toggle && sidebar) {
    toggle.addEventListener("click", () => {
      const open = document.body.classList.toggle("nav-open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    sidebar.addEventListener("click", (event) => {
      if (event.target.closest("a")) closeNav();
    });
  }
  if (backdrop) backdrop.addEventListener("click", closeNav);

  // Theme.
  const themeButton = document.querySelector(".theme-toggle");
  const savedTheme = localStorage.getItem("harness-docs-theme");
  if (savedTheme) document.documentElement.dataset.theme = savedTheme;
  if (themeButton) {
    themeButton.addEventListener("click", () => {
      const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      document.documentElement.dataset.theme = next;
      localStorage.setItem("harness-docs-theme", next);
    });
  }

  // Code blocks.
  for (const pre of document.querySelectorAll("article pre")) {
    const code = pre.querySelector("code");
    const language = code?.className.match(/language-([\w-]+)/)?.[1] ?? "code";
    const block = document.createElement("div");
    block.className = "code-block";

    const head = document.createElement("div");
    head.className = "code-head";
    head.innerHTML = `<span class="dots"><i></i><i></i><i></i></span><span>${language}</span>`;

    const button = document.createElement("button");
    button.className = "copy";
    button.type = "button";
    button.innerHTML = '<svg class="icon"><use href="#i-copy"/></svg> Copy';
    button.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(code ? code.innerText : pre.innerText);
        button.innerHTML = '<svg class="icon"><use href="#i-check"/></svg> Copied';
        setTimeout(() => {
          button.innerHTML = '<svg class="icon"><use href="#i-copy"/></svg> Copy';
        }, 1500);
      } catch {
        button.textContent = "Failed";
      }
    });
    head.appendChild(button);

    pre.parentNode.insertBefore(block, pre);
    block.append(head, pre);
  }

  // Table of contents.
  const tocLinks = [...document.querySelectorAll(".toc a[data-target]")];
  if (tocLinks.length) {
    tocLinks.forEach((link) => {
      link.addEventListener("click", (event) => {
        const target = document.getElementById(link.dataset.target);
        if (!target) return;
        event.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
    const headings = tocLinks
      .map((link) => document.getElementById(link.dataset.target))
      .filter(Boolean);
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            tocLinks.forEach((link) => {
              link.classList.toggle("active", link.dataset.target === entry.target.id);
            });
          });
        },
        { rootMargin: "-90px 0px -70% 0px", threshold: 0 },
      );
      headings.forEach((heading) => observer.observe(heading));
      if (tocLinks[0]) tocLinks[0].classList.add("active");
    }
  }

  // Search.
  const modal = document.querySelector(".search-modal");
  const input = modal ? modal.querySelector("input") : null;
  const results = modal ? modal.querySelector(".search-results") : null;
  const openButton = document.querySelector(".search-trigger");
  let index = null;

  async function loadIndex() {
    if (index) return index;
    const response = await fetch(`${root}search-index.json`);
    index = await response.json();
    return index;
  }

  function renderResults(items, query) {
    if (!items.length) {
      results.innerHTML = '<p class="search-empty">No pages or sections match this query.</p>';
      return;
    }
    const safe = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const pattern = new RegExp(`(${safe})`, "ig");
    results.innerHTML = items
      .slice(0, 20)
      .map((item) => {
        const snippet = item.text.slice(0, 140).replace(pattern, "<mark>$1</mark>");
        return `<a class="search-result" href="${root}${item.url}"><svg class="icon"><use href="#i-file"/></svg><span><strong>${item.title}</strong><small>${item.section ? `${item.section} · ` : ""}${snippet}…</small></span></a>`;
      })
      .join("");
    results.querySelectorAll(".search-result").forEach((link) => {
      link.addEventListener("click", closeSearch);
    });
  }

  async function search(query) {
    const items = await loadIndex();
    const lower = query.toLowerCase();
    const matches = items
      .map((item) => {
        const title = item.title.toLowerCase();
        const text = item.text.toLowerCase();
        const score = title.includes(lower) ? 2 : text.includes(lower) ? 1 : 0;
        return { ...item, score };
      })
      .filter((item) => item.score > 0)
      .sort((a, b) => b.score - a.score);
    renderResults(matches, query);
  }

  function openSearch() {
    if (!modal) return;
    modal.hidden = false;
    input.value = "";
    results.innerHTML = "";
    input.focus();
  }

  function closeSearch() {
    if (modal) modal.hidden = true;
  }

  if (openButton) openButton.addEventListener("click", openSearch);
  if (modal) {
    modal.addEventListener("click", (event) => {
      if (event.target === modal) closeSearch();
    });
  }
  if (input) {
    input.addEventListener("input", () => {
      const query = input.value.trim();
      if (query.length < 2) {
        results.innerHTML = "";
        return;
      }
      search(query);
    });
  }
  document.addEventListener("keydown", (event) => {
    const typing = ["INPUT", "TEXTAREA"].includes(document.activeElement.tagName);
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      openSearch();
    }
    if (event.key === "/" && !typing) {
      event.preventDefault();
      openSearch();
    }
    if (event.key === "Escape") closeSearch();
  });
})();
