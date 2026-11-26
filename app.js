(() => {
  // 1. Header shadow on scroll & mobile drawer
  const header = document.getElementById("siteHeader");
  const mobileToggle = document.getElementById("mobileToggle");
  const navLinks = document.getElementById("navLinks");

  const onScroll = () => {
    if (!header) return;
    header.classList.toggle("scrolled", window.scrollY > 12);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      mobileToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        mobileToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 2. Brand Portfolio Filter
  const filterBtns = document.querySelectorAll(".filter-btn");
  const brandCards = document.querySelectorAll("#brandsGrid .brand-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.filter;
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      brandCards.forEach((card) => {
        const match = target === "all" || card.dataset.category === target;
        card.classList.toggle("hidden", !match);
      });
    });
  });

  // 3. City Selector Sync with Application Form
  const cityChips = document.querySelectorAll(".city-chip");
  const citySelect = document.getElementById("candCity");

  cityChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      cityChips.forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      const city = chip.dataset.city;
      if (citySelect && city) {
        citySelect.value = city;
      }
    });
  });

  if (citySelect) {
    citySelect.addEventListener("change", () => {
      cityChips.forEach((chip) => {
        chip.classList.toggle("active", chip.dataset.city === citySelect.value);
      });
    });
  }

  // 4. Quick Apply Form Handling
  const form = document.getElementById("careerForm");
  const formContainer = document.getElementById("formContainer");
  const formSuccess = document.getElementById("formSuccess");
  const formError = document.getElementById("formError");
  const successTitle = document.getElementById("successTitle");
  const successText = document.getElementById("successText");
  const mailtoFallback = document.getElementById("mailtoFallback");
  const resetFormBtn = document.getElementById("resetFormBtn");

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("candName").value.trim();
      const contact = document.getElementById("candContact").value.trim();
      const city = document.getElementById("candCity").value;
      const exp = document.getElementById("candExp").value;
      const note = document.getElementById("candNote").value.trim();

      if (!name || !contact) {
        formError.textContent = "Пожалуйста, укажите имя и телефон или Telegram для связи.";
        formError.classList.add("visible");
        return;
      }

      formError.textContent = "";
      formError.classList.remove("visible");

      const subject = encodeURIComponent(`Отклик: Менеджер по продажам (${city}) — ${name}`);
      const bodyLines = [
        `Имя: ${name}`,
        `Контакт: ${contact}`,
        `Город: ${city}`,
        `Опыт в продажах: ${exp}`,
        note ? `Комментарий / резюме: ${note}` : "",
        "",
        "Отправлено с HR мини-сайта АРКОМ."
      ].filter(Boolean);

      const mailtoUrl = `mailto:nlankina@arkom-org.com,ibrit@arkom-org.com?subject=${subject}&body=${encodeURIComponent(bodyLines.join("\n"))}`;

      if (mailtoFallback) mailtoFallback.href = mailtoUrl;
      if (successTitle) successTitle.textContent = `${name}, спасибо за отклик!`;
      if (successText) {
        successText.textContent = `Вы выбрали направление: Менеджер по продажам (${city}). Нажмите «Отправить письмо в HR», чтобы моментально передать анкету в отдел персонала, или позвоните нам напрямую.`;
      }

      formContainer.style.display = "none";
      formSuccess.classList.add("visible");
    });
  }

  if (resetFormBtn && form) {
    resetFormBtn.addEventListener("click", () => {
      form.reset();
      formSuccess.classList.remove("visible");
      formContainer.style.display = "block";
    });
  }

  // 5. Photo Lightbox
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxClose = document.getElementById("lightboxClose");

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  document.querySelectorAll(".js-zoomable").forEach((el) => {
    el.addEventListener("click", () => {
      const img = el.querySelector("img");
      if (!img || !lightbox) return;
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightboxCaption.textContent = el.dataset.caption || img.alt || "";
      lightbox.classList.add("open");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    });
  });

  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLightbox();
  });

  // 6. Scroll reveal animation
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("in-view"));
  }
})();
