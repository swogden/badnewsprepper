/**
 * BAD NEWS PREPPER — RENDERER & SCHEMA.ORG INJECTOR
 * Reads SITE_CONFIG and BOOKS from books.js to populate covers, links, grids, and forms.
 */

(function () {
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderCoverHtml(book) {
    if (book.coverImage) {
      return `
        <div class="book-cover-frame has-image" style="--book-accent: ${book.accent};">
          <img src="${escapeHtml(book.coverImage)}" alt="Book ${book.number}: ${escapeHtml(book.title)} cover" loading="lazy">
        </div>
      `;
    }

    return `
      <div class="book-cover-frame" style="--book-accent: ${book.accent};" role="img" aria-label="Book ${book.number}: ${escapeHtml(book.title)} cover">
        <div>
          <div class="cover-top-row">
            <span class="cover-alert-tag">⚠ EMERGENCY ALERT</span>
            <span class="cover-the-tag">THE</span>
          </div>
          <div class="cover-series-red">BAD NEWS</div>
          <div class="cover-series-white">PREPPER</div>
        </div>
        <div class="cover-title-block">
          <div class="cover-book-num">BOOK ${book.number}</div>
          <div class="cover-main-title">${escapeHtml(book.title)}</div>
        </div>
        <div class="cover-author-strip">${escapeHtml(SITE_CONFIG.author)}</div>
      </div>
    `;
  }

  function renderSeriesGrid(targetId, options) {
    const container = document.getElementById(targetId);
    if (!container || typeof BOOKS === "undefined") return;

    const showSubtitles = Boolean(options && options.showSubtitles);

    container.innerHTML = BOOKS.map((book) => {
      const isLive = book.status === "available";
      const statusBadge = isLive
        ? `<span class="status-pill is-live">${escapeHtml(book.statusLabel)}</span>`
        : `<span class="status-pill is-soon">${escapeHtml(book.statusLabel)}</span>`;

      let actionsHtml = "";
      if (isLive) {
        actionsHtml = `
          <a class="btn btn-primary" href="${escapeHtml(book.amazonPaperbackUrl)}" target="_blank" rel="noopener">Paperback ${escapeHtml(book.paperbackPrice)}</a>
          <a class="btn btn-outline" href="${escapeHtml(book.amazonKindleUrl)}" target="_blank" rel="noopener">Kindle ${escapeHtml(book.kindlePrice)}</a>
        `;
      } else {
        actionsHtml = `
          <a class="btn btn-outline" href="#notify-signup">Notify on Launch</a>
        `;
      }

      const subtitleHtml = showSubtitles
        ? `<p style="font-size: 0.9rem; color: var(--text-muted); margin: 0 0 0.45rem;"><em>${escapeHtml(book.subtitle)}</em></p>`
        : "";

      return `
        <article class="book-card" id="book-${book.number}" style="--book-accent: ${book.accent};">
          <div class="book-card-top">
            <div class="book-card-thumb">
              ${renderCoverHtml(book)}
            </div>
            <div>
              <div class="book-meta-header">
                <span class="book-number-label">Book ${book.number}</span>
                ${statusBadge}
              </div>
              <h3>${escapeHtml(book.title)}</h3>
            </div>
          </div>
          ${subtitleHtml}
          <p class="book-card-hook">${escapeHtml(book.hook)}</p>
          <div class="book-card-actions">
            ${actionsHtml}
          </div>
        </article>
      `;
    }).join("");
  }

  function renderBookOneSpotlight() {
    const coverSlot = document.getElementById("book1-cover-slot");
    const pbBtn = document.getElementById("book1-pb-btn");
    const kindleBtn = document.getElementById("book1-kindle-btn");
    const pbPrice = document.getElementById("book1-pb-price");
    const kindlePrice = document.getElementById("book1-kindle-price");

    if (typeof BOOKS === "undefined" || !BOOKS[0]) return;
    const b1 = BOOKS[0];

    if (coverSlot) {
      coverSlot.innerHTML = renderCoverHtml(b1);
    }
    if (pbBtn && b1.amazonPaperbackUrl) {
      pbBtn.href = b1.amazonPaperbackUrl;
    }
    if (kindleBtn && b1.amazonKindleUrl) {
      kindleBtn.href = b1.amazonKindleUrl;
    }
    if (pbPrice) pbPrice.textContent = b1.paperbackPrice;
    if (kindlePrice) kindlePrice.textContent = b1.kindlePrice;
  }

  function renderPrintablesCatalog() {
    const slot = document.getElementById("future-printables-list");
    if (!slot || typeof BOOKS === "undefined") return;

    slot.innerHTML = BOOKS.slice(1).map((book) => `
      <div class="info-box" style="border-top: 3px solid ${book.accent};">
        <div class="book-meta-header">
          <span class="book-number-label" style="color: ${book.accent};">Book ${book.number}</span>
          <span class="status-pill is-soon">Coming Soon</span>
        </div>
        <h3>${escapeHtml(book.title)}</h3>
        <p style="color: var(--text-secondary); margin-bottom: 0;">${escapeHtml(book.printablePdf.description)}</p>
      </div>
    `).join("");
  }

  function wireNewsletterForms() {
    const forms = document.querySelectorAll("[data-newsletter-form]");
    forms.forEach((form) => {
      const statusEl = form.parentElement.querySelector("[data-form-status]");
      if (SITE_CONFIG.newsletterActionUrl) {
        form.setAttribute("action", SITE_CONFIG.newsletterActionUrl);
        form.setAttribute("method", "POST");
        return;
      }

      form.addEventListener("submit", function (e) {
        e.preventDefault();
        const emailInput = form.querySelector('input[type="email"]');
        const emailVal = emailInput ? emailInput.value.trim() : "";
        if (!emailVal) return;

        if (statusEl) {
          statusEl.className = "form-status is-visible is-info";
          statusEl.textContent =
            "Form preview active: paste your Brevo or MailerLite action URL into SITE_CONFIG.newsletterActionUrl in assets/js/books.js to collect live signups.";
        }
        form.reset();
      });
    });
  }

  function injectBookSchema() {
    if (typeof BOOKS === "undefined") return;
    const b1 = BOOKS[0];
    const schema = {
      "@context": "https://schema.org",
      "@type": "BookSeries",
      "name": SITE_CONFIG.siteTitle,
      "author": {
        "@type": "Person",
        "name": SITE_CONFIG.author
      },
      "publisher": {
        "@type": "Organization",
        "name": SITE_CONFIG.imprint
      },
      "url": SITE_CONFIG.siteUrl,
      "hasPart": BOOKS.map((b) => ({
        "@type": "Book",
        "name": `The Bad News Prepper: ${b.title}`,
        "position": b.number,
        "author": {
          "@type": "Person",
          "name": SITE_CONFIG.author
        },
        "publisher": {
          "@type": "Organization",
          "name": SITE_CONFIG.imprint
        },
        "bookFormat": ["https://schema.org/Paperback", "https://schema.org/EBook"],
        "description": b.subtitle
      }))
    };

    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.textContent = JSON.stringify(schema);
    document.head.appendChild(script);
  }

  document.addEventListener("DOMContentLoaded", function () {
    renderBookOneSpotlight();
    renderSeriesGrid("home-series-grid", { showSubtitles: false });
    renderSeriesGrid("full-series-grid", { showSubtitles: true });
    renderPrintablesCatalog();
    wireNewsletterForms();
    injectBookSchema();
  });
})();