(function () {
  var data = window.SITE_DATA;
  if (!data) return;

  var ICONS = {
    building:
      '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18"/><path d="M5 21V7l8-4v18"/><path d="M19 21V11l-6-4"/><path d="M9 9v.01"/><path d="M9 12v.01"/><path d="M9 15v.01"/><path d="M9 18v.01"/></svg>',
    mail:
      '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',
    github:
      '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>',
    scholar:
      '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>',
    orcid:
      '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M8 10v6"/><path d="M8 7v.01"/><path d="M12 16v-6h2.5a3 3 0 0 1 0 6H12z"/></svg>',
    sun:
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>',
    moon:
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>',
  };

  var state = {
    route: "about",
    pubFilter: "all",
    openBibId: null,
  };

  function showToast(msg) {
    var toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(function () {
      toast.classList.remove("show");
    }, 1800);
  }

  function tierClass(tier) {
    if (!tier) return "tier-ei";
    var normalized = tier.toLowerCase().replace(/\s+/g, "-");
    if (normalized === "ccf-a") return "tier-ccf-a";
    if (normalized === "ccf-b") return "tier-ccf-b";
    if (normalized === "ccf-c") return "tier-ccf-c";
    return "tier-ei";
  }

  function formatVenue(venue) {
    return venue.replace(/\(([^()]+)\)$/, "(<strong>$1</strong>)");
  }

  function formatAuthors(authors) {
    return authors
      .map(function (raw) {
        var star = raw.endsWith("*") ? "<sup>*</sup>" : "";
        var clean = raw.replace(/\*$/, "");
        if (clean === "Bo Zhang") {
          return '<span class="author-self">Bo Zhang' + star + "</span>";
        }
        var url = data.coauthors && data.coauthors[clean];
        if (url) {
          return (
            '<a href="' +
            url +
            '" target="_blank" rel="noopener noreferrer">' +
            clean +
            star +
            "</a>"
          );
        }
        return clean + star;
      })
      .join(", ");
  }

  function renderSidebar() {
    var p = data.profile;
    var sidebar = document.getElementById("sidebar");
    if (!sidebar) return;

    var socialLinks = p.socials
      .map(function (s) {
        var external = s.href.startsWith("http")
          ? ' target="_blank" rel="noopener noreferrer"'
          : "";
        return (
          '<a class="social-link" href="' +
          s.href +
          '" title="' +
          s.label +
          '" aria-label="' +
          s.label +
          '"' +
          external +
          ">" +
          (ICONS[s.icon] || "") +
          "</a>"
        );
      })
      .join("");

    sidebar.innerHTML =
      '<figure class="avatar-wrap">' +
      '<img class="sidebar-avatar" src="' +
      p.avatar +
      '" alt="' +
      p.name +
      '" />' +
      (p.highlightTag
        ? '<figcaption class="avatar-caption"><span class="avatar-caption-dot"></span><span>' +
          p.highlightTag +
          "</span></figcaption>"
        : "") +
      "</figure>" +
      '<div class="sidebar-identity">' +
      '<h1 class="sidebar-name">' +
      p.name +
      '<span class="sidebar-cn">' +
      p.chineseName +
      "</span></h1>" +
      '<p class="sidebar-role">' +
      p.role +
      "</p>" +
      '<div class="sidebar-affiliation">' +
      ICONS.building +
      '<div class="sidebar-affiliation-text"><div>' +
      p.department +
      "</div><div>" +
      p.affiliation +
      "</div></div>" +
      "</div>" +
      "</div>" +
      '<p class="sidebar-bio">' +
      p.shortBio +
      "</p>" +
      '<div class="sidebar-socials">' +
      socialLinks +
      "</div>";
  }

  function renderNewsItems(items) {
    return (
      '<ul class="news-list">' +
      items
        .map(function (item) {
          var badgeCls =
            item.badge === "Award" ? "award-badge" : tierClass(item.badge);
          return (
            '<li class="news-item">' +
            '<span class="news-date">' +
            item.date +
            "</span>" +
            '<div class="news-content">' +
            (item.badge
              ? '<span class="news-badge ' +
                badgeCls +
                '">' +
                item.badge +
                "</span>"
              : "") +
            item.text +
            "</div>" +
            "</li>"
          );
        })
        .join("") +
      "</ul>"
    );
  }

  function renderPubCard(pub) {
    var isBibOpen = state.openBibId === pub.id;
    var links = pub.links || {};
    var actions = [];

    if (links.paper) {
      actions.push(
        '<a class="pub-btn" href="' +
          links.paper +
          '" target="_blank" rel="noopener noreferrer">Paper</a>'
      );
    }
    if (links.code) {
      actions.push(
        '<a class="pub-btn" href="' +
          links.code +
          '" target="_blank" rel="noopener noreferrer">Code</a>'
      );
    }
    if (links.slides) {
      actions.push(
        '<a class="pub-btn" href="' +
          links.slides +
          '" target="_blank" rel="noopener noreferrer">Slides</a>'
      );
    }
    if (pub.bibtex) {
      actions.push(
        '<button class="pub-btn" type="button" data-bib-toggle="' +
          pub.id +
          '">' +
          (isBibOpen ? "Hide BibTeX" : "BibTeX") +
          "</button>"
      );
    }

    var bibDrawer =
      isBibOpen && pub.bibtex
        ? '<div class="bib-drawer">' +
          '<div class="bib-drawer-bar"><span>BibTeX</span>' +
          '<button class="pub-btn" type="button" data-bib-copy="' +
          pub.id +
          '">Copy</button></div>' +
          "<pre><code>" +
          pub.bibtex.replace(/</g, "&lt;") +
          "</code></pre></div>"
        : "";

    var badges = [];
    if (pub.note) {
      badges.push('<span class="tier-badge award-badge">' + pub.note + "</span>");
    }
    if (pub.tier) {
      badges.push(
        '<span class="tier-badge ' + tierClass(pub.tier) + '">' + pub.tier + "</span>"
      );
    }

    var footerHtml =
      actions.length || badges.length
        ? '<div class="pub-footer">' +
          '<div class="pub-actions">' +
          actions.join("") +
          "</div>" +
          (badges.length ? '<div class="pub-badges">' + badges.join("") + "</div>" : "") +
          "</div>"
        : "";

    return (
      '<article class="pub-card">' +
      '<h3 class="pub-title">' +
      pub.title +
      "</h3>" +
      '<div class="pub-authors">' +
      formatAuthors(pub.authors) +
      "</div>" +
      '<div class="pub-venue">' +
      formatVenue(pub.venue) +
      ", " +
      pub.year +
      "</div>" +
      footerHtml +
      bibDrawer +
      "</article>"
    );
  }

  function renderAboutView() {
    var about = data.profile.about;
    var recentNews = data.news.slice(0, 5);
    var selectedPubs = data.publications.filter(function (p) {
      return p.selected;
    });

    return (
      '<section class="section-block prose">' +
      '<div class="page-header">' +
      '<h1 class="page-title">About Me</h1>' +
      "</div>" +
      "<p>" +
      about.intro +
      "</p>" +
      about.paragraphs
        .map(function (p) {
          return "<p>" + p + "</p>";
        })
        .join("") +
      '<div class="interest-chips">' +
      about.interests
        .map(function (tag) {
          return '<span class="chip">' + tag + "</span>";
        })
        .join("") +
      "</div>" +
      '<blockquote class="quote-box">' +
      about.motto +
      "</blockquote>" +
      "</section>" +
      '<section class="section-block">' +
      '<div class="section-heading">' +
      "<h2>Recent News</h2>" +
      '<a class="section-more" href="#news" data-route="news">All news &rarr;</a>' +
      "</div>" +
      renderNewsItems(recentNews) +
      "</section>" +
      '<section class="section-block">' +
      '<div class="section-heading">' +
      "<h2>Selected Publications</h2>" +
      '<a class="section-more" href="#publications" data-route="publications">Full list (' +
      data.publications.length +
      ") &rarr;</a>" +
      "</div>" +
      selectedPubs.map(renderPubCard).join("") +
      "</section>"
    );
  }

  function renderPublicationsView() {
    var filtered = data.publications.filter(function (pub) {
      if (state.pubFilter === "selected") return pub.selected;
      if (state.pubFilter === "first") return pub.firstAuthor;
      if (state.pubFilter === "ccf-a") return pub.tier === "CCF A";
      return true;
    });

    var filters = [
      { id: "all", label: "All (" + data.publications.length + ")" },
      {
        id: "selected",
        label:
          "Selected (" +
          data.publications.filter(function (p) {
            return p.selected;
          }).length +
          ")",
      },
      {
        id: "first",
        label:
          "First Author (" +
          data.publications.filter(function (p) {
            return p.firstAuthor;
          }).length +
          ")",
      },
      {
        id: "ccf-a",
        label:
          "CCF A (" +
          data.publications.filter(function (p) {
            return p.tier === "CCF A";
          }).length +
          ")",
      },
    ];

    var byYear = {};
    filtered.forEach(function (pub) {
      if (!byYear[pub.year]) byYear[pub.year] = [];
      byYear[pub.year].push(pub);
    });

    var years = Object.keys(byYear).sort(function (a, b) {
      return Number(b) - Number(a);
    });

    var groupedHtml = years
      .map(function (yr) {
        return (
          '<div class="year-group">' +
          '<h2 class="year-label">' +
          yr +
          "</h2>" +
          byYear[yr].map(renderPubCard).join("") +
          "</div>"
        );
      })
      .join("");

    return (
      '<div class="page-header">' +
      '<h1 class="page-title">Publications</h1>' +
      '<p class="page-subtitle">Papers in privacy computing, oblivious storage, system security, and decentralized systems. (* denotes corresponding author)</p>' +
      "</div>" +
      '<div class="filter-bar">' +
      filters
        .map(function (f) {
          return (
            '<button class="filter-pill' +
            (state.pubFilter === f.id ? " active" : "") +
            '" type="button" data-pub-filter="' +
            f.id +
            '">' +
            f.label +
            "</button>"
          );
        })
        .join("") +
      "</div>" +
      groupedHtml
    );
  }

  function renderNewsView() {
    return (
      '<div class="page-header">' +
      '<h1 class="page-title">News</h1>' +
      '<p class="page-subtitle">Recent milestones, acceptances, and recognition.</p>' +
      "</div>" +
      renderNewsItems(data.news)
    );
  }

  function renderCvView() {
    var eduHtml = data.cv.education
      .map(function (edu) {
        return (
          '<div class="timeline-item">' +
          '<span class="timeline-dot"></span>' +
          '<div class="timeline-header">' +
          '<h3 class="timeline-title">' +
          edu.degree +
          "</h3>" +
          '<span class="timeline-period">' +
          edu.period +
          "</span>" +
          "</div>" +
          '<div class="timeline-org">' +
          (edu.logo ? '<img src="' + edu.logo + '" alt="" />' : "") +
          "<span>" +
          edu.institution +
          "</span>" +
          "</div>" +
          '<ul class="accent-list">' +
          edu.details
            .map(function (d) {
              return "<li>" + d + "</li>";
            })
            .join("") +
          "</ul>" +
          "</div>"
        );
      })
      .join("");

    var servicesHtml = data.cv.services
      .map(function (group) {
        return (
          '<div class="service-card">' +
          "<h3>" +
          group.category +
          "</h3>" +
          "<ul>" +
          group.items
            .map(function (item) {
              return (
                "<li><strong>" +
                item.role +
                "</strong> — " +
                item.venue +
                " (" +
                item.years +
                ")</li>"
              );
            })
            .join("") +
          "</ul>" +
          "</div>"
        );
      })
      .join("");

    return (
      '<div class="page-header">' +
      '<h1 class="page-title">CV &amp; Academic Service</h1>' +
      '<p class="page-subtitle">Education background and community review activities.</p>' +
      "</div>" +
      '<section class="section-block">' +
      '<div class="section-heading"><h2>Education</h2></div>' +
      '<div class="timeline">' +
      eduHtml +
      "</div>" +
      "</section>" +
      '<section class="section-block">' +
      '<div class="section-heading"><h2>Academic Services</h2></div>' +
      '<div class="service-grid">' +
      servicesHtml +
      "</div>" +
      "</section>"
    );
  }

  var revealObserver = null;

  function setupScrollReveal(container, animate) {
    if (revealObserver) {
      revealObserver.disconnect();
      revealObserver = null;
    }

    var targets = Array.prototype.slice.call(
      container.querySelectorAll(
        ".page-header, .section-heading, .prose > p, .interest-chips, .quote-box, .news-item, .year-label, .pub-card, .timeline-item, .service-card"
      )
    );
    if (!targets.length) return;

    var reduceMotion =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!animate || reduceMotion || typeof IntersectionObserver === "undefined") {
      targets.forEach(function (el) {
        el.classList.remove("reveal-item");
        el.classList.add("is-visible");
      });
      return;
    }

    targets.forEach(function (el) {
      el.classList.add("reveal-item");
      el.classList.remove("is-visible");
      el.style.removeProperty("--reveal-delay");
    });

    revealObserver = new IntersectionObserver(
      function (entries) {
        var visible = entries
          .filter(function (entry) {
            return entry.isIntersecting;
          })
          .sort(function (a, b) {
            return a.boundingClientRect.top - b.boundingClientRect.top;
          });

        visible.forEach(function (entry, idx) {
          var el = entry.target;
          el.style.setProperty("--reveal-delay", Math.min(idx * 65, 325) + "ms");
          requestAnimationFrame(function () {
            el.classList.add("is-visible");
          });
          revealObserver.unobserve(el);
        });
      },
      { threshold: 0.06, rootMargin: "0px 0px -20px 0px" }
    );

    targets.forEach(function (el) {
      revealObserver.observe(el);
    });
  }

  function renderCurrentView(options) {
    var animate = !options || options.animate !== false;
    var container = document.getElementById("app-view");
    if (!container) return;

    if (state.route === "publications") {
      container.innerHTML = renderPublicationsView();
    } else if (state.route === "news") {
      container.innerHTML = renderNewsView();
    } else if (state.route === "cv") {
      container.innerHTML = renderCvView();
    } else {
      container.innerHTML = renderAboutView();
    }

    document.querySelectorAll(".nav-link[data-route]").forEach(function (link) {
      link.classList.toggle("active", link.getAttribute("data-route") === state.route);
    });

    setupScrollReveal(container, animate);
  }

  function syncRouteFromHash() {
    var hash = (window.location.hash || "#about").replace("#", "");
    if (["about", "publications", "news", "cv"].indexOf(hash) !== -1) {
      state.route = hash;
    } else {
      state.route = "about";
    }
    renderCurrentView({ animate: true });
  }

  function updateThemeButton() {
    var btn = document.getElementById("theme-toggle");
    if (!btn) return;
    var current = document.documentElement.getAttribute("data-theme") || "light";
    btn.innerHTML = current === "dark" ? ICONS.sun : ICONS.moon;
    btn.title = current === "dark" ? "Switch to light mode" : "Switch to dark mode";
  }

  function initEvents() {
    var themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) {
      themeBtn.addEventListener("click", function () {
        var current = document.documentElement.getAttribute("data-theme") || "light";
        var next = current === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", next);
        try {
          localStorage.setItem("redesign-theme", next);
        } catch (e) {}
        updateThemeButton();
      });
    }

    window.addEventListener("hashchange", function () {
      syncRouteFromHash();
      window.scrollTo({ top: 0, behavior: "instant" });
    });

    window.addEventListener("scroll", function () {
      if (!revealObserver) return;
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24) {
        var remaining = Array.prototype.slice.call(
          document.querySelectorAll(".reveal-item:not(.is-visible)")
        );
        remaining.forEach(function (el, idx) {
          el.style.setProperty("--reveal-delay", Math.min(idx * 55, 220) + "ms");
          el.classList.add("is-visible");
          revealObserver.unobserve(el);
        });
      }
    }, { passive: true });

    document.addEventListener("click", function (e) {
      var filterBtn = e.target.closest("[data-pub-filter]");
      if (filterBtn) {
        state.pubFilter = filterBtn.getAttribute("data-pub-filter");
        renderCurrentView({ animate: true });
        return;
      }

      var bibToggle = e.target.closest("[data-bib-toggle]");
      if (bibToggle) {
        var id = bibToggle.getAttribute("data-bib-toggle");
        state.openBibId = state.openBibId === id ? null : id;
        renderCurrentView({ animate: false });
        return;
      }

      var bibCopy = e.target.closest("[data-bib-copy]");
      if (bibCopy) {
        var pubId = bibCopy.getAttribute("data-bib-copy");
        var found = data.publications.find(function (p) {
          return p.id === pubId;
        });
        if (found && found.bibtex && navigator.clipboard) {
          navigator.clipboard.writeText(found.bibtex).then(function () {
            showToast("BibTeX copied to clipboard");
          });
        }
      }
    });
  }

  renderSidebar();
  updateThemeButton();
  initEvents();
  syncRouteFromHash();
})();
