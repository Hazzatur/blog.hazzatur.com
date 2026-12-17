// blog.hazzatur.com: progressive enhancements only; the site works without this file.
(() => {
  "use strict";

  // Reading progress bar on posts
  const bar = document.querySelector("[data-progress]");
  const article = document.querySelector(".post .prose");
  if (bar && article) {
    const update = () => {
      const r = article.getBoundingClientRect();
      const total = r.height - innerHeight * 0.6;
      const p = Math.min(1, Math.max(0, -r.top / (total || 1)));
      bar.style.setProperty("--p", p.toFixed(4));
    };
    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    update();
  }

  // Copy buttons on code blocks
  if (navigator.clipboard) {
    document.querySelectorAll(".code").forEach((block) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "code__copy";
      btn.textContent = "copy";
      btn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(block.querySelector("code").textContent);
          btn.textContent = "copied";
        } catch {
          btn.textContent = "failed";
        }
        setTimeout(() => (btn.textContent = "copy"), 1600);
      });
      block.append(btn);
    });
  }
})();
