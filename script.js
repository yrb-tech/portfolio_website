(function () {
      "use strict";
      const burger = document.getElementById("burger");
      const links = document.getElementById("links");
      const year = document.getElementById("year");

      function setMenu(open) {
        links.classList.toggle("open", open);
        burger.setAttribute("aria-expanded", String(open));
        burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      }

      burger.addEventListener("click", () => setMenu(!links.classList.contains("open")));
      links.querySelectorAll("a").forEach((anchor) => {
        anchor.addEventListener("click", () => setMenu(false));
      });
      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") setMenu(false);
      });

      /* Highlight the navigation item for the section currently in view. */
      const navLinks = links.querySelectorAll('a[href^="#"]:not(.btn)');
      if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            navLinks.forEach((anchor) => {
              anchor.classList.toggle("active", anchor.getAttribute("href") === "#" + entry.target.id);
            });
          });
        }, { rootMargin: "-45% 0px -50% 0px" });
        document.querySelectorAll("main section[id]").forEach((section) => observer.observe(section));
      }

      year.textContent = new Date().getFullYear();
    })();
