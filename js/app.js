(function () {
  "use strict";
  var C = window.SITE;
  var LANGS = C.langs;
  var lang = C.defaultLang;
  try { var saved = localStorage.getItem("site-lang"); if (LANGS.indexOf(saved) > -1) lang = saved; } catch (e) {}

  /* ---------- helpers ---------- */
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function t(k) { return (C.ui[lang] && C.ui[lang][k]) || C.ui.uz[k] || k; }
  function L(o) { if (o && typeof o === "object" && !Array.isArray(o)) return o[lang] != null ? o[lang] : o.uz; return o; }
  function fmtDate(iso) {
    if (!iso) return "";
    var p = String(iso).split("-").map(Number), y = p[0], m = p[1] ? C.months[lang][p[1] - 1] : "", d = p[2];
    if (!m) return String(y);
    if (!d) return lang === "uz" ? y + "-yil " + m : (lang === "ru" ? (C.monthsNom ? C.monthsNom[p[1] - 1] : m) + " " + y : m + " " + y);
    if (lang === "uz") return y + "-yil " + d + "-" + m;
    if (lang === "en") return m + " " + d + ", " + y;
    if (lang === "ru") return d + " " + m + " " + y + " г.";
    return d + " " + m + " " + y;
  }
  function dayMon(iso) { var p = String(iso).split("-").map(Number); return { d: p[2] || "", m: p[1] ? C.months[lang][p[1] - 1] : "", y: p[0] }; }
  function today() { var n = new Date(); return n.getFullYear() + "-" + ("0" + (n.getMonth() + 1)).slice(-2) + "-" + ("0" + n.getDate()).slice(-2); }
  function upcomingEvents() { var td = today(); return C.events.filter(function (e) { return e.date >= td; }).sort(function (a, b) { return a.date < b.date ? -1 : 1; }); }
  function pastEvents() { var td = today(); return C.events.filter(function (e) { return e.date < td; }).sort(function (a, b) { return a.date < b.date ? 1 : -1; }); }
  function aHref(a) { return a.url ? esc(a.url) + '" target="_blank" rel="noopener' : "#article-" + a.id; }
  /* internal links (#...) open in the same tab, external ones in a new tab */
  function lnk(url) { url = String(url || ""); return 'href="' + esc(url) + '"' + (/^https?:/.test(url) ? ' target="_blank" rel="noopener"' : ""); }
  function when(iso) { return iso ? ' · <time datetime="' + esc(iso) + '">' + esc(fmtDate(iso)) + "</time>" : ""; }
  function badge(show) { return show ? '<span class="badge">' + esc(t("sample")) + "</span>" : ""; }

  /* ---------- ornament: 8-pointed star (girih) ---------- */
  function star(size, cls) {
    return '<svg class="' + (cls || "star") + '" width="' + size + '" height="' + size + '" viewBox="-12 -12 24 24" aria-hidden="true">' +
      '<rect x="-7" y="-7" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.2"/>' +
      '<rect x="-7" y="-7" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.2" transform="rotate(45)"/>' +
      '<circle r="2.2" fill="currentColor"/></svg>';
  }
  function divider() { return '<div class="divider" aria-hidden="true"><span></span>' + star(22) + "<span></span></div>"; }

  /* ---------- placeholder art ---------- */
  function coverSVG(title, color) {
    var words = title.split(" "), lines = [], cur = "";
    words.forEach(function (w) { var n = (cur + " " + w).trim(); if (n.length > 10 && cur) { lines.push(cur); cur = w; } else cur = n; });
    lines.push(cur);
    var y0 = 160 - (lines.length - 1) * 17;
    var tsp = lines.map(function (l, i) { return '<tspan x="100" dy="' + (i ? 34 : 0) + '">' + esc(l) + "</tspan>"; }).join("");
    var g = "#d6a64f";
    return '<svg viewBox="0 0 200 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + esc(title) + '">' +
      '<rect width="200" height="300" fill="' + color + '"/>' +
      '<rect x="11" y="11" width="178" height="278" fill="none" stroke="' + g + '" stroke-opacity=".7"/>' +
      '<rect x="15" y="15" width="170" height="270" fill="none" stroke="' + g + '" stroke-opacity=".35"/>' +
      '<g transform="translate(100 78)" fill="none" stroke="' + g + '" stroke-width="1.4"><rect x="-18" y="-18" width="36" height="36"/><rect x="-18" y="-18" width="36" height="36" transform="rotate(45)"/><circle r="6"/></g>' +
      '<text x="100" y="' + y0 + '" text-anchor="middle" font-family="Cormorant Garamond, Georgia, serif" font-size="30" font-weight="600" fill="#f5efe2">' + tsp + "</text>" +
      '<text x="100" y="252" text-anchor="middle" font-family="Noto Sans, Arial, sans-serif" font-size="8.5" letter-spacing="1.8" fill="' + g + '">NURULLOH MUHAMMAD</text>' +
      '<text x="100" y="266" text-anchor="middle" font-family="Noto Sans, Arial, sans-serif" font-size="8.5" letter-spacing="1.8" fill="' + g + '">RAUFXON</text></svg>';
  }
  function cover(b) {
    if (b.image) return '<img src="' + esc(b.image) + '" alt="' + esc(b.title) + '">';
    return coverSVG(b.title, b.color || "#1c3a63");
  }
  function photo() {
    if (C.author.photo) return '<img src="' + esc(C.author.photo) + '" alt="' + esc(C.author.name) + '">';
    return '<svg viewBox="0 0 400 500" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + esc(t("photoCaption")) + '">' +
      '<defs><linearGradient id="pg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a4f86"/><stop offset="1" stop-color="#132644"/></linearGradient></defs>' +
      '<rect width="400" height="500" fill="url(#pg)"/>' +
      '<g fill="none" stroke="#d6a64f" stroke-opacity=".18" stroke-width="1.5">' +
      '<g transform="translate(330 70)"><rect x="-40" y="-40" width="80" height="80"/><rect x="-40" y="-40" width="80" height="80" transform="rotate(45)"/></g>' +
      '<g transform="translate(60 420)"><rect x="-30" y="-30" width="60" height="60"/><rect x="-30" y="-30" width="60" height="60" transform="rotate(45)"/></g></g>' +
      '<circle cx="200" cy="205" r="72" fill="#e9edf4" fill-opacity=".16"/>' +
      '<path d="M70 500c8-96 64-150 130-150s122 54 130 150z" fill="#e9edf4" fill-opacity=".16"/></svg>';
  }

  /* ---------- toast ---------- */
  var toastTimer;
  function toast(msg) {
    var el = document.getElementById("toast");
    el.textContent = msg; el.hidden = false;
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { el.hidden = true; }, 3800);
  }

  /* ---------- header / footer ---------- */
  var NAV = ["home", "about", "books", "articles", "videos", "audios", "social", "events", "contact"];
  function header(route) {
    var base = route.indexOf("article-") === 0 ? "articles" : route;
    var nav = NAV.map(function (r) {
      return '<a href="#' + r + '"' + (r === base ? ' aria-current="page"' : "") + ">" + esc(t("nav_" + r)) + "</a>";
    }).join("");
    var sw = LANGS.map(function (l) {
      return '<button type="button" data-lang="' + l + '" lang="' + l + '" aria-pressed="' + (l === lang) + '" title="' + esc(C.ui[l].langName) + '">' + esc(C.ui[l].langShort) + "</button>";
    }).join("");
    var parts = C.author.name.split(" "), last = parts.pop();
    return '<div class="topbar"><p class="notice">' + esc(t("notice")) + "</p>" +
      '<div class="topbar-side">' + shareBar("share") +
      '<div class="lang" role="group" aria-label="' + esc(t("langLabel")) + '">' + sw + "</div></div></div>" +
      '<header class="masthead"><div class="mh-main">' +
      '<a class="logo" href="#home" aria-label="' + esc(C.author.name) + '"><span class="logo-a">' + esc(parts.join(" ")) + '</span><span class="logo-bar" aria-hidden="true"></span><span class="logo-b">' + esc(last) + "</span></a>" +
      '<p class="roles">' + esc(t("roles")) + "</p>" +
      '<nav class="nav" aria-label="Menu">' + nav + "</nav></div></header>";
  }
  var ICONS = {
    Instagram: '<path d="M12 2.2c3.2 0 3.6 0 4.8.1 3.3.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-3.3-.1-4.8-1.7-4.9-4.9C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8C2.4 3.9 3.9 2.4 7.2 2.3 8.4 2.2 8.8 2.2 12 2.2zm0 4.6a5.2 5.2 0 1 0 0 10.4 5.2 5.2 0 0 0 0-10.4zm0 8.6a3.4 3.4 0 1 1 0-6.8 3.4 3.4 0 0 1 0 6.8zm5.4-9.9a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4z"/>',
    YouTube: '<path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z"/>',
    Facebook: '<path d="M14 8V6.2c0-.8.2-1.3 1.4-1.3H17V1.6C16.6 1.5 15.5 1.4 14.3 1.4 11.6 1.4 10 3 10 6v2H7.3v3.6H10V22.6h4V11.6h2.8l.4-3.6H14z"/>',
    Telegram: '<path d="M21.9 3.4 18.6 19c-.2 1.1-.9 1.4-1.8.9l-5-3.7-2.4 2.3c-.3.3-.5.5-1 .5l.4-5.1L18 5.6c.4-.4-.1-.6-.6-.2L5.9 12.6.9 11c-1.1-.3-1.1-1.1.2-1.6L20.5 2c.9-.3 1.7.2 1.4 1.4z"/>'
  };
  function icon(name) {
    return '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false">' + (ICONS[name] || "") + "</svg>";
  }
  /* "FOLLOW" bar: condensed caps label + tan icons on a cream strip */
  function shareBar(cls) {
    var links = C.author.socials.filter(function (s) { return s.href; }).map(function (s) {
      return '<a href="' + esc(s.href) + '" target="_blank" rel="noopener" title="' + esc(s.name + (s.handle ? " " + s.handle : "")) + '" aria-label="' + esc(s.name) + '">' + icon(s.name) + "</a>";
    }).join("");
    return '<div class="' + cls + '"><span class="share-label">' + esc(t("follow")) + "</span>" + links + "</div>";
  }
  function socialsList(cls) {
    return '<ul class="' + cls + '">' + C.author.socials.map(function (s) {
      if (s.href) return '<li><a href="' + esc(s.href) + '" target="_blank" rel="noopener">' + '<span class="si">' + icon(s.name) + "</span>" + esc(s.name) + (s.handle ? ' <span class="muted">' + esc(s.handle) + "</span>" : "") + "</a></li>";
      return '<li><span class="muted"><span class="si">' + icon(s.name) + "</span>" + esc(s.name) + " · " + esc(t("soon")) + "</span></li>";
    }).join("") + "</ul>";
  }
  function footer() {
    return '<footer class="footer"><div class="wrap foot-grid">' +
      '<div><div class="foot-name">' + esc(C.author.name) + '</div><p class="muted small">© ' + new Date().getFullYear() + " " + esc(C.author.name) + ". " + esc(t("rights")) + "</p></div>" +
      shareBar("share share-foot") + "</div></footer>";
  }
  function newsletter() {
    return '<section class="band"><div class="wrap band-inner">' + star(40, "star band-star") +
      '<div class="band-text"><h2>' + esc(t("nlTitle")) + "</h2><p>" + esc(t("nlText")) + "</p></div>" +
      '<form class="nl-form" id="nl-form" novalidate><label class="sr" for="nl-email">' + esc(t("nlPlaceholder")) + "</label>" +
      '<input id="nl-email" type="email" required placeholder="' + esc(t("nlPlaceholder")) + '"><button type="submit">' + esc(t("nlButton")) + "</button></form></div></section>";
  }

  /* ---------- views ---------- */
  function articleItem(a) {
    return '<li class="j-item"><time class="j-date" datetime="' + esc(a.date) + '">' + esc(fmtDate(a.date)) + "</time>" +
      '<div><a class="j-title" href="' + aHref(a) + '">' + esc(L(a.title)) + "</a>" + badge(a.sample) +
      '<p class="j-ex">' + esc(L(a.excerpt)) + "</p></div></li>";
  }
  function eventItem(e) {
    var dm = dayMon(e.date);
    return '<li class="ev"><div class="ev-date"><span class="ev-d">' + (dm.d || dm.y) + '</span><span class="ev-m">' + esc(dm.m) + (dm.d ? " " + dm.y : "") + "</span></div>" +
      '<div class="ev-body"><div class="ev-title">' + esc(L(e.title)) + badge(e.sample) + '</div><div class="muted small">' + esc(L(e.city)) + " · " + esc(L(e.venue)) + "</div>" +
      (e.text ? '<p class="ev-text">' + esc(L(e.text)) + "</p>" : "") + evMedia(e) + "</div></li>";
  }
  /* event photos (lightbox), optional YouTube video and links */
  function evMedia(e) {
    var ph = e.photos || [], out = "";
    if (ph.length) {
      out += '<div class="ev-photos">' + ph.map(function (src, i) {
        return '<button type="button" class="ev-ph" data-gal="' + esc(ph.join("|")) + '" data-i="' + i + '" aria-label="' + esc(t("photo") + " " + (i + 1) + "/" + ph.length) + '"><img loading="lazy" src="' + esc(src) + '" alt=""></button>';
      }).join("") + "</div>";
    }
    if (e.tg) out += '<div class="ev-tg" data-tg="' + esc(e.tg) + '"></div>';
    if (e.yt) out += '<div class="ev-video"><button type="button" class="v-thumb" data-yt="' + esc(e.yt) + '" aria-label="' + esc(t("watch") + ": " + L(e.title)) + '"><img loading="lazy" src="https://i.ytimg.com/vi/' + esc(e.yt) + '/hqdefault.jpg" alt=""><span class="v-play" aria-hidden="true"></span></button></div>';
    var links = (e.links || []).map(function (l) { return '<a class="link-arrow" ' + lnk(l.url) + ">" + esc(L(l.label)) + " →</a>"; }).join("");
    if (links) out += '<div class="ev-links">' + links + "</div>";
    return out;
  }
  function openGallery(list, i) {
    var box = document.createElement("div");
    box.className = "lightbox"; box.setAttribute("role", "dialog"); box.setAttribute("aria-modal", "true");
    box.innerHTML = '<button type="button" class="lb-close" aria-label="' + esc(t("close")) + '">×</button>' +
      (list.length > 1 ? '<button type="button" class="lb-prev" aria-label="‹">‹</button><button type="button" class="lb-next" aria-label="›">›</button>' : "") +
      '<img alt=""><p class="lb-count"></p>';
    var img = box.querySelector("img"), cnt = box.querySelector(".lb-count");
    function show(k) { i = (k + list.length) % list.length; img.src = list[i]; cnt.textContent = list.length > 1 ? (i + 1) + " / " + list.length : ""; }
    function close() { document.removeEventListener("keydown", key); box.remove(); }
    function key(ev) { if (ev.key === "Escape") close(); else if (ev.key === "ArrowRight") show(i + 1); else if (ev.key === "ArrowLeft") show(i - 1); }
    box.addEventListener("click", function (ev) {
      if (ev.target.closest(".lb-next")) show(i + 1); else if (ev.target.closest(".lb-prev")) show(i - 1); else if (ev.target === img) show(i + 1); else close();
    });
    document.addEventListener("keydown", key);
    document.body.appendChild(box); show(i); box.querySelector(".lb-close").focus();
  }

  function heroBand() {
    var fb = C.books.filter(function (b) { return b.featured; })[0] || C.books[0];
    var lb = t("latestBook").split(" "), lbA = lb.shift(), lbB = lb.join(" ");
    var cut = C.author.cutout ? '<img class="cutout" src="' + esc(C.author.cutout) + '" alt="' + esc(C.author.name) + '">' : '<div class="hb-photo">' + photo() + '</div>';
    return '<section class="hero-band"><div class="hb-text">' +
      '<h1 class="hb-title"><span class="hb-a">' + esc(lbA) + '</span><span class="hb-bar" aria-hidden="true"></span><span class="hb-b">' + esc(lbB) + "</span></h1>" +
      '<p class="hb-book">' + esc(fb.title) + ' <span>' + esc(fb.year) + "</span></p>" +
      '<a class="btn light" href="#books">' + esc(t("allBooks")) + "</a></div>" +
      "</section>" + cut;
  }


  function viewHome() {
    var fb = C.books.filter(function (b) { return b.featured; })[0] || C.books[0];
    var lb = t("latestBook").split(" "), lbA = lb.shift(), lbB = lb.join(" ");
    var a0 = C.articles[0], up = upcomingEvents();
    var bandPhoto = C.author.photo ? '<img src="' + esc(C.author.photo) + '" alt="' + esc(C.author.name) + '">' : photo();
    return '<section class="tan"><div class="tan-grid">' +
      '<div class="tan-main"><h2 class="cond">' + esc(t("latestBook")) + "</h2>" +
      '<div class="feature"><div class="feature-cover">' + cover(fb) + "</div>" +
      '<div class="feature-body"><p class="eyebrow">' + esc(fb.year) + " · " + esc(L(fb.genre)) + "</p>" +
      '<h3 class="feature-title">' + esc(fb.title) + "</h3>" + (L(fb.sub) ? '<p class="sub">' + esc(L(fb.sub)) + "</p>" : "") +
      "<p>" + esc(L(fb.desc)) + "</p>" +
      '<a class="more" href="#books">[' + esc(t("readMore")) + "]</a></div></div>" +
      '<h2 class="cond mt">' + esc(t("nav_about")) + '</h2><p class="intro">' + esc(t("heroIntro")) + ' <a class="more" href="#about">[' + esc(t("readMore")) + "]</a></p></div>" +
      '<aside class="journal-card"><div class="jc-head"><h2 class="cond green">' + esc(t("nav_articles")) + "</h2></div>" +
      '<h3 class="jc-title"><a href="' + aHref(a0) + '">' + esc(L(a0.title)) + "</a>" + badge(a0.sample) + "</h3>" +
      "<p>" + esc(L(a0.excerpt)) + ' <a class="more" href="' + aHref(a0) + '">[' + esc(t("readMore")) + "]</a></p>" +
      '<ul class="jc-list">' + C.articles.slice(1, 5).map(function (a) { return '<li><a href="' + aHref(a) + '">' + esc(L(a.title)) + '</a><span>' + esc(fmtDate(a.date)) + "</span></li>"; }).join("") + "</ul>" +
      '<a class="link-arrow" href="#articles">' + esc(t("allArticles")) + " →</a></aside></div></section>" +
      '<section class="wrap two-col">' +
      '<div class="col-main"><div class="sec-head"><h2>' + esc(t(up.length ? "upcoming" : "pastEvents")) + '</h2><a href="#events">' + esc(t("allEvents")) + " →</a></div>" +
      '<ul class="events">' + (up.length ? up : pastEvents()).slice(0, 3).map(eventItem).join("") + "</ul>" +
      '<div class="sec-head mt"><h2>' + esc(t("videos")) + '</h2><a href="#videos">' + esc(t("nav_videos")) + " →</a></div>" + videoGrid(C.videos.slice(0, 2)) + "</div>" +
      '<aside class="col-side"><div class="sec-head"><h2>' + esc(t("newsTitle")) + "</h2></div>" + newsList(C.news) + "</aside></section>" +
      newsletter();
  }

  function newsList(items) {
    return '<ul class="news">' + items.map(function (n) {
      return '<li><time class="j-date" datetime="' + n.date + '">' + esc(fmtDate(n.date)) + "</time><p>" + esc(L(n.text)) + "</p></li>";
    }).join("") + "</ul>";
  }
  function videoGrid(items) {
    return '<div class="videos">' + items.map(function (v) {
      return '<figure class="video"><button type="button" class="v-thumb" data-yt="' + esc(v.yt) + '" aria-label="' + esc(t("watch") + ": " + v.title) + '">' +
        '<img loading="lazy" src="https://i.ytimg.com/vi/' + esc(v.yt) + '/hqdefault.jpg" alt=""><span class="v-play" aria-hidden="true"></span></button>' +
        '<figcaption><p class="eyebrow">' + esc(v.ch) + ' · <time datetime="' + v.date + '">' + esc(fmtDate(v.date)) + "</time></p>" +
        '<h3><a href="https://www.youtube.com/watch?v=' + esc(v.yt) + '" target="_blank" rel="noopener">' + esc(v.title) + "</a></h3>" +
        (v.note ? '<p class="muted">' + esc(L(v.note)) + "</p>" : "") + "</figcaption></figure>";
    }).join("") + "</div>";
  }
  function linkList(items) {
    return '<ul class="works links">' + items.map(function (x) {
      return '<li><h3><a ' + lnk(x.url) + ">" + esc(x.title || x.name) + "</a></h3>" + (x.by ? '<p class="muted">' + esc(x.by) + (x.date ? " · " + esc(x.date) : "") + "</p>" : "") + "</li>";
    }).join("") + "</ul>";
  }

  function pageHead(title, intro) {
    return '<header class="page-head"><div class="wrap">' + star(26) + "<h1>" + esc(title) + "</h1>" + (intro ? '<p class="lede">' + esc(intro) + "</p>" : "") + "</div></header>";
  }

  function viewAbout() {
    var a = C.about;
    var facts = L(a.facts).map(function (f) { return "<dt>" + esc(f[0]) + "</dt><dd>" + esc(f[1]) + "</dd>"; }).join("");
    var tl = a.timeline.map(function (x) { return '<li><span class="tl-y">' + esc(x.y) + "</span><span>" + esc(x[lang] || x.uz) + "</span></li>"; }).join("");
    return pageHead(t("aboutTitle")) +
      '<section class="wrap about-grid"><div class="prose">' + L(a.bio).map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("") + "</div>" +
      '<aside class="about-side"><figure class="portrait small-portrait">' + photo() + (C.author.photo ? "" : "<figcaption>" + esc(t("photoCaption")) + "</figcaption>") + "</figure>" +
      '<div class="facts"><h2 class="h-small">' + esc(t("factsTitle")) + "</h2><dl>" + facts + "</dl></div></aside></section>" +
      '<section class="wrap"><div class="sec-head"><h2>' + esc(t("timelineTitle")) + '</h2></div><ol class="timeline">' + tl + "</ol></section>" +
      '<div class="wrap">' + divider() + "</div>" +
      '<section class="wrap works-grid"><div><div class="sec-head"><h2>' + esc(t("aboutHim")) + "</h2></div>" + linkList(a.aboutHim || []) + "</div>" +
      '<div><div class="sec-head"><h2>' + esc(t("sources")) + "</h2></div>" + linkList(a.sources || []) + "</div></section>" +
      newsletter();
  }

  function viewBooks() {
    var list = C.books.map(function (b) {
      return '<article class="book" id="book-' + b.id + '"><div class="book-cover">' + cover(b) + (b.image ? "" : '<span class="cover-note">' + esc(t("coverNote")) + "</span>") + "</div>" +
        '<div class="book-body"><p class="eyebrow">' + esc((b.year ? b.year + " · " : "") + L(b.genre)) + "</p>" +
        '<h2 class="book-title">' + esc(b.title) + "</h2>" + (L(b.sub) ? '<p class="sub">' + esc(L(b.sub)) + "</p>" : "") +
        "<p>" + esc(L(b.desc)) + badge(b.sample) + "</p>" +
        (b.link ? '<a class="btn ghost" ' + lnk(b.link) + ">" + esc(t(b.linkLabel || "readSource")) + "</a>" : "") + "</div></article>";
    }).join("");
    function works(arr) {
      return '<ul class="works">' + arr.map(function (w) {
        return "<li><h3>" + (w.link ? "<a " + lnk(w.link) + ">" + esc(w.title) + "</a>" : esc(w.title)) + '</h3><p class="muted">' + esc(L(w.by)) + "</p>" + (w.note ? "<p>" + esc(L(w.note)) + "</p>" : "") + "</li>";
      }).join("") + "</ul>";
    }
    return pageHead(t("booksTitle"), t("booksIntro")) +
      '<section class="wrap"><div class="books">' + list + "</div></section>" +
      '<div class="wrap">' + divider() + "</div>" +
      '<section class="wrap works-grid"><div><div class="sec-head"><h2>' + esc(t("translations")) + "</h2></div>" + works(C.translations) + "</div>" +
      '<div><div class="sec-head"><h2>' + esc(t("screenplays")) + "</h2></div>" + works(C.screenplays) + "</div></section>" +
      '<div class="wrap">' + divider() + "</div>" +
      '<section class="wrap"><div class="sec-head"><h2>' + esc(t("stories")) + '</h2></div><p class="muted">' + esc(t("storiesIntro")) + '</p><ul class="stories">' +
      (C.stories || []).map(function (x) {
        var alt = Object.keys(x.alt || {}).map(function (l) { return ' · <a ' + lnk(x.alt[l]) + ' lang="' + l + '" title="' + esc(C.ui[l].langName) + '">' + esc(C.ui[l].langShort) + "</a>"; }).join("");
        return "<li><a " + lnk(x.url) + ">" + esc(x.title) + '</a><span class="muted small">' + esc(L(C.storyGenres[x.g])) + alt + "</span></li>"; }).join("") + "</ul></section>" +
      newsletter();
  }

  var activeCat = null;
  function viewArticles() {
    var cats = [];
    C.articles.forEach(function (a) { var c = L(a.cat); if (cats.indexOf(c) < 0) cats.push(c); });
    if (activeCat && cats.indexOf(activeCat) < 0) activeCat = null;
    var chips = '<button type="button" class="chip" data-cat="" aria-pressed="' + !activeCat + '">' + esc(t("all")) + "</button>" +
      cats.map(function (c) { return '<button type="button" class="chip" data-cat="' + esc(c) + '" aria-pressed="' + (c === activeCat) + '">' + esc(c) + "</button>"; }).join("");
    var cards = C.articles.filter(function (a) { return !activeCat || L(a.cat) === activeCat; }).map(function (a) {
      return '<article class="card"><p class="eyebrow">' + esc(L(a.cat)) + when(a.date) + "</p>" +
        '<h2><a href="' + aHref(a) + '">' + esc(L(a.title)) + "</a></h2>" +
        "<p>" + esc(L(a.excerpt)) + "</p>" +
        '<div class="card-foot"><a class="link-arrow" href="' + aHref(a) + '">' + esc(t(a.url ? "readSource" : "read")) + " →</a>" + (a.src ? '<span class="muted small">' + esc(a.src.length > 60 ? a.src.slice(0, 58).replace(/[\s,]+\S*$/, "") + "…" : a.src) + "</span>" : "") + badge(a.sample) + "</div></article>";
    }).join("");
    return pageHead(t("articlesTitle"), t("articlesIntro")) +
      '<section class="wrap"><div class="chips" role="group">' + chips + '</div><div class="cards">' + cards + "</div></section>" + newsletter();
  }

  function findText(id) {
    return C.articles.filter(function (x) { return x.id === id; })[0] || (C.works || []).filter(function (x) { return x.id === id; })[0];
  }
  function viewArticle(id) {
    var a = findText(id);
    if (!a || a.url || !(a.file || C.articleBody)) return viewArticles();
    var back = a.kind === "work" ? ["#books", t("backBooks")] : a.kind === "about" ? ["#about", t("backAbout")] : ["#articles", t("back")];
    var eyebrow = a.cat ? esc(L(a.cat)) + when(a.date) : (a.by ? esc(a.by) + when(a.date) : (a.date ? '<time datetime="' + esc(a.date) + '">' + esc(fmtDate(a.date)) + "</time>" : ""));
    var others = C.articles.filter(function (x) { return x.id !== id; }).slice(0, 3);
    var body = a.file
      ? '<div class="prose" id="text-body" data-file="' + esc(a.file) + '" aria-busy="true"><p class="muted">' + esc(t("loading")) + "</p></div>"
      : '<div class="prose">' + L(C.articleBody).map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("") + "</div>";
    var tl = a.lang || "uz";
    var st = (C.stories || []).filter(function (x) { return x.url === "#article-" + id; })[0];
    var altUrl = st && st.alt && st.alt[lang];
    return '<article class="wrap post"><a class="back" href="' + back[0] + '">' + esc(back[1]) + "</a>" +
      (eyebrow ? '<p class="eyebrow">' + eyebrow + "</p>" : "") +
      "<h1" + (a.lang && a.lang !== "uz" ? ' lang="' + a.lang + '"' : "") + ">" + esc(L(a.title)) + "</h1>" + badge(a.sample) +
      (a.sub ? '<p class="sub">' + esc(a.sub) + "</p>" : "") +
      (!a.auto && a.excerpt ? '<p class="lede">' + esc(L(a.excerpt)) + "</p>" : "") +
      (a.file && tl !== lang ? '<p class="muted small">' + esc(t("textIn_" + tl)) + "</p>" : "") +
      (altUrl ? '<a class="link-arrow" href="' + esc(altUrl) + '">' + esc(t("readAlt")) + " →</a>" : "") +
      body +
      (a.src ? '<p class="muted small">' + esc(t("srcLabel")) + ": " + esc(a.src) + "</p>" : "") +
      (a.extUrl ? '<a class="link-arrow" ' + lnk(a.extUrl) + ">" + esc(t("readSource")) + " →</a>" : "") +
      (a.file ? "" : '<p class="signature">— ' + esc(C.author.name) + "</p>") + "</article>" +
      '<div class="wrap">' + divider() + '</div><section class="wrap"><div class="sec-head"><h2>' + esc(t("fromJournal")) + '</h2></div><ul class="journal">' + others.map(articleItem).join("") + "</ul></section>" +
      newsletter();
  }

  /* ---------- full texts (texts/<id>.js, loaded on demand) ---------- */
  var TEXTS = {};
  function fillText(id) {
    var el = document.getElementById("text-body");
    if (!el || el.getAttribute("data-file") !== id) return;
    el.innerHTML = TEXTS[id] ? TEXTS[id].html : '<p class="muted">' + esc(t("loadFail")) + "</p>";
    el.removeAttribute("aria-busy");
  }
  window.SITE_TEXT = function (id, data) { TEXTS[id] = data; fillText(id); };
  function loadText(id) {
    if (TEXTS[id]) { fillText(id); return; }
    var sc = document.createElement("script");
    sc.src = "texts/" + encodeURIComponent(id) + ".js?v=7";
    sc.onerror = function () { fillText(id); };
    document.head.appendChild(sc);
  }

  function viewEvents() {
    return pageHead(t("eventsTitle")) +
      '<section class="wrap two-col"><div class="col-main">' +
      (upcomingEvents().length ? '<div class="sec-head"><h2>' + esc(t("upcoming")) + '</h2></div><ul class="events big">' + upcomingEvents().map(eventItem).join("") + "</ul>" : "") +
      (pastEvents().length ? '<div class="sec-head' + (upcomingEvents().length ? " mt" : "") + '"><h2>' + esc(t("pastEvents")) + '</h2></div><ul class="events big">' + pastEvents().map(eventItem).join("") + "</ul>" : "") + "</div>" +
      '<aside class="col-side"><div class="sec-head"><h2>' + esc(t("newsTitle")) + "</h2></div>" + newsList(C.news) + "</aside></section>" + newsletter();
  }

  function viewVideos() {
    return pageHead(t("videosTitle"), t("videosIntro")) +
      '<section class="wrap media-sec media-last">' + videoGrid(C.videos || []) + "</section>" + newsletter();
  }
  function viewAudios() {
    function item(x) {
      return '<li><p class="eyebrow">' + esc(x.ch) + ' · <time datetime="' + x.date + '">' + esc(fmtDate(x.date)) + "</time></p>" +
        '<h3><a href="' + esc(x.url) + '" target="_blank" rel="noopener">' + esc(x.title) + "</a></h3>" +
        (x.note ? '<p class="muted">' + esc(L(x.note)) + "</p>" : "") +
        (x.mp3 ? '<audio controls preload="none" src="' + esc(x.mp3) + '"></audio>' :
          '<p><a class="btn ghost sm" href="' + esc(x.url) + '" target="_blank" rel="noopener">' + esc(t("listenOn")) + (x.via ? " · " + esc(x.via) : "") + " →</a></p>") + "</li>";
    }
    var groups = ["talk", "about", "book", "tr"].map(function (g) {
      var list = (C.audios || []).filter(function (x) { return (x.g || "talk") === g; });
      if (!list.length) return "";
      return '<div class="sec-head mt"><h2>' + esc(t("au_" + g)) + '</h2></div><ul class="works audios">' + list.map(item).join("") + "</ul>";
    }).join("");
    return pageHead(t("audiosTitle"), t("audiosIntro")) +
      '<section class="wrap media-sec media-last">' + groups + "</section>" + newsletter();
  }
  function viewSocial() {
    return pageHead(t("socialTitle"), t("socialIntro")) +
      '<section class="wrap media-sec media-last social-page">' + shareBar("share share-big") + socialsList("social-list") + "</section>" + newsletter();
  }

  function viewContact() {
    return pageHead(t("contactTitle"), t("contactIntro")) +
      '<section class="wrap contact-grid"><div class="contact-info">' +
      '<h2 class="h-small">' + esc(t("emailLabel")) + '</h2><div class="email-row"><a class="email" id="email-text" href="mailto:' + esc(C.author.email) + '">' + esc(C.author.email) + "</a>" +
      '<button type="button" class="btn ghost sm" id="copy-email">' + esc(t("copy")) + "</button></div>" +
      '<h2 class="h-small">' + esc(t("socialTitle")) + "</h2>" + shareBar("share share-big") + socialsList("social-list") + "</div>" +
      '<form class="contact-form" id="contact-form" novalidate>' +
      '<label for="c-name">' + esc(t("fName")) + '</label><input id="c-name" type="text" required>' +
      '<label for="c-email">' + esc(t("fEmail")) + '</label><input id="c-email" type="email" required>' +
      '<label for="c-msg">' + esc(t("fMsg")) + '</label><textarea id="c-msg" rows="6" required></textarea>' +
      '<button type="submit" class="btn">' + esc(t("fSend")) + "</button></form></section>";
  }

  /* ---------- router ---------- */
  function currentRoute() {
    var h = (location.hash || "").replace(/^#/, "");
    if (h === "media") h = "videos"; // old links
    if (NAV.indexOf(h) > -1 || /^article-[\w-]+$/.test(h)) return h;
    return "home";
  }
  var lastRoute = null;
  function render() {
    var route = currentRoute();
    var view;
    if (route.indexOf("article-") === 0) view = viewArticle(route.slice(8));
    else view = ({ home: viewHome, about: viewAbout, books: viewBooks, articles: viewArticles, videos: viewVideos, audios: viewAudios, social: viewSocial, events: viewEvents, contact: viewContact })[route]();
    document.documentElement.lang = lang;
    document.getElementById("app").innerHTML = '<div class="page">' + (route === "home" ? '<div class="home-top">' + header(route) + heroBand() + "</div>" : header(route)) + '<main id="main">' + view + "</main></div>" + footer();
    /* Telegram post embeds (photo albums) need a real <script> element */
    Array.prototype.forEach.call(document.querySelectorAll("[data-tg]"), function (el) {
      var sc = document.createElement("script"); sc.async = true; sc.src = "https://telegram.org/js/telegram-widget.js?22";
      sc.setAttribute("data-telegram-post", el.getAttribute("data-tg")); sc.setAttribute("data-width", "100%"); sc.setAttribute("data-userpic", "false");
      el.appendChild(sc);
    });
    var tb = document.getElementById("text-body");
    if (tb) loadText(tb.getAttribute("data-file"));
    var base = route.indexOf("article-") === 0 ? "articles" : route;
    var at = route.indexOf("article-") === 0 ? findText(route.slice(8)) : null;
    if (at && at.file) { document.title = L(at.title) + " · " + C.author.name; lastRoute !== route && window.scrollTo(0, 0); lastRoute = route; return; }
    document.title = (base === "home" ? "" : t("nav_" + base) + " · ") + C.author.name;
    if (lastRoute !== null && lastRoute !== route) window.scrollTo(0, 0);
    lastRoute = route;
  }

  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-lang]");
    if (b) { lang = b.getAttribute("data-lang"); try { localStorage.setItem("site-lang", lang); } catch (err) {} render(); return; }
    var c = e.target.closest("[data-cat]");
    if (c) { activeCat = c.getAttribute("data-cat") || null; render(); return; }
    if (e.target.closest("[data-later]")) { toast(t("linkLater")); return; }
    var g = e.target.closest("[data-gal]");
    if (g) { openGallery(g.getAttribute("data-gal").split("|"), +g.getAttribute("data-i")); return; }
    var v = e.target.closest("[data-yt]");
    if (v) { var id = v.getAttribute("data-yt"); var f = document.createElement("iframe"); f.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(id) + "?autoplay=1"; f.title = v.getAttribute("aria-label"); f.allow = "autoplay; encrypted-media; picture-in-picture"; f.allowFullscreen = true; v.replaceWith(f); return; }
    if (e.target.closest("#copy-email")) {
      var txt = C.author.email;
      try {
        navigator.clipboard.writeText(txt).then(function () { toast(t("copied")); }, selectEmail);
      } catch (err) { selectEmail(); }
    }
  });
  function selectEmail() {
    var el = document.getElementById("email-text"); if (!el) return;
    var r = document.createRange(); r.selectNodeContents(el); var s = getSelection(); s.removeAllRanges(); s.addRange(r);
  }
  document.addEventListener("submit", function (e) {
    e.preventDefault();
    if (e.target.id === "nl-form") { toast(t("nlDone")); e.target.reset(); }
    if (e.target.id === "contact-form") {
      var f = e.target, nm = f.querySelector("#c-name").value.trim(), em = f.querySelector("#c-email").value.trim(), msg = f.querySelector("#c-msg").value.trim();
      if (!nm || !em || !msg) { f.reportValidity && f.reportValidity(); return; }
      location.href = "mailto:" + C.author.email + "?subject=" + encodeURIComponent(C.author.name + " — " + nm) + "&body=" + encodeURIComponent(msg + "\n\n" + nm + " <" + em + ">");
      toast(t("fDone"));
    }
  });
  window.addEventListener("hashchange", render);
  render();
})();
