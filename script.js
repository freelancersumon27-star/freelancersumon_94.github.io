(() => {
  "use strict";

  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#primary-nav");

  if (toggle && nav) {
    const closeMenu = () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open navigation");
    };

    toggle.addEventListener("click", () => {
      const isOpen = toggle.getAttribute("aria-expanded") !== "true";
      nav.classList.toggle("open", isOpen);
      toggle.setAttribute("aria-expanded", String(isOpen));
      toggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeMenu();
        toggle.focus();
      }
    });

    document.addEventListener("click", (event) => {
      if (!nav.contains(event.target) && !toggle.contains(event.target)) {
        closeMenu();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 760) closeMenu();
    });
  }

  const year = document.querySelector("#year");
  if (year) year.textContent = new Date().getFullYear();

  const portrait = document.querySelector(".avatar");
  if (portrait) {
    portrait.addEventListener("error", () => {
      portrait.hidden = true;
      const fallback = portrait.nextElementSibling;
      if (fallback) fallback.style.display = "grid";
    }, { once: true });
  }

  const brandLogos = {
    Google: "google", Microsoft: "microsoft", Meta: "meta", Amazon: "amazon", Apple: "apple",
    IBM: "ibm", Adobe: "adobe", Canva: "canva", HubSpot: "hubspot", Salesforce: "salesforce",
    Shopify: "shopify", LinkedIn: "linkedin", Fiverr: "fiverr", Freelancer: "freelancer", Upwork: "upwork",
    Semrush: "semrush", Ahrefs: "ahrefs", Moz: "moz", OpenAI: "openai", Anthropic: "anthropic",
    GitHub: "github", Vercel: "vercel", Netlify: "netlify", Hostinger: "hostinger", "Taptap Send": "taptapsend",
    bKash: "bkash", Grameenphone: "grameenphone", BRAC: "brac", Daraz: "daraz", DBBL: "dutchbanglabank"
  };
  document.querySelectorAll(".brand-grid a").forEach((link) => {
    const name = link.textContent.trim();
    const slug = brandLogos[name];
    if (!slug) return;
    link.textContent = "";
    const logo = document.createElement("img");
    logo.src = `https://cdn.simpleicons.org/${slug}/dce9f7`;
    logo.alt = `${name} logo`;
    logo.loading = "lazy";
    const label = document.createElement("span");
    label.textContent = name;
    link.append(logo, label);
  });
})();
