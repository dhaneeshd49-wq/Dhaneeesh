/**
 * ============================================================================
 * DHANEESH PORTFOLIO — INTERACTIVE STUDIO SCRIPT
 * ============================================================================
 */

(function () {
  "use strict";

  const projects = Array.isArray(window.PORTFOLIO_PROJECTS) ? window.PORTFOLIO_PROJECTS : [];
  const categories = Array.isArray(window.PORTFOLIO_CATEGORIES) ? window.PORTFOLIO_CATEGORIES : ["All"];

  let activeCategory = "All";
  let currentModalList = projects;
  let currentModalIndex = 0;

  const featuredGrid = document.getElementById("featuredGrid");
  const projectsGrid = document.getElementById("projectsGrid");
  const categoryFilters = document.getElementById("categoryFilters");

  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mobileDrawer = document.getElementById("mobileDrawer");

  const projectModal = document.getElementById("projectModal");
  const modalBackdrop = document.getElementById("modalBackdrop");
  const modalCloseBtn = document.getElementById("modalCloseBtn");
  const modalMedia = document.getElementById("modalMedia");
  const modalCategory = document.getElementById("modalCategory");
  const modalYear = document.getElementById("modalYear");
  const modalTitle = document.getElementById("modalTitle");
  const modalSummary = document.getElementById("modalSummary");
  const modalTools = document.getElementById("modalTools");
  const modalPrevBtn = document.getElementById("modalPrevBtn");
  const modalNextBtn = document.getElementById("modalNextBtn");

  const contactForm = document.getElementById("contactForm");
  const formFeedback = document.getElementById("formFeedback");

  /* --------------------------------------------------------------------------
     Scroll Reveal Observer
     -------------------------------------------------------------------------- */
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.04, rootMargin: "0px 0px -20px 0px" }
  );

  function observeReveals(root = document) {
    root.querySelectorAll(".reveal-on-scroll:not(.is-visible)").forEach((el) => {
      revealObserver.observe(el);
    });
  }

  /* --------------------------------------------------------------------------
     Mobile Navigation Drawer
     -------------------------------------------------------------------------- */
  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener("click", () => {
      const isOpen = mobileDrawer.classList.toggle("open");
      mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
      mobileDrawer.setAttribute("aria-hidden", String(!isOpen));
    });

    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileDrawer.classList.remove("open");
        mobileMenuBtn.setAttribute("aria-expanded", "false");
        mobileDrawer.setAttribute("aria-hidden", "true");
      });
    });
  }

  /* --------------------------------------------------------------------------
     Active Nav Link Highlighting
     -------------------------------------------------------------------------- */
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  function updateActiveNav() {
    const scrollPos = window.scrollY + 140;
    let activeId = "";
    sections.forEach((sec) => {
      if (sec.offsetTop <= scrollPos) {
        activeId = `#${sec.id}`;
      }
    });
    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === activeId);
    });
  }

  window.addEventListener("scroll", updateActiveNav, { passive: true });
  updateActiveNav();

  /* --------------------------------------------------------------------------
     Project Card & Original Artwork Fallback Renderer
     -------------------------------------------------------------------------- */
  function createArtworkPlaceholder(project) {
    const box = document.createElement("div");
    box.className = "artwork-placeholder";
    box.innerHTML = `
      <span class="artwork-placeholder-badge">Original Artwork Slot</span>
      <h4>${escapeHtml(project.title)}</h4>
      <p>${escapeHtml(project.fallbackHint || "Place your original artwork image at " + project.image)}</p>
    `;
    return box;
  }

  function createProjectThumb(project, isModal = false) {
    const img = document.createElement("img");
    img.src = project.image;
    img.alt = `${project.title} — ${project.category}`;
    img.loading = isModal ? "eager" : "lazy";

    img.addEventListener("error", () => {
      const parent = img.parentElement;
      if (!parent) return;
      img.remove();
      parent.appendChild(createArtworkPlaceholder(project));
    });

    return img;
  }

  function createProjectCard(project, listRef, indexInList) {
    const card = document.createElement("article");
    card.className = `project-card reveal-on-scroll${project.featured ? " is-featured" : ""}`;
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `Preview ${project.title}`);

    const thumb = document.createElement("div");
    thumb.className = "project-thumb";

    const badge = document.createElement("span");
    badge.className = "project-overlay-badge";
    badge.textContent = project.category;

    const expand = document.createElement("span");
    expand.className = "project-expand-pill";
    expand.textContent = "Expand Preview";

    thumb.appendChild(createProjectThumb(project, false));
    thumb.appendChild(badge);
    thumb.appendChild(expand);

    const body = document.createElement("div");
    body.className = "project-body";
    body.innerHTML = `
      <div class="project-title-row">
        <h3>${escapeHtml(project.title)}</h3>
        <span class="project-year">${escapeHtml(project.year || "2026")}</span>
      </div>
      <p class="project-summary">${escapeHtml(project.summary)}</p>
      <div class="project-tools">
        ${(project.tools || []).map((t) => `<span class="tool-pill">${escapeHtml(t)}</span>`).join("")}
      </div>
    `;

    card.appendChild(thumb);
    card.appendChild(body);

    const openHandler = () => openModal(listRef, indexInList);
    card.addEventListener("click", openHandler);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openHandler();
      }
    });

    return card;
  }

  /* --------------------------------------------------------------------------
     Render Featured Projects & Filterable Gallery
     -------------------------------------------------------------------------- */
  function renderFeatured() {
    if (!featuredGrid) return;
    const featuredList = projects.filter((p) => p.featured);
    featuredGrid.innerHTML = "";
    featuredList.forEach((proj, idx) => {
      featuredGrid.appendChild(createProjectCard(proj, featuredList, idx));
    });
    observeReveals(featuredGrid);
  }

  function renderCategoryChips() {
    if (!categoryFilters) return;
    categoryFilters.innerHTML = "";
    categories.forEach((cat) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `filter-chip${cat === activeCategory ? " active" : ""}`;
      btn.textContent = cat;
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(cat === activeCategory));

      btn.addEventListener("click", () => {
        activeCategory = cat;
        renderCategoryChips();
        renderGallery(true);
      });

      categoryFilters.appendChild(btn);
    });
  }

  function renderGallery(immediateReveal = false) {
    if (!projectsGrid) return;
    const filtered =
      activeCategory === "All"
        ? projects
        : projects.filter((p) => p.category === activeCategory);

    projectsGrid.innerHTML = "";
    filtered.forEach((proj, idx) => {
      const card = createProjectCard(proj, filtered, idx);
      if (immediateReveal) {
        card.classList.add("is-visible");
      }
      projectsGrid.appendChild(card);
    });
    if (!immediateReveal) {
      observeReveals(projectsGrid);
    }
  }

  /* --------------------------------------------------------------------------
     Lightbox Modal Controls
     -------------------------------------------------------------------------- */
  function renderModalContent() {
    const proj = currentModalList[currentModalIndex];
    if (!proj) return;

    modalMedia.innerHTML = "";
    modalMedia.appendChild(createProjectThumb(proj, true));

    modalCategory.textContent = proj.category;
    modalYear.textContent = proj.year || "2026";
    modalTitle.textContent = proj.title;
    modalSummary.textContent = proj.summary;
    modalTools.innerHTML = (proj.tools || [])
      .map((t) => `<span class="tool-pill">${escapeHtml(t)}</span>`)
      .join("");
  }

  function openModal(listRef, index) {
    currentModalList = listRef && listRef.length ? listRef : projects;
    currentModalIndex = Math.max(0, Math.min(index, currentModalList.length - 1));
    renderModalContent();
    projectModal.classList.add("open");
    projectModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    modalCloseBtn.focus();
  }

  function closeModal() {
    projectModal.classList.remove("open");
    projectModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function stepModal(delta) {
    if (!currentModalList.length) return;
    currentModalIndex =
      (currentModalIndex + delta + currentModalList.length) % currentModalList.length;
    renderModalContent();
  }

  if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeModal);
  if (modalBackdrop) modalBackdrop.addEventListener("click", closeModal);
  if (modalPrevBtn) modalPrevBtn.addEventListener("click", () => stepModal(-1));
  if (modalNextBtn) modalNextBtn.addEventListener("click", () => stepModal(1));

  document.addEventListener("keydown", (e) => {
    if (!projectModal || !projectModal.classList.contains("open")) return;
    if (e.key === "Escape") closeModal();
    if (e.key === "ArrowLeft") stepModal(-1);
    if (e.key === "ArrowRight") stepModal(1);
  });

  /* --------------------------------------------------------------------------
     Contact Form Handling
     -------------------------------------------------------------------------- */
  if (contactForm && formFeedback) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("senderName").value.trim();
      const email = document.getElementById("senderEmail").value.trim();
      const projectType = document.getElementById("projectType").value;
      const message = document.getElementById("senderMessage").value.trim();

      if (!name || !email || !message) {
        formFeedback.textContent = "Please fill in your name, email, and project details.";
        formFeedback.classList.add("error");
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        formFeedback.textContent = "Please enter a valid email address.";
        formFeedback.classList.add("error");
        return;
      }

      formFeedback.classList.remove("error");
      formFeedback.textContent = `Thank you, ${name}! Your "${projectType}" inquiry is prepared. Opening your email app or you can connect via Instagram / WhatsApp.`;

      const subject = encodeURIComponent(`Creative Inquiry (${projectType}) — ${name}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nProject Type: ${projectType}\n\n${message}`);
      window.location.href = `mailto:dhaneesh.creative@example.com?subject=${subject}&body=${body}`;
      contactForm.reset();
    });
  }

  /* --------------------------------------------------------------------------
     Utilities & Initial Render
     -------------------------------------------------------------------------- */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  observeReveals(document);
  renderFeatured();
  renderCategoryChips();
  renderGallery();
})();
