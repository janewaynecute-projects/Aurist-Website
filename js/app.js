/**
 * Aurist Health Care — Interactive Application Script
 * Zero dependencies. Runs directly from index.html in any modern browser.
 */
(function () {
  "use strict";

  const CONFIG = window.HOSPITAL_CONFIG;
  const waUrl = window.buildWhatsAppUrl;

  // Bespoke inline SVG icon library for all 10 departments
  const DEPT_ICONS = {
    ent: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8.5a6.5 6.5 0 1 1 13 0c0 6-6 6-6 10a3.5 3.5 0 1 1-7 0"/><path d="M15 8.5a2.5 2.5 0 0 0-5 0v1a2 2 0 1 1 0 4"/></svg>',
    dental: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3.5C5 3.5 3.5 5.5 3.5 8c0 3 1.4 5 2 8 .4 2 .8 4.5 2.2 4.5 1.3 0 1.6-2.5 2.5-4.3.5-1 1.2-1.2 1.8-1.2s1.3.2 1.8 1.2c.9 1.8 1.2 4.3 2.5 4.3 1.4 0 1.8-2.5 2.2-4.5.6-3 2-5 2-8 0-2.5-1.5-4.5-3.5-4.5-1.6 0-2.8.9-5 .9S8.6 3.5 7 3.5Z"/></svg>',
    cross: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/></svg>',
    heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>',
    stethoscope: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3"/><path d="M8 15v1a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6v-4"/><circle cx="20" cy="10" r="2"/></svg>',
    child: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M9 10h.01M15 10h.01"/><path d="M8.5 14.5a4 4 0 0 0 7 0"/></svg>',
    maternity: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-4.35-7-10a4 4 0 0 1 7-2.65A4 4 0 0 1 19 11c0 5.65-7 10-7 10z"/><circle cx="12" cy="12" r="1.4"/></svg>',
    surgery: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 4.5 19.5 9.5 8 21H3v-5L14.5 4.5Z"/><path d="m12 7 5 5"/><path d="M3 21h18"/></svg>',
    scan: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M7 12h2l2-4 2 8 2-4h2"/></svg>',
    pharmacy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z"/><path d="m8.5 8.5 7 7"/></svg>',
  };

  function getByPath(obj, path) {
    return path.split(".").reduce((acc, key) => (acc && acc[key] !== undefined ? acc[key] : undefined), obj);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function isValidEmail(val) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
  }

  function toIsoDate(dt) {
    const y = dt.getFullYear();
    const m = String(dt.getMonth() + 1).padStart(2, "0");
    const day = String(dt.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  let toastTimer = null;
  function showToast(message) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = message;
    el.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("is-visible"), 3000);
  }

  function copyText(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => showToast(successMsg || "Message copied to clipboard"),
        () => fallbackCopy(text, successMsg)
      );
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast(successMsg || "Message copied to clipboard");
    } catch (_) {
      showToast("Please select and copy the message text manually.");
    }
    document.body.removeChild(ta);
  }

  // 1. Hydrate config-driven text, links, stats, HMO cards, FAQ & map
  function hydrateConfig() {
    document.title = `${CONFIG.name} — ${CONFIG.tagline} (24/7)`;

    document.querySelectorAll("[data-config]").forEach((el) => {
      const val = getByPath(CONFIG, el.dataset.config);
      if (val !== undefined) el.textContent = val;
    });

    document.querySelectorAll("[data-config-href]").forEach((el) => {
      const val = getByPath(CONFIG, el.dataset.configHref);
      if (val) el.setAttribute("href", val);
    });

    document.querySelectorAll("[data-wa-link]").forEach((el) => {
      const msg = el.dataset.waLink || `Hello ${CONFIG.shortName} Care Desk, I have a question.`;
      el.setAttribute("href", waUrl(msg));
    });

    const emailLink = document.getElementById("emailLink");
    const secondaryEmailLink = document.getElementById("secondaryEmailLink");
    const footerEmailLink = document.getElementById("footerEmailLink");
    const footerSecondaryEmailLink = document.getElementById("footerSecondaryEmailLink");
    if (emailLink) emailLink.setAttribute("href", `mailto:${CONFIG.email}`);
    if (secondaryEmailLink && CONFIG.secondaryEmail) secondaryEmailLink.setAttribute("href", `mailto:${CONFIG.secondaryEmail}`);
    if (footerEmailLink) footerEmailLink.setAttribute("href", `mailto:${CONFIG.email}`);
    if (footerSecondaryEmailLink && CONFIG.secondaryEmail) footerSecondaryEmailLink.setAttribute("href", `mailto:${CONFIG.secondaryEmail}`);

    const mapIframe = document.getElementById("hospitalMap");
    if (mapIframe && CONFIG.mapsEmbedUrl) {
      mapIframe.setAttribute("src", CONFIG.mapsEmbedUrl);
    }

    const yearEl = document.getElementById("currentYear");
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    // Render stats
    const statsRow = document.getElementById("statsRow");
    if (statsRow) {
      statsRow.innerHTML = CONFIG.stats
        .map(
          (s) => `
          <div class="stat-box">
            <div class="stat-box__val">${escapeHtml(s.value)}</div>
            <div class="stat-box__label">${escapeHtml(s.label)}</div>
          </div>`
        )
        .join("");
    }

    // Render HMO / Insurance cards
    const hmoGrid = document.getElementById("hmoGrid");
    if (hmoGrid && CONFIG.hmoOptions) {
      hmoGrid.innerHTML = CONFIG.hmoOptions
        .map(
          (item) => `
          <article class="hmo-card">
            <span class="hmo-card__badge">${escapeHtml(item.badge)}</span>
            <h3 class="hmo-card__title">${escapeHtml(item.title)}</h3>
            <p class="hmo-card__desc">${escapeHtml(item.description)}</p>
          </article>`
        )
        .join("");
    }

    // Render FAQ accordion
    const faqList = document.getElementById("faqList");
    if (faqList && CONFIG.faqs) {
      faqList.innerHTML = CONFIG.faqs
        .map(
          (item, i) => `
          <details class="faq-item"${i === 0 ? " open" : ""}>
            <summary class="faq-item__q">
              <span>${escapeHtml(item.question)}</span>
              <span class="faq-item__chev" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
              </span>
            </summary>
            <div class="faq-item__a">${escapeHtml(item.answer)}</div>
          </details>`
        )
        .join("");
    }

    // Render footer department links (highlight signature ENT, Dental, Emergency, Surgery, Pediatrics)
    const footerDepts = document.getElementById("footerDeptLinks");
    if (footerDepts) {
      footerDepts.innerHTML = CONFIG.departments
        .slice(0, 6)
        .map(
          (d) => `<li><a href="#appointment" data-select-dept="${escapeHtml(d.id)}">${escapeHtml(d.name)}</a></li>`
        )
        .join("");
    }
  }

  // 2. Sticky header scroll shadow, active section scroll-spy, mobile drawer & back-to-top
  function initNavigation() {
    const header = document.getElementById("header");
    const toggle = document.getElementById("menuToggle");
    const drawer = document.getElementById("mobileDrawer");
    const backToTop = document.getElementById("backToTop");
    const navLinks = Array.from(document.querySelectorAll(".nav__link"));

    function setMenuOpen(open) {
      if (!drawer || !toggle) return;
      drawer.classList.toggle("is-open", open);
      toggle.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
    }

    window.addEventListener(
      "scroll",
      () => {
        const y = window.scrollY;
        if (header) header.classList.toggle("is-scrolled", y > 12);
        if (backToTop) backToTop.classList.toggle("is-visible", y > 520);
      },
      { passive: true }
    );

    if (backToTop) {
      backToTop.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    // Scroll-spy for desktop navigation links
    if (navLinks.length && "IntersectionObserver" in window) {
      const sectionIds = navLinks
        .map((a) => (a.getAttribute("href") || "").replace(/^#/, ""))
        .filter(Boolean);
      const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);

      const spy = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = entry.target.id;
              navLinks.forEach((link) => {
                link.classList.toggle("is-active", link.getAttribute("href") === `#${id}`);
              });
            }
          });
        },
        { rootMargin: "-25% 0px -60% 0px", threshold: 0 }
      );

      sections.forEach((sec) => spy.observe(sec));
    }

    if (toggle && drawer) {
      toggle.addEventListener("click", (e) => {
        e.stopPropagation();
        setMenuOpen(!drawer.classList.contains("is-open"));
      });

      drawer.querySelectorAll("a, button").forEach((item) => {
        item.addEventListener("click", () => setMenuOpen(false));
      });

      document.addEventListener("click", (e) => {
        if (drawer.classList.contains("is-open") && !drawer.contains(e.target) && !toggle.contains(e.target)) {
          setMenuOpen(false);
        }
      });

      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && drawer.classList.contains("is-open")) {
          setMenuOpen(false);
          toggle.focus();
        }
      });
    }
  }

  // 3. Departments directory & filtering
  function initDepartments() {
    const grid = document.getElementById("deptGrid");
    const filters = document.getElementById("deptFilters");
    if (!grid || !filters) return;

    function render(category) {
      const list =
        category === "all"
          ? CONFIG.departments
          : CONFIG.departments.filter((d) => d.category === category);

      grid.innerHTML = list
        .map((d) => {
          const waInquiry = waUrl(
            `Hello ${CONFIG.shortName} Care Desk, I have a question about the ${d.name} department.`
          );
          return `
            <article class="dept-card">
              <div class="dept-card__top">
                <div class="dept-card__icon" aria-hidden="true">${DEPT_ICONS[d.icon] || DEPT_ICONS.cross}</div>
                <span class="dept-card__tag">${escapeHtml(d.categoryLabel)}</span>
              </div>
              <h3 class="dept-card__title">${escapeHtml(d.name)}</h3>
              <p class="dept-card__summary">${escapeHtml(d.summary)}</p>
              <ul class="dept-card__services">
                ${d.services.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}
              </ul>
              <div class="dept-card__meta">
                <span><strong>Location:</strong> ${escapeHtml(d.floor)}</span>
                <span><strong>Hours:</strong> ${escapeHtml(d.hours)}</span>
              </div>
              <div class="dept-card__actions">
                <button class="btn btn--primary btn--sm" type="button" data-select-dept="${escapeHtml(d.id)}">Book Visit</button>
                <a class="btn btn--outline btn--sm" href="${waInquiry}" target="_blank" rel="noopener noreferrer">WhatsApp</a>
              </div>
            </article>`;
        })
        .join("");
    }

    filters.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-dept-filter]");
      if (!btn) return;
      filters.querySelectorAll(".filter-pill").forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
      render(btn.dataset.deptFilter);
    });

    render("all");
  }

  // 4. Doctor directory with specialty filters, institution toggle, search & results counter
  function initDoctors() {
    const grid = document.getElementById("doctorsGrid");
    const filterWrap = document.getElementById("doctorFilters");
    const instWrap = document.getElementById("institutionFilters");
    const searchInput = document.getElementById("doctorSearch");
    const searchClear = document.getElementById("doctorSearchClear");
    const countEl = document.getElementById("doctorsCount");
    if (!grid || !filterWrap || !searchInput) return;

    let activeDept = "all";
    let activeInst = "all";
    let query = "";

    const doctorDeptIds = Array.from(new Set(CONFIG.doctors.map((doc) => doc.departmentId)));
    const pills = [
      { id: "all", label: "All Specialists" },
      ...doctorDeptIds.map((id) => {
        const dept = CONFIG.departments.find((d) => d.id === id);
        return { id, label: dept ? dept.shortLabel || dept.name : id };
      }),
    ];

    filterWrap.innerHTML = pills
      .map(
        (p, idx) =>
          `<button class="filter-pill${idx === 0 ? " is-active" : ""}" type="button" role="tab" aria-selected="${idx === 0}" data-doc-filter="${escapeHtml(p.id)}">${escapeHtml(p.label)}</button>`
      )
      .join("");

    function resetAll() {
      activeDept = "all";
      activeInst = "all";
      query = "";
      searchInput.value = "";
      if (searchClear) searchClear.hidden = true;
      filterWrap.querySelectorAll(".filter-pill").forEach((b) => {
        const active = b.dataset.docFilter === "all";
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
      if (instWrap) {
        instWrap.querySelectorAll(".inst-btn").forEach((b) => {
          const active = b.dataset.instFilter === "all";
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", String(active));
        });
      }
      render();
    }

    function render() {
      const q = query.trim().toLowerCase();
      const filtered = CONFIG.doctors.filter((doc) => {
        const matchDept = activeDept === "all" || doc.departmentId === activeDept;
        const matchInst = activeInst === "all" || doc.credentials === activeInst;
        if (!matchDept || !matchInst) return false;
        if (!q) return true;
        const haystack = [
          doc.name,
          doc.credentials,
          doc.role,
          doc.departmentName,
          doc.experience,
          doc.bio,
          doc.education,
          doc.languages.join(" "),
        ]
          .join(" ")
          .toLowerCase();
        return haystack.includes(q);
      });

      if (countEl) {
        const total = CONFIG.doctors.length;
        countEl.textContent =
          filtered.length === total
            ? `Showing all ${total} listed specialists (UITH & KWASUTH)`
            : `Showing ${filtered.length} of ${total} specialists`;
      }

      if (filtered.length === 0) {
        grid.innerHTML = `
          <div class="empty-state">
            <h3>No specialists match your search</h3>
            <p>Try a different name, specialty, institution (UITH or KWASUTH), or language — or ask our care desk to match you with a consultant.</p>
            <button class="btn btn--outline btn--sm" type="button" id="resetDoctorFilters">Reset Filters</button>
          </div>`;
        const resetBtn = document.getElementById("resetDoctorFilters");
        if (resetBtn) resetBtn.addEventListener("click", resetAll);
        return;
      }

      grid.innerHTML = filtered
        .map((doc) => {
          const waMsg = waUrl(
            `Hello ${CONFIG.shortName} Care Desk, I would like to request an appointment or ask a question regarding ${doc.name} (${doc.departmentName}).`
          );
          return `
            <article class="doctor-card">
              <div class="doctor-card__head">
                <div class="doctor-avatar" style="background:${escapeHtml(doc.accent)}" aria-hidden="true">${escapeHtml(doc.initials)}</div>
                <div>
                  <h3 class="doctor-card__name">${escapeHtml(doc.name)}<span class="doctor-card__creds">${escapeHtml(doc.credentials)}</span></h3>
                  <div class="doctor-card__role">${escapeHtml(doc.role)}</div>
                  <div class="doctor-card__dept">${escapeHtml(doc.departmentName)}</div>
                </div>
              </div>
              <p class="doctor-card__bio">${escapeHtml(doc.bio)}</p>
              <div class="doctor-card__facts">
                <div class="doctor-fact">
                  <strong>Rank / Title</strong>
                  <span>${escapeHtml(doc.experience)}</span>
                </div>
                <div class="doctor-fact">
                  <strong>Availability</strong>
                  <span>${escapeHtml(doc.availability)}</span>
                </div>
                <div class="doctor-fact">
                  <strong>Languages</strong>
                  <span>${escapeHtml(doc.languages.join(", "))}</span>
                </div>
                <div class="doctor-fact">
                  <strong>Institution</strong>
                  <span>${escapeHtml(doc.education)}</span>
                </div>
              </div>
              <div class="doctor-card__actions">
                <button class="btn btn--primary btn--sm" type="button" data-book-doctor="${escapeHtml(doc.id)}">Book Visit</button>
                <a class="btn btn--whatsapp btn--sm" href="${waMsg}" target="_blank" rel="noopener noreferrer">WhatsApp</a>
              </div>
            </article>`;
        })
        .join("");
    }

    filterWrap.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-doc-filter]");
      if (!btn) return;
      activeDept = btn.dataset.docFilter;
      filterWrap.querySelectorAll(".filter-pill").forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
      render();
    });

    if (instWrap) {
      instWrap.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-inst-filter]");
        if (!btn) return;
        activeInst = btn.dataset.instFilter;
        instWrap.querySelectorAll(".inst-btn").forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", String(active));
        });
        render();
      });
    }

    searchInput.addEventListener("input", (e) => {
      query = e.target.value;
      if (searchClear) searchClear.hidden = !query;
      render();
    });

    if (searchClear) {
      searchClear.addEventListener("click", () => {
        query = "";
        searchInput.value = "";
        searchClear.hidden = true;
        searchInput.focus();
        render();
      });
    }

    render();
  }

  // 5. Appointment booking form (synced dropdowns, strict validation & WhatsApp dispatch)
  function initAppointmentForm() {
    const form = document.getElementById("appointmentForm");
    const deptSelect = document.getElementById("apptDept");
    const docSelect = document.getElementById("apptDoctor");
    const dateInput = document.getElementById("apptDate");
    const confirmation = document.getElementById("apptConfirmation");
    const previewText = document.getElementById("apptPreviewText");
    const retryLink = document.getElementById("apptWaRetry");
    const copyBtn = document.getElementById("apptCopyBtn");
    const resetBtn = document.getElementById("apptResetBtn");
    if (!form || !deptSelect || !docSelect || !dateInput) return;

    let lastMessage = "";

    // Populate departments dropdown
    CONFIG.departments.forEach((d) => {
      const opt = document.createElement("option");
      opt.value = d.id;
      opt.textContent = d.name;
      deptSelect.appendChild(opt);
    });

    function syncDoctors(deptId, preferredDoctorId) {
      docSelect.innerHTML = "";
      const anyOpt = document.createElement("option");
      anyOpt.value = "First Available Specialist";
      anyOpt.textContent = "First Available Specialist";
      docSelect.appendChild(anyOpt);

      const docs = deptId
        ? CONFIG.doctors.filter((d) => d.departmentId === deptId)
        : CONFIG.doctors;

      docs.forEach((d) => {
        const opt = document.createElement("option");
        opt.value = d.name;
        opt.textContent = `${d.name} (${d.credentials})`;
        opt.dataset.docId = d.id;
        if (preferredDoctorId && d.id === preferredDoctorId) opt.selected = true;
        docSelect.appendChild(opt);
      });
    }

    syncDoctors("");
    deptSelect.addEventListener("change", () => syncDoctors(deptSelect.value));

    function setDefaultDate() {
      const today = new Date();
      const tomorrow = new Date(today);
      tomorrow.setDate(today.getDate() + 1);
      dateInput.min = toIsoDate(today);
      dateInput.value = toIsoDate(tomorrow);
    }
    setDefaultDate();

    // Pre-fill hooks from department / doctor cards & footer links
    document.addEventListener("click", (e) => {
      const deptBtn = e.target.closest("[data-select-dept]");
      if (deptBtn) {
        const deptId = deptBtn.dataset.selectDept;
        deptSelect.value = deptId;
        syncDoctors(deptId);
        document.getElementById("appointment").scrollIntoView({ behavior: "smooth" });
        setTimeout(() => document.getElementById("apptName").focus({ preventScroll: true }), 450);
        return;
      }

      const docBtn = e.target.closest("[data-book-doctor]");
      if (docBtn) {
        const doc = CONFIG.doctors.find((d) => d.id === docBtn.dataset.bookDoctor);
        if (doc) {
          deptSelect.value = doc.departmentId;
          syncDoctors(doc.departmentId, doc.id);
          document.getElementById("appointment").scrollIntoView({ behavior: "smooth" });
          setTimeout(() => document.getElementById("apptName").focus({ preventScroll: true }), 450);
        }
      }
    });

    function clearFieldError(input) {
      input.closest(".field")?.classList.remove("has-error");
    }

    form.querySelectorAll("input, select, textarea").forEach((el) => {
      el.addEventListener("input", () => clearFieldError(el));
      el.addEventListener("change", () => clearFieldError(el));
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      let valid = true;

      const nameEl = document.getElementById("apptName");
      const phoneEl = document.getElementById("apptPhone");
      const emailEl = document.getElementById("apptEmail");
      const timeEl = document.getElementById("apptTime");
      const reasonEl = document.getElementById("apptReason");
      const visitType = (form.querySelector('input[name="visitType"]:checked') || {}).value || "In-Person Visit";
      const todayIso = toIsoDate(new Date());

      if (!nameEl.value.trim()) {
        nameEl.closest(".field").classList.add("has-error");
        valid = false;
      }
      if (phoneEl.value.replace(/\D/g, "").length < 7) {
        phoneEl.closest(".field").classList.add("has-error");
        valid = false;
      }
      if (emailEl.value.trim() && !isValidEmail(emailEl.value.trim())) {
        emailEl.closest(".field").classList.add("has-error");
        valid = false;
      }
      if (!deptSelect.value) {
        deptSelect.closest(".field").classList.add("has-error");
        valid = false;
      }
      if (!dateInput.value || dateInput.value < todayIso) {
        dateInput.closest(".field").classList.add("has-error");
        valid = false;
      }

      if (!valid) {
        showToast("Please fix the highlighted fields before sending.");
        const firstErr = form.querySelector(".field.has-error input, .field.has-error select, .field.has-error textarea");
        if (firstErr) firstErr.focus();
        return;
      }

      const deptObj = CONFIG.departments.find((d) => d.id === deptSelect.value);
      const deptName = deptObj ? deptObj.name : deptSelect.value;

      const lines = [
        `*New Appointment Request — ${CONFIG.name}*`,
        "",
        `• Patient Name: ${nameEl.value.trim()}`,
        `• Phone / WhatsApp: ${phoneEl.value.trim()}`,
        emailEl.value.trim() ? `• Email: ${emailEl.value.trim()}` : null,
        `• Department: ${deptName}`,
        `• Preferred Specialist: ${docSelect.value}`,
        `• Visit Type: ${visitType}`,
        `• Preferred Date: ${dateInput.value}`,
        `• Time Window: ${timeEl.value}`,
        reasonEl.value.trim() ? `• Notes / HMO: ${reasonEl.value.trim()}` : null,
      ].filter((line) => line !== null);

      lastMessage = lines.join("\n");
      const url = waUrl(lastMessage);

      previewText.textContent = lastMessage;
      retryLink.setAttribute("href", url);
      confirmation.classList.add("is-visible");
      confirmation.scrollIntoView({ behavior: "smooth", block: "nearest" });

      showToast("Opening WhatsApp with your appointment request…");
      window.open(url, "_blank", "noopener,noreferrer");
    });

    if (copyBtn) {
      copyBtn.addEventListener("click", () => copyText(lastMessage, "Appointment message copied!"));
    }

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        form.reset();
        syncDoctors("");
        setDefaultDate();
        confirmation.classList.remove("is-visible");
        document.getElementById("apptName").focus();
      });
    }
  }

  // 6. Campus Access Tabs
  function initCampusTabs() {
    const tabsEl = document.getElementById("campusTabs");
    const panelEl = document.getElementById("campusPanel");
    if (!tabsEl || !panelEl || !CONFIG.campusAccess) return;

    function render(id) {
      const item = CONFIG.campusAccess.find((c) => c.id === id) || CONFIG.campusAccess[0];
      tabsEl.querySelectorAll(".campus-tab").forEach((t) => {
        const active = t.dataset.campusId === item.id;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });
      panelEl.innerHTML = `
        <h4>${escapeHtml(item.title)}</h4>
        <p>${escapeHtml(item.description)}</p>
        <ul>${item.details.map((d) => `<li>${escapeHtml(d)}</li>`).join("")}</ul>
        <div class="campus-panel__foot">
          <span>${escapeHtml(item.hours)}</span>
          <a href="${escapeHtml(CONFIG.mapsUrl)}" target="_blank" rel="noopener noreferrer" style="text-decoration:underline;">Open Google Maps →</a>
        </div>`;
    }

    tabsEl.innerHTML = CONFIG.campusAccess
      .map(
        (c, i) =>
          `<button class="campus-tab${i === 0 ? " is-active" : ""}" type="button" role="tab" aria-selected="${i === 0}" data-campus-id="${escapeHtml(c.id)}">${escapeHtml(c.label)}</button>`
      )
      .join("");

    tabsEl.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-campus-id]");
      if (btn) render(btn.dataset.campusId);
    });

    render(CONFIG.campusAccess[0].id);
  }

  // 7. Contact / Quick Message Form (WhatsApp dispatch)
  function initContactForm() {
    const form = document.getElementById("contactForm");
    const confirmation = document.getElementById("msgConfirmation");
    const previewText = document.getElementById("msgPreviewText");
    const retryLink = document.getElementById("msgWaRetry");
    const copyBtn = document.getElementById("msgCopyBtn");
    const resetBtn = document.getElementById("msgResetBtn");
    if (!form) return;

    let lastMsg = "";

    form.querySelectorAll("input, select, textarea").forEach((el) => {
      el.addEventListener("input", () => el.closest(".field")?.classList.remove("has-error"));
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      let valid = true;

      const nameEl = document.getElementById("msgName");
      const phoneEl = document.getElementById("msgPhone");
      const topicEl = document.getElementById("msgTopic");
      const bodyEl = document.getElementById("msgBody");

      if (!nameEl.value.trim()) {
        nameEl.closest(".field").classList.add("has-error");
        valid = false;
      }
      if (phoneEl.value.replace(/\D/g, "").length < 7) {
        phoneEl.closest(".field").classList.add("has-error");
        valid = false;
      }
      if (!bodyEl.value.trim()) {
        bodyEl.closest(".field").classList.add("has-error");
        valid = false;
      }

      if (!valid) {
        showToast("Please fill in your name, phone number, and message.");
        const firstErr = form.querySelector(".field.has-error input, .field.has-error textarea");
        if (firstErr) firstErr.focus();
        return;
      }

      lastMsg = [
        `*Patient Message — ${CONFIG.name}*`,
        "",
        `• Name: ${nameEl.value.trim()}`,
        `• Phone / WhatsApp: ${phoneEl.value.trim()}`,
        `• Topic: ${topicEl.value}`,
        "",
        bodyEl.value.trim(),
      ].join("\n");

      const url = waUrl(lastMsg);
      previewText.textContent = lastMsg;
      retryLink.setAttribute("href", url);
      confirmation.classList.add("is-visible");
      confirmation.scrollIntoView({ behavior: "smooth", block: "nearest" });

      showToast("Opening WhatsApp with your message…");
      window.open(url, "_blank", "noopener,noreferrer");
    });

    if (copyBtn) {
      copyBtn.addEventListener("click", () => copyText(lastMsg, "Message copied!"));
    }

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        form.reset();
        confirmation.classList.remove("is-visible");
        document.getElementById("msgName").focus();
      });
    }
  }

  // 8. Floating WhatsApp Chat Drawer Widget
  function initWhatsAppWidget() {
    const launcher = document.getElementById("waLauncher");
    const drawer = document.getElementById("waDrawer");
    const closeBtn = document.getElementById("waCloseBtn");
    const thread = document.getElementById("waThread");
    const quickWrap = document.getElementById("waQuickTopics");
    const chatForm = document.getElementById("waChatForm");
    const chatInput = document.getElementById("waChatInput");
    if (!launcher || !drawer || !thread || !chatForm) return;

    function setOpen(open) {
      drawer.classList.toggle("is-open", open);
      drawer.setAttribute("aria-hidden", String(!open));
      launcher.setAttribute("aria-expanded", String(open));
      if (open && chatInput) {
        setTimeout(() => chatInput.focus(), 120);
      }
    }

    function timeStamp() {
      return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    }

    function appendMessage(text, isOutgoing) {
      const bubble = document.createElement("div");
      bubble.className = `wa-bubble ${isOutgoing ? "wa-bubble--out" : "wa-bubble--in"}`;
      bubble.textContent = text;

      const meta = document.createElement("span");
      meta.className = "wa-bubble__meta";
      meta.textContent = isOutgoing ? `${timeStamp()} · Sent to WhatsApp` : `Care Desk · ${timeStamp()}`;
      bubble.appendChild(meta);

      thread.appendChild(bubble);
      thread.scrollTop = thread.scrollHeight;
    }

    function dispatchToWhatsApp(message) {
      const url = waUrl(message);
      appendMessage(message, true);

      const reply = document.createElement("div");
      reply.className = "wa-bubble wa-bubble--in";
      reply.appendChild(
        document.createTextNode(
          `Your message is ready for ${CONFIG.shortName} on WhatsApp (${CONFIG.whatsappDisplay}). Tap below if it didn't open automatically:`
        )
      );
      const link = document.createElement("a");
      link.className = "wa-bubble__link";
      link.href = url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = "Continue in WhatsApp →";
      reply.appendChild(document.createElement("br"));
      reply.appendChild(link);
      thread.appendChild(reply);
      thread.scrollTop = thread.scrollHeight;

      window.open(url, "_blank", "noopener,noreferrer");
    }

    if (quickWrap && CONFIG.whatsappQuickTopics) {
      quickWrap.innerHTML = CONFIG.whatsappQuickTopics
        .map(
          (t, i) => `<button class="wa-quick-btn" type="button" data-quick-idx="${i}">${escapeHtml(t.label)}</button>`
        )
        .join("");

      quickWrap.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-quick-idx]");
        if (!btn) return;
        const topic = CONFIG.whatsappQuickTopics[Number(btn.dataset.quickIdx)];
        if (topic) dispatchToWhatsApp(topic.message);
      });
    }

    chatForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const text = chatInput.value.trim();
      if (!text) return;
      chatInput.value = "";
      dispatchToWhatsApp(text);
    });

    launcher.addEventListener("click", () => {
      setOpen(!drawer.classList.contains("is-open"));
    });

    if (closeBtn) {
      closeBtn.addEventListener("click", () => setOpen(false));
    }

    document.addEventListener("click", (e) => {
      if (e.target.closest("[data-open-wa]")) {
        e.preventDefault();
        setOpen(true);
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && drawer.classList.contains("is-open")) {
        setOpen(false);
        launcher.focus();
      }
    });
  }

  // 9. Subtle scroll reveal animations
  function initScrollReveal() {
    const items = document.querySelectorAll(".reveal");
    if (!items.length || !("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    function revealInOrAboveView() {
      const triggerY = window.innerHeight + 80;
      items.forEach((el) => {
        if (!el.classList.contains("is-visible") && el.getBoundingClientRect().top <= triggerY) {
          el.classList.add("is-visible");
        }
      });
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.03, rootMargin: "0px 0px 40px 0px" }
    );

    items.forEach((el) => observer.observe(el));
    revealInOrAboveView();
    window.addEventListener("hashchange", () => setTimeout(revealInOrAboveView, 80));
  }

  // Initialize everything
  hydrateConfig();
  initNavigation();
  initDepartments();
  initDoctors();
  initAppointmentForm();
  initCampusTabs();
  initContactForm();
  initWhatsAppWidget();
  initScrollReveal();
})();
