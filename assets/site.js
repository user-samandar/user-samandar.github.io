/* ==========================================================================
   SITE.JS
   Builds every page from content.js. You don't need to edit this file:
   change content.js instead.
   ========================================================================== */
(function () {
  "use strict";

  /* ---- Pages and their files ------------------------------------------ */
  var FILES = {
    home: "index.html",
    projects: "projects.html",
    research: "research.html",
    publications: "publications.html",
    people: "people.html",
    consulting: "consulting.html",
    news: "news.html",
    service: "service.html",
    talks: "talks.html",
    teaching: "teaching.html",
    join: "join.html",
    writing: "writing.html",
    article: "article.html",
    course: "course.html",
    contact: "contact.html",
    donate: "donate.html",
    internship: "internship.html",
    letter: "recommendation-letter.html",
    // Pages in the "More" menu, built from their `sections` in content.js
    hobbies: "hobbies.html",
    countries: "countries.html",
    recommendations: "recommendations.html",
    studies: "studies.html",
    thoughts: "thoughts.html",
    experiments: "ai-experiments.html",
    // Project pages, also built from their `sections` in content.js
    etender: "e-tender-ai.html",
    docai: "doc-ai.html",
    izbcrm: "izb-crm.html",
    restaurantms: "restaurant-ms.html",
    tasbih: "tasbih-app.html",
  };
  var DEFAULT_LABELS = {
    home: "Home", projects: "Projects", research: "Research", publications: "Publications", people: "People",
    consulting: "Consulting", news: "News", service: "Academic Service", talks: "Talks",
    teaching: "Teaching", join: "Join the Group", writing: "Writing", letter: "Recommendation Letter",
    course: "Course", article: "Writing", contact: "Contact", donate: "Donate", internship: "Internship",
    hobbies: "Hobbies", countries: "Countries", recommendations: "Recommendations", studies: "Studies",
    thoughts: "Thoughts", experiments: "AI experiments", etender: "E-Tender AI", docai: "Doc AI", izbcrm: "IZB CRM", restaurantms: "RestaurantMS", tasbih: "Tasbih",
  };
  // Pages that aren't in the menu highlight the menu item they belong to.
  var NAV_PARENT = { course: "teaching", internship: "projects", etender: "projects", docai: "projects", izbcrm: "projects", restaurantms: "projects", tasbih: "projects" };
  var KEY_BY_FILE = {};
  Object.keys(FILES).forEach(function (k) { KEY_BY_FILE[FILES[k]] = k; });

  // Preview mode: all pages live in one file and switch with #/page links.
  var BUNDLE = !!window.__BUNDLE__;
  var ASSETS = window.__ASSETS__ || {};

  /* ---- Catch mistakes in content.js ----------------------------------- */
  var contentErrors = [];
  window.addEventListener("error", function (e) {
    var src = (e && (e.filename || (e.target && e.target.src))) || "";
    if (/content\.js/.test(src)) contentErrors.push(e);
  }, true);

  function getSite() {
    try { return typeof SITE === "undefined" ? undefined : SITE; } catch (err) { return undefined; }
  }

  /* ---- Small helpers --------------------------------------------------- */
  var S; // the SITE object, set on start
  function arr(x) { return Array.isArray(x) ? x : []; }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function unesc(s) {
    return String(s).replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
  }
  function plain(s) { return String(s == null ? "" : s).replace(/\*\*/g, "").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1"); }

  function queryValue(query, name) {
    var m = new RegExp("(?:^|&)" + name + "=([^&#]*)").exec(query || "");
    return m ? m[1] : "";
  }
  function bundleUrl(url) {
    var m = /^(?:\.\/)?([a-z0-9-]+\.html)(?:\?([^#]*))?(?:#(.*))?$/i.exec(url);
    if (!m || !KEY_BY_FILE[m[1]]) return url;
    var key = KEY_BY_FILE[m[1]];
    var extra = key === "article" ? queryValue(m[2], "post") : key === "course" ? queryValue(m[2], "course") : key === "news" || key === "internship" ? (m[3] || "") : queryValue(m[2], "lang");
    if (key === "home" && !extra) return "#/";
    return "#/" + key + (extra ? "/" + extra : "");
  }
  function hrefAttr(url) {
    url = String(url == null || url === "" ? "#" : url);
    if (BUNDLE) url = bundleUrl(url);
    // Other websites and PDFs open in a new tab
    var external = /^https?:\/\//i.test(url) || /\.pdf(?:[?#]|$)/i.test(url);
    return ' href="' + esc(url) + '"' + (external ? ' target="_blank" rel="noopener"' : "");
  }
  // Inline formatting: **bold** and [text](url)
  function fmt(s) {
    var out = esc(s);
    out = out.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, function (m, text, url) {
      return "<a" + hrefAttr(unesc(url)) + ">" + text + "</a>";
    });
    return out.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  }
  // Paragraphs: an empty line starts a new paragraph
  function paras(s) {
    if (!s) return "";
    return String(s).split(/\n\s*\n/).map(function (p) {
      p = p.trim();
      return p ? "<p>" + fmt(p.replace(/\s*\n\s*/g, " ")) + "</p>" : "";
    }).join("");
  }
  // Article bodies: ## headings, - bullets, > quotes, paragraphs
  function blocks(s) {
    return String(s || "").split(/\n\s*\n/).map(function (b) {
      b = b.trim();
      if (!b) return "";
      if (/^###\s/.test(b)) return "<h3>" + fmt(b.replace(/^###\s+/, "")) + "</h3>";
      if (/^##\s/.test(b)) return "<h2>" + fmt(b.replace(/^##\s+/, "")) + "</h2>";
      var lines = b.split("\n");
      if (lines.every(function (l) { return /^\s*[-*]\s+/.test(l); })) {
        return "<ul>" + lines.map(function (l) { return "<li>" + fmt(l.replace(/^\s*[-*]\s+/, "")) + "</li>"; }).join("") + "</ul>";
      }
      if (lines.every(function (l) { return /^\s*>\s?/.test(l); })) {
        return "<blockquote>" + fmt(lines.map(function (l) { return l.replace(/^\s*>\s?/, ""); }).join(" ")) + "</blockquote>";
      }
      return "<p>" + fmt(b.replace(/\s*\n\s*/g, " ")) + "</p>";
    }).join("");
  }
  function asset(src) { return BUNDLE && ASSETS[src] ? ASSETS[src] : src; }
  // focus: which part of a cropped picture stays in view, e.g. "center top" or "50% 30%"
  function img(src, alt, cls, focus) {
    return '<img class="' + cls + '" src="' + esc(asset(src)) + '" alt="' + esc(alt || "") + '"' +
      (focus && /^[\w%. -]{1,40}$/.test(focus) ? ' style="object-position: ' + esc(focus) + '"' : "") + ' loading="lazy">';
  }
  function initials(name, max) {
    var words = plain(name).replace(/[^\p{L}\p{N}\s-]/gu, " ").split(/[\s-]+/).filter(Boolean);
    if (!words.length) return "•";
    if ((max || 2) === 2) return (words[0][0] + (words.length > 1 ? words[words.length - 1][0] : "")).toUpperCase();
    return words.filter(function (w) { return /^\p{Lu}/u.test(w); }).map(function (w) { return w[0]; }).join("").slice(0, max) || words[0][0].toUpperCase();
  }
  function hostInitials(host) {
    var parts = plain(host).split("·");
    var org = parts[parts.length - 1].split(",")[0];
    return initials(org, 3);
  }
  function slug(s) { return plain(s).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); }

  function link(url, label, cls) {
    return "<a" + (cls ? ' class="' + cls + '"' : "") + hrefAttr(url) + ">" + fmt(label) + "</a>";
  }
  function buttons(list, pill) {
    list = arr(list);
    if (!list.length) return "";
    return '<div class="actions">' + list.map(function (b) {
      return link(b.url, b.label, "btn" + (b.primary ? " btn--primary" : "") + (pill ? " btn--pill" : ""));
    }).join("") + "</div>";
  }
  function linksRow(links) {
    links = arr(links);
    return links.length ? '<div class="links">' + links.map(function (l) { return link(l.url, l.label); }).join("") + "</div>" : "";
  }
  // Small icons for common link labels (used on publications)
  var CHIP_ICONS = [
    [/pdf|paper|preprint|arxiv/i, '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/>'],
    [/code|github|repo/i, '<path d="M8.5 7L3.5 12l5 5"/><path d="M15.5 7l5 5-5 5"/>'],
    [/poster|slide|figure|image/i, '<rect x="3.5" y="4.5" width="17" height="15" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="M20.5 16l-5-5-8 8.5"/>'],
    [/video|recording|talk|youtube/i, '<rect x="3.5" y="5.5" width="17" height="13" rx="2"/><path d="M10.5 9.5v5l4-2.5z"/>'],
    [/data|dataset/i, '<ellipse cx="12" cy="6" rx="7" ry="2.5"/><path d="M5 6v12c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5V6"/><path d="M5 12c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5"/>'],
    [/project|website|page|demo|doi/i, '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>'],
  ];
  function chipIcon(label) {
    var text = plain(label);
    for (var i = 0; i < CHIP_ICONS.length; i++) {
      if (CHIP_ICONS[i][0].test(text)) {
        return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + CHIP_ICONS[i][1] + "</svg>";
      }
    }
    return "";
  }
  function chips(links, withIcons) {
    links = arr(links);
    return links.length ? '<div class="chips">' + links.map(function (l) {
      return "<a" + ' class="chip"' + hrefAttr(l.url) + ">" + (withIcons ? chipIcon(l.label) : "") + fmt(l.label) + "</a>";
    }).join("") + "</div>" : "";
  }
  function eyebrow(t) { return t ? '<span class="eyebrow">' + fmt(t) + "</span>" : ""; }
  function sectionHead(title, text) {
    if (!title && !text) return "";
    return '<div class="section-head">' + (title ? "<h2>" + fmt(title) + "</h2>" : "") + (text ? "<p>" + fmt(text) + "</p>" : "") + "</div>";
  }
  function pageHero(p) {
    return '<section class="page-hero"><div class="container">' + eyebrow(p.eyebrow) +
      "<h1>" + fmt(p.title) + "</h1>" + (p.intro ? "<p>" + fmt(p.intro) + "</p>" : "") + "</div></section>";
  }
  // Wraps a list of section contents, alternating white and soft backgrounds.
  function stack(contents, firstSoft) {
    var i = firstSoft ? 1 : 0;
    return contents.filter(Boolean).map(function (c) {
      var id = "";
      if (typeof c === "object") { id = c.id ? ' id="' + esc(c.id) + '"' : ""; c = c.html; }
      var cls = "content-section" + (i++ % 2 ? " section--soft" : "");
      return '<section class="' + cls + '"' + id + '><div class="container">' + c + "</div></section>";
    }).join("");
  }

  var ICONS = {
    shield: '<path d="M12 3l7 3v5c0 4.7-3 8.6-7 10-4-1.4-7-5.3-7-10V6l7-3z"/><path d="M9 12l2 2 4-4"/>',
    eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
    layers: '<path d="M12 3.5l8.5 4.5L12 12.5 3.5 8 12 3.5z"/><path d="M3.5 12.5L12 17l8.5-4.5"/><path d="M3.5 16.5L12 21l8.5-4.5"/>',
    flask: '<path d="M9 3.5h6"/><path d="M10 3.5v5.5l-5.2 8.8A2 2 0 0 0 6.5 21h11a2 2 0 0 0 1.7-3.2L14 9V3.5"/><path d="M7.5 15h9"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="M20.5 20.5l-4.9-4.9"/>',
    users: '<circle cx="9" cy="8.5" r="3.5"/><path d="M2.5 20c0-3.6 2.9-6.5 6.5-6.5s6.5 2.9 6.5 6.5"/><path d="M16 5.2a3.5 3.5 0 0 1 0 6.6"/><path d="M18 14c2 .9 3.5 3 3.5 6"/>',
    chart: '<path d="M4 20V4"/><path d="M4 20h16"/><path d="M8 16v-4"/><path d="M12 16V8"/><path d="M16 16v-6"/>',
    code: '<path d="M8.5 7L3.5 12l5 5"/><path d="M15.5 7l5 5-5 5"/><path d="M13.5 4.5l-3 15"/>',
    bulb: '<path d="M9 18h6"/><path d="M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3.8 6.8l8.2 6.2 8.2-6.2"/>',
    send: '<path d="M20.5 3.5L10.5 13.5"/><path d="M20.5 3.5l-6.5 17-3.5-7-7-3.5 17-6.5z"/>',
    briefcase: '<rect x="3" y="7" width="18" height="13" rx="2.5"/><path d="M8.5 7V5.5A1.5 1.5 0 0 1 10 4h4a1.5 1.5 0 0 1 1.5 1.5V7"/><path d="M3 12.5h18"/>',
    chat: '<path d="M7.5 14.5h-1l-3 2.5V6a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v2.5"/><path d="M11 9.5h7.5a2 2 0 0 1 2 2V20l-3-2.5H11a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2z"/>',
    dumbbell: '<path d="M2.5 10v4"/><path d="M6 7v10"/><path d="M18 7v10"/><path d="M21.5 10v4"/><path d="M6 12h12"/>',
    link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
    copy: '<rect x="8.5" y="8.5" width="12" height="12" rx="2"/><path d="M15.5 8.5V5.5a2 2 0 0 0-2-2h-8a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h3"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    qr: '<rect x="3.5" y="3.5" width="6.5" height="6.5" rx="1"/><rect x="14" y="3.5" width="6.5" height="6.5" rx="1"/><rect x="3.5" y="14" width="6.5" height="6.5" rx="1"/><path d="M14 14h2.5v2.5H14z"/><path d="M18 18h2.5v2.5H18z"/><path d="M14 18.5v2"/><path d="M18.5 14h2"/>',
    external: '<path d="M8 16L16 8"/><path d="M9.5 8H16v6.5"/>',
    chevron: '<path d="M6 9l6 6 6-6"/>',
    left: '<path d="M15 5l-7 7 7 7"/>',
    right: '<path d="M9 5l7 7-7 7"/>',
    camera: '<path d="M4 8h3l2-2.5h6L17 8h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
    card: '<rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="M2.5 9.5h19"/><path d="M6 15h4"/>',
    video: '<rect x="3" y="6" width="13" height="12" rx="2.5"/><path d="M16 10.5l5-3v9l-5-3"/>',
    coffee: '<path d="M4 9h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9z"/><path d="M16 10.5h1.5a2.5 2.5 0 0 1 0 5H16"/><path d="M8 3.5c-.7.8-.7 1.7 0 2.5"/><path d="M12 3.5c-.7.8-.7 1.7 0 2.5"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    pin: '<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>',
    plus: '<path d="M12 5v14"/><path d="M5 12h14"/>',
    x: '<path d="M6 6l12 12"/><path d="M18 6L6 18"/>',
    userplus: '<circle cx="9.5" cy="8" r="3.5"/><path d="M3 20c0-3.6 2.9-6.5 6.5-6.5S16 16.4 16 20"/><path d="M19 8v6"/><path d="M16 11h6"/>',
    globe: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17"/><path d="M12 3.5c2.3 2.4 3.5 5.2 3.5 8.5s-1.2 6.1-3.5 8.5c-2.3-2.4-3.5-5.2-3.5-8.5S9.7 5.9 12 3.5z"/>',
    mountain: '<path d="M2.5 19.5l6.5-11 4.2 6.6 2.6-3.9 5.7 8.3z"/><path d="M7.1 11l1.9 1.6 1.7-1.2"/>',
    run: '<path d="M2.5 12.5h4l2.5-6 4.5 12 3-6h5"/>',
    paddle: '<path d="M10.4 15.6A7 7 0 1 1 13.6 15.6L13.4 20.6a1.4 1.4 0 0 1-2.8 0z" transform="rotate(35 12 12)" fill="currentColor" fill-opacity=".16"/><circle cx="19.4" cy="19.4" r="2" fill="currentColor" stroke="none"/>',
    book: '<path d="M3 5.5c3-1.2 6-1.2 9 .8 3-2 6-2 9-.8v13c-3-1.2-6-1.2-9 .8-3-2-6-2-9-.8z"/><path d="M12 6.3v13.2"/>',
    cap: '<path d="M2.5 9.5L12 5l9.5 4.5L12 14z"/><path d="M6.5 11.6v4.6c1.6 1.3 3.5 2 5.5 2s3.9-.7 5.5-2v-4.6"/><path d="M21.5 9.5v5"/>',
    award: '<circle cx="12" cy="9" r="5.5"/><path d="M8.7 13.4L7.2 21l4.8-2.6 4.8 2.6-1.5-7.6"/>',
    sparkle: '<path d="M12 3.5l1.9 5.1 5.1 1.9-5.1 1.9L12 17.5l-1.9-5.1L5 10.5l5.1-1.9z"/><path d="M18.5 15.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/>',
    pen: '<path d="M15.5 4.5l4 4L9 19H5v-4z"/><path d="M13.5 6.5l4 4"/>',
  };
  function icon(name) {
    var body = ICONS[name] || ICONS.bulb;
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + body + "</svg>";
  }

  /* ---- Header and footer ------------------------------------------------ */
  function label(key) { return (S[key] && S[key].menuLabel) || DEFAULT_LABELS[key] || key; }
  function pageHref(key) { return BUNDLE ? (key === "home" ? "#/" : "#/" + key) : FILES[key]; }
  // One page in the "More" menu: its icon, name and the short line under it (menuIcon, menuLabel, menuText).
  function moreLink(key, current) {
    if (!FILES[key]) return "";
    var pg = S[key] || {};
    return '<a href="' + esc(pageHref(key)) + '" class="more-link"' + (key === current ? ' aria-current="page"' : "") + ">" +
      (pg.menuIcon ? '<span class="more-link__icon">' + icon(pg.menuIcon) + "</span>" : "") +
      '<span class="more-link__text"><span class="more-link__label">' + fmt(noLinks(label(key))) + "</span>" +
      (pg.menuText ? '<span class="more-link__hint">' + fmt(noLinks(pg.menuText)) + "</span>" : "") + "</span></a>";
  }
  function navLink(key, current) {
    if (!FILES[key]) return "";
    var here = key === current || (current === "article" && key === "writing");
    return '<a href="' + esc(pageHref(key)) + '"' + (here ? ' aria-current="page"' : "") + ">" + fmt(label(key)) + "</a>";
  }
  function header(current) {
    var more = arr(S.moreMenu).filter(function (k) { return FILES[k]; });
    var inMore = more.indexOf(current) > -1 || (current === "article" && more.indexOf("writing") > -1);
    var moreHtml = more.length
      ? '<details class="more-menu"><summary' + (inMore ? ' class="is-current"' : "") + ">More" + icon("chevron") + "</summary>" +
        '<div class="more-menu__panel">' + more.map(function (k) { return moreLink(k, current); }).join("") + "</div></details>"
      : "";
    return '<a class="skip-link" href="#main">Skip to content</a>' +
      '<header class="site-header"><div class="container nav">' +
      '<a class="nav__brand" href="' + esc(pageHref("home")) + '">' + esc(S.name) + "</a>" +
      '<nav class="nav__links" aria-label="Primary">' + navLink("home", current) +
      arr(S.menu).map(function (k) { return navLink(k, current); }).join("") + moreHtml + "</nav>" +
      "</div></header>";
  }
  function footer() {
    var year = new Date().getFullYear();
    var left = "© " + year + " " + esc(S.name) + (S.location ? " · " + fmt(S.location) : "");
    // Opens the privacy popup again, so visitors can change their choice.
    var popup = popupConfig();
    var settings = consentWanted() && popup.settings ? '<button type="button" class="footer-settings" data-consent-open>' + fmt(popup.settings) + "</button>" : "";
    return '<footer class="footer"><div class="container footer-row"><span>' + left + "</span>" +
      '<div class="footer-links">' + arr(S.links).map(function (l) { return link(l.url, l.label); }).join("") + settings + "</div>" +
      "</div></footer>";
  }

  /* ---- Pages ------------------------------------------------------------ */
  var RENDER = {};

  RENDER.home = function (h) {
    var out = '<section class="hero"><div class="container hero-grid"><div>' + eyebrow(h.eyebrow) +
      "<h1>" + fmt(h.headline) + "</h1>" + (h.intro ? '<p class="hero-lead">' + fmt(h.intro) + "</p>" : "") +
      buttons(h.buttons) + "</div>" + (S.photo ? img(S.photo, "Portrait of " + plain(S.name), "portrait") : "") +
      "</div></section>";

    var creds = arr(h.credentials);
    if (creds.length) {
      out += '<section class="credentials" aria-label="Highlights"><div class="container credential-grid">' +
        creds.map(function (c) {
          return '<div class="credential"><strong>' + fmt(c.title) + "</strong><span>" + fmt(c.subtitle) + "</span></div>";
        }).join("") + "</div></section>";
    }

    var sel = h.selected || {};
    if (arr(sel.items).length) {
      out += '<section class="section" id="selected"><div class="container">' + sectionHead(sel.title, sel.text) +
        '<div class="project-grid project-grid--visual">' + arr(sel.items).map(function (it) {
          return '<article class="project-card project-card--visual">' +
            (it.image ? img(it.image, it.imageAlt || plain(it.title), "project-thumb") : "") +
            '<div class="project-card__body">' + (it.label ? '<span class="label">' + fmt(it.label) + "</span>" : "") +
            "<h3>" + fmt(it.title) + "</h3>" + (it.text ? "<p>" + fmt(it.text) + "</p>" : "") +
            linksRow(it.links) + "</div></article>";
        }).join("") + "</div>" + (sel.more ? link(sel.more.url, sel.more.label, "text-link") : "") + "</div></section>";
    }

    var b = h.banner;
    if (b && b.title) {
      out += '<section class="section"><div class="container"><div class="strip"><div><h2>' + fmt(b.title) + "</h2>" +
        (b.text ? "<p>" + fmt(b.text) + "</p>" : "") + "</div>" +
        (b.button ? link(b.button.url, b.button.label, "btn") : "") + "</div></div></section>";
    }

    var up = h.updates, news = arr(S.news && S.news.items);
    if (up && news.length) {
      out += '<section class="section section--soft"><div class="container">' + sectionHead(up.title, up.text) +
        '<div class="update-list">' + news.slice(0, up.count || 3).map(function (n, i) {
          var more = newsHasMore(n) ? ' <a class="update__more"' + hrefAttr("news.html#" + newsId(n, i)) + ">" + esc(up.readMore || "Read more") + " →</a>" : "";
          return '<article class="update"><span class="update__date">' + esc(n.date || "") + "</span><p>" + fmt(n.title || n.text) + more + "</p></article>";
        }).join("") + "</div>" + (up.more ? link(up.more.url, up.more.label, "text-link") : "") + "</div></section>";
    }
    return out;
  };

  RENDER.research = function (p) {
    var parts = [], named = {};
    if (p.vision) named.vision = ({ id: "about", html: '<div class="prose">' + (p.vision.title ? "<h2>" + fmt(p.vision.title) + "</h2>" : "") + paras(p.vision.text) + "</div>" });
    if (p.interests && arr(p.interests.items).length) {
      named.interests = ({ id: "skills", html: sectionHead(p.interests.title, p.interests.text) + '<div class="interest-grid">' +
        arr(p.interests.items).map(function (i) {
          return '<article class="info-card"><h3>' + fmt(i.title) + "</h3><p>" + fmt(i.text) + "</p></article>";
        }).join("") + "</div>" });
    }
    if (p.places && arr(p.places.items).length) {
      named.places = ({ id: "places", html: sectionHead(p.places.title, p.places.text) + '<div class="workplace-grid">' +
        arr(p.places.items).map(function (w) {
          var inner = img(w.image, plain(w.title), "workplace-card__img", w.focus) +
            '<span class="workplace-copy"><strong>' + fmt(w.title) + "</strong><span>" + fmt(w.subtitle) + "</span></span>";
          return w.url ? '<a class="workplace-card"' + hrefAttr(w.url) + ">" + inner + "</a>" : '<div class="workplace-card">' + inner + "</div>";
        }).join("") + "</div>" + (p.places.credit ? '<p class="credit">' + fmt(p.places.credit) + "</p>" : "") });
    }
    if (p.featured && arr(p.featured.items).length) {
      named.featured = ({ id: "featured", html: sectionHead(p.featured.title, p.featured.text) + '<div class="project-grid">' +
        arr(p.featured.items).map(function (it) {
          return '<article class="project-card"' + (it.id ? ' id="' + esc(it.id) + '"' : "") + ">" + (it.label ? '<span class="label">' + fmt(it.label) + "</span>" : "") +
            "<h3>" + fmt(it.title) + "</h3>" + (it.text ? "<p>" + fmt(it.text) + "</p>" : "") + linksRow(it.links) + "</article>";
        }).join("") + "</div>" });
    }
    if (p.grants && arr(p.grants.items).length) {
      named.grants = ({ id: "experience", html: sectionHead(p.grants.title, p.grants.text) + '<div class="info-card"><ul class="grant-list">' +
        arr(p.grants.items).map(function (g) {
          return '<li><span class="grant-title">' + fmt(g.title) + "</span>" +
            arr(g.lines).map(function (l) { return "<br>" + fmt(l); }).join("") +
            (g.link ? "<br>" + link(g.link.url, g.link.label) : "") + "</li>";
        }).join("") + "</ul></div>" });
    }
    // Sections appear in the order given by `order` in content.js (or this default).
    var order = arr(p.order).length ? arr(p.order) : ["vision", "interests", "places", "featured", "grants"];
    order.forEach(function (k) { if (named[k]) parts.push(named[k]); });
    return pageHero(p) + stack(parts, false);
  };

  // The Projects page uses the same layout as the Research page.
  RENDER.projects = function (p) { return RENDER.research(p); };

  RENDER.publications = function (p) {
    var parts = [];
    if (p.featured && arr(p.featured.items).length) {
      parts.push(sectionHead(p.featured.title, p.featured.text) + '<div class="pub-featured">' +
        arr(p.featured.items).map(function (f) {
          return '<article class="pub-feature"><span class="venue">' + fmt(f.venue) + "</span><strong>" + fmt(f.title) + "</strong><p>" + fmt(f.text) + "</p></article>";
        }).join("") + "</div>");
    }
    var L = p.list || {};
    var topics = arr(L.topics);
    if (topics.length) {
      var who = L.highlightName || S.name;
      var tools = '<div class="pub-tools"><input class="pub-search" type="search" placeholder="' + esc(L.searchPlaceholder || "Search") + '" aria-label="Search publications">' +
        '<div class="pub-filters" role="group" aria-label="Filter by topic"><button type="button" class="chip-btn is-active" data-topic="all" aria-pressed="true">All topics</button>' +
        topics.map(function (t, i) { return '<button type="button" class="chip-btn" data-topic="t' + i + '" aria-pressed="false">' + fmt(t.name) + "</button>"; }).join("") +
        "</div></div>";
      var grid = '<div class="topic-grid">' + topics.map(function (t, i) {
        return '<article class="topic-card" data-topic="t' + i + '"><h3 class="topic-title tone-' + (i % 5) + '">' + fmt(t.name) + '</h3><ul class="pub-list">' +
          arr(t.papers).map(function (x) {
            var authors = fmt(x.authors);
            if (who) authors = authors.split(esc(who)).join("<strong>" + esc(who) + "</strong>");
            var hay = plain([x.title, x.authors, x.venue, t.name].join(" ")).toLowerCase();
            return '<li class="pub-item" data-search="' + esc(hay) + '">' + (x.image ? img(x.image, "", "pub-thumb") : "") +
              '<div class="pub-body"><p class="pub-title">' + (x.url ? link(x.url, x.title) : fmt(x.title)) + "</p>" +
              (x.authors ? '<p class="pub-authors">' + authors + "</p>" : "") +
              (x.venue ? '<p class="pub-meta">' + fmt(x.venue) + "</p>" : "") + chips(x.links, true) + "</div></li>";
          }).join("") + "</ul></article>";
      }).join("") + "</div>";
      parts.push(sectionHead(L.title, L.text) + tools + '<p class="no-results" hidden>No publications match this search.</p>' + grid);
    }
    return pageHero(p) + stack(parts, true);
  };

  function personCard(x) {
    var avatar = x.photo ? img(x.photo, plain(x.name), "avatar") : '<span class="avatar avatar--initials" aria-hidden="true">' + esc(initials(x.name)) + "</span>";
    return '<article class="person">' + avatar + '<div class="person__body"><h3>' + fmt(x.name) + "</h3>" +
      (x.role ? '<p class="person__role">' + fmt(x.role) + "</p>" : "") +
      (x.status ? '<p class="person__status">' + fmt(x.status) + "</p>" : "") +
      (x.text ? '<p class="person__status">' + fmt(x.text) + "</p>" : "") +
      (x.area ? '<p class="person__area">' + fmt(x.area) + "</p>" : "") + chips(x.links) + "</div></article>";
  }
  RENDER.people = function (p) {
    var html = "";
    var bn = p.banner;
    if (bn && bn.title) {
      html += '<div class="strip strip--stack"><div><h2>' + fmt(bn.title) + "</h2>" + (bn.text ? "<p>" + fmt(bn.text) + "</p>" : "") + "</div>" +
        (bn.button ? link(bn.button.url, bn.button.label, "btn") : "") + "</div>";
    }
    var groups = arr(p.groups);
    var jumps = groups.map(function (g, i) { return { id: "group-" + (i + 1), label: g.title }; });
    if (p.alumni && arr(p.alumni.people).length) jumps.push({ id: "alumni", label: p.alumni.title });
    if (p.collaborators && arr(p.collaborators.people).length) jumps.push({ id: "collaborators", label: p.collaborators.title });
    if (jumps.length > 1) {
      html += '<nav class="jump-chips" aria-label="Jump to a group">' + jumps.map(function (j) {
        return '<a class="chip" href="#' + j.id + '">' + fmt(j.label) + "</a>";
      }).join("") + "</nav>";
    }
    if (groups.length && p.groupsLabel) html += '<p class="pill">' + fmt(p.groupsLabel) + "</p>";
    html += groups.map(function (g, i) {
      return '<h2 class="group-title" id="group-' + (i + 1) + '">' + fmt(g.title) + '</h2><div class="person-grid">' + arr(g.people).map(personCard).join("") + "</div>";
    }).join("");
    if (p.alumni && arr(p.alumni.people).length) {
      html += '<details class="alumni" id="alumni"><summary><span class="alumni__title">' + fmt(p.alumni.title) + '</span><span class="alumni__toggle"><span class="alumni__show">Show alumni</span><span class="alumni__hide">Hide alumni</span></span></summary>' +
        '<ul class="alumni-list">' + arr(p.alumni.people).map(function (a) {
          return "<li><strong>" + fmt(a.name) + "</strong>" + (a.role ? "<span>" + fmt(a.role) + "</span>" : "") + (a.now ? "<span>" + fmt(a.now) + "</span>" : "") + "</li>";
        }).join("") + "</ul></details>";
    }
    if (p.collaborators && arr(p.collaborators.people).length) {
      html += '<p class="pill" id="collaborators">' + fmt(p.collaborators.title) + '</p><div class="person-grid">' + arr(p.collaborators.people).map(personCard).join("") + "</div>";
    }
    return pageHero(p) + '<section class="content-section section--soft"><div class="container">' + html + "</div></section>";
  };

  RENDER.consulting = function (c) {
    var out = "";
    var pr = c.profile || {};
    out += '<section class="consult-hero"><div class="container"><div class="consult-hero__grid">' +
      '<div class="card consult-intro">' + (c.badge ? '<span class="kicker">' + fmt(c.badge) + "</span>" : "") +
      "<h1>" + fmt(c.title) + "</h1>" + (c.intro ? '<p class="hero-lead">' + fmt(c.intro) + "</p>" : "") +
      buttons(c.buttons, true) + (c.note ? '<p class="small-note">' + fmt(c.note) + "</p>" : "") + "</div>" +
      '<aside class="card profile-card">' + (S.photo ? img(S.photo, "Portrait of " + plain(S.name), "profile-card__photo") : "") +
      "<h2>" + esc(S.name) + "</h2>" + (arr(pr.lines).length ? "<p>" + arr(pr.lines).map(fmt).join("<br>") + "</p>" : "") +
      (pr.tag ? '<span class="availability">' + fmt(pr.tag) + "</span>" : "") + "</aside></div>";
    if (arr(c.highlights).length) {
      out += '<div class="trust-strip">' + arr(c.highlights).map(function (t) {
        return '<div class="trust-item"><strong>' + fmt(t.title) + "</strong><span>" + fmt(t.text) + "</span></div>";
      }).join("") + "</div>";
    }
    out += "</div></section>";

    function panel(block, inner, id) {
      if (!block) return "";
      return '<section class="consult-section"' + (id ? ' id="' + id + '"' : "") + '><div class="container"><div class="panel">' +
        sectionHead(block.title, block.text) + inner + "</div></div></section>";
    }
    var sv = c.services;
    if (sv && arr(sv.items).length) {
      out += panel(sv, '<div class="service-grid">' + arr(sv.items).map(function (s) {
        return '<article class="service-card"><span class="service-icon">' + icon(s.icon) + "</span><h3>" + fmt(s.title) + "</h3><p>" + fmt(s.text) + "</p></article>";
      }).join("") + "</div>");
    }
    var pf = c.portfolio;
    if (pf && arr(pf.items).length) {
      out += panel(pf, '<div class="card-grid">' + arr(pf.items).map(function (x) {
        return '<article class="mini-card">' + (x.tag ? '<span class="tag">' + fmt(x.tag) + "</span>" : "") + "<h3>" + fmt(x.title) + "</h3>" +
          (x.text ? "<p>" + fmt(x.text) + "</p>" : "") +
          (x.use ? '<p class="mini-card__use"><strong>' + fmt(pf.useLabel || "Potential use:") + "</strong> " + fmt(x.use) + "</p>" : "") +
          linksRow(x.links) + "</article>";
      }).join("") + "</div>", "portfolio");
    }
    var ex = c.experience;
    if (ex && arr(ex.items).length) {
      out += panel(ex, '<div class="card-grid">' + arr(ex.items).map(function (x) {
        return '<article class="mini-card">' + (x.place ? '<span class="place">' + fmt(x.place) + "</span>" : "") + "<h3>" + fmt(x.title) + "</h3>" + (x.text ? "<p>" + fmt(x.text) + "</p>" : "") + "</article>";
      }).join("") + "</div>");
    }
    var ps = c.process;
    if (ps && arr(ps.steps).length) {
      out += panel(ps, '<ol class="steps">' + arr(ps.steps).map(function (s, i) {
        return '<li class="step"><span class="step__num" aria-hidden="true">' + (i + 1) + "</span><h3>" + fmt(s.title) + "</h3><p>" + fmt(s.text) + "</p></li>";
      }).join("") + "</ol>");
    }
    var ct = c.contact;
    if (ct && ct.title) {
      out += '<section class="consult-section"><div class="container"><div class="contact-panel"><h2>' + fmt(ct.title) + "</h2>" +
        (ct.text ? "<p>" + fmt(ct.text) + "</p>" : "") + buttons(ct.buttons, true) + "</div></div></section>";
    }
    return out;
  };

  // A story opens to show more; a short item (no title or details) shows its photos beside it.
  function newsHasMore(n) { return !!(n && (n.details || arr(n.videos).length || (n.title && arr(n.photos).length))); }
  function newsId(n, i) { return n.id || "news-" + (i + 1); }
  function noLinks(text) { return String(text || "").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1"); }
  RENDER.news = function (p) {
    var items = arr(p.items).map(function (n, i) {
      var id = newsId(n, i);
      var date = '<span class="news-item__date">' + esc(n.date || "") + "</span>";
      var tag = n.tag ? '<span class="tag">' + fmt(n.tag) + "</span>" : "";
      if (!newsHasMore(n)) {
        var thumbs = arr(n.photos).length ? galleryHtml(n.photos, "news-item__thumbs") : "";
        return '<article class="news-item news-item--simple' + (thumbs ? " news-item--photo" : "") + '" id="' + esc(id) + '">' + date + '<div class="news-item__main">' + tag +
          '<p class="news-item__title">' + fmt(n.title || n.text) + "</p>" + (n.title && n.text ? '<p class="news-item__summary">' + fmt(n.text) + "</p>" : "") + "</div>" + thumbs + "</article>";
      }
      var photos = arr(n.photos), videos = arr(n.videos);
      var meta = (photos.length ? '<span class="news-item__photos">' + icon("camera") + photos.length + (photos.length === 1 ? " photo" : " photos") + "</span>" : "") +
        (videos.length ? '<span class="news-item__photos">' + icon("video") + videos.length + (videos.length === 1 ? " video" : " videos") + "</span>" : "") +
        '<span class="news-item__toggle"><span class="news-item__more">' + esc(p.readMore || "Read more") + '</span><span class="news-item__less">' + esc(p.showLess || "Show less") + "</span>" + icon("chevron") + "</span>";
      var gallery = galleryHtml(photos);
      var sources = arr(n.links).length ? '<p class="news-item__sources">' + esc(p.sourcesLabel || "Sources:") + " " + arr(n.links).map(function (l) { return link(l.url, l.label); }).join(" · ") + "</p>" : "";
      return '<details class="news-item" id="' + esc(id) + '"><summary>' + date + '<span class="news-item__main">' + tag +
        '<span class="news-item__title">' + fmt(noLinks(n.title || n.text)) + "</span>" +
        (n.title && n.text ? '<span class="news-item__summary">' + fmt(noLinks(n.text)) + "</span>" : "") +
        '<span class="news-item__meta">' + meta + "</span></span></summary>" +
        '<div class="news-item__body">' + blocks(n.details || "") +
        // videos: [{ src, poster, title, text }]; videoLayout: "portrait" for phone videos
        (videos.length ? '<div class="news-item__videos">' + mediaBlock({ items: videos, layout: n.videoLayout }) + "</div>" : "") +
        gallery + sources + "</div></details>";
    }).join("");
    return pageHero(p) + stack(['<div class="news-feed">' + items + "</div>"], true) + lightboxHtml();
  };
  // Photos that open full-screen (the page also needs lightboxHtml()).
  function galleryHtml(photos, extraClass) {
    photos = arr(photos);
    return photos.length ? '<div class="gallery' + (extraClass ? " " + extraClass : "") + '">' + photos.map(function (ph, k) {
      var cap = plain(ph.caption || "");
      return '<button type="button" class="gallery__item" data-photo="' + esc(asset(ph.src)) + '" data-caption="' + esc(cap) + '" aria-label="Open photo ' + (k + 1) + " of " + photos.length + (cap ? ": " + esc(cap) : "") + '">' +
        img(ph.src, ph.alt || cap, "gallery__img") + "</button>";
    }).join("") + "</div>" : "";
  }
  function openNewsItem(id) {
    if (!id) return;
    var el = document.getElementById(id);
    if (!el) return;
    if (el.tagName === "DETAILS") el.open = true;
    setTimeout(function () { el.scrollIntoView({ block: "start" }); }, 0);
  }

  /* ---- Photo viewer ------------------------------------------------------ */
  var viewer = { items: [], index: 0, opener: null, startX: null };
  function lightboxHtml() {
    return '<dialog class="lightbox" aria-label="Photo viewer">' +
      '<button type="button" class="lightbox__close" data-lightbox-close aria-label="Close">' + icon("x") + "</button>" +
      '<button type="button" class="lightbox__nav lightbox__nav--prev" data-lightbox-prev aria-label="Previous photo">' + icon("left") + "</button>" +
      '<figure class="lightbox__figure"><img class="lightbox__img" alt=""><figcaption class="lightbox__caption"></figcaption></figure>' +
      '<button type="button" class="lightbox__nav lightbox__nav--next" data-lightbox-next aria-label="Next photo">' + icon("right") + "</button>" +
      '<p class="lightbox__count" aria-live="polite"></p></dialog>';
  }
  function showPhoto(dlg) {
    var it = viewer.items[viewer.index];
    if (!it) return;
    var im = dlg.querySelector(".lightbox__img");
    im.src = it.src;
    im.alt = it.alt || it.caption;
    dlg.querySelector(".lightbox__caption").textContent = it.caption;
    var many = viewer.items.length > 1;
    dlg.querySelector(".lightbox__count").textContent = many ? viewer.index + 1 + " / " + viewer.items.length : "";
    dlg.querySelectorAll(".lightbox__nav").forEach(function (b) { b.hidden = !many; });
    if (many) [1, -1].forEach(function (d) {
      var next = viewer.items[(viewer.index + d + viewer.items.length) % viewer.items.length];
      new Image().src = next.src; // load the neighbours early
    });
  }
  function openPhoto(btn) {
    var buttons = Array.prototype.slice.call(btn.closest(".gallery").querySelectorAll(".gallery__item"));
    viewer.items = buttons.map(function (b) {
      var im = b.querySelector("img");
      return { src: b.getAttribute("data-photo"), caption: b.getAttribute("data-caption") || "", alt: im ? im.alt : "" };
    });
    viewer.index = Math.max(0, buttons.indexOf(btn));
    viewer.opener = btn;
    var dlg = document.querySelector("dialog.lightbox");
    if (!dlg) return;
    showPhoto(dlg);
    if (typeof dlg.showModal === "function") dlg.showModal(); else dlg.setAttribute("open", "");
  }
  function stepPhoto(dlg, d) {
    var n = viewer.items.length;
    if (n < 2) return;
    viewer.index = (viewer.index + d + n) % n;
    showPhoto(dlg);
  }
  function closePhoto(dlg) {
    if (typeof dlg.close === "function") dlg.close(); else dlg.removeAttribute("open");
    if (viewer.opener) viewer.opener.focus();
  }

  RENDER.service = function (p) {
    var cols = arr(p.columns);
    return pageHero(p) + '<section class="content-section"><div class="container service-columns' + (cols.length === 3 ? " service-columns--3" : "") + '">' +
      cols.map(function (c) {
        return '<section class="service-column"><h2>' + fmt(c.title) + '</h2><ul class="service-list">' +
          arr(c.items).map(function (i) { return "<li>" + fmt(i) + "</li>"; }).join("") + "</ul></section>";
      }).join("") + "</div></section>";
  };

  RENDER.talks = function (p) {
    var n = 0;
    var html = arr(p.years).map(function (y) {
      return '<div class="year-block"><h2 class="year-pill">' + esc(y.year) + '</h2><div class="talk-list">' +
        arr(y.talks).map(function (t) {
          return '<article class="talk"><span class="badge tone-' + (n++ % 5) + '" aria-hidden="true">' + esc(t.badge || hostInitials(t.host || t.title)) + "</span>" +
            '<div class="talk__main"><h3 class="talk__title">' + (t.url ? link(t.url, t.title) : fmt(t.title)) + "</h3>" +
            (t.host ? '<p class="talk__host">' + fmt(t.host) + "</p>" : "") + chips(t.links) + "</div>" +
            '<span class="talk__date">' + esc(t.date || "") + "</span></article>";
        }).join("") + "</div></div>";
    }).join("");
    return pageHero(p) + stack([html], true);
  };

  function courseId(c) { return c.id || slug(c.title); }
  function findCourse(id) {
    var list = arr(S.teaching && S.teaching.courses).filter(function (c) { return c.page; });
    return (id ? list.filter(function (c) { return courseId(c) === id; })[0] : list[0]) || null;
  }
  RENDER.teaching = function (p) {
    var html = arr(p.courses).map(function (c) {
      var target = c.page ? "course.html?course=" + encodeURIComponent(courseId(c)) : c.url;
      var courseLinks = c.page ? [{ label: c.pageLabel || "Course page", url: target }].concat(arr(c.links)) : arr(c.links);
      return '<article class="course"><h2 class="course__title">' + (target ? link(target, c.title) : fmt(c.title)) + "</h2>" +
        (c.meta ? '<p class="course__meta">' + fmt(c.meta) + "</p>" : "") + (c.text ? '<div class="course__text">' + paras(c.text) + "</div>" : "") +
        chips(courseLinks) +
        (arr(c.weeks).length ? '<ol class="weeks">' + arr(c.weeks).map(function (w) {
          return '<li class="week"><strong>' + fmt(w.week) + "</strong><span>" + fmt(w.topic) + "</span>" + chips(w.links) + "</li>";
        }).join("") + "</ol>" : "") + "</article>";
    }).join("");
    return pageHero(p) + stack([html], true);
  };

  function lines(s) { return String(s == null ? "" : s).split("\n").map(fmt).join("<br>"); }
  function materialCards(list) {
    return '<div class="materials">' + arr(list).map(function (m) {
      return '<article class="material">' + (m.label ? '<span class="mini-label">' + fmt(m.label) + "</span>" : "") +
        "<h3>" + fmt(m.title) + "</h3>" + (m.text ? "<p>" + lines(m.text) + "</p>" : "") +
        (m.meta ? '<p class="material__meta">' + fmt(m.meta) + "</p>" : "") +
        (m.button ? link(m.button.url, m.button.label, "material__btn") : "") + "</article>";
    }).join("") + "</div>";
  }
  function courseBlock(b, id, highlight) {
    if (!b || !arr(b.items).length) return "";
    return '<section class="course-block' + (highlight ? " course-block--highlight" : "") + '"' + (id ? ' id="' + id + '"' : "") + ">" +
      (b.label ? '<span class="mini-label">' + fmt(b.label) + "</span>" : "") + (b.title ? '<h2 class="course-heading">' + fmt(b.title) + "</h2>" : "") +
      (b.text ? '<p class="muted course-block__text">' + fmt(b.text) + "</p>" : "") + materialCards(b.items) +
      (b.note ? '<p class="course-block__note">' + fmt(b.note) + "</p>" : "") + "</section>";
  }
  RENDER.course = function (c) {
    var out = '<header class="course-hero">' + (c.eyebrow ? '<span class="mini-label">' + fmt(c.eyebrow) + "</span>" : "") +
      "<h1>" + fmt(c.title) + "</h1>" + (c.intro ? "<p>" + fmt(c.intro) + "</p>" : "") +
      (arr(c.pills).length ? '<div class="pills">' + arr(c.pills).map(function (x) { return "<span>" + fmt(x) + "</span>"; }).join("") + "</div>" : "") + "</header>";
    if (arr(c.contacts).length) {
      out += '<section class="course-cards" aria-label="Course contacts">' + arr(c.contacts).map(function (k) {
        return '<article class="course-card">' + (k.label ? '<span class="mini-label">' + fmt(k.label) + "</span>" : "") +
          "<h2>" + fmt(k.title) + "</h2>" + (k.text ? "<p>" + lines(k.text) + "</p>" : "") + "</article>";
      }).join("") + "</section>";
    }
    var tt = c.timetable, of = c.office;
    if ((tt && arr(tt.rows).length) || of) {
      out += '<section class="course-split">' +
        (of ? '<article class="course-card">' + (of.label ? '<span class="mini-label">' + fmt(of.label) + "</span>" : "") + '<h2 class="course-heading">' + fmt(of.title) + "</h2>" + (of.text ? "<p>" + lines(of.text) + "</p>" : "") + "</article>" : "<div></div>") +
        (tt && arr(tt.rows).length ? "<div>" + (tt.label ? '<span class="mini-label">' + fmt(tt.label) + "</span>" : "") +
          '<div class="table-wrap"><table><thead><tr>' + arr(tt.columns).map(function (h) { return "<th>" + fmt(h) + "</th>"; }).join("") + "</tr></thead><tbody>" +
          arr(tt.rows).map(function (r) { return "<tr>" + arr(r).map(function (cell) { return "<td>" + fmt(cell) + "</td>"; }).join("") + "</tr>"; }).join("") +
          "</tbody></table></div>" + (tt.note ? '<p class="table-note">' + fmt(tt.note) + "</p>" : "") + "</div>" : "") + "</section>";
    }
    out += courseBlock(c.materials, "materials", true) + courseBlock(c.resources, "resources", false);
    var sc = c.schedule;
    if (sc && arr(sc.weeks).length) {
      out += '<section class="course-schedule" id="schedule">' + (sc.label ? '<span class="mini-label">' + fmt(sc.label) + "</span>" : "") +
        (sc.title ? '<h2 class="course-heading">' + fmt(sc.title) + "</h2>" : "") + (sc.hint ? '<p class="schedule-hint">' + fmt(sc.hint) + "</p>" : "") +
        '<div class="schedule">' + arr(sc.weeks).map(function (w, i) {
          var num = w.number || String(i + 1).padStart(2, "0");
          var more = w.reading || w.lab || arr(w.links).length;
          var cls = "week-item" + (w.type ? " week-item--" + esc(w.type) : "") + (more ? " week-item--published" : "");
          var row = '<span class="week-item__num">' + esc(num) + '</span><span class="week-item__main"><strong>' + fmt(w.title) + "</strong>" +
            (w.text ? "<span>" + fmt(w.text) + "</span>" : "") + '</span><span class="week-item__status">' + fmt(w.status || "") + "</span>";
          if (!more) return '<div class="' + cls + '">' + row + "</div>";
          return '<details class="' + cls + '"><summary>' + row + '</summary><div class="week-item__panel">' +
            '<div class="week-item__notes">' + (w.reading ? "<p><strong>" + fmt(sc.readingLabel || "Reading:") + "</strong> " + fmt(w.reading) + "</p>" : "") +
            (w.lab ? "<p><strong>" + fmt(sc.labLabel || "Lab:") + "</strong> " + fmt(w.lab) + "</p>" : "") + "</div>" +
            (arr(w.links).length ? '<div class="resource-links">' + arr(w.links).map(function (l) { return link(l.url, l.label); }).join("") + "</div>" : "") +
            "</div></details>";
        }).join("") + "</div></section>";
    }
    return '<div class="course-page"><div class="container">' + out + "</div></div>";
  };

  /* ---- Internship page --------------------------------------------------- */
  // tone: "done" (green, the default), "progress" (amber) or "planned" (blue)
  function statusChip(text, tone) {
    var t = tone === "progress" || tone === "planned" ? tone : "done";
    return text ? '<span class="status status--' + t + '">' + fmt(text) + "</span>" : "";
  }
  // Boxes joined by arrows. A step that is a list of boxes shows them together.
  function flowHtml(items) {
    items = arr(items);
    return '<ol class="flow" style="--steps: ' + Math.max(1, items.length) + '">' + items.map(function (step) {
      var boxes = Array.isArray(step) ? step : [step];
      return '<li class="flow__step' + (boxes.length > 1 ? " flow__step--split" : "") + '">' + boxes.map(function (b) {
        return '<div class="flow__box"><strong>' + fmt(b.title) + "</strong>" + (b.text ? "<span>" + fmt(b.text) + "</span>" : "") + "</div>";
      }).join("") + "</li>";
    }).join("") + "</ol>";
  }
  function blockStart(b) {
    return '<div class="intern-block">' + (b.title ? '<h3 class="intern-block__title">' + fmt(b.title) + "</h3>" : "") +
      (b.text ? '<p class="intern-block__text">' + fmt(b.text) + "</p>" : "");
  }
  function internTimeline(t) {
    return '<nav class="intern-timeline" aria-label="' + esc(plain(t.title || "On this page")) + '">' +
      (t.title ? '<span class="intern-timeline__title">' + fmt(t.title) + "</span>" : "") + "<ol>" +
      arr(t.items).map(function (it) {
        var inner = '<span class="intern-timeline__date">' + fmt(noLinks(it.date)) + "</span><strong>" + fmt(noLinks(it.title)) + "</strong>" + statusChip(noLinks(it.status), it.tone);
        return "<li>" + (it.url ? "<a" + hrefAttr(it.url) + ' class="intern-timeline__item">' + inner + "</a>" : '<div class="intern-timeline__item">' + inner + "</div>") + "</li>";
      }).join("") + "</ol></nav>";
  }
  // Photos and videos with captions. layout: "portrait" shows phone-shaped ones three in a row.
  function mediaBlock(b) {
    return blockStart(b) + '<div class="video-grid' + (b.layout === "portrait" ? " video-grid--portrait" : "") + '">' + arr(b.items).map(function (v) {
      var media = v.image ? img(v.image, v.alt || plain(v.title), "video-card__media")
        : '<video class="video-card__media" controls muted loop playsinline preload="none"' +
          (v.poster ? ' poster="' + esc(asset(v.poster)) + '"' : "") + (v.alt ? ' aria-label="' + esc(plain(v.alt)) + '"' : "") + ">" +
          '<source src="' + esc(asset(v.src)) + '" type="video/mp4"></video>';
      return '<figure class="video-card">' + media + "<figcaption>" +
        (v.label ? '<span class="mini-label">' + fmt(v.label) + "</span>" : "") + (v.title ? "<strong>" + fmt(v.title) + "</strong>" : "") +
        (v.text ? "<p>" + fmt(v.text) + "</p>" : "") + "</figcaption></figure>";
    }).join("") + "</div></div>";
  }
  function internSection(s) {
    var out = '<header class="intern-head"><div class="intern-head__meta">' + (s.label ? '<span class="mini-label">' + fmt(s.label) + "</span>" : "") +
      statusChip(s.status, s.tone) + "</div><h2>" + fmt(s.title) + "</h2></header>";
    if (s.text) out += '<div class="intern-text">' + paras(s.text) + "</div>";
    if (s.steps && arr(s.steps.items).length) {
      out += blockStart(s.steps) + '<ol class="intern-steps">' + arr(s.steps.items).map(function (it, i) {
        return '<li class="intern-step"><span class="intern-step__n" aria-hidden="true">' + (i + 1) + "</span><strong>" + fmt(it.title) + "</strong>" +
          (it.text ? "<p>" + fmt(it.text) + "</p>" : "") + "</li>";
      }).join("") + "</ol></div>";
    }
    if (s.callout) {
      out += '<aside class="intern-callout">' + (s.callout.title ? "<h3>" + fmt(s.callout.title) + "</h3>" : "") + paras(s.callout.text) + "</aside>";
    }
    if (s.flow && arr(s.flow.items).length) {
      // A step that is a list of boxes shows them side by side (e.g. simulation and real robot).
      out += blockStart(s.flow) + flowHtml(s.flow.items) + "</div>";
    }
    if (s.points && arr(s.points.items).length) {
      out += blockStart(s.points) + '<ul class="intern-points">' + arr(s.points.items).map(function (x) { return "<li>" + fmt(x) + "</li>"; }).join("") + "</ul></div>";
    }
    if (s.figures && arr(s.figures.items).length) {
      // Charts at their own shape, two in a row (wide: true takes the whole row); a click opens them full size.
      out += blockStart(s.figures) + SECTION.screens({ items: s.figures.items, noun: "figure" }) + "</div>";
    }
    if (s.documents && arr(s.documents.items).length) {
      out += blockStart(s.documents) + '<div class="doc-grid">' + arr(s.documents.items).map(function (d) {
        return "<a" + hrefAttr(d.url) + ' class="doc-card">' + (d.image ? '<span class="doc-card__thumb">' + img(d.image, "", "doc-card__img") + "</span>" : "") +
          '<span class="doc-card__body">' + (d.label ? '<span class="mini-label">' + fmt(noLinks(d.label)) + "</span>" : "") +
          '<span class="doc-card__title">' + fmt(noLinks(d.title)) + "</span>" + (d.text ? '<span class="doc-card__text">' + fmt(noLinks(d.text)) + "</span>" : "") +
          '<span class="doc-card__action">' + esc(d.action || "Open PDF") + " →</span></span></a>";
      }).join("") + "</div></div>";
    }
    [s.videos, s.media].forEach(function (b) { if (b && arr(b.items).length) out += mediaBlock(b); });
    if (s.tools && arr(s.tools.items).length) {
      out += blockStart(s.tools) + '<div class="chips">' + arr(s.tools.items).map(function (t) { return '<span class="chip">' + fmt(t) + "</span>"; }).join("") + "</div></div>";
    }
    out += linksRow(s.links);
    if (s.note) out += '<p class="intern-note">' + fmt(s.note) + "</p>";
    return '<div class="intern-section">' + out + "</div>";
  }
  RENDER.internship = function (p) {
    var hero = '<section class="page-hero intern-hero"><div class="container">' + eyebrow(p.eyebrow) + "<h1>" + fmt(p.title) + "</h1>" +
      (p.intro ? "<p>" + fmt(p.intro) + "</p>" : "") +
      (arr(p.facts).length ? '<div class="pills">' + arr(p.facts).map(function (x) { return "<span>" + fmt(x) + "</span>"; }).join("") + "</div>" : "") +
      buttons(p.buttons) + (p.timeline && arr(p.timeline.items).length ? internTimeline(p.timeline) : "") + "</div></section>";
    var parts = arr(p.sections).map(function (s) { return { id: s.id || slug(s.title), html: internSection(s) }; });
    var figures = arr(p.sections).some(function (s) { return s.figures && arr(s.figures.items).length; });
    return hero + stack(parts, true) + (figures ? lightboxHtml() : "");
  };
  function scrollToSection(id) {
    var el = id && document.getElementById(id);
    if (el) setTimeout(function () { el.scrollIntoView({ block: "start" }); }, 0);
  }

  RENDER.join = function (p) {
    var cards = arr(p.cards).map(function (c) {
      return '<article class="info-card"><h2>' + fmt(c.title) + "</h2>" + paras(c.text) +
        (arr(c.list).length ? '<ul class="apply-list">' + arr(c.list).map(function (li) { return "<li>" + fmt(li) + "</li>"; }).join("") + "</ul>" : "") +
        (c.button ? link(c.button.url, c.button.label, "btn btn--primary") : "") + "</article>";
    }).join("");
    var parts = ['<div class="content-grid">' + cards + "</div>"];
    var bn = p.banner;
    if (bn && bn.title) {
      parts.push('<div class="cta"><h2>' + fmt(bn.title) + "</h2>" + (bn.text ? "<p>" + fmt(bn.text) + "</p>" : "") +
        (bn.button ? link(bn.button.url, bn.button.label, "btn") : "") + "</div>");
    }
    return pageHero(p) + stack(parts, false);
  };

  function postUrl(x) { return x.url ? x.url : "article.html?post=" + encodeURIComponent(x.id || slug(x.title)); }
  function postMeta(x) {
    return '<div class="post__meta">' + (x.date ? "<span>" + esc(x.date) + "</span>" : "") +
      arr(x.tags).map(function (t) { return '<span class="tag">' + fmt(t) + "</span>"; }).join("") + "</div>";
  }
  function shareLinks(url, title, long) {
    var abs;
    try { abs = new URL(BUNDLE ? bundleUrl(url) : url, location.href).href; } catch (e) { abs = location.href; }
    var u = encodeURIComponent(abs), t = encodeURIComponent(plain(title));
    var cls = long ? "share__btn share__btn--long" : "share__btn";
    return '<span class="share"><a class="' + cls + '" href="https://www.linkedin.com/sharing/share-offsite/?url=' + u + '" target="_blank" rel="noopener" aria-label="Share on LinkedIn">' + (long ? "Share on LinkedIn" : "in") + "</a>" +
      '<a class="' + cls + '" href="https://twitter.com/intent/tweet?url=' + u + "&amp;text=" + t + '" target="_blank" rel="noopener" aria-label="Share on X">' + (long ? "Share on X" : "X") + "</a></span>";
  }
  RENDER.writing = function (p) {
    var html = '<div class="post-list">' + arr(p.posts).map(function (x) {
      var url = postUrl(x);
      var media = x.image ? img(x.image, "", "post__img") : '<span class="post__tile">' + fmt(x.tile || initials(x.title)) + "</span>";
      return '<article class="post"><a class="post__media"' + hrefAttr(url) + ' tabindex="-1" aria-hidden="true">' + media + "</a>" +
        '<div class="post__body">' + postMeta(x) + '<h2 class="post__title"><a' + hrefAttr(url) + ">" + fmt(x.title) + "</a></h2>" +
        (x.summary ? "<p>" + fmt(x.summary) + "</p>" : "") +
        '<div class="post__foot"><a class="post__read"' + hrefAttr(url) + ">Read article</a>" +
        '<span class="post__info">' + esc([x.readTime, x.type].filter(Boolean).join(" · ")) + "</span>" + shareLinks(url, x.title) + "</div></div></article>";
    }).join("") + "</div>";
    return pageHero(p) + stack([html], true);
  };

  RENDER.article = function (p, id) {
    var posts = arr(S.writing && S.writing.posts);
    var x = id ? posts.filter(function (q) { return (q.id || slug(q.title)) === id; })[0] : posts[0];
    if (!x) return RENDER.missing();
    var cats = arr(x.tags).map(plain).join(" · ");
    var info = [x.date, x.readTime].filter(Boolean).join(" · ");
    return '<section class="article-wrap"><div class="container"><article class="card article">' +
      (cats ? '<p class="article__cats">' + esc(cats) + "</p>" : "") + "<h1>" + fmt(x.title) + "</h1>" +
      (info ? '<p class="article__info">' + esc(info) + "</p>" : "") +
      (x.image ? '<figure class="article__figure">' + img(x.image, x.imageAlt || "", "article__img") +
        (x.imageCaption ? "<figcaption>" + fmt(x.imageCaption) + "</figcaption>" : "") + "</figure>" : "") +
      '<div class="article__body">' + blocks(x.body) + "</div>" +
      (x.sources ? '<p class="article__sources">' + fmt(x.sources) + "</p>" : "") +
      '<div class="article__foot">' + shareLinks(postUrl(x), x.title, true) + "</div>" +
      link("writing.html", "← Back to Writing", "text-link") + "</article></div></section>";
  };

  RENDER.letter = function (p) {
    var steps = arr(p.steps).map(function (s, i) {
      return '<div class="flow-step" data-step="' + i + '"' + (i ? " hidden" : "") + "><strong>" + (i + 1) + ". " + fmt(s.question) + "</strong>" +
        (s.text ? "<p>" + fmt(s.text) + "</p>" : "") +
        '<div class="flow-actions"><button type="button" class="choice-btn choice-btn--yes" data-answer="yes">Yes</button>' +
        '<button type="button" class="choice-btn" data-answer="no">No</button></div></div>';
    }).join("");
    var no = p.no || {}, yes = p.yes || {}, cl = p.checklist || {};
    return '<section class="letter-wrap"><div class="container"><article class="card letter">' +
      (p.eyebrow ? '<p class="pill">' + fmt(p.eyebrow) + "</p>" : "") + "<h1>" + fmt(p.title) + "</h1>" +
      (p.intro ? '<div class="note-box">' + paras(p.intro) + "</div>" : "") +
      (p.question ? "<h2>" + fmt(p.question) + "</h2>" : "") + (p.instructions ? '<p class="muted">' + fmt(p.instructions) + "</p>" : "") +
      '<div class="flow">' + steps + "</div>" +
      '<div class="result result--no" hidden><strong>' + fmt(no.title) + "</strong><p>" + fmt(no.text) + "</p></div>" +
      '<div class="result result--yes" hidden><strong>' + fmt(yes.title) + "</strong><p>" + fmt(yes.text) + "</p></div>" +
      '<div class="materials" hidden>' + (cl.title ? "<h2>" + fmt(cl.title) + "</h2>" : "") +
      '<ul class="checklist">' + arr(cl.items).map(function (li) { return "<li>" + fmt(li) + "</li>"; }).join("") + "</ul>" +
      (p.contact ? "<p>" + fmt(p.contact) + "</p>" : "") + "</div>" +
      (p.reminder ? '<div class="note-box">' + fmt(p.reminder) + "</div>" : "") +
      link("index.html", "Back to home", "btn btn--primary btn--pill") + "</article></div></section>";
  };

  function clockText(tz) {
    try {
      return new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", hourCycle: "h23", timeZone: tz }).format(new Date());
    } catch (e) { return ""; }
  }
  RENDER.contact = function (p) {
    var time = "";
    if (p.timeZone && clockText(p.timeZone)) {
      time = '<p class="local-time"><span class="local-time__dot" aria-hidden="true"></span><span><strong data-clock="' + esc(p.timeZone) + '">' +
        esc(clockText(p.timeZone)) + "</strong> " + fmt(p.timeNote || "") + "</span></p>";
    }
    var cards = arr(p.items).map(function (c, i) {
      var id = "contact-" + (slug(c.label) || i);
      var copy = c.copy || c.value;
      var qrText = c.qrData || (c.url && c.qr !== false ? c.url : "");
      return '<article class="contact-card" id="' + esc(id) + '">' +
        '<div class="contact-card__top"><span class="contact-card__icon">' + icon(c.icon) + '</span><span class="contact-card__label">' + fmt(c.label) + "</span></div>" +
        '<p class="contact-card__value">' + esc(c.value) + "</p>" +
        (c.note ? '<p class="contact-card__note">' + fmt(c.note) + "</p>" : "") +
        '<div class="contact-card__actions">' +
        (c.url ? '<a class="cbtn cbtn--primary"' + hrefAttr(c.url) + ">" + fmt(c.action || "Open") + icon("external") + "</a>" : "") +
        '<button type="button" class="cbtn" data-copy="' + esc(copy) + '" aria-label="Copy ' + esc(plain(c.label)) + ": " + esc(copy) + '">' +
        '<span class="cbtn__idle">' + icon("copy") + 'Copy</span><span class="cbtn__done">' + icon("check") + "Copied</span></button>" +
        (qrText ? '<button type="button" class="cbtn cbtn--icon" data-qr="' + esc(qrText) + '" aria-expanded="false" aria-controls="' + esc(id) + '-qr" aria-label="Show QR code for ' + esc(plain(c.label)) + '" title="QR code">' + icon("qr") + "</button>" : "") +
        "</div>" +
        (qrText ? '<div class="contact-card__qr" id="' + esc(id) + '-qr" hidden><div class="qr-box"></div><p>' + fmt(c.qrHint || p.qrHint || "Scan with your phone's camera") + "</p></div>" : "") +
        "</article>";
    }).join("");
    var parts = ['<div class="contact-grid">' + cards + "</div>"];
    var rq = p.requests, kinds = rq ? ["meet", "coffee"].filter(function (k) { return rq[k]; }) : [];
    if (kinds.length) {
      parts.push({ id: "book", html: sectionHead(rq.title, rq.text) + '<div class="booking-options">' + kinds.map(function (k) { return bookingOption(k, rq[k]); }).join("") + "</div>" });
    }
    var sc = p.saveContact;
    if (sc && sc.title) {
      parts.push('<div class="strip contact-save"><div><h2>' + fmt(sc.title) + "</h2>" + (sc.text ? "<p>" + fmt(sc.text) + "</p>" : "") + "</div>" +
        '<button type="button" class="btn" data-vcard>' + icon("userplus") + fmt(sc.button || "Save contact") + "</button></div>");
    }
    return '<section class="page-hero"><div class="container">' + eyebrow(p.eyebrow) + "<h1>" + fmt(p.title) + "</h1>" + (p.intro ? "<p>" + fmt(p.intro) + "</p>" : "") + time + "</div></section>" +
      stack(parts, true) + kinds.map(function (k) { return bookingDialog(k, rq[k]); }).join("") +
      '<div class="toast" role="status" aria-live="polite"></div>';
  };

  /* ---- Meeting requests (Google Meet call, coffee) ---------------------- */
  function durationsOf(o) {
    var d = arr(o.durations).map(Number).filter(function (n) { return n > 0; });
    return d.length ? d : [15, 30, 45, 60];
  }
  function minTimesOf(o, kind) { return Math.max(1, Number(o.minTimes) || (kind === "meet" ? 2 : 1)); }
  function maxTimesOf(o, kind) { return Math.max(minTimesOf(o, kind), Number(o.maxTimes) || (kind === "meet" ? 5 : 3)); }
  function bookingOption(kind, o) {
    var d = durationsOf(o), range = (d.length > 1 ? d[0] + "–" + d[d.length - 1] : d[0]) + " min";
    return '<article class="booking-option booking-option--' + kind + '">' +
      '<span class="booking-option__icon">' + icon(kind === "meet" ? "video" : "coffee") + "</span>" +
      "<h3>" + fmt(o.title) + "</h3>" + (o.text ? "<p>" + fmt(o.text) + "</p>" : "") +
      '<ul class="booking-option__facts"><li>' + icon("clock") + esc(range) + "</li>" +
      (o.where ? "<li>" + icon(kind === "meet" ? "video" : "pin") + fmt(o.where) + "</li>" : "") + "</ul>" +
      '<button type="button" class="btn btn--primary" data-book="' + kind + '">' + fmt(o.button || "Send a request") + "</button></article>";
  }
  function bookingDialog(kind, o) {
    var id = "book-" + kind, isMeet = kind === "meet";
    function field(name, label, control, hint) {
      return '<div class="field" data-field="' + name + '"><label for="' + id + "-" + name + '">' + label + "</label>" + control +
        (hint ? '<p class="field__hint">' + hint + "</p>" : "") + '<p class="field__error" id="' + id + "-" + name + '-error"></p></div>';
    }
    var body =
      field("name", "Your name", '<input id="' + id + '-name" name="name" type="text" autocomplete="name" maxlength="80" required>') +
      (isMeet
        ? field("contact", "Your email", '<input id="' + id + '-contact" name="contact" type="email" autocomplete="email" maxlength="120" required>', "The meeting invitation goes here.")
        : field("contact", "Email or Telegram", '<input id="' + id + '-contact" name="contact" type="text" autocomplete="email" maxlength="120" placeholder="you@example.com or @username" required>', "So I can confirm the meeting with you.")) +
      field("topic", isMeet ? "What would you like to discuss?" : "Topic", '<textarea id="' + id + '-topic" name="topic" rows="3" maxlength="1000" required placeholder="' + esc(o.topicHint || "") + '"></textarea>') +
      (isMeet ? "" : field("place", "Place", '<input id="' + id + '-place" name="place" type="text" maxlength="160" required placeholder="' + esc(o.placeHint || "") + '">')) +
      '<fieldset class="field" data-field="duration"><legend>Duration</legend><div class="choice-row">' +
      durationsOf(o).map(function (d) {
        return '<label class="choice"><input type="radio" name="duration" value="' + d + '"><span>' + d + " min</span></label>";
      }).join("") + '</div><p class="field__error"></p></fieldset>' +
      '<fieldset class="field" data-field="times"><legend>' + (isMeet ? "Times that work for you" : "Date and time") + "</legend>" +
      '<p class="field__hint" data-tz-note></p><div class="slots" data-slots></div>' +
      '<button type="button" class="cbtn slots__add" data-add-slot>' + icon("plus") + (isMeet ? "Add another time" : "Add another option") + "</button>" +
      '<p class="field__error"></p></fieldset>' +
      '<div class="booking__hp" aria-hidden="true"><label>Leave this empty <input type="text" name="website" tabindex="-1" autocomplete="off"></label></div>';
    return '<dialog class="booking" id="' + id + '" data-kind="' + kind + '" aria-labelledby="' + id + '-title">' +
      '<div class="booking__head"><div><span class="booking__eyebrow">' + icon(isMeet ? "video" : "coffee") + (isMeet ? "Google Meet" : "In person") + "</span>" +
      '<h2 id="' + id + '-title">' + fmt(o.formTitle || o.title) + "</h2></div>" +
      '<button type="button" class="booking__close" data-close aria-label="Close">' + icon("x") + "</button></div>" +
      '<form class="booking__form" novalidate><div class="booking__body">' + body + "</div>" +
      '<div class="booking__foot"><button type="button" class="cbtn" data-close>Cancel</button>' +
      '<button type="submit" class="btn btn--primary booking__send">Send request</button></div></form>' +
      '<div class="booking__result" hidden></div></dialog>';
  }
  function slotRow() {
    return '<div class="slot"><div class="slot__inputs"><input type="date" aria-label="Date"><input type="time" step="900" aria-label="Time">' +
      '<button type="button" class="slot__remove" data-remove-slot aria-label="Remove this time">' + icon("x") + "</button></div>" +
      '<p class="slot__note"></p></div>';
  }

  // Time zones: visitors pick call times in their own zone; coffee is in your city.
  function visitorZone() {
    try { return Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC"; } catch (e) { return "UTC"; }
  }
  function hostZone() { return (S.contact && S.contact.timeZone) || "UTC"; }
  function cityOf(tz) { return String(tz).split("/").pop().replace(/_/g, " "); }
  function zoneOffset(date, tz) {
    try {
      var parts = {};
      new Intl.DateTimeFormat("en-US", { timeZone: tz, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit" })
        .formatToParts(date).forEach(function (x) { parts[x.type] = x.value; });
      var asUtc = Date.UTC(+parts.year, +parts.month - 1, +parts.day, +parts.hour % 24, +parts.minute, +parts.second);
      return Math.round((asUtc - date.getTime()) / 60000);
    } catch (e) { return 0; }
  }
  function offsetLabel(tz) {
    var off = zoneOffset(new Date(), tz), a = Math.abs(off), m = a % 60;
    return "UTC" + (off < 0 ? "−" : "+") + Math.floor(a / 60) + (m ? ":" + String(m).padStart(2, "0") : "");
  }
  function zonedToUtc(y, mo, d, h, mi, tz) {
    var guess = Date.UTC(y, mo - 1, d, h, mi), off = zoneOffset(new Date(guess), tz);
    var t = guess - off * 60000, off2 = zoneOffset(new Date(t), tz);
    if (off2 !== off) t = guess - off2 * 60000;
    return new Date(t);
  }
  function dayIn(date, tz) {
    var parts = {};
    try {
      new Intl.DateTimeFormat("en-US", { timeZone: tz, year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(date).forEach(function (x) { parts[x.type] = x.value; });
      return parts.year + "-" + parts.month + "-" + parts.day;
    } catch (e) { return ""; }
  }
  function whenIn(date, tz) {
    try {
      return new Intl.DateTimeFormat("en-GB", { weekday: "short", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23", timeZone: tz }).format(date);
    } catch (e) { return date.toISOString(); }
  }
  function slotDate(kind, dv, tv) {
    var d = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dv || ""), t = /^(\d{2}):(\d{2})/.exec(tv || "");
    if (!d || !t) return null;
    if (kind === "meet") return new Date(+d[1], +d[2] - 1, +d[3], +t[1], +t[2]);
    return zonedToUtc(+d[1], +d[2], +d[3], +t[1], +t[2], hostZone());
  }
  function requestsConfig() { return (S.contact && S.contact.requests) || {}; }
  function prepareBooking(dialog) {
    var kind = dialog.getAttribute("data-kind"), o = requestsConfig()[kind] || {};
    var box = dialog.querySelector("[data-slots]"), host = hostZone(), you = visitorZone();
    while (box.children.length < minTimesOf(o, kind)) box.insertAdjacentHTML("beforeend", slotRow());
    var note = dialog.querySelector("[data-tz-note]");
    if (kind !== "meet") note.textContent = "Times are in " + cityOf(host) + " time (" + offsetLabel(host) + "), where we'll meet.";
    else if (you === host) note.textContent = "Times are in " + cityOf(host) + " time (" + offsetLabel(host) + ").";
    else note.textContent = "Times are in your time zone: " + cityOf(you) + " (" + offsetLabel(you) + "). I'll see them in " + cityOf(host) + " time.";
    updateSlots(dialog);
  }
  function updateSlots(dialog) {
    var kind = dialog.getAttribute("data-kind"), o = requestsConfig()[kind] || {};
    var rows = dialog.querySelectorAll(".slot"), minDay = dayIn(new Date(), kind === "meet" ? visitorZone() : hostZone());
    rows.forEach(function (row) {
      row.querySelector("[data-remove-slot]").hidden = rows.length <= minTimesOf(o, kind);
      row.querySelector('input[type="date"]').min = minDay;
      updateSlotNote(dialog, row);
    });
    dialog.querySelector("[data-add-slot]").hidden = rows.length >= maxTimesOf(o, kind);
  }
  function updateSlotNote(dialog, row) {
    var kind = dialog.getAttribute("data-kind"), ins = row.querySelectorAll("input"), note = row.querySelector(".slot__note");
    var d = slotDate(kind, ins[0].value, ins[1].value), host = hostZone(), you = visitorZone();
    note.classList.remove("is-warning");
    if (!d) { note.textContent = ""; return; }
    if (d.getTime() <= Date.now()) { note.textContent = "This time has already passed."; note.classList.add("is-warning"); return; }
    note.textContent = kind === "meet" && you !== host
      ? whenIn(d, you) + " your time = " + whenIn(d, host) + " in " + cityOf(host)
      : whenIn(d, host) + " in " + cityOf(host);
  }
  function setFieldError(dialog, name, message) {
    var f = dialog.querySelector('[data-field="' + name + '"]');
    if (!f) return;
    f.classList.toggle("is-invalid", !!message);
    var e = f.querySelector(".field__error");
    if (e) e.textContent = message || "";
  }
  function readBooking(dialog) {
    var kind = dialog.getAttribute("data-kind"), o = requestsConfig()[kind] || {}, form = dialog.querySelector("form"), isMeet = kind === "meet";
    function val(n) { var el = form.elements[n]; return el && el.value !== undefined ? String(el.value).trim() : ""; }
    var data = { name: val("name"), contact: val("contact"), topic: val("topic"), place: isMeet ? "" : val("place"), duration: 0, times: [], website: val("website") };
    var errors = {};
    if (!data.name) errors.name = "Please enter your name.";
    if (isMeet && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.contact)) errors.contact = "Please enter a valid email address.";
    if (!isMeet && data.contact.length < 3) errors.contact = "Please add an email or a Telegram username.";
    if (data.topic.length < 10) errors.topic = "Please describe it in a sentence or two.";
    if (!isMeet && !data.place) errors.place = "Please suggest a place.";
    var dur = form.querySelector('input[name="duration"]:checked');
    if (dur) data.duration = Number(dur.value); else errors.duration = "Please choose how long it should take.";
    var incomplete = false, past = false, seen = {};
    dialog.querySelectorAll(".slot").forEach(function (row) {
      var ins = row.querySelectorAll("input");
      if (!ins[0].value && !ins[1].value) return;
      var d = slotDate(kind, ins[0].value, ins[1].value);
      if (!d) { incomplete = true; return; }
      if (d.getTime() <= Date.now()) { past = true; return; }
      if (!seen[d.getTime()]) { seen[d.getTime()] = 1; data.times.push(d); }
    });
    data.times.sort(function (a, b) { return a - b; });
    var need = minTimesOf(o, kind);
    if (incomplete) errors.times = "Each option needs both a date and a time.";
    else if (past) errors.times = "Please pick times that haven't passed yet.";
    else if (data.times.length < need) errors.times = need > 1 ? "Please suggest at least " + need + " different times." : "Please choose a date and time.";
    return { kind: kind, data: data, errors: errors };
  }
  function bookingPayload(kind, data, dialog) {
    var host = hostZone(), you = visitorZone(), isMeet = kind === "meet";
    var times = data.times.map(function (d) {
      return { utc: d.toISOString(), host_time: whenIn(d, host), requester_time: whenIn(d, isMeet ? you : host) };
    });
    var lines = [isMeet ? "New Google Meet request" : "New coffee request", "",
      "From: " + data.name + " (" + data.contact + ")", "Topic: " + data.topic];
    if (!isMeet) lines.push("Place: " + data.place);
    lines.push("Duration: " + data.duration + " min", (isMeet ? "Suggested times" : (times.length > 1 ? "Times" : "Time")) + " (" + cityOf(host) + "):");
    times.forEach(function (t) { lines.push("• " + t.host_time + (isMeet && you !== host ? "  (their time: " + t.requester_time + ")" : "")); });
    if (isMeet && you !== host) lines.push("Their time zone: " + you);
    lines.push("", "Sent from " + String(location.href).split("#")[0]);
    return {
      type: isMeet ? "google_meet" : "coffee",
      name: data.name, contact: data.contact, topic: data.topic, place: isMeet ? undefined : data.place,
      duration_minutes: data.duration, times: times,
      requester_time_zone: you, host_time_zone: host,
      page: String(location.href), submitted_at: new Date().toISOString(),
      seconds_on_form: Math.round((Date.now() - (dialog._openedAt || Date.now())) / 1000),
      website: data.website,
      text: lines.join("\n"),
      visit: visitSummary(), // only when they accepted the privacy popup
    };
  }
  function showBookingResult(dialog, state, payload) {
    var rq = requestsConfig(), form = dialog.querySelector("form"), box = dialog.querySelector(".booking__result");
    var subject = payload.type === "coffee" ? "Coffee request" : "Google Meet request";
    var mail = "mailto:" + (S.email || "") + "?subject=" + encodeURIComponent(subject + " from " + payload.name) + "&body=" + encodeURIComponent(payload.text);
    var heads = {
      sent: ["Request sent", String(rq.success || "Thanks, {name}! I'll get back to you at {contact}.").replace(/\{name\}/g, payload.name).replace(/\{contact\}/g, payload.contact)],
      preview: ["Preview only", "Nothing is sent from this preview. On your website, this message goes to your Telegram bot:"],
      offline: ["Send it by email", "Online requests aren't switched on yet. You can send the same request by email:"],
      failed: ["The request couldn't be sent", "Please try again in a moment, or send it by email instead:"],
    };
    var h = heads[state];
    var summary = '<ul class="booking__summary">' + payload.times.map(function (t) { return "<li>" + icon("clock") + esc(t.requester_time) + "</li>"; }).join("") +
      "<li>" + icon(payload.type === "coffee" ? "pin" : "video") + esc(payload.type === "coffee" ? payload.place : "Google Meet") + " · " + payload.duration_minutes + " min</li></ul>";
    box.innerHTML = '<div class="booking__result-icon booking__result-icon--' + state + '">' + icon(state === "sent" ? "check" : state === "failed" ? "x" : "mail") + "</div>" +
      '<h3 tabindex="-1">' + esc(h[0]) + "</h3><p>" + esc(h[1]) + "</p>" +
      (state === "sent" ? summary : '<pre class="booking__message">' + esc(payload.text) + "</pre>") +
      '<div class="booking__result-actions">' +
      (state === "offline" || state === "failed" ? '<a class="btn btn--primary" href="' + esc(mail) + '">' + icon("mail") + "Send by email</a>" : "") +
      (state === "failed" ? '<button type="button" class="cbtn" data-retry>Try again</button>' : "") +
      (state === "sent" ? '<button type="button" class="btn btn--primary" data-close>Done</button>' : '<button type="button" class="cbtn" data-retry>Back to the form</button>') +
      "</div>";
    dialog._state = state;
    form.hidden = true;
    box.hidden = false;
    box.querySelector("h3").focus();
  }
  function resetBooking(dialog) {
    var form = dialog.querySelector("form");
    form.reset();
    dialog.querySelector("[data-slots]").innerHTML = "";
    dialog.querySelectorAll("[data-field]").forEach(function (f) { setFieldError(dialog, f.getAttribute("data-field"), ""); });
  }
  function showBookingForm(dialog) {
    dialog.querySelector(".booking__result").hidden = true;
    dialog.querySelector("form").hidden = false;
    dialog._state = "";
  }
  function openBooking(kind) {
    var dialog = document.getElementById("book-" + kind);
    if (!dialog) return;
    if (!dialog._wired) {
      dialog._wired = true;
      dialog.addEventListener("close", function () {
        if (dialog._state === "sent") resetBooking(dialog);
        showBookingForm(dialog);
      });
    }
    prepareBooking(dialog);
    dialog._openedAt = Date.now();
    trackVisit("form", formName(kind));
    if (typeof dialog.showModal === "function") dialog.showModal(); else dialog.setAttribute("open", "");
    var first = dialog.querySelector('input[name="name"]');
    if (first) first.focus();
  }
  function formName(kind) { return kind === "meet" ? "Google Meet" : "coffee"; }
  function closeBooking(dialog) {
    if (typeof dialog.close === "function") dialog.close();
    else { dialog.removeAttribute("open"); if (dialog._state === "sent") resetBooking(dialog); showBookingForm(dialog); }
  }
  function submitBooking(dialog) {
    var r = readBooking(dialog);
    ["name", "contact", "topic", "place", "duration", "times"].forEach(function (n) { setFieldError(dialog, n, r.errors[n]); });
    var firstBad = ["name", "contact", "topic", "place", "duration", "times"].filter(function (n) { return r.errors[n]; })[0];
    if (firstBad) {
      var target = dialog.querySelector('[data-field="' + firstBad + '"]');
      var control = target && target.querySelector("input, textarea");
      if (control) control.focus();
      if (target && target.scrollIntoView) target.scrollIntoView({ block: "nearest" });
      return;
    }
    var payload = bookingPayload(r.kind, r.data, dialog), rq = requestsConfig();
    if (r.data.website) { showBookingResult(dialog, "sent", payload); return; } // a spam bot filled the hidden field
    if (BUNDLE) { showBookingResult(dialog, "preview", payload); return; }
    if (!rq.endpoint) { showBookingResult(dialog, "offline", payload); return; }
    var btn = dialog.querySelector(".booking__send");
    btn.disabled = true;
    btn.textContent = "Sending…";
    fetch(rq.endpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) })
      .then(function (res) {
        if (!res.ok) throw new Error("HTTP " + res.status);
        showBookingResult(dialog, "sent", payload);
        trackVisit("sent", formName(r.kind), true);
      })
      .catch(function () { showBookingResult(dialog, "failed", payload); })
      .then(function () { btn.disabled = false; btn.textContent = "Send request"; });
  }

  /* ---- Donate page ------------------------------------------------------- */
  function money(n, cur) {
    var s = String(Math.round(Number(n) || 0)).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
    return s + (cur ? " " + cur : "");
  }
  function copyButton(text, label, primary) {
    return '<button type="button" class="cbtn' + (primary ? " cbtn--primary" : "") + '" data-copy="' + esc(text) + '" aria-label="' + esc(label) + '">' +
      '<span class="cbtn__idle">' + icon("copy") + esc(label) + '</span><span class="cbtn__done">' + icon("check") + "Copied</span></button>";
  }
  // Pay with Click / Pay with Payme (donate.checkout in content.js): on once `endpoint` is set.
  function checkoutOf(p) { return p && p.checkout && p.checkout.endpoint ? p.checkout : null; }
  function payButtons(amount) {
    return '<div class="pay-buttons">' + [["click", "Click"], ["payme", "Payme"]].map(function (x) {
      return '<button type="button" class="cbtn cbtn--primary pay-btn" data-pay="' + x[0] + '" data-amount="' + amount + '">Pay with ' + x[1] + "</button>";
    }).join("") + "</div>";
  }
  function checkoutBox(ck) {
    var start = Number(ck.amount) || 50000;
    return '<article class="donate-box" id="pay"><span class="donate-box__icon">' + icon("card") + "</span><h2>" + fmt(ck.title || "Any amount") + "</h2>" +
      (ck.text ? "<p>" + fmt(ck.text) + "</p>" : "") +
      '<label class="pay-amount"><span>' + esc(ck.amountLabel || "Amount") + '</span><span class="pay-amount__field">' +
      '<input type="number" inputmode="numeric" min="1" step="1" value="' + start + '" data-pay-amount>' +
      "<b>" + esc(ck.currency || "so'm") + "</b></span></label>" + payButtons(start) +
      (ck.note ? '<p class="donate-box__note">' + fmt(ck.note) + "</p>" : "") + "</article>";
  }
  // donate.html?donation=<number>: Payme or Click sent the donor back here.
  function donationParam() {
    var id = "";
    try { id = new URLSearchParams(location.search).get("donation") || ""; } catch (e) { id = ""; }
    return /^[a-f0-9]{24}$/.test(id) ? id : "";
  }
  RENDER.donate = function (p) {
    var co = p.coffee, m = p.methods || {}, ck = checkoutOf(p);
    var digits = String(m.cardNumber || "").replace(/\D/g, "");
    var coffee = "";
    if (co) {
      var opts = arr(co.options).length ? arr(co.options).map(Number) : [1, 3, 5];
      var price = Number(co.price) || 0, cur = co.currency || "";
      coffee = '<article class="donate-box donate-box--coffee" data-price="' + price + '" data-currency="' + esc(cur) + '">' +
        '<span class="donate-box__icon">' + icon("coffee") + "</span><h2>" + fmt(co.title) + "</h2>" + (co.text ? "<p>" + fmt(co.text) + "</p>" : "") +
        '<fieldset class="coffee-pick"><legend class="visually-hidden">How many coffees?</legend>' +
        opts.map(function (n, i) {
          return '<label class="coffee-pick__option"><input type="radio" name="coffees" value="' + n + '"' + (i === 0 ? " checked" : "") + "><span><b>" + n + "</b>" + (n === 1 ? "coffee" : "coffees") + "</span></label>";
        }).join("") + "</fieldset>" +
        '<div class="coffee-total"><span>Total</span><strong data-coffee-total aria-live="polite">' + money(price * opts[0], cur) + "</strong></div>" +
        (ck ? payButtons(price * opts[0]) :
          '<div class="donate-box__actions">' + copyButton(String(price * opts[0]), "Copy amount").replace("data-copy=", "data-coffee-copy data-copy=") +
          '<a class="cbtn cbtn--primary" href="#card">' + fmt(co.sendLabel || "Send it to my card") + " ↓</a></div>") +
        '<p class="donate-box__note">' + money(price, cur) + " " + esc(co.perLabel || "per coffee") + "</p></article>";
    }
    var steps = arr(m.apps).map(function (a) {
      return "<li><strong>" + fmt(a.name) + "</strong><span>" + fmt(a.steps) + "</span></li>";
    }).join("");
    var methods = ck ? checkoutBox(ck) : '<article class="donate-box" id="card"><span class="donate-box__icon">' + icon("card") + "</span><h2>" + fmt(m.title) + "</h2>" +
      (m.text ? "<p>" + fmt(m.text) + "</p>" : "") +
      '<div class="pay-card' + (digits ? "" : " pay-card--empty") + '"><div class="pay-card__top"><span class="pay-card__chip" aria-hidden="true"></span>' +
      '<span class="pay-card__type">' + esc(m.cardType || "") + "</span></div>" +
      '<p class="pay-card__number">' + (digits ? esc(digits.replace(/(\d{4})(?=\d)/g, "$1 ")) : "•••• •••• •••• ••••") + "</p>" +
      '<p class="pay-card__name">' + esc(m.cardName || plain(S.name)) + "</p></div>" +
      '<div class="donate-box__actions">' + (digits ? copyButton(digits, "Copy card number", true) : '<p class="pay-soon">' + fmt(m.soon || "Card details are coming soon.") + "</p>") + "</div>" +
      (steps ? '<ul class="pay-steps">' + steps + "</ul>" : "") + "</article>";
    var back = ck && donationParam();
    var status = back ? '<p class="donate-status" data-donation="' + back + '" role="status" aria-live="polite">' + fmt(donateText(ck, "checking")) + "</p>" : "";
    var html = status + '<div class="donate-grid">' + coffee + methods + "</div>" + (p.thanks ? '<p class="donate-thanks">' + fmt(p.thanks) + "</p>" : "");
    return pageHero(p) + stack([html], true) + '<div class="toast" role="status" aria-live="polite"></div>';
  };

  var DONATE_TEXTS = {
    checking: "Checking your payment…",
    paid: "**Thank you!** Your donation of {amount} arrived.",
    cancelled: "The payment didn't go through, so nothing was taken. You can try again below.",
    refunded: "This donation was refunded.",
    waiting: "Your payment is still being confirmed. If you paid, it will arrive in a minute or two. Thank you!",
    error: "I couldn't check your payment just now. If you paid, it's on its way. Thank you!",
  };
  function donateText(ck, key) { return (ck.messages && ck.messages[key]) || DONATE_TEXTS[key]; }
  function startCheckout(btn) {
    var ck = checkoutOf(S.donate), method = btn.getAttribute("data-pay"), name = method === "payme" ? "Payme" : "Click";
    var box = btn.closest(".donate-box"), input = box && box.querySelector("[data-pay-amount]");
    var amount = Number(input ? input.value : btn.getAttribute("data-amount")), cur = ck.currency || "so'm";
    var buttons = box.querySelectorAll("[data-pay]");
    function again(msg) {
      toast(msg);
      payButtonsOn(buttons);
      if (input) input.focus();
    }
    if (!(Number.isInteger(amount) && amount > 0)) { again("Type a whole amount in " + cur + "."); return; }
    if (BUNDLE) { toast("On the live site, this opens " + name + "'s payment page."); return; }
    trackVisit("link", name + " checkout", true);
    buttons.forEach(function (b) { b.disabled = true; });
    btn.textContent = "Opening " + name + "…";
    // The bot knows the smallest and largest donation, and says so when an amount is outside them.
    fetch(ck.endpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ method: method, amount: amount, lang: document.documentElement.lang }) })
      .then(function (res) { return res.json().catch(function () { return {}; }).then(function (d) { return { ok: res.ok, d: d || {} }; }); })
      .then(function (r) {
        if (r.ok && r.d.url) { location.href = r.d.url; return; }
        if (r.d.error === "amount" && r.d.min && r.d.max) { again("Choose a whole amount from " + money(r.d.min, cur) + " to " + money(r.d.max, cur) + "."); return; }
        throw new Error("not opened");
      })
      .catch(function () { again("I couldn't open " + name + " just now. Please try again in a minute."); });
  }
  function payButtonsOn(buttons) {
    buttons.forEach(function (b) {
      b.disabled = false;
      b.textContent = "Pay with " + (b.getAttribute("data-pay") === "payme" ? "Payme" : "Click");
    });
  }
  // Payme and Click tell the bot a moment after they send the donor back, so ask a few times.
  function checkDonation() {
    var el = document.querySelector("[data-donation]"), ck = checkoutOf(S.donate);
    if (!el || !ck || BUNDLE || !window.fetch) return;
    var id = el.getAttribute("data-donation"), tries = 0;
    function say(key, amount) {
      el.className = "donate-status donate-status--" + key;
      el.innerHTML = fmt(donateText(ck, key).replace("{amount}", money(amount, ck.currency || "so'm")));
    }
    (function ask() {
      fetch(ck.endpoint + "?id=" + id)
        .then(function (res) { return res.ok ? res.json() : Promise.reject(new Error("HTTP " + res.status)); })
        .then(function (d) {
          if (d.state === "paid" || d.state === "cancelled" || d.state === "refunded") return say(d.state, d.amount);
          if (++tries < 8) setTimeout(ask, 2500);
          else say("waiting");
        })
        .catch(function () { say("error"); });
    })();
  }

  /* ---- Pages built from sections (the "More" menu and project pages) ---- */
  // Hobbies, Countries, Recommendations, Studies, Thoughts, AI experiments, the E-Tender AI,
  // IZB CRM, RestaurantMS and Tasbih pages, and any page you add yourself: each is a list of `sections` in content.js,
  // and each section has a `type`.
  var SECTION = {};
  function sectionPage(p) {
    var gallery = false;
    var parts = arr(p.sections).map(function (s) {
      if (!s) return "";
      if (s.type === "gallery" || s.type === "screens") gallery = true;
      var draw = SECTION[s.type] || SECTION.text;
      return { id: s.id || (s.title ? slug(s.title) : ""), html: sectionHead(s.title, s.text) + draw(s) };
    });
    var hero = '<section class="page-hero"><div class="container">' + eyebrow(p.eyebrow) + "<h1>" + fmt(p.title) + "</h1>" +
      (p.intro ? "<p>" + fmt(p.intro) + "</p>" : "") +
      (arr(p.facts).length ? '<div class="pills">' + arr(p.facts).map(function (x) { return "<span>" + fmt(x) + "</span>"; }).join("") + "</div>" : "") +
      buttons(p.buttons) +
      "</div></section>";
    return hero + stack(parts, true) + (gallery ? lightboxHtml() : "");
  }
  function emptyNote(text) {
    return '<p class="empty-note">' + icon("clock") + "<span>" + fmt(text || "Nothing here yet.") + "</span></p>";
  }
  function tagList(tags) {
    tags = arr(tags);
    return tags.length ? '<div class="chips">' + tags.map(function (t) { return '<span class="chip chip--static">' + fmt(t) + "</span>"; }).join("") + "</div>" : "";
  }
  function videoHtml(src, poster, alt, cls) {
    return '<video class="' + cls + '" controls muted loop playsinline preload="none"' + (poster ? ' poster="' + esc(asset(poster)) + '"' : "") +
      (alt ? ' aria-label="' + esc(plain(alt)) + '"' : "") + '><source src="' + esc(asset(src)) + '" type="video/mp4"></video>';
  }

  // cards: boxes with an icon, photo or video, a title, text, facts, notes, tags and links
  SECTION.cards = function (s) {
    var items = arr(s.items);
    if (!items.length) return emptyNote(s.empty);
    var cols = Number(s.columns) === 2 ? " tile-grid--2" : "";
    return '<div class="tile-grid' + cols + '">' + items.map(function (c) {
      var media = c.video ? videoHtml(c.video, c.poster, c.alt || c.title, "tile__media")
        : c.image ? img(c.image, c.alt || plain(c.title), "tile__media" + (/\.svg$/i.test(c.image) || c.fit === "full" ? " tile__media--full" : "")) : "";
      var meta = c.label || c.date || c.status ? '<div class="tile__meta">' + (c.label ? '<span class="mini-label">' + fmt(c.label) + "</span>" : "") +
        (c.date ? "<span>" + fmt(c.date) + "</span>" : "") + statusChip(c.status, c.tone) + "</div>" : "";
      var facts = arr(c.facts).length ? '<dl class="tile__facts">' + arr(c.facts).map(function (f) {
        return "<div><dt>" + fmt(f.label) + "</dt><dd>" + fmt(f.value) + "</dd></div>";
      }).join("") + "</dl>" : "";
      var notes = arr(c.notes).length ? '<div class="tile__notes">' + arr(c.notes).map(function (n) {
        return '<div class="tile__note">' + (n.label ? "<h4>" + fmt(n.label) + "</h4>" : "") + paras(n.text) + "</div>";
      }).join("") + "</div>" : "";
      return '<article class="tile' + (c.icon && !media ? " tile--icon" : "") + '"' + (c.id ? ' id="' + esc(c.id) + '"' : "") + ">" + media + '<div class="tile__body">' +
        (c.icon && !media ? '<span class="tile__icon">' + icon(c.icon) + "</span>" : "") + meta +
        "<h3>" + fmt(c.title) + "</h3>" + (c.text ? '<div class="tile__text">' + paras(c.text) + "</div>" : "") + facts + notes + tagList(c.tags) +
        (arr(c.links).length ? '<div class="tile__links">' + arr(c.links).map(function (l) { return link(l.url, l.label); }).join("") + "</div>" : "") +
        "</div></article>";
    }).join("") + "</div>";
  };

  // countries: flags, cities and when; `code` is the two-letter country code (UZ, CN, DE...)
  var flagEmoji = null;
  function countryName(code) {
    try { return new Intl.DisplayNames(["en"], { type: "region" }).of(code) || code; } catch (e) { return code; }
  }
  function flagHtml(code) {
    if (flagEmoji === null) {
      // Windows shows flags as two letters, so it gets the letters in a neat badge instead
      try {
        var ctx = document.createElement("canvas").getContext("2d");
        ctx.font = "32px sans-serif";
        var pair = ctx.measureText("\uD83C\uDDFA\uD83C\uDDFF").width, one = ctx.measureText("\uD83C\uDDFA").width;
        flagEmoji = pair > 0 && pair < one * 1.5;
      } catch (e) { flagEmoji = false; }
    }
    if (!flagEmoji || !/^[A-Z]{2}$/.test(code)) return '<span class="flag-code">' + esc(code) + "</span>";
    return '<span class="flag-emoji">' + String.fromCodePoint(0x1F1E6 + code.charCodeAt(0) - 65, 0x1F1E6 + code.charCodeAt(1) - 65) + "</span>";
  }
  SECTION.countries = function (s) {
    var items = arr(s.items);
    if (!items.length) return emptyNote(s.empty);
    var cities = 0;
    items.forEach(function (c) { cities += arr(c.cities).length; });
    var stats = s.stats === false ? "" : '<div class="country-stats"><p><strong>' + items.length + "</strong><span>" + (items.length === 1 ? "country" : "countries") + "</span></p>" +
      (cities ? "<p><strong>" + cities + "</strong><span>" + (cities === 1 ? "city" : "cities") + "</span></p>" : "") + "</div>";
    return stats + '<div class="country-grid">' + items.map(function (c) {
      var code = String(c.code || "").toUpperCase();
      return '<article class="country"><div class="country__top">' + flagHtml(code) +
        '<div class="country__head"><h3>' + fmt(c.name || countryName(code)) + "</h3>" + (c.when ? '<p class="country__when">' + fmt(c.when) + "</p>" : "") + "</div>" +
        (c.home ? '<span class="tag">' + fmt(typeof c.home === "string" ? c.home : "Home") + "</span>" : "") + "</div>" +
        (arr(c.cities).length ? '<p class="country__cities">' + icon("pin") + "<span>" + arr(c.cities).map(fmt).join(", ") + "</span></p>" : "") +
        (c.text ? '<div class="country__text">' + paras(c.text) + "</div>" : "") +
        (arr(c.links).length ? '<div class="tile__links">' + arr(c.links).map(function (l) { return link(l.url, l.label); }).join("") + "</div>" : "") +
        "</article>";
    }).join("") + "</div>";
  };

  // letters: recommendation letters, each with a PDF (url) and a picture of its first page (image)
  SECTION.letters = function (s) {
    var items = arr(s.items);
    if (!items.length) return emptyNote(s.empty);
    return '<div class="letter-grid">' + items.map(function (l) {
      var title = "Letter from " + plain(l.name);
      var thumb = l.image ? img(l.image, "First page of the letter from " + plain(l.name), "letter-card__img") : icon("award");
      var thumbHtml = l.url ? "<a" + hrefAttr(l.url) + ' class="letter-card__thumb" data-title="' + esc(title) + '" aria-label="' + esc(title) + ' (PDF)">' + thumb + "</a>"
        : '<span class="letter-card__thumb">' + thumb + "</span>";
      return '<article class="letter-card">' + thumbHtml + '<div class="letter-card__body">' +
        "<h3>" + fmt(l.name) + "</h3>" + (l.role ? '<p class="letter-card__role">' + fmt(l.role) + "</p>" : "") +
        (l.relation ? '<p class="letter-card__relation">' + fmt(l.relation) + "</p>" : "") +
        (l.quote ? "<blockquote>" + fmt(l.quote) + "</blockquote>" : "") +
        '<div class="letter-card__foot">' + (l.date ? "<span>" + fmt(l.date) + "</span>" : "<span></span>") +
        (l.url ? "<a" + hrefAttr(l.url) + ' class="letter-card__link" data-title="' + esc(title) + '">' + fmt(l.action || s.action || "Read the letter") + " →</a>" : "") +
        "</div></div></article>";
    }).join("") + "</div>";
  };

  // learning: subjects (in groups, such as semesters) with what you learnt from each
  SECTION.learning = function (s) {
    var groups = arr(s.groups).length ? arr(s.groups) : [{ items: s.items }];
    var heading = s.learntLabel || "What I learnt";
    return groups.map(function (g) {
      var items = arr(g.items);
      return '<div class="learn-group">' +
        (g.title ? '<div class="learn-group__head"><h3>' + fmt(g.title) + "</h3>" + statusChip(g.status, g.tone) + (g.text ? "<p>" + fmt(g.text) + "</p>" : "") + "</div>" : "") +
        (items.length ? '<div class="learn-grid">' + items.map(function (c) {
          var where = [c.where, c.when].filter(Boolean).map(fmt).join(" · ");
          var learnt = arr(c.learnt);
          return '<article class="learn-card">' + (where || c.status ? '<div class="learn-card__meta"><span>' + where + "</span>" + statusChip(c.status, c.tone) + "</div>" : "") +
            "<h4>" + fmt(c.title) + "</h4>" + (c.text ? '<p class="learn-card__text">' + fmt(c.text) + "</p>" : "") +
            (learnt.length ? '<p class="learn-card__label">' + esc(heading) + "</p><ul>" + learnt.map(function (x) { return "<li>" + fmt(x) + "</li>"; }).join("") + "</ul>" : "") +
            (arr(c.links).length ? '<div class="tile__links">' + arr(c.links).map(function (l) { return link(l.url, l.label); }).join("") + "</div>" : "") +
            "</article>";
        }).join("") + "</div>" : emptyNote(g.empty || s.empty)) + "</div>";
    }).join("");
  };

  // notes: short posts, newest first; a longer one adds `more`, shown after "Read more"
  SECTION.notes = function (s) {
    var items = arr(s.items);
    if (!items.length) return emptyNote(s.empty);
    return '<div class="notes">' + items.map(function (n, i) {
      var id = n.id || (n.title ? slug(n.title) : "note-" + (items.length - i));
      return '<article class="note" id="' + esc(id) + '">' +
        '<div class="note__meta">' + (n.date ? "<span>" + fmt(n.date) + "</span>" : "") + arr(n.tags).map(function (t) { return '<span class="tag">' + fmt(t) + "</span>"; }).join("") + "</div>" +
        (n.title ? '<h3 class="note__title">' + fmt(n.title) + "</h3>" : "") + '<div class="note__body">' + blocks(n.text) + "</div>" +
        (n.more ? '<details class="note__more"><summary><span class="note__open">' + esc(s.readMore || "Read more") + '</span><span class="note__close">' + esc(s.showLess || "Show less") + "</span>" + icon("chevron") + "</summary>" +
          '<div class="note__body">' + blocks(n.more) + "</div></details>" : "") +
        "</article>";
    }).join("") + "</div>";
  };

  // gallery: photos that open full-screen; text: paragraphs (## headings and - lists work too)
  SECTION.gallery = function (s) { return arr(s.items).length ? galleryHtml(s.items) : emptyNote(s.empty); };
  SECTION.text = function (s) { return s.body ? '<div class="prose section-prose">' + blocks(s.body) + "</div>" : ""; };

  // screens: screenshots with their captions under them, two in a row; `wide: true` takes the
  // whole row. `phones` are phone screenshots, shown smaller in a row of their own.
  SECTION.screens = function (s) {
    var items = arr(s.items), phones = arr(s.phones), total = items.length + phones.length, n = 0;
    if (!total) return emptyNote(s.empty);
    function shot(it, cls) {
      var cap = plain(it.caption || "");
      n++;
      return '<figure class="screen' + cls + '"><button type="button" class="gallery__item screen__shot" data-photo="' + esc(asset(it.src)) + '" data-caption="' + esc(cap) + '" aria-label="Open ' + (s.noun || "screen") + " " + n + " of " + total + (cap ? ": " + esc(cap) : "") + '">' +
        img(it.src, it.alt || cap, "gallery__img") + "</button>" + (it.caption ? "<figcaption>" + fmt(it.caption) + "</figcaption>" : "") + "</figure>";
    }
    return '<div class="gallery screens">' + items.map(function (it) { return shot(it, it.wide ? " screen--wide" : ""); }).join("") +
      (phones.length ? '<div class="screens__phones">' + phones.map(function (it) { return shot(it, " screen--phone"); }).join("") + "</div>" : "") + "</div>";
  };

  // flow: boxes joined by arrows, e.g. how data moves through a system (up to four steps fit a row)
  SECTION.flow = function (s) { return arr(s.items).length ? flowHtml(s.items) : emptyNote(s.empty); };

  // steps: numbered boxes, e.g. what comes next; each can have a status and a tone
  SECTION.steps = function (s) {
    var items = arr(s.items);
    if (!items.length) return emptyNote(s.empty);
    var cols = Number(s.columns) === 2 || Number(s.columns) === 4 ? " intern-steps--" + Number(s.columns) : "";
    return '<ol class="intern-steps' + cols + '">' + items.map(function (it, i) {
      return '<li class="intern-step"><div class="intern-step__top"><span class="intern-step__n" aria-hidden="true">' + (i + 1) + "</span>" + statusChip(it.status, it.tone) + "</div>" +
        "<strong>" + fmt(it.title) + "</strong>" + (it.text ? "<p>" + fmt(it.text) + "</p>" : "") + "</li>";
    }).join("") + "</ol>";
  };

  // chips: a row of short labels, e.g. the tools a project is built with
  SECTION.chips = function (s) { return arr(s.items).length ? tagList(s.items) : emptyNote(s.empty); };

  // demo: a live web app shown inside the page. Until the visitor presses the button it's only a
  // picture, so nothing loads before they ask; on a phone the button opens the app in a new tab.
  SECTION.demo = function (s) {
    if (!s.url) return emptyNote(s.empty);
    return '<div class="demo" data-demo="' + esc(s.url) + '" data-demo-name="' + esc(plain(s.name || "the live demo")) + '">' +
      '<div class="demo__stage">' + (s.poster ? img(s.poster, s.alt || "", "demo__poster") : "") +
      '<button type="button" class="btn btn--primary demo__start" data-demo-start>' + fmt(s.button || "Start the demo") + "</button></div>" +
      '<p class="demo__links">' + link(s.url, s.open || "Open it in a new tab ↗") + (s.note ? "<span>" + fmt(s.note) + "</span>" : "") + "</p></div>";
  };
  function startDemo(box) {
    var url = box.getAttribute("data-demo"), name = box.getAttribute("data-demo-name");
    trackVisit("link", name);
    if (window.matchMedia("(max-width: 760px)").matches) { window.open(url, "_blank", "noopener"); return; }
    var stage = box.querySelector(".demo__stage");
    stage.innerHTML = '<iframe class="demo__frame" src="' + esc(url) + '" title="' + esc(name) + '" referrerpolicy="strict-origin-when-cross-origin"></iframe>';
    box.classList.add("is-live");
  }

  RENDER.missing = function () {
    return '<section class="page-hero"><div class="container"><span class="eyebrow">404</span><h1>Page not found</h1>' +
      "<p>This page doesn't exist or has moved.</p>" + buttons([{ label: "Back to home", url: "index.html", primary: true }]) + "</div></section>";
  };

  /* ---- Interactions ----------------------------------------------------- */
  function filterPublications() {
    var box = document.querySelector(".pub-search");
    if (!box) return;
    var q = box.value.trim().toLowerCase();
    var active = document.querySelector(".chip-btn.is-active");
    var topic = active ? active.getAttribute("data-topic") : "all";
    var shown = 0;
    document.querySelectorAll(".topic-card").forEach(function (card) {
      var inTopic = topic === "all" || card.getAttribute("data-topic") === topic;
      var visible = 0;
      card.querySelectorAll(".pub-item").forEach(function (li) {
        var ok = inTopic && (!q || li.getAttribute("data-search").indexOf(q) > -1);
        li.hidden = !ok;
        if (ok) visible++;
      });
      card.hidden = visible === 0;
      shown += visible;
    });
    var none = document.querySelector(".no-results");
    if (none) none.hidden = shown > 0;
  }

  var toastTimer = null;
  function toast(msg) {
    var el = document.querySelector(".toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("is-shown");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove("is-shown"); }, 2200);
  }
  function shortText(s) { return String(s).replace(/^https?:\/\/(www\.)?/i, "").replace(/^mailto:/i, ""); }
  function legacyCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed"; ta.style.top = "0"; ta.style.left = "0"; ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }
  function copyFrom(btn) {
    var text = btn.getAttribute("data-copy");
    trackVisit("copy", cardLabel(btn) || (btn.getAttribute("aria-label") || "").replace(/^Copy\s+/i, "").replace(/:.*$/, ""));
    function done(ok) {
      if (ok) {
        btn.classList.add("is-done");
        clearTimeout(btn._copyTimer);
        btn._copyTimer = setTimeout(function () { btn.classList.remove("is-done"); }, 1800);
        toast("Copied " + shortText(text));
        return;
      }
      // Copying was blocked: select the text so it can be copied by hand.
      var card = btn.closest(".contact-card"), val = card && card.querySelector(".contact-card__value");
      if (val && window.getSelection) {
        var range = document.createRange(); range.selectNodeContents(val);
        var sel = window.getSelection(); sel.removeAllRanges(); sel.addRange(range);
      }
      toast("Text selected. Copy it from your browser's menu.");
    }
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(legacyCopy(text)); });
        return;
      }
    } catch (e) { /* use the older way below */ }
    done(legacyCopy(text));
  }
  function qrSvg(text) {
    var q = window.qrcode;
    if (typeof q !== "function") return "";
    try {
      if (q.stringToBytesFuncs && q.stringToBytesFuncs["UTF-8"]) q.stringToBytes = q.stringToBytesFuncs["UTF-8"];
      var qr = q(0, "M");
      qr.addData(text);
      qr.make();
      var n = qr.getModuleCount(), m = 2, d = "";
      for (var r = 0; r < n; r++) for (var c = 0; c < n; c++) if (qr.isDark(r, c)) d += "M" + (c + m) + " " + (r + m) + "h1v1h-1z";
      var size = n + 2 * m;
      return '<svg viewBox="0 0 ' + size + " " + size + '" shape-rendering="crispEdges" role="img" aria-label="QR code for ' + esc(shortText(text)) + '">' +
        '<rect width="' + size + '" height="' + size + '" fill="#ffffff"/><path fill="#101b32" d="' + d + '"/></svg>';
    } catch (e) { return ""; }
  }
  function toggleQr(btn) {
    var panel = document.getElementById(btn.getAttribute("aria-controls"));
    if (!panel) return;
    var opening = panel.hidden;
    if (opening) trackVisit("qr", cardLabel(btn) || "contact");
    if (opening) {
      var box = panel.querySelector(".qr-box");
      if (box && !box.firstChild) {
        var svg = qrSvg(btn.getAttribute("data-qr"));
        if (!svg) { toast("QR codes need the file assets/qrcode.js"); return; }
        box.innerHTML = svg;
      }
    }
    panel.hidden = !opening;
    btn.setAttribute("aria-expanded", opening ? "true" : "false");
    btn.setAttribute("aria-label", btn.getAttribute("aria-label").replace(opening ? /^Show/ : /^Hide/, opening ? "Hide" : "Show"));
    btn.classList.toggle("is-active", opening);
  }
  function vcardText(value) { return String(value).replace(/\\/g, "\\\\").replace(/\r?\n/g, "\\n").replace(/([,;])/g, "\\$1"); }
  function buildVcard() {
    var c = S.contact || {};
    var names = plain(S.name).trim().split(/\s+/);
    var family = names.length > 1 ? names.pop() : "";
    var lines = ["BEGIN:VCARD", "VERSION:3.0", "N:" + vcardText(family) + ";" + vcardText(names.join(" ")) + ";;;", "FN:" + vcardText(plain(S.name))];
    if (S.jobTitle) lines.push("TITLE:" + vcardText(plain(S.jobTitle)));
    var notes = [], n = 0;
    arr(c.items).forEach(function (it) {
      var url = String(it.url || "");
      if (/^mailto:/i.test(url)) lines.push("EMAIL;TYPE=INTERNET:" + url.replace(/^mailto:/i, "").split("?")[0]);
      else if (/^https?:/i.test(url)) { n++; lines.push("item" + n + ".URL:" + url, "item" + n + ".X-ABLabel:" + vcardText(plain(it.label))); }
      else if (it.value) notes.push(plain(it.label) + ": " + it.value);
    });
    if (S.url) { n++; lines.push("item" + n + ".URL:" + S.url, "item" + n + ".X-ABLabel:Website"); }
    if (notes.length) lines.push("NOTE:" + vcardText(notes.join("\n")));
    lines.push("END:VCARD");
    return lines.join("\r\n") + "\r\n";
  }
  function cardLabel(el) {
    var card = el.closest(".contact-card"), label = card && card.querySelector(".contact-card__label");
    return label ? label.textContent : "";
  }
  function saveContact() {
    if (BUNDLE) { toast("Saving the contact works on the published website"); return; }
    trackVisit("vcard", "");
    try {
      var blob = new Blob([buildVcard()], { type: "text/vcard;charset=utf-8" });
      var a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = (slug(S.name) || "contact") + ".vcf";
      document.body.appendChild(a);
      a.click();
      setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
      toast("Contact card downloaded");
    } catch (e) { toast("The contact card couldn't be created in this browser"); }
  }

  function wireOnce() {
    document.addEventListener("click", function (e) {
      var t = e.target;
      // Visitor log: links to other websites, PDFs and email links they open
      var a = t.closest && t.closest("a[href]");
      if (a) trackLink(a);
      // Privacy popup
      var choiceBtn = t.closest && t.closest("[data-consent]");
      if (choiceBtn) chooseConsent(choiceBtn.getAttribute("data-consent"));
      var settingsBtn = t.closest && t.closest("[data-consent-open]");
      if (settingsBtn) { consentOpener = settingsBtn; showConsent(true); }
      // "More" menu: a click on "More" after the mouse opened it keeps it open
      var moreSummary = t.closest && t.closest(".more-menu > summary");
      if (moreSummary && moreSummary.parentNode._hovered && moreSummary.parentNode.open) {
        e.preventDefault();
        moreSummary.parentNode._hovered = false;
        clearTimeout(moreSummary.parentNode._hoverTimer);
      }
      // Close the "More" menu when clicking elsewhere
      document.querySelectorAll(".more-menu[open]").forEach(function (m) {
        if (!m.contains(t) || t.closest(".more-menu__panel a")) m.removeAttribute("open");
      });
      // Publication topic buttons
      var chip = t.closest && t.closest(".chip-btn");
      if (chip) {
        document.querySelectorAll(".chip-btn").forEach(function (b) {
          b.classList.toggle("is-active", b === chip);
          b.setAttribute("aria-pressed", b === chip ? "true" : "false");
        });
        filterPublications();
      }
      // Live demos: into the page on a wide screen, a new tab on a phone; both count as opening it
      var demoBtn = t.closest && t.closest("[data-demo-start]");
      if (demoBtn) startDemo(demoBtn.closest(".demo"));
      var demoLink = t.closest && t.closest(".demo__links a");
      if (demoLink) trackVisit("link", demoLink.closest(".demo").getAttribute("data-demo-name"));
      // News photos
      var photoBtn = t.closest && t.closest(".gallery__item");
      if (photoBtn) openPhoto(photoBtn);
      var lb = t.closest && t.closest("dialog.lightbox");
      if (lb) {
        if (t === lb || t.closest("[data-lightbox-close]")) closePhoto(lb);
        else if (t.closest("[data-lightbox-prev]")) stepPhoto(lb, -1);
        else if (t.closest("[data-lightbox-next]")) stepPhoto(lb, 1);
      }
      // Meeting requests
      var bookBtn = t.closest && t.closest("[data-book]");
      if (bookBtn) openBooking(bookBtn.getAttribute("data-book"));
      var dlg = t.closest && t.closest("dialog.booking");
      if (dlg) {
        if (t === dlg || t.closest("[data-close]")) closeBooking(dlg); // the backdrop or a Close/Cancel button
        if (t.closest("[data-retry]")) showBookingForm(dlg);
        if (t.closest("[data-add-slot]")) {
          var slots = dlg.querySelector("[data-slots]");
          slots.insertAdjacentHTML("beforeend", slotRow());
          updateSlots(dlg);
          slots.lastElementChild.querySelector("input").focus();
        }
        var rm = t.closest("[data-remove-slot]");
        if (rm) { rm.closest(".slot").remove(); updateSlots(dlg); }
      }
      // Contact page
      var copyBtn = t.closest && t.closest("[data-copy]");
      if (copyBtn) copyFrom(copyBtn);
      var payBtn = t.closest && t.closest("[data-pay]");
      if (payBtn && !payBtn.disabled) startCheckout(payBtn);
      var qrBtn = t.closest && t.closest("[data-qr]");
      if (qrBtn) toggleQr(qrBtn);
      if (t.closest && t.closest("[data-vcard]")) saveContact();
      // Recommendation-letter questions
      var choice = t.closest && t.closest(".choice-btn");
      if (choice) {
        var step = choice.closest(".flow-step");
        var i = Number(step.getAttribute("data-step"));
        var all = document.querySelectorAll(".flow-step");
        all.forEach(function (s, j) { if (j > i) s.hidden = true; });
        var no = document.querySelector(".result--no"), yes = document.querySelector(".result--yes"), mat = document.querySelector(".materials");
        no.hidden = true; yes.hidden = true; mat.hidden = true;
        var target;
        if (choice.getAttribute("data-answer") === "no") { no.hidden = false; target = no; }
        else if (all[i + 1]) { all[i + 1].hidden = false; target = all[i + 1]; }
        else { yes.hidden = false; mat.hidden = false; target = yes; }
        if (target && target.scrollIntoView) target.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    });
    document.addEventListener("keydown", function (e) {
      var openViewer = document.querySelector("dialog.lightbox[open]");
      if (openViewer && (e.key === "ArrowLeft" || e.key === "ArrowRight")) { stepPhoto(openViewer, e.key === "ArrowLeft" ? -1 : 1); return; }
      if (e.key !== "Escape") return;
      if (consentOpener) hideConsent(); // opened from the footer: close it without changing anything
      document.querySelectorAll(".more-menu[open]").forEach(function (m) { m.removeAttribute("open"); });
      document.querySelectorAll('[data-qr][aria-expanded="true"]').forEach(toggleQr);
    });
    document.addEventListener("submit", function (e) {
      var form = e.target;
      if (form && form.classList && form.classList.contains("booking__form")) {
        e.preventDefault();
        submitBooking(form.closest("dialog"));
      }
    });
    ["input", "change"].forEach(function (type) {
      document.addEventListener(type, function (e) {
        var el = e.target, dlg = el && el.closest && el.closest("dialog.booking");
        if (!dlg) return;
        var row = el.closest(".slot");
        if (row) updateSlotNote(dlg, row);
        var f = el.closest("[data-field]");
        if (f && f.classList.contains("is-invalid")) setFieldError(dlg, f.getAttribute("data-field"), "");
      });
    });
    // "More" menu: opens when the mouse moves over it and closes shortly after it leaves.
    // On phones and tablets a tap opens and closes it; with a keyboard, Enter does.
    document.addEventListener("pointerover", function (e) {
      if (e.pointerType !== "mouse") return;
      var m = e.target.closest && e.target.closest(".more-menu");
      if (!m) return;
      clearTimeout(m._hoverTimer);
      if (!m.open) { m.open = true; m._hovered = true; }
    });
    document.addEventListener("pointerout", function (e) {
      if (e.pointerType !== "mouse") return;
      var m = e.target.closest && e.target.closest(".more-menu");
      if (!m || !m._hovered || (e.relatedTarget && m.contains(e.relatedTarget))) return;
      clearTimeout(m._hoverTimer);
      m._hoverTimer = setTimeout(function () { m.open = false; m._hovered = false; }, 250);
    });
    document.addEventListener("focusout", function (e) {
      var m = e.target.closest && e.target.closest(".more-menu");
      if (m && m.open && e.relatedTarget && !m.contains(e.relatedTarget)) { m.open = false; m._hovered = false; }
    });
    document.addEventListener("auxclick", function (e) {
      var a = e.button === 1 && e.target.closest && e.target.closest("a[href]");
      if (a) trackLink(a);
    });
    // Visitor log: videos they play and news stories they open
    document.addEventListener("play", function (e) {
      var v = e.target;
      if (!v || v.tagName !== "VIDEO") return;
      var fig = v.closest("figure"), title = fig && fig.querySelector("figcaption strong");
      trackVisit("video", (title && title.textContent) || v.getAttribute("aria-label") || String(v.currentSrc || "").split("/").pop());
    }, true);
    document.addEventListener("toggle", function (e) {
      var d = e.target;
      if (!d || !d.open || !d.classList) return;
      if (d.classList.contains("news-item")) {
        var title = d.querySelector(".news-item__title");
        trackVisit("news", title ? title.textContent : d.id);
      } else if (d.classList.contains("note__more")) {
        var note = d.closest(".note"), head = note && note.querySelector(".note__title");
        trackVisit("note", head ? head.textContent : note ? note.id : "");
      }
    }, true);
    // Photo viewer: swipe left or right on a phone
    document.addEventListener("pointerdown", function (e) {
      viewer.startX = e.target.closest && e.target.closest(".lightbox__figure") ? e.clientX : null;
    });
    document.addEventListener("pointerup", function (e) {
      if (viewer.startX === null) return;
      var dx = e.clientX - viewer.startX, dlg = document.querySelector("dialog.lightbox[open]");
      viewer.startX = null;
      if (dlg && Math.abs(dx) > 50) stepPhoto(dlg, dx < 0 ? 1 : -1);
    });
    // News: an opened story gets its own address, so it can be shared
    document.addEventListener("toggle", function (e) {
      var d = e.target;
      if (BUNDLE || !d || !d.classList || !d.classList.contains("news-item") || !window.history || !history.replaceState) return;
      if (d.open) history.replaceState(null, "", "#" + d.id);
      else if (location.hash === "#" + d.id) history.replaceState(null, "", location.pathname + location.search);
    }, true);
    // Donate page: update the total when the number of coffees changes
    document.addEventListener("change", function (e) {
      var el = e.target;
      if (!el || el.name !== "coffees") return;
      var box = el.closest(".donate-box--coffee");
      if (!box) return;
      var total = (Number(box.getAttribute("data-price")) || 0) * Number(el.value);
      box.querySelector("[data-coffee-total]").textContent = money(total, box.getAttribute("data-currency") || "");
      var btn = box.querySelector("[data-coffee-copy]");
      if (btn) {
        btn.setAttribute("data-copy", String(total));
        btn.classList.remove("is-done");
      }
      box.querySelectorAll("[data-pay]").forEach(function (b) { b.setAttribute("data-amount", String(total)); });
    });
    // Back from Payme or Click: the browser may show the page as it was left, with the buttons off.
    window.addEventListener("pageshow", function (e) {
      if (e.persisted) payButtonsOn(document.querySelectorAll("[data-pay]"));
    });
    // Keep the local time on the Contact page current
    setInterval(function () {
      document.querySelectorAll("[data-clock]").forEach(function (el) {
        var v = clockText(el.getAttribute("data-clock"));
        if (v) el.textContent = v;
      });
    }, 15000);
    document.addEventListener("input", function (e) {
      if (e.target && e.target.classList && e.target.classList.contains("pub-search")) filterPublications();
    });
  }

  /* ---- Theme ------------------------------------------------------------ */
  function applyTheme(t) {
    t = t || {};
    var root = document.documentElement.style;
    if (t.accent) root.setProperty("--accent", t.accent);
    if (t.accentDark) root.setProperty("--accent-dark", t.accentDark);
    if (t.navy) root.setProperty("--navy", t.navy);
    if (t.green) root.setProperty("--green", t.green);
    if (t.font) root.setProperty("--font", '"' + t.font + '"');
    if (t.headingFont) root.setProperty("--heading-font", '"' + t.headingFont + '"');
    var fams = [t.font || "Inter", t.headingFont].filter(function (f, i, a) { return f && a.indexOf(f) === i; });
    if (document.querySelector("link[data-fonts]")) return;
    fams.forEach(function (f) {
      var fam = "https://fonts.googleapis.com/css2?family=" + encodeURIComponent(f).replace(/%20/g, "+");
      var l = document.createElement("link");
      l.rel = "stylesheet";
      l.setAttribute("data-fonts", "");
      l.href = fam + ":wght@400;500;600;700;800&display=swap";
      // Some fonts don't come in every weight: then load the basic version.
      l.onerror = function () { l.onerror = null; l.href = fam + "&display=swap"; };
      document.head.appendChild(l);
    });
  }

  /* ---- Build the page --------------------------------------------------- */
  function setTitle(key, page, id) {
    var t;
    if (key === "home") t = S.tagline || S.name;
    else if (key === "missing") t = "Page not found | " + plain(S.name);
    else if (key === "article") {
      var post = arr(S.writing && S.writing.posts).filter(function (q) { return (q.id || slug(q.title)) === id; })[0];
      t = plain(post ? post.title : "Writing") + " | " + plain(S.name);
    } else if (key === "course") t = plain((page && page.title) || "Course") + " | " + plain(S.name);
    else if (page && page.sections && page.title) t = plain(page.title) + " | " + plain(S.name);
    else t = plain((page && page.menuLabel) || (page && page.title) || label(key)) + " | " + plain(S.name);
    document.title = t;
    // A page can have its own `description` for search engines; otherwise the site's is used.
    var d = document.querySelector('meta[name="description"]');
    var desc = (page && page.description) || S.description;
    if (d && desc) d.setAttribute("content", plain(desc));
  }

  /* ---- Search engines: address of each page, and who you are ---------- */
  function seo(key, id, lang) {
    if (BUNDLE || !S.url) return;
    var site;
    try { site = new URL(String(S.url)); } catch (e) { return; }
    // Only once the site is online at the address written in content.js
    if (site.hostname !== location.hostname) return;
    var base = site.href.replace(/\/?$/, "/");
    var path = key === "home" ? "" : FILES[key] || "";
    if (key === "article" && id) path += "?post=" + encodeURIComponent(id);
    else if (key === "course" && id) path += "?course=" + encodeURIComponent(id);
    else if (lang) path += "?lang=" + encodeURIComponent(lang);
    var canon = document.querySelector('link[rel="canonical"]');
    if (!canon) { canon = document.createElement("link"); canon.rel = "canonical"; document.head.appendChild(canon); }
    canon.href = base + path;
    if (key === "home" && !document.getElementById("person-data")) {
      var data = { "@context": "https://schema.org", "@type": "Person", name: plain(S.name), url: base };
      if (S.jobTitle) data.jobTitle = plain(S.jobTitle);
      if (S.photo) data.image = /^https?:/i.test(S.photo) ? S.photo : base + S.photo;
      if (arr(S.organizations).length) data.affiliation = arr(S.organizations).map(function (o) {
        var org = { "@type": "Organization", name: plain(o && o.name ? o.name : o) };
        if (o && o.url) org.url = o.url;
        return org;
      });
      if (arr(S.topics).length) data.knowsAbout = arr(S.topics).map(plain);
      var same = arr(S.contact && S.contact.items).map(function (i) { return i.url; }).filter(function (u) { return /^https?:/i.test(u || ""); });
      if (same.length) data.sameAs = same;
      var tag = document.createElement("script");
      tag.type = "application/ld+json"; tag.id = "person-data";
      tag.textContent = JSON.stringify(data);
      document.head.appendChild(tag);
    }
  }

  /* ---- Other languages ----------------------------------------------- */
  // A translation only needs the parts that change; everything else is
  // taken from the main language.
  function merge(base, extra) {
    var out = {};
    Object.keys(base || {}).forEach(function (k) { out[k] = base[k]; });
    Object.keys(extra || {}).forEach(function (k) {
      var b = out[k], e = extra[k];
      var bothObjects = b && e && typeof b === "object" && typeof e === "object" && !Array.isArray(b) && !Array.isArray(e);
      out[k] = bothObjects ? merge(b, e) : e;
    });
    return out;
  }
  function languageBar(key, base, lang) {
    var tr = base.translations || {};
    var codes = Object.keys(tr);
    var items;
    if (codes.length) {
      items = [{ label: base.languageName || "English", url: FILES[key], active: !tr[lang], code: base.languageCode || "en" }].concat(codes.map(function (c) {
        return { label: tr[c].languageName || c, url: FILES[key] + "?lang=" + encodeURIComponent(c), active: lang === c, code: c };
      }));
    } else items = arr(base.languages);
    if (!items.length) return "";
    var current = tr[lang] || base;
    return '<div class="lang-bar"><div class="container languages"><span class="language-label">' + fmt(current.languageLabel || base.languageLabel || "Language:") + "</span>" +
      items.map(function (l) {
        return "<a" + hrefAttr(l.url) + ' class="language-link' + (l.active ? " is-active" : "") + '"' +
          (l.code ? ' lang="' + esc(l.code) + '" hreflang="' + esc(l.code) + '"' : "") + (l.active ? ' aria-current="true"' : "") + ">" + fmt(l.label) + "</a>";
      }).join("") + "</div></div>";
  }

  /* ---- Build the page ------------------------------------------------- */
  function render(key, id, lang) {
    var app = document.getElementById("app");
    if (!app) { app = document.createElement("div"); app.id = "app"; document.body.insertBefore(app, document.body.firstChild); }
    var base;
    if (key === "article") base = S.writing || null;
    else if (key === "course") { var course = findCourse(id); base = course ? course.page : null; }
    else base = S[key] || null;
    var translated = !!(base && lang && base.translations && base.translations[lang]);
    var page = translated ? merge(base, base.translations[lang]) : base;
    var main;
    try {
      var draw = RENDER[key] || (base && arr(base.sections).length ? sectionPage : null);
      main = base && draw ? draw(page, id) : RENDER.missing();
    } catch (err) {
      showError("Something in the <code>" + esc(key) + "</code> part of content.js has an unexpected shape.", err && err.message);
      if (window.console) console.error(err);
      return;
    }
    if (!base) key = "missing";
    document.body.className = "page-" + key;
    var inMenu = arr(S.menu).concat(arr(S.moreMenu)).indexOf(key) > -1;
    app.innerHTML = header(NAV_PARENT[key] && !inMenu ? NAV_PARENT[key] : key) + '<main id="main">' + (base ? languageBar(key, base, lang) : "") + main + "</main>" + footer();
    document.documentElement.lang = translated ? lang : (base && base.languageCode) || "en";
    setTitle(key, page, id);
    seo(key, id, translated ? lang : null);
    if (key === "donate" && base) checkDonation();
    if (key === "news" && base) {
      var story = id;
      if (!story && !BUNDLE && location.hash) { try { story = decodeURIComponent(location.hash.slice(1)); } catch (e) { story = ""; } }
      openNewsItem(story);
    }
    // thoughts.html#first-note and the like: the same for pages built from sections
    if (base && base.sections && !RENDER[key] && !BUNDLE && location.hash) {
      var target;
      try { target = decodeURIComponent(location.hash.slice(1)); } catch (e) { target = ""; }
      scrollToSection(target);
    }
    // internship.html#g1-safety: the page is built after the browser looked for the section, so go there now
    if (key === "internship" && base) {
      var part = id;
      if (!part && !BUNDLE && location.hash) { try { part = decodeURIComponent(location.hash.slice(1)); } catch (e) { part = ""; } }
      scrollToSection(part);
    }
  }

  function route() {
    var key = document.body.getAttribute("data-page") || "home";
    var id = null, lang = null;
    try {
      var q = new URLSearchParams(location.search);
      id = key === "article" ? q.get("post") : key === "course" ? q.get("course") : null;
      lang = q.get("lang");
    } catch (e) { id = null; lang = null; }
    if (BUNDLE) {
      var h = location.hash || "";
      if (h && h.indexOf("#/") !== 0 && document.getElementById("main")) return false; // an in-page link: keep the current page
      var bits = h.replace(/^#\/?/, "").split("/");
      key = bits[0] || "home";
      var extra = bits[1] ? decodeURIComponent(bits[1]) : null;
      id = key === "article" || key === "course" || key === "news" || key === "internship" ? extra : null;
      lang = key === "news" || key === "internship" ? null : (id ? null : extra);
      if (!FILES[key]) key = h.indexOf("#/") === 0 ? "missing" : "home"; // a leftover in-page link (#part) opens the home page
    }
    render(key, id, lang);
    return true;
  }

  function showError(what, detail) {
    var box = document.createElement("div");
    box.className = "load-error";
    box.innerHTML = "<h1>Your website could not be built</h1><p>" + what + "</p>" +
      (detail ? '<p class="load-error__detail">' + esc(detail) + "</p>" : "") +
      "<p>It is usually a missing comma, quote or bracket on that line or the line just above it. Fix it, save the file, and refresh this page.</p>";
    document.body.innerHTML = "";
    document.body.appendChild(box);
  }

  /* ---- Visitor log and privacy popup -------------------------------------- */
  // With the visitor's OK (the popup), tells your Telegram bot (visits.endpoint in content.js)
  // about the visit: one message per visit, updated as they read, open things and change pages.
  // Nothing is sent before they press Accept, when the endpoint is empty, in the preview, for
  // automated browsers, when the browser sends Global Privacy Control or Do Not Track, or on
  // devices opened once with ?notrack=1.
  var VISIT_KEY = "visitLog", CONSENT_KEY = "visitConsent", CONSENT_DAYS = 365, IDLE_MS = 120000;
  var tracker = null;       // the log running on this page, once they've accepted
  var consentOpener = null; // the footer link that opened the popup, to return to afterwards
  var blocked = null;

  function visitState() { try { return JSON.parse(sessionStorage.getItem(VISIT_KEY) || "null"); } catch (e) { return null; } }
  function saveVisitState(st) {
    try { if (st) sessionStorage.setItem(VISIT_KEY, JSON.stringify(st)); else sessionStorage.removeItem(VISIT_KEY); } catch (e) { /* private mode */ }
  }
  function visitsOff() {
    if (blocked !== null) return blocked;
    try {
      var flag = new URLSearchParams(location.search).get("notrack");
      if (flag !== null) localStorage.setItem("noTrack", flag === "0" ? "0" : "1");
      if (localStorage.getItem("noTrack") === "1") return (blocked = true);
    } catch (e) { /* storage blocked */ }
    return (blocked = !!(navigator.globalPrivacyControl || navigator.doNotTrack === "1" || window.doNotTrack === "1" || navigator.webdriver));
  }
  function popupConfig() {
    var p = (S && S.visits && S.visits.popup) || {}, ck = checkoutOf(S && S.donate);
    if (!ck || !ck.privacy || !p.details) return p;
    return merge(p, { details: p.details + "\n" + ck.privacy }); // a changed popup asks everyone again, as it should
  }
  // The popup appears when the log is switched on and this browser may be asked; in the preview too, so you can see it.
  function consentWanted() {
    if (!popupConfig().text || visitsOff()) return false;
    return BUNDLE || !!((S.visits || {}).endpoint && window.fetch);
  }
  // A changed popup text asks everyone again.
  function popupHash() {
    var p = popupConfig(), text = [p.title, p.text, p.details].join("|"), h = 5381;
    for (var i = 0; i < text.length; i++) h = (h * 33 + text.charCodeAt(i)) >>> 0;
    return h.toString(36);
  }
  function consentChoice() {
    var c = null;
    try { c = JSON.parse(localStorage.getItem(CONSENT_KEY) || "null"); } catch (e) { c = null; }
    if (!c || (c.choice !== "yes" && c.choice !== "no") || c.text !== popupHash() || !(Date.now() - c.at < CONSENT_DAYS * 864e5)) return null;
    return c;
  }
  function consentHtml() {
    var p = popupConfig(), c = consentChoice(), when = "";
    if (c) { try { when = new Date(c.at).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }); } catch (e) { when = ""; } }
    return '<div class="consent__inner">' +
      '<h2 class="consent__title" id="consent-title" tabindex="-1">' + fmt(p.title || "Your privacy") + "</h2>" +
      '<p class="consent__text" id="consent-text">' + fmt(p.text) + "</p>" +
      (p.details ? '<details class="consent__details"><summary>' + fmt(p.detailsLabel || "Details") + "</summary>" + blocks(p.details) + "</details>" : "") +
      (c ? '<p class="consent__status">' + (c.choice === "yes" ? "You accepted" : "You declined") + (when ? " on " + esc(when) : "") + ".</p>" : "") +
      (BUNDLE ? '<p class="consent__preview">Preview: nothing is sent from here, whatever you choose.</p>' : "") +
      '<div class="consent__actions">' +
      '<button type="button" class="btn consent__btn" data-consent="no">' + fmt(p.decline || "Decline") + "</button>" +
      '<button type="button" class="btn consent__btn" data-consent="yes">' + fmt(p.accept || "Accept") + "</button></div></div>";
  }
  function showConsent(focus) {
    var box = document.getElementById("consent");
    if (!box) {
      box = document.createElement("section");
      box.id = "consent";
      box.className = "consent";
      box.setAttribute("role", "dialog");
      box.setAttribute("aria-modal", "false");
      box.setAttribute("aria-labelledby", "consent-title");
      box.setAttribute("aria-describedby", "consent-text");
      document.body.insertBefore(box, document.body.firstChild); // first in keyboard order
    }
    box.innerHTML = consentHtml();
    box.hidden = false;
    void box.offsetWidth; // start the slide-in from the hidden position
    box.classList.add("is-shown");
    if (focus) box.querySelector(".consent__title").focus();
  }
  function hideConsent() {
    var box = document.getElementById("consent");
    if (box) { box.classList.remove("is-shown"); box.hidden = true; }
    if (consentOpener && document.body.contains(consentOpener)) consentOpener.focus();
    consentOpener = null;
  }
  function chooseConsent(choice) {
    try { localStorage.setItem(CONSENT_KEY, JSON.stringify({ choice: choice, at: Date.now(), text: popupHash() })); } catch (e) { /* storage blocked: asked again next page */ }
    hideConsent();
    if (choice === "yes") startVisitLog(); else stopVisitLog();
  }

  function postVisit(url, data, beacon) {
    var body = JSON.stringify(data);
    if (beacon && navigator.sendBeacon && navigator.sendBeacon(url, new Blob([body], { type: "text/plain" }))) return null;
    return fetch(url, { method: "POST", headers: { "Content-Type": "text/plain" }, body: body, keepalive: true, credentials: "omit" });
  }
  // Android's Chrome no longer names the phone in its user agent, but tells the site when asked.
  function clientHints() {
    var ua = navigator.userAgentData;
    if (!ua || typeof ua.getHighEntropyValues !== "function") return Promise.resolve({});
    var wait = new Promise(function (resolve) { setTimeout(function () { resolve(null); }, 800); });
    return Promise.race([ua.getHighEntropyValues(["model", "platformVersion"]), wait]).then(function (v) {
      return v ? { model: v.model || "", platform: v.platform || "", platformVersion: v.platformVersion || "" } : {};
    }, function () { return {}; });
  }
  function startVisit() {
    var st = tracker.st, url = tracker.url, params = {}, tz = "";
    try {
      var q = new URLSearchParams(location.search);
      ["from", "ref", "src", "utm_source", "utm_medium", "utm_campaign"].forEach(function (n) { var v = q.get(n); if (v) params[n] = v.slice(0, 60); });
    } catch (e) { params = {}; }
    try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch (e) { tz = ""; }
    var ref = document.referrer && document.referrer.indexOf(location.origin) !== 0 ? document.referrer : "";
    clientHints().then(function (hints) {
      // `id` lets the bot recognize this visit if it's asked twice (see startVisitLog)
      return postVisit(url, { type: "visit", id: st.id, page: st.pages[0].k, referrer: ref, params: params, lang: navigator.language || "", tz: tz, hints: hints });
    }).then(function (res) { return res && res.status === 200 ? res.json() : null; })
      .then(function (data) {
        if (!data || !data.token || !tracker) return;
        tracker.st.token = data.token;
        saveVisitState(tracker.st);
        if (tracker.st.pages.length > 1 || tracker.st.events.length) report(false); // catch up on what happened meanwhile
      })
      .catch(function () { /* the bot is unreachable: tried again on the next page */ });
  }
  // Adds what they've read and done since the last update to the visit's message.
  function report(beacon) {
    if (!tracker || !tracker.st.token) return;
    var st = tracker.st, seconds = Math.round((Date.now() - st.start) / 1000);
    var sig = JSON.stringify([st.pages.map(function (p) { return [p.k, Math.floor(p.t / 10), p.s]; }), st.events.length, Math.floor(seconds / 60)]);
    if (sig === st.sig) return; // nothing new
    st.sig = sig;
    saveVisitState(st);
    var sent = postVisit(tracker.url, {
      type: "pages", token: st.token, seconds: seconds, active: Math.round(st.active), events: st.events,
      pages: st.pages.map(function (p) { return { k: p.k, t: Math.round(p.t), s: p.s }; }),
    }, beacon);
    if (sent) sent.catch(function () {});
  }
  // Something they did: ["pdf", "Week 1 safety briefing"], ["copy", "Email"], ...
  function trackVisit(type, label, now) {
    if (!tracker) return;
    var ev = tracker.st.events;
    label = String(label == null ? "" : label).replace(/\s+/g, " ").trim().slice(0, 60);
    for (var i = 0; i < ev.length; i++) if (ev[i][0] === type && ev[i][1] === label) return;
    if (ev.length >= 40) return;
    ev.push([type, label]);
    saveVisitState(tracker.st);
    clearTimeout(tracker.soon);
    if (now) report(false);
    else tracker.soon = setTimeout(function () { report(false); }, 4000);
  }
  function trackLink(a) {
    if (!tracker) return;
    var raw = a.getAttribute("href") || "";
    if (/^mailto:/i.test(raw)) { trackVisit("mail", ""); return; }
    if (/\.pdf(?:[?#]|$)/i.test(raw)) {
      var title = a.querySelector(".doc-card__title"), name = a.getAttribute("data-title") || (title || a).textContent.replace(/\s+/g, " ").trim();
      if (!name) { try { name = decodeURIComponent(raw.split(/[?#]/)[0].split("/").pop()); } catch (e) { name = raw; } }
      trackVisit("pdf", name);
      return;
    }
    var u;
    try { u = new URL(a.href, location.href); } catch (e) { return; }
    if (!/^https?:$/.test(u.protocol) || u.host === location.host) return;
    trackVisit("link", (u.host.replace(/^www\./, "") + u.pathname).replace(/\/$/, ""));
  }
  // What a meeting request carries about the visit, if they accepted.
  function visitSummary() {
    if (!tracker) return undefined;
    return { pages: tracker.st.pages.map(function (p) { return { k: p.k, t: Math.round(p.t) }; }), active: Math.round(tracker.st.active) };
  }
  function measureScroll() {
    if (!tracker) return;
    var doc = document.documentElement, height = Math.max(doc.scrollHeight, document.body.scrollHeight);
    var seen = height > 0 ? Math.round(Math.min(1, (window.scrollY + window.innerHeight) / height) * 100) : 100;
    var page = tracker.st.pages[tracker.st.pages.length - 1];
    if (seen > page.s) { page.s = seen; saveVisitState(tracker.st); }
  }
  var visitListeners = false;
  function listenToVisit() {
    if (visitListeners) return;
    visitListeners = true;
    var busy = function () { if (tracker) tracker.lastInput = Date.now(); };
    ["pointerdown", "pointermove", "keydown", "wheel", "touchstart"].forEach(function (type) { window.addEventListener(type, busy, { passive: true }); });
    var queued = false;
    window.addEventListener("scroll", function () {
      busy();
      if (queued || !tracker) return;
      queued = true;
      requestAnimationFrame(function () { queued = false; measureScroll(); });
    }, { passive: true });
    document.addEventListener("visibilitychange", function () {
      if (!tracker) return;
      if (document.visibilityState === "hidden") report(true);
      else tracker.lastInput = Date.now();
    });
    window.addEventListener("pagehide", function () { report(true); });
  }
  // A random name for this visit only (not kept after the tab closes), so the bot can tell a repeated start apart.
  function visitId() {
    var b = new Uint8Array(16);
    try { crypto.getRandomValues(b); } catch (e) { for (var i = 0; i < 16; i++) b[i] = Math.floor(Math.random() * 256); }
    return Array.prototype.map.call(b, function (x) { return (x < 16 ? "0" : "") + x.toString(16); }).join("");
  }
  function startVisitLog() {
    if (tracker || BUNDLE || !window.fetch || visitsOff()) return;
    var url = (S.visits || {}).endpoint, c = consentChoice();
    if (!url || !c || c.choice !== "yes") return;
    var key = (document.body.className.match(/\bpage-(\S+)/) || [])[1] || "home";
    var st = visitState(), fresh = !st || !Array.isArray(st.pages) || !st.pages.length || typeof st.active !== "number" || !Array.isArray(st.events);
    if (fresh) st = { id: visitId(), start: Date.now(), pages: [], active: 0, events: [] };
    var lastPage = st.pages[st.pages.length - 1];
    if (!lastPage || lastPage.k !== key) st.pages.push({ k: key, t: 0, s: 0 });
    st.pages = st.pages.slice(-40);
    saveVisitState(st);
    tracker = { url: url, st: st, lastInput: Date.now() };
    listenToVisit();
    // Reading time: seconds while this tab is in front and they've touched, scrolled or typed in the
    // last two minutes, or a video is playing.
    tracker.tick = setInterval(function () {
      if (!tracker || document.visibilityState !== "visible") return;
      var playing = Array.prototype.some.call(document.querySelectorAll("video"), function (v) { return !v.paused && !v.ended; });
      if (!playing && Date.now() - tracker.lastInput > IDLE_MS) return;
      tracker.st.pages[tracker.st.pages.length - 1].t += 1;
      tracker.st.active += 1;
      saveVisitState(tracker.st);
    }, 1000);
    tracker.every = setInterval(function () { if (document.visibilityState === "visible") report(false); }, 120000);
    setTimeout(measureScroll, 2000); // short pages are read in full without scrolling
    // No token yet: the first page's answer can be lost when someone accepts and moves on at once.
    // Asking again with the same id gets the same message back from the bot, not a second one.
    if (!st.token) startVisit();
    else report(false); // another page in the same visit: add it now
  }
  function stopVisitLog() {
    if (tracker) {
      clearInterval(tracker.tick);
      clearInterval(tracker.every);
      clearTimeout(tracker.soon);
      tracker = null;
    }
    saveVisitState(null);
  }

  // A page you add yourself: a block in content.js with `sections`, its name in menu or moreMenu,
  // and a page file with that name (copy hobbies.html to volunteering.html, for example).
  function addOwnPages() {
    arr(S.menu).concat(arr(S.moreMenu)).forEach(function (k) {
      if (typeof k !== "string" || FILES[k] || !/^[a-z][a-z0-9]*$/i.test(k) || !S[k] || !arr(S[k].sections).length) return;
      FILES[k] = S[k].file || k + ".html";
      KEY_BY_FILE[FILES[k]] = k;
    });
  }

  function start() {
    S = getSite();
    if (!S) {
      var e = contentErrors[0];
      if (e && e.target && e.target.tagName === "SCRIPT") {
        showError("The file <code>content.js</code> could not be found. Keep it in the same folder as index.html.");
      } else {
        var line = e && e.lineno ? " on <strong>line " + e.lineno + "</strong>" : "";
        var msg = e && e.message && !/^Script error/.test(e.message) ? e.message : "";
        showError("There is a mistake in <code>content.js</code>" + line + ".", msg || "Open the browser console (F12) to see the exact line.");
      }
      return;
    }
    applyTheme(S.theme);
    addOwnPages();
    wireOnce();
    route();
    if (consentWanted()) {
      var choice = consentChoice();
      if (!choice) showConsent(false);
      else if (choice.choice === "yes") startVisitLog();
      else saveVisitState(null);
    }
    if (BUNDLE) {
      window.addEventListener("hashchange", function () { if (route()) window.scrollTo(0, 0); });
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
