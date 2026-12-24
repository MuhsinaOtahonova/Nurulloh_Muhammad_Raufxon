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
  /* every text opens on this site; where it was first published is named at its foot */
  function aHref(a) { return a.url || "#article-" + a.id; }
  /* internal links (#...) open in the same tab, external ones in a new tab */
  function lnk(url) { url = String(url || ""); return 'href="' + esc(url) + '"' + (/^https?:/.test(url) ? ' target="_blank" rel="noopener"' : ""); }
  function when(iso) { return iso ? ' · <time datetime="' + esc(iso) + '">' + esc(fmtDate(iso)) + "</time>" : ""; }
  function badge(show) { return show ? '<span class="badge">' + esc(t("sample")) + "</span>" : ""; }

  /* ---------- ornament: 8-pointed star (girih) ---------- */
  function star() { return ""; } /* the eight-point ornament was removed at the user's request */
  function divider() { return '<div class="divider" aria-hidden="true"><span></span></div>'; }

  /* ---------- placeholder art ---------- */
  function coverSVG(title) {
    var words = title.split(" "), lines = [], cur = "";
    words.forEach(function (w) { var n = (cur + " " + w).trim(); if (n.length > 10 && cur) { lines.push(cur); cur = w; } else cur = n; });
    lines.push(cur);
    var y0 = 160 - (lines.length - 1) * 17;
    var tsp = lines.map(function (l, i) { return '<tspan x="100" dy="' + (i ? 34 : 0) + '">' + esc(l) + "</tspan>"; }).join("");
    return '<svg viewBox="0 0 200 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + esc(title) + '">' +
      '<rect width="200" height="300" fill="#ebe6de"/>' +
      '<text x="100" y="' + y0 + '" text-anchor="middle" font-family="Literata, Georgia, serif" font-size="27" fill="#2a211b">' + tsp + "</text>" +
      '<text x="100" y="268" text-anchor="middle" font-family="Literata, Georgia, serif" font-size="9.5" fill="#6b6058">' + esc(C.author.name) + "</text></svg>";
  }
  /* text with "\n" breaks becomes several paragraphs; extra HTML goes after the last one */
  function paras(txt, tail) {
    var ps = String(txt || "").split("\n");
    return ps.map(function (x, i) { return "<p>" + esc(x) + (i === ps.length - 1 ? (tail || "") : "") + "</p>"; }).join("");
  }
  /* small label above a book title: "label" if set, otherwise "year · genre" */
  function bookLabel(b) { return b.label ? L(b.label) : [b.year, L(b.genre)].filter(Boolean).join(" · "); }
  function cover(b) {
    if (b.image) {
      var img = '<img src="' + esc(b.image) + '" alt="' + esc(b.title) + '">';
      /* flat scans get a drawn spine fold and page edge; photographed books already show theirs */
      return b.flat ? '<span class="bound">' + img + "</span>" : img;
    }
    return coverSVG(b.title);
  }
  function photo(src) {
    src = src || C.author.photo;
    if (src) return '<img src="' + esc(src) + '" alt="' + esc(C.author.name) + '">';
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
  var NAV = ["home", "about", "books", "articles", "videos", "audios", "events", "contact"];
  function header(route) {
    var text = route.indexOf("article-") === 0 ? findText(route.slice(8)) : null;
    var base = !text ? (route.indexOf("article-") === 0 ? "articles" : route.indexOf("book-") === 0 ? "books" : route) : text.kind === "work" ? "books" : text.kind === "about" ? "about" : "articles";
    var nav = NAV.map(function (r) {
      return '<a href="#' + r + '"' + (r === base ? ' aria-current="page"' : "") + ">" + esc(t("nav_" + r)) + "</a>";
    }).join("");
    var sw = LANGS.map(function (l) {
      return '<button type="button" data-lang="' + l + '" lang="' + l + '" aria-pressed="' + (l === lang) + '" title="' + esc(C.ui[l].langName) + '">' + esc(C.ui[l].langShort) + "</button>";
    }).join("");
    var tag = route === "home" ? "h1" : "div";
    return '<header class="masthead"><div class="mh-top"><div>' +
      "<" + tag + ' class="mh-name"><a class="logo" href="#home">' + esc(C.author.name) + "</a></" + tag + ">" +
      '<p class="roles">' + esc(t("roles")) + "</p></div>" +
      '<button type="button" class="menu-btn" data-menu="1" aria-controls="nav" aria-expanded="false" aria-label="' + esc(t("menu")) + '"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="4.5" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="19.5" r="2"/></svg></button>' +
      '<div class="mh-side">' + shareBar("share") +
      '<div class="lang" role="group" aria-label="' + esc(t("langLabel")) + '">' + sw + "</div></div></div>" +
      '<div class="nav-shade" data-menu="0"></div><nav class="nav" id="nav" aria-label="' + esc(t("menu")) + '"><button type="button" class="nav-x" data-menu="0" aria-label="' + esc(t("close")) + '">×</button>' + nav + "</nav></header>";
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
  /* "follow" label with an icon for each social account */
  function shareBar(cls) {
    var links = C.author.socials.filter(function (s) { return s.href; }).map(function (s) {
      return '<a class="s-' + esc(s.name.toLowerCase()) + '" href="' + esc(s.href) + '" target="_blank" rel="noopener" title="' + esc(s.name + (s.handle ? " " + s.handle : "")) + '" aria-label="' + esc(s.name) + '">' + icon(s.name) + "</a>";
    }).join("");
    return '<div class="' + cls + '"><span class="share-label">' + esc(t("follow")) + "</span>" + links + "</div>";
  }
  function socialsList(cls) {
    return '<ul class="' + cls + '">' + C.author.socials.map(function (s) {
      if (s.href) return '<li><a class="s-' + esc(s.name.toLowerCase()) + '" href="' + esc(s.href) + '" target="_blank" rel="noopener">' + '<span class="si">' + icon(s.name) + "</span>" + esc(s.name) + (s.handle ? ' <span class="muted">' + esc(s.handle) + "</span>" : "") + "</a></li>";
      return '<li><span class="muted"><span class="si">' + icon(s.name) + "</span>" + esc(s.name) + " · " + esc(t("soon")) + "</span></li>";
    }).join("") + "</ul>";
  }
  function footer() {
    return '<footer class="footer"><div class="wrap foot-grid">' +
      '<div><div class="foot-name">' + esc(C.author.name) + '</div><p class="muted small">© ' + new Date().getFullYear() + " " + esc(C.author.name) + ". " + esc(t("rights")) + "</p></div>" +
      shareBar("share share-foot") + "</div></footer>";
  }
  function newsletter() {
    return '<section class="band"><div class="wrap band-inner">' + 
      '<span class="band-icon">' + actIcon("mail") + "</span>" +
      '<div class="band-text"><h2>' + esc(t("nlTitle")) + "</h2><p>" + esc(t("nlText")) + "</p></div>" +
      '<form class="nl-form" id="nl-form" novalidate><label class="sr" for="nl-email">' + esc(t("nlPlaceholder")) + "</label>" +
      '<input id="nl-email" type="email" required autocomplete="email" placeholder="' + esc(t("nlPlaceholder")) + '">' + sendBtn("nlButton") + SEND_NOTE + "</form></div></section>";
  }

  /* ---------- views ---------- */
  function articleItem(a) {
    return '<li class="j-item"><time class="j-date" datetime="' + esc(a.date) + '">' + esc(fmtDate(a.date)) + "</time>" +
      '<div><a class="j-title" href="' + esc(aHref(a)) + '">' + esc(L(a.title)) + "</a>" + badge(a.sample) +
      '<p class="j-ex">' + esc(L(a.excerpt)) + "</p></div></li>";
  }
  /* compact: the first few photos and a link to the full Telegram album on the events page (home page) */
  function eventItem(e, compact) {
    var dm = dayMon(e.date);
    return '<li class="ev"><div class="ev-date"><span class="ev-d">' + (dm.d || dm.y) + '</span><span class="ev-m">' + esc(dm.m) + (dm.d ? " " + dm.y : "") + "</span></div>" +
      '<div class="ev-body"><div class="ev-title">' + esc(L(e.title)) + badge(e.sample) + '</div><div class="muted small">' + [L(e.city), L(e.venue)].filter(Boolean).map(esc).join(" · ") + "</div>" +
      (e.text ? '<p class="ev-text">' + esc(L(e.text)) + "</p>" : "") + evMedia(e, compact) + "</div></li>";
  }
  /* event photos (lightbox), optional YouTube video and links */
  function evMedia(e, compact) {
    var ph = e.photos || [], out = "", few = compact && ph.length > 4;
    if (ph.length) {
      out += '<div class="ev-photos">' + (few ? ph.slice(0, 4) : ph).map(function (src, i) {
        return '<button type="button" class="ev-ph" data-gal="' + esc(ph.join("|")) + '" data-i="' + i + '" aria-label="' + esc(t("photo") + " " + (i + 1) + "/" + ph.length) + '"><img loading="lazy" src="' + esc(src) + '" alt=""></button>';
      }).join("") + "</div>";
    }
    if (few) return out + '<div class="ev-links"><a class="link-arrow" href="#events">' + esc(t("seeMore")) + "</a></div>";
    if (compact && e.thumbs) {
      return out + '<a class="ev-thumbs" href="#events" tabindex="-1" aria-hidden="true">' + e.thumbs.map(function (src) {
        return '<img loading="lazy" src="' + esc(src) + '" alt="">';
      }).join("") + '</a><div class="ev-links"><a class="link-arrow" href="#events">' + esc(t("seeMore")) + "</a></div>";
    }
    if (e.tg) out += '<div class="ev-tg" data-tg="' + esc(e.tg) + '"></div>';
    (e.videos || (e.yt ? [{ yt: e.yt }] : [])).forEach(function (v) { out += '<div class="ev-video">' + vThumb(v, L(e.title)) + "</div>"; });
    (e.audios || []).forEach(function (src) { out += '<audio class="ev-audio" controls preload="none" src="' + esc(src) + '"></audio>'; });
    var links = (e.links || []).map(function (l) { return '<a class="link-arrow" ' + lnk(l.url) + ">" + esc(L(l.label)) + "</a>"; }).join("");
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

  function viewHome() {
    var fb = C.books.filter(function (b) { return b.featured; })[0] || C.books[0];
    var up = upcomingEvents();
    return '<section class="wrap home-intro"><div>' + photo(C.author.photoHome) + "</div>" +
      "<div><p>" + esc(t("heroIntro")) + '</p><a class="link-arrow" href="#about">' + esc(t("nav_about")) + "</a></div></section>" +
      '<section class="home-book"><div class="wrap home-book-in"><div><h2>' + esc(t("latestBook")) + "</h2>" +
      "<h3>" + esc(fb.title) + '</h3><p class="eyebrow">' + esc(bookLabel(fb)) + "</p>" + (L(fb.sub) ? '<p class="sub">' + esc(L(fb.sub)) + "</p>" : "") +
      paras(L(fb.desc)) +
      '<a class="link-arrow" href="#books">' + esc(t("allBooks")) + "</a></div>" +
      '<div class="home-book-cover">' + cover(fb) + "</div></div></section>" +
      '<section class="wrap home-articles"><div class="sec-head"><h2>' + esc(t("nav_articles")) + '</h2><a href="#articles">' + esc(t("allArticles")) + "</a></div>" +
      '<ul class="journal">' + C.articles.slice(0, 5).map(articleItem).join("") + "</ul></section>" +
      '<section class="wrap two-col">' +
      '<div class="col-main"><div class="sec-head"><h2>' + esc(t(up.length ? "upcoming" : "pastEvents")) + '</h2><a href="#events">' + esc(t("allEvents")) + "</a></div>" +
      '<ul class="events">' + (up.length ? up : pastEvents()).slice(0, 3).map(function (e) { return eventItem(e, true); }).join("") + "</ul>" +
      "</div>" +
      /* five items end level with the events column; the full list is on the events page */
      '<aside class="col-side"><div class="sec-head"><h2>' + esc(t("newsTitle")) + "</h2></div>" + newsList(C.news.slice(0, 5)) + "</aside></section>" +
      '<section class="wrap home-videos"><div class="sec-head"><h2>' + esc(t("videos")) + '</h2><a href="#videos">' + esc(t("nav_videos")) + "</a></div>" + videoGrid(C.videos.slice(0, 3)) + "</section>" +
      newsletter();
  }

  function newsList(items) {
    return '<ul class="news">' + items.map(function (n) {
      return '<li><time class="j-date" datetime="' + n.date + '">' + esc(fmtDate(n.date)) + "</time><p>" + esc(L(n.text)) + "</p></li>";
    }).join("") + "</ul>";
  }
  /* v.file: our own copy in Drive, played first; v.yt: the same video on YouTube; v.poster: its picture kept on this site */
  function vThumb(v, title) {
    var img = v.poster || (v.file ? "https://drive.google.com/thumbnail?id=" + encodeURIComponent(v.file) + "&sz=w800" : "https://i.ytimg.com/vi/" + encodeURIComponent(v.yt) + "/hqdefault.jpg");
    return '<button type="button" class="v-thumb" data-' + (v.file ? 'file-id="' + esc(v.file) : 'yt="' + esc(v.yt)) + '" aria-label="' + esc(t("watch") + ": " + title) + '">' +
      '<img loading="lazy" src="' + esc(img) + '" alt=""><span class="v-play" aria-hidden="true"></span></button>';
  }
  function videoGrid(items) {
    return '<div class="videos">' + items.map(function (v) {
      return '<figure class="video">' + vThumb(v, v.title) +
        '<figcaption><p class="eyebrow">' + (v.ch ? esc(v.ch) + " · " : "") + '<time datetime="' + v.date + '">' + esc(fmtDate(v.date)) + "</time></p>" +
        "<h3>" + esc(L(v.title)) + "</h3>" +
        (v.note ? '<p class="muted">' + esc(L(v.note)) + "</p>" : "") + "</figcaption></figure>";
    }).join("") + "</div>";
  }
  /* with max, the rest stays folded behind a "show all" button, so a growing list doesn't stretch the page */
  var listOpen = {};
  function moreLabel(id, n) { return esc(listOpen[id] ? t("showLess") : t("showAll") + " (" + n + ")"); }
  function foldList(cls, items, id, max, inner) {
    var fold = items.length > max, open = !!listOpen[id];
    return '<ul class="' + cls + '"' + (fold ? ' id="' + id + '"' : "") + ">" + items.map(function (x, i) {
      return "<li" + (fold && i >= max ? ' class="extra"' + (open ? "" : " hidden") : "") + ">" + inner(x) + "</li>";
    }).join("") + "</ul>" +
      (fold ? '<button type="button" class="btn ghost sm more" data-more="' + items.length + '" aria-controls="' + id + '" aria-expanded="' + open + '">' + moreLabel(id, items.length) + "</button>" : "");
  }
  function linkList(items, id, max) {
    return foldList("works links", items, id, max, function (x) {
      return "<h3><a " + lnk(aHref(x)) + ">" + esc(x.title || x.name) + "</a></h3>" + (x.by ? '<p class="muted">' + esc(x.by) + (x.date ? " · " + esc(x.date) : "") + "</p>" : "");
    });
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
      '<section class="wrap works-grid"><div><div class="sec-head"><h2>' + esc(t("aboutHim")) + "</h2></div>" + linkList(a.aboutHim || [], "list-about", 4) + "</div>" +
      '<div><div class="sec-head"><h2>' + esc(t("sources")) + "</h2></div>" + linkList(a.sources || [], "list-sources", 6) + "</div></section>" +
      newsletter();
  }

  /* book buttons */
  var ACT = {
    read: '<path d="M12 6.5C10 5 7 4.5 3 4.5v13c4 0 7 .5 9 2 2-1.5 5-2 9-2v-13c-4 0-7 .5-9 2zm0 0v13"/>',
    download: '<path d="M12 4v11m-4.5-4.5L12 15l4.5-4.5M5 19.5h14"/>',
    send: '<path d="M20.5 4 3.5 10.8l6.3 2.9 2.9 6.3zM9.8 13.7 20.5 4"/>',
    list: '<path d="M4 6.5h16M4 12h16M4 17.5h10"/>',
    mail: '<path d="M3.5 6h17v12.5h-17zM3.5 6.5 12 13l8.5-6.5"/>'
  };
  function actBtn(kind, url, label) {
    return '<a class="btn act act-' + kind + '" ' + lnk(url) + '><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + ACT[kind] + "</svg>" + esc(t(label)) + "</a>";
  }
  function actIcon(kind) { return '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + ACT[kind] + "</svg>"; }
  /* the button and the message line under a form that is sent by email */
  function sendBtn(label) { return '<button type="submit" class="btn act act-send">' + actIcon("send") + "<span>" + esc(t(label)) + "</span></button>"; }
  var SEND_NOTE = '<input type="text" name="_honey" class="honey" tabindex="-1" autocomplete="off" aria-hidden="true"><p class="form-note" role="status" hidden></p>';
  /* every book has both buttons: without a text "read" opens an empty book, without a file "download" says it is coming */
  function readBtn(b) { return actBtn("read", b.read || "#book-" + b.id, "read"); }
  function fileBtn(b) {
    return b.download ? actBtn("download", b.download, "download") : '<button type="button" class="btn act act-download" data-soon>' + actIcon("download") + esc(t("download")) + "</button>";
  }

  function viewBooks() {
    var list = C.books.map(function (b) {
      return '<article class="book" id="book-' + b.id + '"><div class="book-cover">' + cover(b) + (b.image ? "" : '<span class="cover-note">' + esc(t("coverNote")) + "</span>") + "</div>" +
        '<div class="book-body"><p class="eyebrow">' + esc(bookLabel(b)) + "</p>" +
        '<h2 class="book-title">' + esc(b.title) + "</h2>" + (L(b.sub) ? '<p class="sub">' + esc(L(b.sub)) + "</p>" : "") +
        paras(L(b.desc), badge(b.sample)) +
        '<div class="book-acts">' + readBtn(b) + fileBtn(b) + "</div></div></article>";
    }).join("");
    function works(arr, id) {
      return foldList("works", arr, id, 3, function (w) {
        return "<h3>" + (w.link ? "<a " + lnk(w.link) + ">" + esc(w.title) + "</a>" : esc(w.title)) + '</h3><p class="muted">' + esc(L(w.by)) + "</p>" + (w.note ? "<p>" + esc(L(w.note)) + "</p>" : "");
      });
    }
    return pageHead(t("booksTitle"), t("booksIntro")) +
      '<section class="wrap"><div class="books">' + list + "</div></section>" +
      '<div class="wrap">' + divider() + "</div>" +
      '<section class="wrap works-grid"><div><div class="sec-head"><h2>' + esc(t("translations")) + "</h2></div>" + works(C.translations, "list-translations") + "</div>" +
      '<div><div class="sec-head"><h2>' + esc(t("screenplays")) + "</h2></div>" + works(C.screenplays, "list-screenplays") + "</div></section>" +
      '<div class="wrap">' + divider() + "</div>" +
      '<section class="wrap"><div class="sec-head"><h2>' + esc(t("stories")) + '</h2></div><p class="muted">' + esc(t("storiesIntro")) + '</p>' +
      foldList("stories", C.stories || [], "list-stories", 15, function (x) {
        var alt = Object.keys(x.alt || {}).map(function (l) { return ' · <a ' + lnk(x.alt[l]) + ' lang="' + l + '" title="' + esc(C.ui[l].langName) + '">' + esc(C.ui[l].langShort) + "</a>"; }).join("");
        return "<a " + lnk(aHref(x)) + ">" + esc(x.title) + '</a><span class="muted small">' + esc(L(C.storyGenres[x.g])) + alt + "</span>"; }) + "</section>" +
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
        '<h2><a href="' + esc(aHref(a)) + '">' + esc(L(a.title)) + "</a></h2>" +
        "<p>" + esc(L(a.excerpt)) + "</p>" +
        '<div class="card-foot"><a class="link-arrow" href="' + esc(aHref(a)) + '">' + esc(t("read")) + "</a>" + (a.src ? '<span class="muted small">' + esc(a.src.length > 60 ? a.src.slice(0, 58).replace(/[\s,]+\S*$/, "") + "…" : a.src) + "</span>" : "") + badge(a.sample) + "</div></article>";
    }).join("");
    return pageHead(t("articlesTitle"), t("articlesIntro")) +
      '<section class="wrap"><div class="chips" role="group">' + chips + '</div><div class="cards">' + cards + "</div></section>" + newsletter();
  }

  function findText(id) {
    function by(list) { return (list || []).filter(function (x) { return x.id === id; })[0]; }
    var a = by(C.articles) || by(C.works), st = !a && by(C.stories), about = !a && !st && by(C.about.aboutHim);
    /* a story or a text about the author whose full text isn't here yet: a page with its details and its source */
    if (st || about) return { id: id, kind: st ? "work" : "about", title: (st || about).title, by: (st || about).by, date: (st || about).date, src: (st || about).src, extUrl: (st || about).extUrl };
    return a;
  }
  function viewArticle(id) {
    var a = findText(id);
    if (!a) return viewArticles();
    var back = a.kind === "work" ? ["#books", t("backBooks")] : a.kind === "about" ? ["#about", t("backAbout")] : ["#articles", t("back")];
    var eyebrow = a.cat ? esc(L(a.cat)) + when(a.date) : (a.by ? esc(a.by) + when(a.date) : (a.date ? '<time datetime="' + esc(a.date) + '">' + esc(fmtDate(a.date)) + "</time>" : ""));
    var others = C.articles.filter(function (x) { return x.id !== id; }).slice(0, 3);
    var body = a.file
      ? '<div class="sheet-text" id="text-body" data-file="' + esc(a.file) + '" aria-busy="true"><p class="muted">' + esc(t("loading")) + "</p></div>"
      : a.extUrl ? '<div class="sheet-text"><p class="muted">' + esc(t("textLater")) + "</p></div>" : "";
    var tl = a.lang || "uz";
    var st = (C.stories || []).filter(function (x) { return x.url === "#article-" + id; })[0];
    var altUrl = st && st.alt && st.alt[lang];
    if (a.kind === "work" && a.file) return viewReader(a, back, altUrl);
    return '<article class="paper"><div class="wrap paper-top"><a class="back" href="' + back[0] + '">' + esc(back[1]) + "</a></div>" +
      '<div class="desk" id="a4"><div class="sheet"><div class="sheet-in">' +
      '<header class="sheet-head">' + (eyebrow ? '<p class="eyebrow">' + eyebrow + "</p>" : "") +
      "<h1" + (a.lang && a.lang !== "uz" ? ' lang="' + a.lang + '"' : "") + ">" + esc(L(a.title)) + "</h1>" + badge(a.sample) +
      (a.sub ? '<p class="sub">' + esc(a.sub) + "</p>" : "") +
      (!a.auto && a.excerpt ? '<p class="lede">' + esc(L(a.excerpt)) + "</p>" : "") +
      (a.file && tl !== lang ? '<p class="muted small">' + esc(t("textIn_" + tl)) + "</p>" : "") +
      (altUrl ? '<a class="link-arrow" href="' + esc(altUrl) + '">' + esc(t("readAlt")) + "</a>" : "") + "</header>" +
      body +
      (a.src || a.extUrl ? '<footer class="sheet-end">' +
        (a.src ? '<p class="muted small">' + esc(t("srcLabel")) + ": " + esc(a.src) + "</p>" : "") +
        (a.extUrl ? '<a class="link-arrow" ' + lnk(a.extUrl) + ">" + esc(t("readSource")) + "</a>" : "") + "</footer>" : "") +
      "</div></div></div></article>" +
      '<div class="wrap">' + divider() + '</div><section class="wrap"><div class="sec-head"><h2>' + esc(t("fromJournal")) + '</h2></div><ul class="journal">' + others.map(articleItem).join("") + "</ul></section>" +
      newsletter();
  }

  /* ---------- book reader: an open book, two pages side by side (one on narrow screens) ---------- */
  function viewReader(a, back, altUrl) {
    var tl = a.lang || "uz";
    function turn(dir, key, sign) {
      return '<button type="button" class="bk-turn" data-turn="' + dir + '" aria-label="' + esc(t(key)) + '" title="' + esc(t(key)) + '">' + sign + "</button>";
    }
    var notes = (a.lang && tl !== lang ? '<p class="muted small">' + esc(t("textIn_" + tl)) + "</p>" : "") +
      (altUrl ? '<a class="link-arrow" href="' + esc(altUrl) + '">' + esc(t("readAlt")) + "</a>" : "") +
      (a.src ? '<p class="muted small">' + esc(t("srcLabel")) + ": " + esc(a.src) + "</p>" : "") +
      (a.extUrl ? '<a class="link-arrow" ' + lnk(a.extUrl) + ">" + esc(t("readSource")) + "</a>" : "");
    var book = a.book || C.books.filter(function (b) { return b.read === "#article-" + a.id; })[0];
    return '<article class="wrap reader"><div class="bk-top"><a class="back" href="' + back[0] + '">' + esc(back[1]) + "</a>" + (book ? '<div class="book-acts">' + fileBtn(book) + "</div>" : "") + "</div>" +
      '<div class="bk-stage">' + (a.file ? '<div class="bk-side-nav bk-prev">' + turn(-1, "pagePrev", "←") + "</div>" : "") + '<div class="bk" id="bk" data-id="' + esc(a.id) + '"><svg class="bk-body" id="bk-body" aria-hidden="true"></svg><div class="bk-sheet" id="bk-sheet">' +
      '<div class="bk-head" aria-hidden="true"><span>' + esc(C.author.name) + "</span><span>" + esc(L(a.title)) + "</span></div>" +
      '<div class="bk-view" id="bk-view"><div class="bk-flow" id="bk-flow" lang="' + tl + '">' +
      '<header class="bk-title"><h1>' + esc(L(a.title)) + "</h1>" + (a.sub ? '<p class="sub">' + esc(a.sub) + "</p>" : "") + (a.date ? '<p class="eyebrow">' + esc(fmtDate(a.date)) + "</p>" : "") + "</header>" +
      '<div class="bk-text" id="text-body" data-file="' + esc(a.file || "") + '"' + (a.file ? ' aria-busy="true"' : "") + '><p class="muted">' + esc(t(a.file ? "loading" : "textSoon")) + "</p></div></div></div>" +
      '<div class="bk-foot" aria-hidden="true"><span id="bk-l"></span><span id="bk-r"></span></div></div><div class="bk-fly" id="bk-fly" aria-hidden="true"></div></div>' +
      (a.file ? '<div class="bk-side-nav bk-next">' + turn(1, "pageNext", "→") + "</div>" : "") + "</div>" +
      '<div class="bk-nav"' + (a.file ? "" : " hidden") + '><input type="range" id="bk-range" min="1" value="1" aria-label="' + esc(t("page")) + '"><span class="bk-count" id="bk-count" aria-live="polite"></span></div>' +
      (notes ? '<div class="bk-notes">' + notes + "</div>" : "") + "</article>" + newsletter();
  }
  /* a book whose text is not on the site yet: the same open book, still empty */
  function viewEmptyBook(b) {
    return viewReader({ id: "book-" + b.id, book: b, title: b.title, sub: L(b.sub), file: "" }, ["#books", t("backBooks")], "");
  }
  var LINE = 29;    // line height in px; the page height is a whole number of lines
  var bk = null;    // { id, per: pages side by side, step: px per spread, pages, at: first visible page (from 0),
                    //   place: how far into the text the reader is, 0 to 1; changes only when they turn a page }
  function bkSave() { try { localStorage.setItem("read-" + bk.id, bk.place); } catch (err) {} }
  function bkSaved(id) { try { return +localStorage.getItem("read-" + id) || 0; } catch (err) { return 0; } }
  /* lay the text out in page-sized columns; keeps the reader's place when the size changes */
  function bkLayout() {
    var box = document.getElementById("bk"), flow = document.getElementById("bk-flow");
    if (!box || flow.querySelector("[aria-busy]")) return;
    var id = box.getAttribute("data-id"), place = bk && bk.id === id ? bk.place : bkSaved(id);
    bkStop();
    var W = box.querySelector(".bk-view").clientWidth, per = W >= 820 ? 2 : 1, pad = per === 2 ? 56 : W < 480 ? 22 : 48;
    var w = Math.floor((W - 2 * pad * per) / per), room = window.innerHeight - (per === 2 ? 210 : 230);
    box.className = "bk bk-" + per;
    if (box.querySelector(".bk-view").clientWidth !== W) W = box.querySelector(".bk-view").clientWidth, w = Math.floor((W - 2 * pad * per) / per); // the margins of the cover differ
    box.style.setProperty("--pad", pad + "px");
    flow.style.height = Math.floor(Math.max(406, Math.min(room, 700)) / LINE) * LINE + "px";
    flow.style.width = w * per + 2 * pad * (per - 1) + "px";
    flow.style.columnWidth = w + "px";
    flow.style.columnGap = 2 * pad + "px";
    var pages = Math.max(1, Math.round((flow.scrollWidth + 2 * pad) / (w + 2 * pad)));
    bk = { id: id, per: per, w: w, pad: pad, step: (w + 2 * pad) * per, pages: pages, at: 0, place: place };
    var range = document.getElementById("bk-range");
    range.max = Math.ceil(pages / per);
    bkShow(Math.floor(place * pages));
  }
  function bkGo(page) {
    bkShow(page);
    bk.place = bk.at ? (bk.at + bk.per / 2) / bk.pages : 0;
    bkSave();
  }
  function bkShow(page) {
    var last = Math.floor((bk.pages - 1) / bk.per) * bk.per;
    bk.at = Math.max(0, Math.min(last, Math.floor(page / bk.per) * bk.per));
    document.getElementById("bk-view").scrollLeft = 0;
    document.getElementById("bk-flow").style.transform = "translateX(" + -bk.at / bk.per * bk.step + "px)";
    var l = bk.at + 1, r = bk.per === 2 && l < bk.pages ? l + 1 : 0;
    document.getElementById("bk-l").textContent = l;
    document.getElementById("bk-r").textContent = r || "";
    document.getElementById("bk-count").textContent = l + (r ? "–" + r : "") + " / " + bk.pages;
    document.getElementById("bk-range").value = bk.at / bk.per + 1;
    Array.prototype.forEach.call(document.querySelectorAll("[data-turn]"), function (b) { b.disabled = bk.at === (b.getAttribute("data-turn") === "1" ? last : 0); });
    bkBody(last ? bk.at / last : 1);
  }
  /* the outline of a page lying open: its top and bottom edges sink towards the fold.
     x: the fold, dir: 1 for a right-hand page, -1 for a left-hand one */
  function bkShape(x, dir, W, H, y) {
    function p(f, v) { return (x + dir * f * W).toFixed(1) + " " + (y + v).toFixed(1); }
    var d = H > 600 ? 13 : 9;
    return "M" + p(0, d) + "C" + p(.05, d * .25) + " " + p(.16, 0) + " " + p(.34, 0) + "L" + p(1, d * .3) + "L" + p(1, H - d * .7) + "L" + p(.34, H - d) + "C" + p(.16, H - d) + " " + p(.05, H - d * .75) + " " + p(0, H) + "Z";
  }
  /* cover, and the pages stacked under the open one; `read` (0 to 1) moves the stack from right to left */
  function bkBody(read) {
    var box = document.getElementById("bk"), sheet = document.getElementById("bk-sheet"), svg = document.getElementById("bk-body");
    var W = sheet.offsetWidth / bk.per, H = sheet.offsetHeight, X = sheet.offsetLeft + (bk.per === 2 ? W : 0), Y = sheet.offsetTop, out = "";
    var most = Math.min(sheet.offsetLeft, box.clientWidth - sheet.offsetLeft - sheet.offsetWidth, 18) - 4;
    if (bk.per === 1) most = box.clientWidth - sheet.offsetLeft - sheet.offsetWidth - 4;
    function stack(dir, share) {
      var n = Math.max(2, Math.round((2 + (most - 2) * share) / 1.5));
      for (var k = n; k > 0; k--) out += '<path d="' + bkShape(X, dir, W + k * 1.5, H, Y + k * .55) + '" fill="' + (k % 2 ? "#f3ecdc" : "#fbf6ea") + '" stroke="#b9ab93" stroke-width=".55"/>';
    }
    if (bk.per === 2) stack(-1, read);
    stack(1, 1 - read);
    svg.innerHTML = out;
    sheet.style.clipPath = 'path("' + (bk.per === 2 ? bkShape(W, -1, W, H, 0) : "") + bkShape(bk.per === 2 ? W : 0, 1, W, H, 0) + '")';
  }
  function bkReady() { return bk && document.getElementById("bk") && !document.querySelector("#bk [aria-busy]"); }
  function bkTurn(dir) {
    if (!bkReady()) return;
    bkStop();
    var from = bk.at, to = from + dir * bk.per;
    if (to < 0 || to >= bk.pages) return;
    var still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!still) bkFly(dir, from, to);
    bkGo(to);
  }

  /* ---------- turning a page: the sheet bends as it goes over, like paper ----------
     The sheet is cut into upright strips. Each strip shows its slice of the page in front and of the next page behind,
     and stands at its own angle; the free edge goes first and the part at the fold follows, which gives the curl. */
  var fly = null;   // { frame: animation frame id }
  function bkStop() {
    if (fly) cancelAnimationFrame(fly.frame);
    fly = null;
    var el = document.getElementById("bk-fly");
    if (el) el.textContent = "";
  }
  /* a copy of page `n` (from 0) as it looks in the book; only the paragraphs on that page are copied */
  function bkFace(n) {
    var sheet = document.getElementById("bk-sheet"), flow = document.getElementById("bk-flow"), view = document.getElementById("bk-view");
    var W = sheet.offsetWidth / bk.per, H = sheet.offsetHeight, col = bk.w + 2 * bk.pad, o = flow.getBoundingClientRect();
    var left = bk.per === 2 && n % 2 === 0, face = document.createElement("div");
    face.className = "bk-face " + (left ? "bk-left" : "bk-right");
    face.style.cssText = "width:" + W + "px;height:" + H + "px;clip-path:path('" + bkShape(left ? W : 0, left ? -1 : 1, W, H, 0) + "')";
    if (n < bk.pages) {
      var all = [flow.querySelector(".bk-title")].concat(Array.prototype.slice.call(document.getElementById("text-body").children));
      var at = function (r) { return Math.round((r.left - o.left - (r.left - o.left) % col) / col); };
      var ends = function (el) { var r = el.getClientRects(); return r.length ? [at(r[0]), at(r[r.length - 1]), r[0].top - o.top] : null; };
      var lo = 0, hi = all.length - 1;
      while (lo < hi) { var mid = lo + hi >> 1, e = ends(all[mid]); if (!e || e[1] < n) lo = mid + 1; else hi = mid; }
      var first = ends(all[lo]), copy = document.createElement("div"), text = document.createElement("div");
      if (first && first[0] <= n) {
        copy.className = "bk-flow"; copy.lang = flow.lang; text.className = "bk-text";
        copy.style.cssText = "position:absolute;height:" + flow.style.height + ";width:" + bk.w + "px;column-width:" + bk.w + "px;column-gap:" + 2 * bk.pad + "px;top:" + view.offsetTop + "px;left:" + (bk.pad - (n - first[0]) * col) + "px";
        var gap = document.createElement("div"); gap.style.height = Math.max(0, first[2]) + "px"; text.appendChild(gap);
        for (var k = lo; k < all.length; k++) {
          var q = ends(all[k]);
          if (q && q[0] > n) break;
          var c = all[k].cloneNode(true);
          c.removeAttribute("id");
          if (k === lo) c.style.marginTop = 0;
          if (k - lo < 2) c.style.textIndent = getComputedStyle(all[k]).textIndent;
          text.appendChild(c);
        }
        copy.appendChild(text); face.appendChild(copy);
      }
      [[".bk-head", left ? C.author.name : document.querySelector(".bk-head span:last-child").textContent], [".bk-foot", n + 1]].forEach(function (x) {
        var line = document.createElement("div"), src = sheet.querySelector(x[0]);
        line.className = x[0].slice(1) + " bk-line"; line.textContent = x[1]; line.style.top = src.offsetTop + "px";
        face.appendChild(line);
      });
    }
    return face;
  }
  function bkFly(dir, from, to) {
    var box = document.getElementById("bk-fly"), sheet = document.getElementById("bk-sheet"), two = bk.per === 2;
    var W = sheet.offsetWidth / bk.per, H = sheet.offsetHeight, n = two ? 20 : 12, w = W / n, early = Math.min(from, to), late = Math.max(from, to);
    var front = bkFace(two ? early + 1 : early), behind = two ? bkFace(late) : document.createElement("div");
    if (!two) { behind.className = "bk-face bk-left"; behind.style.cssText = "width:" + W + "px;height:" + H + "px;clip-path:path('" + bkShape(W, -1, W, H, 0) + "')"; }
    box.style.cssText = "left:" + (sheet.offsetLeft + (two ? W : 0)) + "px;top:" + sheet.offsetTop + "px;width:" + W + "px;height:" + H + "px";
    /* the page that the book itself no longer shows, but that is still in sight until the sheet lands on it */
    var rest = null;
    if (two) { rest = bkFace(dir > 0 ? early : late + 1); rest.style.left = (dir > 0 ? -W : 0) + "px"; }
    else if (dir < 0) rest = bkFace(late);
    if (rest) box.appendChild(rest);
    var shade = document.createElement("div"); shade.className = "bk-cast"; box.appendChild(shade);
    var strips = [];
    for (var i = 0; i < n; i++) {
      var st = document.createElement("div"); st.className = "bk-strip"; st.style.width = w + "px";
      [front, behind].forEach(function (src, side) {
        var f = document.createElement("div"), page = src.cloneNode(true), dark = document.createElement("i");
        f.className = side ? "bk-side bk-back" : "bk-side";
        page.style.left = (side ? -(W - (i + 1) * w) : -i * w) + "px";
        f.appendChild(page); f.appendChild(dark); st.appendChild(f);
      });
      box.appendChild(st); strips.push(st);
    }
    var t0 = 0, time = two ? 1050 : 800;
    function pose(t) {
      if (dir < 0) t = 1 - t;
      var x = 0, z = 0, last = null;
      function shadeAt(a) { var c = Math.cos(a), d = Math.sin(a); return [.42 * d * (c > 0 ? 1 - c * .45 : 1), .3 * d]; }
      function tint(el, from, to) { el.style.background = "linear-gradient(90deg, rgba(var(--fold), " + from.toFixed(3) + "), rgba(var(--fold), " + to.toFixed(3) + "))"; }
      for (var i = 0; i < n; i++) {
        /* how far this strip has gone over, 0 to 1: the free edge first, the fold last */
        var u = Math.max(0, Math.min(1, t * 1.55 - .55 * (1 - i / (n - 1))));
        var a = Math.PI * u * u * (3 - 2 * u), now = shadeAt(a), was = last || now;
        strips[i].style.transform = "translate3d(" + x.toFixed(2) + "px,0," + z.toFixed(2) + "px) rotateY(" + (-a * 180 / Math.PI).toFixed(2) + "deg)";
        tint(strips[i].children[0].lastChild, was[0], now[0]);
        tint(strips[i].children[1].lastChild, now[1], was[1]);
        if (!two) strips[i].children[1].style.opacity = Math.max(0, Math.min(1, (1 - t) * 4)).toFixed(3); // it leaves the screen, so let it fade
        x += w * Math.cos(a); z += w * Math.sin(a); last = now;
      }
      var up = Math.min(1, z / W * 1.6);
      shade.style.transform = "scaleX(" + (x / W * 1.06).toFixed(3) + ")";
      shade.style.opacity = up.toFixed(3);
    }
    pose(0);
    fly = { pose: pose };
    fly.frame = requestAnimationFrame(function step(now) {
      if (!fly) return;
      t0 = t0 || now;
      var t = (now - t0) / time;
      if (t >= 1) { bkStop(); return; }
      pose(t);
      fly.frame = requestAnimationFrame(step);
    });
  }
  window.addEventListener("resize", function () { if (bkReady()) bkLayout(); });
  document.addEventListener("input", function (e) { if (e.target.id === "bk-range" && bkReady()) bkGo((e.target.value - 1) * bk.per); });
  document.addEventListener("keydown", function (e) {
    if (!bkReady() || e.altKey || e.ctrlKey || e.metaKey || /^(INPUT|TEXTAREA)$/.test(e.target.tagName)) return;
    var dir = e.key === "ArrowRight" || e.key === "PageDown" ? 1 : e.key === "ArrowLeft" || e.key === "PageUp" ? -1 : 0;
    if (dir) { e.preventDefault(); bkTurn(dir); }
  });
  var touchX = null, touchY = 0;
  document.addEventListener("touchstart", function (e) {
    touchX = e.touches.length === 1 && e.target.closest("#bk") ? e.touches[0].clientX : null; touchY = e.touches[0].clientY;
  }, { passive: true });
  document.addEventListener("touchend", function (e) {
    if (touchX === null) return;
    var dx = e.changedTouches[0].clientX - touchX, dy = e.changedTouches[0].clientY - touchY;
    touchX = null;
    if (Math.abs(dx) > 45 && Math.abs(dx) > 2 * Math.abs(dy) && !String(window.getSelection())) bkTurn(dx < 0 ? 1 : -1);
  });
  /* "find in page" scrolls the hidden overflow: turn to the page it found instead */
  document.addEventListener("scroll", function (e) {
    if (e.target.id !== "bk-view" || !e.target.scrollLeft || !bkReady()) return;
    bkGo(bk.at + Math.ceil(e.target.scrollLeft / bk.step) * bk.per);
  }, true);

  /* ---------- articles: A4 sheets one under another, read by scrolling down (one long sheet on phones) ---------- */
  var a4 = null;    // { box, parts: the untouched blocks of the article in order, narrow }
  function a4Narrow() { return window.matchMedia("(max-width: 860px)").matches; }
  function a4Start() {
    var box = document.getElementById("a4");
    if (!box || box.querySelector("[aria-busy]")) return;
    var parts = [], page = box.querySelector(".sheet-in");
    Array.prototype.forEach.call(page.children, function (el) {
      if (!el.classList.contains("sheet-text")) { parts.push(el); return; }
      Array.prototype.forEach.call(el.childNodes, function (n) {
        if (n.nodeType === 1) parts.push(n);
        else if (n.nodeType === 3 && n.textContent.trim()) { var p = document.createElement("p"); p.textContent = n.textContent; parts.push(p); }
      });
    });
    a4 = { box: box, parts: parts };
    /* a picture takes its place on a sheet only once its size is known */
    parts.forEach(function (el) {
      Array.prototype.forEach.call(el.tagName === "IMG" ? [el] : el.querySelectorAll("img"), function (im) {
        var probe = new Image();
        probe.onload = function () { im.width = probe.naturalWidth; im.height = probe.naturalHeight; if (a4 && a4.box === box) a4Layout(); };
        probe.src = im.src; im.removeAttribute("loading");
      });
    });
    a4Layout();
    if (document.fonts) document.fonts.ready.then(function () { if (a4 && a4.box === box) a4Layout(); });
  }
  function a4Layout() {
    if (!document.contains(a4.box)) { a4 = null; return; }
    var y = window.scrollY, narrow = a4.narrow = a4Narrow(), sheets = document.createElement("div"), page;
    a4.box.style.minHeight = a4.box.offsetHeight + "px"; // keeps the scroll position while the sheets are rebuilt
    a4.box.textContent = "";
    a4.box.appendChild(sheets);
    function add() {
      var sh = document.createElement("div"); sh.className = "sheet" + (narrow ? " sheet-long" : "");
      page = document.createElement("div"); page.className = "sheet-in";
      sh.appendChild(page); sheets.appendChild(sh);
    }
    add();
    a4.parts.forEach(function (part) {
      var el = part.cloneNode(true);
      page.appendChild(el);
      while (!narrow && el && el.getBoundingClientRect().bottom > page.getBoundingClientRect().bottom + 1) {
        var rest = a4Split(el, page.getBoundingClientRect().bottom);
        if (!rest) {
          if (el === page.firstChild) break; // nothing smaller to move
          rest = document.createDocumentFragment();
          var before = el.previousElementSibling;
          if (before && before !== page.firstChild && a4Heading(before)) rest.appendChild(before);
          rest.appendChild(el);
        } else el = rest;
        add();
        page.appendChild(rest);
      }
    });
    var all = sheets.children;
    if (all.length > 1) Array.prototype.forEach.call(all, function (sh, i) {
      var n = document.createElement("p"); n.className = "sheet-no"; n.textContent = i + 1 + " / " + all.length;
      n.setAttribute("aria-label", t("page") + " " + n.textContent); sh.appendChild(n);
    });
    a4.box.style.minHeight = "";
    if (window.scrollY !== y) window.scrollTo(0, y);
  }
  /* a heading, or a short paragraph wholly in bold, stays with the text that follows it */
  function a4Heading(el) {
    var one = el.children.length === 1 && el.firstElementChild;
    return /^H\d$/.test(el.tagName) || !!one && one.tagName === "STRONG" && el.textContent.length < 120 && one.textContent.trim() === el.textContent.trim();
  }
  /* cut a block at the last line that fits above `limit`; returns the part for the next sheet, or null if it can't be cut */
  function a4Split(el, limit) {
    if (!/^(P|UL|OL|BLOCKQUOTE|DIV)$/.test(el.tagName)) return null;
    var walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), texts = [], total = 0, n, r = document.createRange();
    while ((n = walk.nextNode())) { texts.push([n, total]); total += n.length; }
    function spot(i) { var k = texts.length - 1; while (k && texts[k][1] > i) k--; return [texts[k][0], i - texts[k][1]]; }
    /* a collapsed space has no box of its own, so look on to the next letter that has one */
    function rect(i) {
      for (; i < total; i++) { var s = spot(i), q; r.setStart(s[0], s[1]); r.setEnd(s[0], s[1] + 1); q = r.getClientRects(); if (q.length && q[q.length - 1].width) return q[q.length - 1]; }
      return null;
    }
    function firstBelow(y) {
      var lo = 0, hi = total;
      while (lo < hi) { var mid = lo + hi >> 1, q = rect(mid); if (!q || q.bottom > y) hi = mid; else lo = mid + 1; }
      return lo;
    }
    if (!total) return null;
    var line = parseFloat(getComputedStyle(el).lineHeight), box = el.getBoundingClientRect(), at = firstBelow(limit), cut = rect(at);
    if (!cut) return null;
    /* never a single line alone at the head or the foot of a sheet */
    if (box.bottom - cut.top < line * 1.5) { at = firstBelow(cut.top - line * .5); cut = rect(at); }
    if (!at || !cut || cut.top - box.top < line * 1.5 && el !== el.parentNode.firstChild) return null;
    var s = spot(at), tail = document.createRange();
    tail.setStart(s[0], s[1]); tail.setEndAfter(el);
    var atBreak = !s[1] && s[0].previousSibling && s[0].previousSibling.nodeName === "BR", rest = tail.extractContents().firstChild;
    rest.classList.add("cont");
    if (el.tagName === "P" && !atBreak) el.classList.add("cut");
    if (/^[OU]L$/.test(el.tagName)) {
      var last = el.lastElementChild, whole = last && !last.textContent.trim();
      if (whole) last.remove(); else if (rest.firstElementChild) rest.firstElementChild.style.listStyle = "none";
      if (el.tagName === "OL") rest.start = el.start + el.children.length - (whole ? 0 : 1);
    }
    return rest;
  }
  window.addEventListener("resize", function () { if (a4 && a4.narrow !== a4Narrow()) a4Layout(); });

  /* ---------- full texts (texts/<id>.js, loaded on demand) ---------- */
  var TEXTS = {};
  function fillText(id) {
    var el = document.getElementById("text-body");
    if (!el || el.getAttribute("data-file") !== id) return;
    el.innerHTML = TEXTS[id] ? TEXTS[id].html : '<p class="muted">' + esc(t("loadFail")) + "</p>";
    el.removeAttribute("aria-busy");
    if (document.getElementById("bk")) {
      /* a paragraph that is only a chapter number is set apart like a heading */
      Array.prototype.forEach.call(el.querySelectorAll("p"), function (p) { if (/^\s*\d{1,2}\.?\s*$/.test(p.textContent)) p.className = "bk-num"; });
      bkLayout();
      if (document.fonts) document.fonts.ready.then(bkLayout);
      Array.prototype.forEach.call(el.querySelectorAll("img"), function (im) { im.loading = "eager"; im.addEventListener("load", bkLayout); });
    } else a4Start();
  }
  window.SITE_TEXT = function (id, data) { TEXTS[id] = data; fillText(id); };
  function loadText(id, done) {
    if (TEXTS[id]) { fillText(id); if (done) done(); return; }
    var sc = document.createElement("script");
    sc.src = "texts/" + encodeURIComponent(id) + ".js?v=10";
    sc.onerror = function () { fillText(id); if (done) done(); };
    if (done) sc.onload = done;
    document.head.appendChild(sc);
  }

  function viewEvents() {
    return pageHead(t("eventsTitle")) +
      '<section class="wrap two-col"><div class="col-main">' +
      (upcomingEvents().length ? '<div class="sec-head"><h2>' + esc(t("upcoming")) + '</h2></div><ul class="events big">' + upcomingEvents().map(function (e) { return eventItem(e); }).join("") + "</ul>" : "") +
      (pastEvents().length ? '<div class="sec-head' + (upcomingEvents().length ? " mt" : "") + '"><h2>' + esc(t("pastEvents")) + '</h2></div><ul class="events big">' + pastEvents().map(function (e) { return eventItem(e); }).join("") + "</ul>" : "") + "</div>" +
      '<aside class="col-side"><div class="sec-head"><h2>' + esc(t("newsTitle")) + "</h2></div>" + newsList(C.news) + "</aside></section>" + newsletter();
  }

  function viewVideos() {
    return pageHead(t("videosTitle"), t("videosIntro")) +
      '<section class="wrap media-sec media-last">' + videoGrid(C.videos || []) + "</section>" + newsletter();
  }
  /* ---------- recordings: podcast-like cards in rows that move sideways, a list of all, and one player at the foot ---------- */
  var au = { el: null, at: -1, frame: 0 };  // at: index of the chosen recording in C.audios
  function auArt(x) {
    var n = C.audios.indexOf(x), name = /Saodat/.test(x.title) ? "Saodat asri qissalari" : /Qiyomat/.test(x.title) ? "Qiyomat" : "";
    if (name) return '<span class="pc-type' + (name.length > 9 ? " alt" : "") + '">' + name + "</span>";
    if (/^„Bu kunlar/.test(x.title)) return '<img src="images/covers/bu-kunlar.jpg" alt="" loading="lazy">';
    return '<img src="images/' + (n % 2 ? "author.jpg" : "author-home.jpg") + '" alt="" loading="lazy">';
  }
  /* a drawn sound wave, always the same for the same title */
  function auWave(x) {
    var h = 7, out = "", k;
    for (k = 0; k < x.title.length; k++) h = (h * 31 + x.title.charCodeAt(k)) >>> 0;
    for (k = 0; k < 48; k++) { h = (h * 1103 + 12345) % 1000003; out += '<i style="height:' + Math.round(16 + 84 * Math.pow(h % 1000 / 1000, 1.4)) + '%"></i>'; }
    return '<span class="pc-wave" aria-hidden="true">' + out + "</span>";
  }
  function auTime(s) { s = Math.floor(s || 0); var h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60; return (h ? h + ":" + ("0" + m).slice(-2) : m) + ":" + ("0" + s % 60).slice(-2); }
  function auCard(x) {
    var n = C.audios.indexOf(x);
    return '<li class="pc" data-au-card="' + n + '"><div class="pc-art">' + auArt(x) + '</div><div class="pc-body"><p class="eyebrow">' + (x.ch ? esc(x.ch) + " · " : "") + '<time datetime="' + x.date + '">' + esc(fmtDate(x.date)) + "</time></p><h3>" + esc(x.title) + "</h3>" +
      (x.note ? '<p class="muted pc-note">' + esc(L(x.note)) + "</p>" : "") +
      '<div class="pc-play">' + (x.mp3 ? '<button type="button" class="pc-btn" data-au="' + n + '" aria-label="' + esc(t("listenOn") + ": " + x.title) + '"></button>' + auWave(x) + '<span class="pc-time"></span>'
        : '<span class="pc-btn" aria-hidden="true"></span>' + auWave(x) + '<span class="pc-soon">' + esc(t("auSoon")) + "</span>") + "</div></div></li>";
  }
  function viewAudios() {
    var all = C.audios || [];
    var rows = ["talk", "book", "tr", "about"].map(function (g) {
      var list = all.filter(function (x) { return (x.g || "talk") === g; }), id = "pcs-" + g;
      if (!list.length) return "";
      return '<div class="sec-head mt"><h2>' + esc(t("au_" + g)) + '</h2><span class="pc-nav" data-for="' + id + '" hidden><button type="button" class="bk-turn" data-slide="-1" aria-label="' + esc(t("pagePrev")) + '">←</button><button type="button" class="bk-turn" data-slide="1" aria-label="' + esc(t("pageNext")) + '">→</button></span></div>' +
        '<ul class="pcs" id="' + id + '" tabindex="0" aria-label="' + esc(t("au_" + g)) + '">' + list.map(auCard).join("") + "</ul>";
    }).join("");
    return pageHead(t("audiosTitle"), t("audiosIntro")) + '<section class="wrap media-sec media-last">' +
      '<button type="button" class="btn act pl-tog" id="pl-tog" aria-expanded="false" aria-controls="pl-list">' + actIcon("list") + esc(t("allRec")) + " (" + all.length + ")</button>" +
      '<ol class="pl-list" id="pl-list" hidden>' + all.map(function (x, n) {
        var inner = '<span class="pl-n">' + (n + 1) + '</span><span class="pl-title">' + esc(x.title) + '</span><span class="pl-ch">' + esc(x.ch) + '</span><span class="pl-d">' + esc(x.mp3 ? fmtDate(x.date) : t("auSoon")) + "</span>";
        return "<li>" + (x.mp3 ? '<button type="button" data-au="' + n + '">' + inner + "</button>" : '<div class="pl-off">' + inner + "</div>") + "</li>";
      }).join("") + "</ol>" + rows + "</section>" + newsletter();
  }
  /* arrows of a row: shown when the cards don't all fit */
  function auArrows() {
    Array.prototype.forEach.call(document.querySelectorAll(".pc-nav"), function (nav) {
      var row = document.getElementById(nav.getAttribute("data-for")), max = row.scrollWidth - row.clientWidth;
      nav.hidden = max < 4;
      nav.children[0].disabled = row.scrollLeft < 4;
      nav.children[1].disabled = row.scrollLeft > max - 4;
    });
  }
  /* the player stays while the visitor moves between pages */
  function auBar() {
    var bar = document.getElementById("au-bar"), x = C.audios[au.at];
    if (!bar) { bar = document.createElement("section"); bar.id = "au-bar"; bar.className = "pl"; document.body.appendChild(bar); }
    if (bar.getAttribute("data-key") === au.at + lang) return;
    bar.setAttribute("data-key", au.at + lang); bar.setAttribute("aria-label", t("nav_audios"));
    bar.innerHTML = '<input type="range" id="au-seek" min="0" max="1000" value="0" aria-label="' + esc(t("auSeek")) + '"><div class="pl-art">' + auArt(x) + '</div><div class="pl-t"><b>' + esc(x.title) + "</b><span>" + esc(x.ch) + "</span></div>" +
      '<button type="button" class="pl-skip" data-skip="-15" aria-label="' + esc(t("auBack")) + '">−15</button><button type="button" class="pc-btn" data-au="' + au.at + '"></button><button type="button" class="pl-skip" data-skip="15" aria-label="' + esc(t("auFwd")) + '">+15</button>' +
      '<span class="pl-live" aria-hidden="true">' + new Array(57).join("<i></i>") + '</span><span class="pc-time"></span><button type="button" class="pl-x" id="au-close" aria-label="' + esc(t("close")) + '">×</button>';
  }
  function auPlay(n) {
    var a = au.el;
    if (!a) {
      a = au.el = new Audio(); a.preload = "none";
      ["play", "pause", "ended", "timeupdate", "loadedmetadata", "waiting", "playing"].forEach(function (ev) { a.addEventListener(ev, auSync); });
      a.addEventListener("error", function () { if (au.at > -1) { toast(t("auFail")); auSync(); } });
    }
    if (n === au.at && !a.error) { if (a.paused) auStart(); else a.pause(); return; }
    au.at = n; a.src = C.audios[n].mp3;
    if (navigator.mediaSession && window.MediaMetadata) navigator.mediaSession.metadata = new MediaMetadata({ title: C.audios[n].title, artist: C.author.name, album: C.audios[n].ch });
    auStart();
  }
  function auStart() { var p = au.el.play(); if (p) p.catch(function () {}); auSync(); } // a failure is reported by the "error" event
  function auClose() {
    au.at = -1; au.el.pause(); au.el.removeAttribute("src"); au.el.load();
    var bar = document.getElementById("au-bar"); if (bar) bar.remove();
    document.documentElement.classList.remove("has-player"); auSync();
  }
  function auSync() {
    var a = au.el; if (!a) return;
    var on = !a.paused && !a.error, dur = isFinite(a.duration) ? a.duration : 0, part = dur ? a.currentTime / dur : 0;
    if (au.at > -1) { auBar(); document.documentElement.classList.add("has-player"); }
    var time = auTime(a.currentTime) + (dur ? " / " + auTime(dur) : "");
    Array.prototype.forEach.call(document.querySelectorAll("[data-au]"), function (b) {
      var mine = +b.getAttribute("data-au") === au.at, x = C.audios[+b.getAttribute("data-au")];
      b.classList.toggle("is-on", mine); b.classList.toggle("is-playing", mine && on);
      if (b.classList.contains("pc-btn")) b.setAttribute("aria-label", t(mine && on ? "auPause" : "listenOn") + ": " + x.title);
    });
    Array.prototype.forEach.call(document.querySelectorAll("[data-au-card]"), function (c) {
      var mine = +c.getAttribute("data-au-card") === au.at, tm = c.querySelector(".pc-time");
      c.classList.toggle("on", mine);
      if (tm) tm.textContent = mine ? time : "";
      if (mine || c.querySelector(".p")) Array.prototype.forEach.call(c.querySelectorAll(".pc-wave i"), function (i, k) { i.className = mine && k / 48 < part ? "p" : ""; });
    });
    var bar = document.getElementById("au-bar");
    if (bar) {
      bar.querySelector(".pc-time").textContent = time;
      var seek = document.getElementById("au-seek"); if (document.activeElement !== seek || !seek.matches(":active")) seek.value = part * 1000;
      seek.style.setProperty("--part", part * 100 + "%");
    }
    if (on && !au.frame && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) au.frame = requestAnimationFrame(auBeat);
  }
  /* the moving rhythm. It is drawn, not measured: the radio stations' servers don't let the site read the sound itself */
  function auBeat() {
    au.frame = 0;
    var a = au.el, live = document.querySelectorAll(".pl-live i"), on = a && !a.paused && !a.error && a.readyState > 2, now = a ? a.currentTime : 0;
    function level(k) { var s = k * .05, r = Math.abs(Math.sin(k * 127.1) * 43758.5) % 1, beat = Math.pow(Math.abs(Math.sin(s * 5.2)), 3); return Math.max(0, Math.sin(s * 1.5) + .62) / 1.62 * (.18 + .5 * beat + .45 * r * (.4 + beat)); }
    for (var i = 0; i < live.length; i++) live[i].style.height = (on ? 6 + 94 * Math.min(1, level(Math.floor(now / .05) - live.length + i + 200)) : 6) + "%";
    if (a && !a.paused && !a.error) au.frame = requestAnimationFrame(auBeat);
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-au], [data-skip], [data-slide], #au-close, #pl-tog");
    if (!b) return;
    if (b.id === "au-close") auClose();
    else if (b.id === "pl-tog") { var list = document.getElementById("pl-list"); list.hidden = !list.hidden; b.setAttribute("aria-expanded", !list.hidden); }
    else if (b.hasAttribute("data-au")) auPlay(+b.getAttribute("data-au"));
    else if (b.hasAttribute("data-skip")) { if (au.el.duration) au.el.currentTime = Math.max(0, Math.min(au.el.duration, au.el.currentTime + +b.getAttribute("data-skip"))); }
    else { var row = document.getElementById(b.parentNode.getAttribute("data-for")); row.scrollBy({ left: b.getAttribute("data-slide") * row.clientWidth, behavior: "smooth" }); }
  });
  document.addEventListener("input", function (e) { if (e.target.id === "au-seek" && au.el.duration) au.el.currentTime = e.target.value / 1000 * au.el.duration; });
  document.addEventListener("scroll", function (e) { if (e.target.classList && e.target.classList.contains("pcs")) auArrows(); }, true);
  window.addEventListener("resize", auArrows);

  function viewContact() {
    return pageHead(t("contactTitle"), t("contactIntro")) +
      '<section class="wrap contact-grid"><div class="contact-info">' +
      '<h2 class="h-small">' + esc(t("emailLabel")) + '</h2><div class="email-row"><a class="email" id="email-text" href="mailto:' + esc(C.author.email) + '">' + esc(C.author.email) + "</a>" +
      '<button type="button" class="btn ghost sm" id="copy-email">' + esc(t("copy")) + "</button></div>" +
      '<h2 class="h-small">' + esc(t("socialTitle")) + "</h2>" + shareBar("share share-big") + socialsList("social-list") + "</div>" +
      '<form class="contact-form" id="contact-form" novalidate>' +
      '<label for="c-name">' + esc(t("fName")) + '</label><input id="c-name" type="text" required>' +
      '<label for="c-email">' + esc(t("fEmail")) + '</label><input id="c-email" type="email" autocomplete="email" required>' +
      '<label for="c-msg">' + esc(t("fMsg")) + '</label><textarea id="c-msg" rows="6" required></textarea>' +
      sendBtn("fSend") + SEND_NOTE + "</form></section>";
  }

  /* the menu is a side panel on phones (see .nav in the narrow-screen styles) */
  function menuOpen(open) {
    var btn = document.querySelector(".menu-btn");
    if (!btn || (btn.getAttribute("aria-expanded") === "true") === open) return;
    btn.setAttribute("aria-expanded", open);
    document.documentElement.classList.add("nav-used");
    document.documentElement.classList.toggle("nav-open", open);
    if (open) document.querySelector(".nav-x").focus(); else btn.focus();
  }

  /* ---------- router ---------- */
  function bookById(id) { return C.books.filter(function (b) { return b.id === id; })[0]; }
  function currentRoute() {
    var h = (location.hash || "").replace(/^#/, "");
    if (h === "media") h = "videos"; // old links
    if (h === "social") h = "contact"; // the accounts are listed there
    var b = /^book-/.test(h) && bookById(h.slice(5));
    if (b) return /^#article-/.test(b.read || "") ? b.read.slice(1) : h;
    if (NAV.indexOf(h) > -1 || /^article-[\w-]+$/.test(h)) return h;
    return "home";
  }
  var lastRoute = null;
  function render() {
    var route = currentRoute();
    var view;
    if (route.indexOf("article-") === 0) view = viewArticle(route.slice(8));
    else if (route.indexOf("book-") === 0) view = viewEmptyBook(bookById(route.slice(5)));
    else view = ({ home: viewHome, about: viewAbout, books: viewBooks, articles: viewArticles, videos: viewVideos, audios: viewAudios, events: viewEvents, contact: viewContact })[route]();
    document.documentElement.lang = lang;
    document.documentElement.classList.remove("nav-open");
    document.getElementById("app").innerHTML = '<div class="page">' + header(route) + '<main id="main">' + view + "</main></div>" + footer();
    auArrows(); auSync();
    /* Telegram post embeds (photo albums) need a real <script> element */
    Array.prototype.forEach.call(document.querySelectorAll("[data-tg]"), function (el) {
      var sc = document.createElement("script"); sc.async = true; sc.src = "https://telegram.org/js/telegram-widget.js?22";
      sc.setAttribute("data-telegram-post", el.getAttribute("data-tg")); sc.setAttribute("data-width", "100%"); sc.setAttribute("data-userpic", "false");
      el.appendChild(sc);
    });
    var tb = document.getElementById("text-body");
    if (tb && !tb.getAttribute("data-file")) bkLayout();
    else if (tb) loadText(tb.getAttribute("data-file"));
    else a4Start();
    var base = route.indexOf("article-") === 0 ? "articles" : route.indexOf("book-") === 0 ? "books" : route;
    var at = route.indexOf("article-") === 0 ? findText(route.slice(8)) : null;
    if (at && at.file) { document.title = L(at.title) + " · " + C.author.name; lastRoute !== route && window.scrollTo(0, 0); lastRoute = route; return; }
    var empty = route.indexOf("book-") === 0 && bookById(route.slice(5));
    document.title = (base === "home" ? "" : (empty ? empty.title : t("nav_" + base)) + " · ") + C.author.name;
    if (lastRoute !== null && lastRoute !== route) window.scrollTo(0, 0);
    lastRoute = route;
  }

  document.addEventListener("click", function (e) { if (e.target.closest("[data-soon]")) toast(t("fileSoon")); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") menuOpen(false); });
  document.addEventListener("click", function (e) {
    var mn = e.target.closest("[data-menu], .nav a");
    if (mn) menuOpen(mn.getAttribute("data-menu") === "1");
    var b = e.target.closest("[data-lang]");
    if (b) { lang = b.getAttribute("data-lang"); try { localStorage.setItem("site-lang", lang); } catch (err) {} render(); return; }
    var c = e.target.closest("[data-cat]");
    if (c) { activeCat = c.getAttribute("data-cat") || null; render(); return; }
    var m = e.target.closest("[data-more]");
    if (m) {
      var id = m.getAttribute("aria-controls"), open = listOpen[id] = !listOpen[id];
      Array.prototype.forEach.call(document.querySelectorAll("#" + id + " .extra"), function (li) { li.hidden = !open; });
      m.setAttribute("aria-expanded", open); m.innerHTML = moreLabel(id, m.getAttribute("data-more"));
      if (!open) document.getElementById(id).parentNode.scrollIntoView({ block: "nearest" });
      return;
    }
    var rd = e.target.closest(".act-read");
    if (rd && !e.ctrlKey && !e.metaKey && !e.shiftKey) {
      /* fetch the text first and say so on the button, then open the book */
      var work = findText(rd.getAttribute("href").slice(9));
      if (!work || !work.file || TEXTS[work.file]) return;
      e.preventDefault();
      if (rd.classList.contains("busy")) return;
      rd.classList.add("busy"); rd.setAttribute("aria-busy", "true");
      rd.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="7.2"/></svg>' + esc(t("opening"));
      loadText(work.file, function () { if (document.contains(rd)) location.hash = rd.getAttribute("href"); });
      return;
    }
    var tn = e.target.closest("[data-turn]");
    if (tn) { bkTurn(+tn.getAttribute("data-turn")); return; }
    if (e.target.closest("[data-later]")) { toast(t("linkLater")); return; }
    var g = e.target.closest("[data-gal]");
    if (g) { openGallery(g.getAttribute("data-gal").split("|"), +g.getAttribute("data-i")); return; }
    var v = e.target.closest("[data-yt], [data-file-id]");
    if (v) { var id = v.getAttribute("data-yt"), own = v.getAttribute("data-file-id"); var f = document.createElement("iframe"); f.src = own ? "https://drive.google.com/file/d/" + encodeURIComponent(own) + "/preview" : "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(id) + "?autoplay=1"; f.title = v.getAttribute("aria-label"); f.allow = "autoplay; encrypted-media; picture-in-picture"; f.allowFullscreen = true; v.replaceWith(f); return; }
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
  /* ---------- forms: sent to the author's inbox through FormSubmit (formsubmit.co) ----------
     It works once the author has clicked the link in the confirmation email that the first message triggers. */
  function formNote(f, kind, text, mail) {
    var el = f.querySelector(".form-note");
    el.className = "form-note is-" + kind; el.hidden = !text;
    el.innerHTML = esc(text) + (mail ? ' <a href="mailto:' + esc(C.author.email) + '">' + esc(C.author.email) + "</a>" : "");
  }
  function mailLooksRight(m) { return /^[^\s@,;<>()"]+@([a-z0-9\u00a1-\uffff-]+\.)+[a-z\u00a1-\uffff]{2,}$/i.test(m) && !/\.\.|^\.|\.@/.test(m); }
  /* does the part after @ exist? Only that part is looked up. When the look-up itself fails, the address passes. */
  function mailDomainExists(m) {
    var stop = window.AbortController ? new AbortController() : null;
    if (stop) setTimeout(function () { stop.abort(); }, 4000);
    return fetch("https://dns.google/resolve?type=MX&name=" + encodeURIComponent(m.split("@").pop()), stop ? { signal: stop.signal } : {})
      .then(function (r) { return r.json(); })
      .then(function (d) { return d.Status !== 3 && !(d.Answer || []).some(function (x) { return /^0 \.$/.test(x.data); }); })
      .catch(function () { return true; });
  }
  /* a loose comparison: any part of the name, in either alphabet, found in the address */
  function nameInMail(name, mail) {
    var cyr = { а: "a", б: "b", в: "v", г: "g", д: "d", е: "e", ё: "yo", ж: "j", з: "z", и: "i", й: "y", к: "k", л: "l", м: "m", н: "n", о: "o", п: "p", р: "r", с: "s", т: "t", у: "u", ф: "f", х: "x", ц: "ts", ч: "c", ш: "s", щ: "s", ъ: "", ы: "i", ь: "", э: "e", ю: "yu", я: "ya", ў: "o", қ: "q", ғ: "g", ҳ: "h" };
    function flat(s) {
      return s.toLowerCase().replace(/[\u0400-\u04ff]/g, function (c) { return c in cyr ? cyr[c] : c; }).normalize("NFD").replace(/[\u0300-\u036f]/g, "")
        .replace(/ı/g, "i").replace(/sh|ş/g, "s").replace(/ch/g, "c").replace(/kh/g, "x").replace(/[hx]/g, "h").replace(/[^a-z0-9 ]/g, "");
    }
    var box = flat(mail.split("@")[0]).replace(/ /g, "");
    return flat(name).split(" ").some(function (w) { return w.length > 1 && box.indexOf(w.slice(0, 4)) > -1; });
  }
  function sendForm(f, label, data, okText, failText, noMail, withMail) {
    var btn = f.querySelector(".act-send"), word = btn.querySelector("span");
    function done(kind, text, mail) {
      btn.disabled = false; btn.classList.remove("busy"); word.textContent = t(label);
      formNote(f, kind, text, mail);
      if (kind === "ok") f.reset();
    }
    btn.disabled = true; btn.classList.add("busy"); word.textContent = t("fSending"); formNote(f, "", "");
    mailDomainExists(data.email).then(function (ok) {
      if (!ok) { done("bad", noMail); return; }
      data._template = "table";
      return fetch("https://formsubmit.co/ajax/" + encodeURIComponent(C.author.email), { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(data) })
        .then(function (r) { return r.json().then(function (d) { if (!r.ok || String(d.success) !== "true") throw new Error("not sent"); }); })
        .then(function () { done("ok", okText); });
    }).catch(function () { done("bad", failText, withMail); });
  }
  document.addEventListener("submit", function (e) {
    e.preventDefault();
    var f = e.target, news = f.id === "nl-form";
    if (!news && f.id !== "contact-form") return;
    if (f.querySelector(".act-send").disabled || f.querySelector(".honey").value) return;
    var em = f.querySelector('[type="email"]').value.trim();
    if (news) {
      if (!mailLooksRight(em)) { formNote(f, "bad", t("nlBad")); return; }
      sendForm(f, "nlButton", { _subject: "Yangi obunaçi: " + em, email: em, "Til": lang }, t("nlDone"), t("nlFail"), t("nlBad"));
      return;
    }
    var nm = f.querySelector("#c-name").value.trim(), msg = f.querySelector("#c-msg").value.trim();
    if (!nm || !em || !msg) { formNote(f, "bad", t("fEmpty")); return; }
    if (!mailLooksRight(em)) { formNote(f, "bad", t("fBadMail")); f.querySelector("#c-email").focus(); return; }
    if (!nameInMail(nm, em) && f.getAttribute("data-sure") !== nm + em) { f.setAttribute("data-sure", nm + em); formNote(f, "ask", t("fMatch")); return; }
    sendForm(f, "fSend", { _subject: "Saytdan xabar: " + nm, name: nm, email: em, message: msg }, t("fDone"), t("fFail"), t("fNoMail"), true);
  });
  window.addEventListener("hashchange", render);
  render();
})();
