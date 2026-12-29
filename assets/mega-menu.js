/* Rockson funnel mega menu — Phase 1 (28-12-2026)
   Project tab > category > product. Catalogue names unchanged.
   DOM methods only (no innerHTML), per site security rule. */
(function () {
  "use strict";
  var DATA = {
    "travel.html": { label: "Tours & Travels", kind: "Services", cats: [
      ["Umrah Packages", [["7 Days Umrah","travel-packages.html"],["10 Days Umrah","travel-packages.html"],["15 Days Umrah","travel-packages.html"],["21 Days Umrah","travel-packages.html"],["28 Days Umrah","travel-packages.html"],["Economy Package","umrah-economy-package.html"],["Silver Package","umrah-silver-package.html"],["Diamond Package","umrah-diamond-package.html"]]],
      ["Visit Visa — 17 Countries", [["Malaysia Visit Visa","travel-visa.html"],["Sri Lanka Visit Visa","travel-visa.html"],["All Visit Visa Countries","travel-visa.html"]]],
      ["Air Tickets & Hotels", [["Air Tickets","flights.html"],["Hotel Booking","hotel-arrangements.html"],["Airport Transfers","transportation-airport-transfers.html"]]],
      ["Study & Hajj", [["Study in Europe","travel-services.html"],["Hajj Guidance Only","hajj-guidance.html"],["Umrah Guide","umrah-guide.html"]]]
    ]},
    "enterprises.html": { label: "Enterprises", kind: "Products", cats: [
      ["Rice", [["Inam Silver","product-silver.html"],["Soghat-e-Elahi","product-soghat.html"],["Inam Rawayati","product-rawayati.html"],["Inam Premium","product-premium.html"],["Inam Deluxe","product-deluxe.html"],["Inam Supreme","product-supreme.html"],["Inam Gold","product-gold.html"],["Inam Classic","product-classic.html"],["Inam Satrangi","product-satrangi.html"],["Inam Short Grain","product-shortgrain.html"],["Inam Kasturi","product-kasturi.html"],["Inam Yadgar","product-yadgar.html"],["Inam B-2","product-b2.html"],["Yadgar 386","product-yadgar386.html"],["Inam B-1","product-b1.html"]]],
      ["Atta", [["Chakki Atta","product-chakki.html"],["Multigrain Atta","product-multigrain.html"]]],
      ["Daal & Chana", [["Dal Chana Bareek","grain-dal-chana-bareek.html"],["Dal Chana Medium","grain-dal-chana-medium.html"],["Kala Chana Supreme","grain-kala-chana-supreme.html"],["Cheeko Mota VIP","grain-cheeko-mota-vip.html"],["Sindhi Moro","grain-sindhi-moro.html"],["Moos Chani","grain-moos-chani.html"],["Safed Chana 09MM","grain-safed-chana-09mm.html"]]],
      ["Grains — Mash / Moong / Masoor", [["Dal Masoor Kori","grain-dal-masoor-kori.html"],["Dal Masoor Desi","grain-dal-masoor-desi.html"],["Masar Canada","grain-masar-canada.html"],["Desi Masar","grain-desi-masar.html"],["Moongi Chhilka","grain-moongi-chhilka.html"],["Moongi Dhuli Supreme","grain-moongi-dhuli-supreme.html"],["Moong Salam","grain-moong-salam.html"],["Mash Dhuli SQ","grain-mash-dhuli-sq.html"],["Mash Salam Chaman","grain-mash-salam-chaman.html"],["Mash Chhilka Chaman","grain-mash-chhilka-chaman.html"],["Lal Lobia","grain-lal-lobia.html"],["Safed Lobia","grain-safed-lobia.html"]]],
      ["Spices — Masalay", [["Garam Masala","grain-garam-masala.html"],["Lal Mirch","grain-lal-mirch.html"],["Dara Mirch","grain-dara-mirch.html"],["Haldi","grain-haldi.html"]]],
      ["FMCG & General", [["Besan","grain-besan.html"],["Bajra","grain-bajra.html"],["Daliya Gandum","grain-daliya-gandum.html"],["FMCG Products","grain-fmcg-products.html"],["Food Commodities","grain-food-commodities.html"],["All Products","products.html"]]]
    ]},
    "digital.html": { label: "Digital Solutions", kind: "Services", cats: [
      ["Business Registration", [["Business Registration","digital-corporate.html"],["NTN Registration","ntn-registration.html"],["Private Company","private-limited-company-registration.html"],["Partnership","partnership-aop-registration.html"],["Sole Proprietorship","sole-proprietorship-registration.html"],["Single Member Company","single-member-company-registration.html"]]],
      ["Tax & Filing", [["FBR Registration & Filing","fbr-registration.html"],["SECP & CCP Filing","secp-registration.html"],["Tax Services","tax-services.html"]]],
      ["Trademark", [["Trademark Logo Registration","trademark.html"],["Logo Registration","logo-registration.html"]]],
      ["Web & Ecommerce", [["Website Development","website-development.html"],["Ecommerce Store","digital-services.html"],["SEO","digital-marketing.html"],["Website Maintenance","software-it-solutions.html"]]],
      ["Social, Bills & Setup", [["Social Media Management","social-media-management.html"],["Bills Solution Services","bill-payment-solutions.html"],["IPTV Setup Help","digital-iptv.html"]]]
    ]}
  };
  var css = [
    "header .dd .sub{display:none!important}",
    ".rk-mega{position:absolute;left:0;right:0;top:100%;background:#fff;color:#12244d;box-shadow:0 24px 50px rgba(0,0,0,.35);z-index:999;display:none;border-top:3px solid #c9a24b}",
    ".rk-mega.open{display:block}",
    ".rk-mega-in{max-width:1280px;margin:auto;display:grid;grid-template-columns:300px 1fr;min-height:320px}",
    ".rk-cats{background:#F7F5EF;padding:20px 0;border-right:1px solid #dbe3f2}",
    ".rk-cats h4,.rk-prods h4{font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:#7a879f;padding:0 24px 12px;margin:0}",
    ".rk-cat{display:flex;justify-content:space-between;align-items:center;width:100%;text-align:left;background:none;border:0;font:inherit;font-weight:700;font-size:15px;color:#12244d;padding:13px 24px;cursor:pointer;text-transform:uppercase}",
    ".rk-cat:hover,.rk-cat.active{background:#fff;box-shadow:inset 4px 0 0 #c9a24b}",
    ".rk-cat .arr,.rk-prod .arr{color:#c9a24b}",
    ".rk-prods{padding:20px 8px 24px}",
    ".rk-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:10px;padding:0 16px}",
    ".rk-prod{display:flex;justify-content:space-between;align-items:center;gap:8px;background:#f7f9fd;border:1px solid #dbe3f2;border-radius:10px;padding:14px 16px;font-weight:700;font-size:14px;color:#12244d;text-decoration:none;text-transform:uppercase}",
    ".rk-prod:hover{border-color:#0B1A47;background:#F7F5EF}",
    ".rk-toggle{background:none;border:0;color:#0B1A47;font-size:12px;cursor:pointer;padding:6px 4px;vertical-align:middle}",
    "header{position:relative}",
    "@media(max-width:820px){.rk-mega{position:static;box-shadow:none}.rk-mega-in{grid-template-columns:1fr;min-height:0}.rk-cats{border-right:0;padding:10px 0}.rk-grid{grid-template-columns:1fr 1fr}}"
  ].join("\n");
  var style = document.createElement("style");
  style.textContent = css;
  document.head.appendChild(style);

  var header = document.querySelector("header");
  if (!header) return;
  var panel = document.createElement("div");
  panel.className = "rk-mega";
  panel.setAttribute("aria-label", "Category menu");
  var inner = document.createElement("div"); inner.className = "rk-mega-in";
  var catsBox = document.createElement("div"); catsBox.className = "rk-cats";
  var catHead = document.createElement("h4");
  var catList = document.createElement("div");
  catsBox.appendChild(catHead); catsBox.appendChild(catList);
  var prodsBox = document.createElement("div"); prodsBox.className = "rk-prods";
  var prodHead = document.createElement("h4");
  var grid = document.createElement("div"); grid.className = "rk-grid";
  prodsBox.appendChild(prodHead); prodsBox.appendChild(grid);
  inner.appendChild(catsBox); inner.appendChild(prodsBox);
  panel.appendChild(inner);
  header.appendChild(panel);

  var current = null, closeTimer = null;
  function openCat(proj, catName, items, btn) {
    catList.querySelectorAll(".rk-cat").forEach(function (c) { c.classList.toggle("active", c === btn); });
    prodHead.textContent = catName + " — " + DATA[proj].kind;
    while (grid.firstChild) grid.removeChild(grid.firstChild);
    items.forEach(function (p,i) {
      var a = document.createElement("a");
      a.className = "rk-prod"; a.href = p[1];
      a.appendChild(document.createTextNode(p[0]));
      var s = document.createElement("span"); s.className = "arr"; s.textContent = "›";
      a.appendChild(s); grid.appendChild(a);
    });
  }
  function openProj(key) {
    current = key;
    var d = DATA[key];
    catHead.textContent = d.label + " — Categories";
    while (catList.firstChild) catList.removeChild(catList.firstChild);
    d.cats.forEach(function (cat, i) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "rk-cat"; 
      b.appendChild(document.createTextNode(cat[0]));
      var s = document.createElement("span"); s.className = "arr"; s.textContent = "›";
      b.appendChild(s);
      b.addEventListener("click", function () { openCat(key, cat[0], cat[1], b); });
      b.addEventListener("mouseenter", function () { openCat(key, cat[0], cat[1], b); });
      catList.appendChild(b);
      if (i === 0) openCat(key, cat[0], cat[1], b);
    });
    panel.classList.add("open");
  }
  function close() { panel.classList.remove("open"); current = null; }
  function scheduleClose() { closeTimer = setTimeout(close, 350); }
  function cancelClose() { if (closeTimer) clearTimeout(closeTimer); }

  Object.keys(DATA).forEach(function (key) {
    var links = header.querySelectorAll('a[href="' + key + '"]');
    links.forEach(function (link) {
      if (link.closest(".rk-mega")) return;
      var toggle = document.createElement("button");
      toggle.type = "button"; toggle.className = "rk-toggle";
      toggle.textContent = "▾";
      toggle.setAttribute("aria-label", DATA[key].label + " categories");
      toggle.setAttribute("aria-expanded", "false");
      link.parentNode.insertBefore(toggle, link.nextSibling);
      toggle.addEventListener("click", function (e) {
        e.preventDefault(); e.stopPropagation();
        if (current === key && panel.classList.contains("open")) { close(); toggle.setAttribute("aria-expanded", "false"); }
        else { openProj(key); toggle.setAttribute("aria-expanded", "true"); }
      });
      link.addEventListener("mouseenter", function () { cancelClose(); openProj(key); });
      link.addEventListener("mouseleave", scheduleClose);
      link.addEventListener("focus", function () { openProj(key); });
    });
  });
  panel.addEventListener("mouseenter", cancelClose);
  panel.addEventListener("mouseleave", scheduleClose);
  document.addEventListener("click", function (e) {
    if (!e.target.closest("header")) close();
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
})();

/* Rockson connect bar + request cart + ticket request — 29-12-2026
   Additive module appended to mega-menu.js (loaded on every page).
   DOM methods only (no innerHTML). No public prices. No fake badges.
   Trading WhatsApp +92 322 9412011 (keyword RATE).
   Services / Tours WhatsApp +92 321 8830655 (keyword TICKET). */
(function () {
  "use strict";
  if (window.__rocksonConnectCart) return;
  window.__rocksonConnectCart = true;

  var TRADE = "923229412011", SERV = "923218830655";
  var LINKS = [
    ["Facebook", "https://www.facebook.com/rocksongroupofficial"],
    ["Instagram", "https://www.instagram.com/rocksongroupofficial"],
    ["LinkedIn", "https://www.linkedin.com/company/rocksongroupofficial"],
    ["YouTube", "https://www.youtube.com/@rocksongroupofficial"],
    ["TikTok", "https://www.tiktok.com/@rocksongroupofficial"],
    ["Threads", "https://www.threads.com/@rocksongroupofficial"],
    ["X", "https://x.com/therocksongroup"],
    ["Telegram", "https://t.me/rocksongroupofficial"],
    ["WhatsApp Channel", "https://whatsapp.com/channel/0029Vb8bF2D2ER6gi0taCw3b"],
    ["Google Business Profile", "https://share.google/cWwuxYw0gq7zSNQZV"],
    ["Google Review", "https://g.page/r/CSOWU7x2NG8/review"],
    ["Website", "https://www.rocksongroupofcompanies.com"]
  ];

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  var css = [
    ".rk-connect{background:#081633;color:#dbe7ff;font:600 12px/1.4 system-ui,sans-serif;letter-spacing:.04em}",
    ".rk-connect-in{max-width:1280px;margin:auto;padding:7px 16px;display:flex;flex-wrap:nowrap;gap:6px 14px;align-items:center;justify-content:center;text-transform:uppercase;overflow-x:auto;white-space:nowrap;scrollbar-width:none}",
    ".rk-connect a{color:#fff;text-decoration:none}.rk-connect a:hover{color:#fff;text-decoration:underline}",
    ".rk-connect .rk-connect-label{color:#fff;font-weight:800}.rk-connect .rk-short{display:none}",
    ".rk-wa-float{position:fixed;right:16px;bottom:16px;z-index:9998;width:46px;height:46px;border-radius:50%;background:#25d366;color:#fff;display:grid;place-items:center;box-shadow:0 10px 28px rgba(0,0,0,.35);text-decoration:none}",
    ".rk-wa-float svg{width:26px;height:26px;fill:#fff}",
    ".rk-cart-btn{position:fixed;right:16px;bottom:72px;z-index:9998;background:#0b1a47;color:#fff;border:0;border-radius:999px;padding:11px 16px;font:800 13px system-ui,sans-serif;letter-spacing:.05em;cursor:pointer;box-shadow:0 10px 28px rgba(0,0,0,.3);text-transform:uppercase}",
    ".rk-add-row{display:flex;gap:8px;align-items:center;margin-top:10px;flex-wrap:wrap}",
    ".rk-cart-count{display:inline-grid;place-items:center;min-width:22px;height:22px;padding:0 5px;margin-left:8px;border-radius:999px;background:#C9A227;color:#0B1A47;font-size:12px;vertical-align:middle}",
    ".rk-add{background:#C9A227;color:#0B1A47;border:0;border-radius:9px;padding:10px 14px;font:800 13px system-ui,sans-serif;letter-spacing:.04em;cursor:pointer;text-transform:uppercase}",
    ".rk-add:hover{background:#B8911F}",
    ".rk-qty{width:76px;padding:9px;border:1px solid #b9c6de;border-radius:9px;font:600 14px system-ui,sans-serif}",
    ".rk-drawer{position:fixed;inset:0;z-index:10000;background:rgba(4,12,34,.62);display:none}",
    ".rk-drawer.open{display:block}",
    ".rk-drawer-box{position:absolute;right:0;top:0;bottom:0;width:min(430px,94vw);background:#fff;color:#12244d;overflow:auto;padding:22px;box-shadow:-18px 0 50px rgba(0,0,0,.35);font:15px/1.55 system-ui,sans-serif}",
    ".rk-drawer-box h2{text-transform:uppercase;letter-spacing:.05em;margin:0 34px 6px 0;font-size:20px}",
    ".rk-close{position:absolute;right:14px;top:12px;background:none;border:0;font-size:26px;cursor:pointer;color:#12244d}",
    ".rk-line{display:flex;justify-content:space-between;gap:10px;border-bottom:1px solid #e2e8f5;padding:10px 0}",
    ".rk-line button{background:none;border:0;color:#b91c1c;font-weight:700;cursor:pointer}",
    ".rk-field{display:block;margin:12px 0;font-weight:700;font-size:13px;text-transform:uppercase;letter-spacing:.04em}",
    ".rk-field input,.rk-field select{width:100%;box-sizing:border-box;margin-top:5px;padding:11px;border:1px solid #b9c6de;border-radius:9px;font:600 15px system-ui,sans-serif;text-transform:none;letter-spacing:0}",
    ".rk-send{width:100%;background:#C9A227;color:#0B1A47;border:0;border-radius:11px;padding:14px;font:800 15px system-ui,sans-serif;cursor:pointer;text-transform:uppercase;letter-spacing:.04em;margin-top:14px}",
    ".rk-warn{background:#fff7e0;border:1px solid #e5c15c;border-radius:9px;padding:10px 12px;margin:12px 0;font-weight:600}",
    ".rk-trust{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:14px 0 4px}",
    ".rk-trust span,.rk-trust a{border:1px solid rgba(255,255,255,.35);border-radius:999px;padding:6px 12px;font:700 12px system-ui,sans-serif;letter-spacing:.05em;text-transform:uppercase;color:#dbe7ff;text-decoration:none}",
    ".rk-alllinks{display:flex;flex-wrap:wrap;gap:6px 14px;justify-content:center;margin-top:12px;font:600 12.5px system-ui,sans-serif}",
    ".rk-alllinks a{color:#fff;text-decoration:none}.rk-alllinks a:hover{text-decoration:underline}",
    ".rk-ticket{max-width:900px;margin:28px auto;padding:24px;background:#fff;border:1px solid #dbe3f2;border-radius:16px;box-shadow:0 14px 36px rgba(11,26,71,.12);color:#12244d;font:15px/1.55 system-ui,sans-serif}",
    ".rk-ticket h2{text-transform:uppercase;letter-spacing:.05em;margin:0 0 6px}",
    ".rk-ticket-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:4px 16px}",
    "@media(max-width:640px){.rk-connect-in{justify-content:flex-start;gap:14px;font-size:12px;padding:7px 12px}.rk-connect .rk-connect-label,.rk-connect .rk-full,.rk-connect .rk-mail{display:none}.rk-connect .rk-short{display:inline-grid;place-items:center;width:28px;height:28px;border:1px solid rgba(255,255,255,.45);border-radius:8px;font-weight:800}.rk-cart-btn{bottom:70px;right:12px;padding:10px 13px}.rk-wa-float{right:12px;bottom:14px}}"
  ].join("\n");
  var style = el("style"); style.textContent = css; document.head.appendChild(style);

  /* Double-menu fix: old dropdown sub-menus are hidden by CSS but still in
     the DOM (screen readers / touch see two menus). Remove them; the mega
     menu is the single menu. Also drop duplicate mega toggles. */
  document.querySelectorAll("header .dd .sub").forEach(function (n) { n.remove(); });
  var seenToggle = {};
  document.querySelectorAll("header .rk-toggle").forEach(function (t) {
    var k = t.getAttribute("aria-label") || "";
    if (seenToggle[k]) t.remove(); else seenToggle[k] = true;
  });

  /* Top social connect bar */
  var header = document.querySelector("header");
  if (header && !document.querySelector(".rk-connect")) {
    var bar = el("div", "rk-connect");
    var bin = el("div", "rk-connect-in");
    bin.appendChild(el("span", "rk-connect-label", "Connect with Rockson:"));
    var SHORT = {Facebook:"f",Instagram:"IG",LinkedIn:"in",YouTube:"YT",TikTok:"TT",WhatsApp:"WA"};
    LINKS.slice(0, 5).concat([["WhatsApp", "https://wa.me/" + TRADE]]).forEach(function (l) {
      var a = el("a"); a.href = l[1]; a.target = "_blank"; a.rel = "noopener";
      a.setAttribute("aria-label", l[0]); a.title = l[0];
      a.appendChild(el("span", "rk-full", l[0]));
      a.appendChild(el("span", "rk-short", SHORT[l[0]] || l[0]));
      bin.appendChild(a);
    });
    var mail = el("a", "rk-mail", "info@rocksongroupofcompanies.com");
    mail.href = "mailto:info@rocksongroupofcompanies.com";
    bin.appendChild(mail);
    bar.appendChild(bin);
    header.parentNode.insertBefore(bar, header);
  }

  /* Footer: genuine trust badges + all 12 official links (text, clickable) */
  var footer = document.querySelector("footer .wrap") || document.querySelector("footer");
  if (footer && !footer.querySelector(".rk-alllinks")) {
    var trust = el("div", "rk-trust");
    [["FBR Registered", null],
     ["Written Quotation Before Payment", null],
     ["Company Account Payment Only", null],
     ["Read Google Reviews", "https://share.google/cWwuxYw0gq7zSNQZV"],
     ["Write a Google Review", "https://g.page/r/CSOWU7x2NG8/review"]
    ].forEach(function (b) {
      if (b[1]) { var a = el("a", null, b[0]); a.href = b[1]; a.target = "_blank"; a.rel = "noopener"; trust.appendChild(a); }
      else trust.appendChild(el("span", null, b[0]));
    });
    var all = el("nav", "rk-alllinks");
    all.setAttribute("aria-label", "Rockson official links");
    LINKS.forEach(function (l) {
      var a = el("a", null, l[0]); a.href = l[1]; a.target = "_blank"; a.rel = "noopener";
      all.appendChild(a);
    });
    footer.appendChild(trust); footer.appendChild(all);
  }

  /* Single green floating WhatsApp (remove any duplicate float first) */
  document.querySelectorAll(".rk-wa-float,.wa-float,.whatsapp-float,.float-wa").forEach(function (n) { n.remove(); });
  var isService = /(travel|umrah|flights|visa|hajj|hotel|digital|tax|registration|trademark|website|social-media|bill|legal|quote|contact|services)/.test(location.pathname);
  var waNum = isService ? SERV : TRADE;
  var wa = el("a", "rk-wa-float");
  wa.href = "https://wa.me/" + waNum + "?text=" + encodeURIComponent(isService ? "Assalamualaikum Rockson, mujhe service ki maloomat chahiye." : "RATE — Assalamualaikum Rockson, mujhe product rate chahiye.");
  wa.target = "_blank"; wa.rel = "noopener";
  wa.setAttribute("aria-label", "Chat on WhatsApp");
  var svgNS = "http://www.w3.org/2000/svg";
  var svg = document.createElementNS(svgNS, "svg"); svg.setAttribute("viewBox", "0 0 24 24"); svg.setAttribute("aria-hidden", "true");
  var path = document.createElementNS(svgNS, "path");
  path.setAttribute("d", "M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.91-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.87 1.22 3.07c.15.2 2.1 3.2 5.08 4.49.7.3 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.18-1.42-.08-.12-.28-.2-.57-.35M12.05 21.8a9.87 9.87 0 0 1-5.03-1.38l-.36-.22-3.74.99 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.89 9.89-9.89 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.89 6.99c0 5.45-4.43 9.89-9.89 9.89m8.42-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.15 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.69 1.45c6.55 0 11.89-5.34 11.89-11.9 0-3.17-1.24-6.16-3.48-8.4z");
  svg.appendChild(path); wa.appendChild(svg);
  document.body.appendChild(wa);

  /* ---- Request cart (catalogue) ---- */
  var cart = {};
  try { cart = JSON.parse(localStorage.getItem("rocksonCart") || "{}") || {}; } catch (e) { cart = {}; }
  function saveCart() { try { localStorage.setItem("rocksonCart", JSON.stringify(cart)); } catch (e) {} }
  function cartCount() { return Object.keys(cart).reduce(function (s, k) { return s + cart[k].qty; }, 0); }

  var cartBtn = el("button", "rk-cart-btn"); cartBtn.type = "button";
  function paintCartBtn() { while (cartBtn.firstChild) cartBtn.removeChild(cartBtn.firstChild); cartBtn.appendChild(document.createTextNode("Request Cart")); cartBtn.appendChild(el("span", "rk-cart-count", String(cartCount()))); }
  paintCartBtn();
  document.body.appendChild(cartBtn);

  var drawer = el("div", "rk-drawer");
  var box = el("div", "rk-drawer-box");
  var close = el("button", "rk-close", "×"); close.type = "button"; close.setAttribute("aria-label", "Close cart");
  box.appendChild(close);
  box.appendChild(el("h2", null, "Request Cart"));
  box.appendChild(el("p", null, "Add products, fill your details, and send one WhatsApp request. Rate and delivery are confirmed in writing before payment. No public price is shown."));
  var lines = el("div"); box.appendChild(lines);
  var warn = el("div", "rk-warn"); warn.hidden = true; box.appendChild(warn);
  function field(label, type, ph, required) {
    var l = el("label", "rk-field", label);
    var i = el("input"); i.type = type; i.placeholder = ph; if (required) i.required = true;
    l.appendChild(i); box.appendChild(l); return i;
  }
  var fName = field("Your name", "text", "Full name", true);
  var fPhone = field("Your WhatsApp number", "tel", "03xx xxxxxxx", true);
  var fCity = field("Delivery city", "text", "City name", true);
  var send = el("button", "rk-send", "Send Request on WhatsApp"); send.type = "button";
  box.appendChild(send);
  box.appendChild(el("p", null, "Trading WhatsApp: +92 322 9412011 · Keyword: RATE"));
  drawer.appendChild(box); document.body.appendChild(drawer);

  function paintLines() {
    while (lines.firstChild) lines.removeChild(lines.firstChild);
    var keys = Object.keys(cart), riceBags = 0, total = 0;
    if (!keys.length) lines.appendChild(el("p", null, "Cart khaali hai. Products page se ADD karein."));
    keys.forEach(function (k) {
      var it = cart[k]; total += it.qty;
      if (it.cat === "Rice") riceBags += it.qty;
      var row = el("div", "rk-line");
      row.appendChild(el("span", null, it.name + " — " + it.qty + " bag(s)"));
      var rm = el("button", null, "Remove"); rm.type = "button";
      rm.addEventListener("click", function () { delete cart[k]; saveCart(); paintLines(); paintCartBtn(); });
      row.appendChild(rm); lines.appendChild(row);
    });
    if (keys.length) lines.appendChild(el("p", null, "Total bags: " + total));
    if (riceBags > 0 && riceBags < 10) {
      warn.hidden = false;
      warn.textContent = "Note: Rice minimum order 10 x 25 kg bags hai. Aap ne " + riceBags + " bag select kiye hain — request phir bhi bheji ja sakti hai, team rate ke saath confirm karegi.";
    } else warn.hidden = true;
  }
  paintLines();
  cartBtn.addEventListener("click", function () { paintLines(); drawer.classList.add("open"); });
  close.addEventListener("click", function () { drawer.classList.remove("open"); });
  drawer.addEventListener("click", function (e) { if (e.target === drawer) drawer.classList.remove("open"); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") drawer.classList.remove("open"); });

  send.addEventListener("click", function () {
    var keys = Object.keys(cart);
    if (!keys.length) { alert("Pehle product ADD karein."); return; }
    if (!fName.value.trim() || !fPhone.value.trim() || !fCity.value.trim()) {
      alert("Naam, WhatsApp number aur delivery city lazmi hai."); return;
    }
    var msg = ["RATE", "Assalamualaikum Rockson Group of Enterprises, mujhe in products ka rate chahiye:", ""];
    keys.forEach(function (k, i) { msg.push((i + 1) + ". " + cart[k].name + " — " + cart[k].qty + " bag(s)"); });
    msg.push("", "Naam: " + fName.value.trim(), "Mera WhatsApp: " + fPhone.value.trim(),
      "Delivery city: " + fCity.value.trim(), "",
      "Baraye meharbani rate aur delivery written mein confirm karein.");
    window.open("https://wa.me/" + TRADE + "?text=" + encodeURIComponent(msg.join("\n")), "_blank", "noopener");
  });

  /* ADD buttons on product tiles; retarget irrelevant share links to Rockson */
  document.querySelectorAll(".r-tile").forEach(function (tile) {
    var h = tile.querySelector("h2,h3"); if (!h) return;
    var name = h.textContent.trim();
    var meta = tile.querySelector(".r-pad p");
    var full = meta ? name + " (" + meta.textContent.trim() + ")" : name;
    tile.querySelectorAll('a[href^="https://wa.me/?text="]').forEach(function (a) {
      a.href = "https://wa.me/" + TRADE + "?text=" + encodeURIComponent("RATE — " + full + " ka rate chahiye.");
      a.textContent = "WhatsApp";
      a.setAttribute("aria-label", "WhatsApp rate for " + name);
    });
    if (tile.querySelector(".rk-add-row")) return;
    var row = el("div", "rk-add-row");
    var qty = el("input", "rk-qty"); qty.type = "number"; qty.min = "1"; qty.value = "10";
    qty.setAttribute("aria-label", "Quantity bags for " + name);
    var add = el("button", "rk-add", "Add to Cart"); add.type = "button";
    add.addEventListener("click", function () {
      var q = Math.max(1, parseInt(qty.value, 10) || 1);
      if (cart[full]) cart[full].qty += q;
      else cart[full] = { name: full, qty: q, cat: tile.getAttribute("data-category") || "" };
      saveCart(); paintCartBtn(); paintLines();
      add.textContent = "Added ✓";
      setTimeout(function () { add.textContent = "Add to Cart"; }, 1400);
    });
    row.appendChild(qty); row.appendChild(add);
    (tile.querySelector(".r-pad") || tile).appendChild(row);
  });

  /* ---- Flight ticket request form (flights page only) ---- */
  if (/flights[^/]*\.html$/.test(location.pathname) && !document.querySelector(".rk-ticket")) {
    var sec = el("section", "rk-ticket");
    sec.appendChild(el("h2", null, "Flight Ticket Request"));
    sec.appendChild(el("p", null, "Route aur dates bharein. Fare, baggage aur change conditions written quotation mein confirm hongi — payment us ke baad. Koi fake live fare nahi dikhaya jata."));
    var grid = el("div", "rk-ticket-grid"); sec.appendChild(grid);
    function tfield(label, type, ph) {
      var l = el("label", "rk-field", label);
      var i = el("input"); i.type = type; if (ph) i.placeholder = ph;
      l.appendChild(i); grid.appendChild(l); return i;
    }
    var tFrom = tfield("From", "text", "Lahore");
    var tTo = tfield("To", "text", "Jeddah");
    var tDep = tfield("Departure date", "date");
    var tRet = tfield("Return date (optional)", "date");
    var tPax = tfield("Passengers", "text", "2 adults, 1 child");
    var classLabel = el("label", "rk-field", "Class");
    var tClass = el("select");
    ["Economy", "Premium Economy", "Business"].forEach(function (c) {
      var o = el("option", null, c); o.value = c; tClass.appendChild(o);
    });
    classLabel.appendChild(tClass); grid.appendChild(classLabel);
    var tName = tfield("Your name", "text", "Full name");
    var tPhone = tfield("Your WhatsApp number", "tel", "03xx xxxxxxx");
    var tSend = el("button", "rk-send", "Send Ticket Request on WhatsApp"); tSend.type = "button";
    sec.appendChild(tSend);
    sec.appendChild(el("p", null, "Tours & Travels WhatsApp: +92 321 8830655 · Keyword: TICKET"));
    tSend.addEventListener("click", function () {
      if (!tFrom.value.trim() || !tTo.value.trim() || !tDep.value || !tName.value.trim() || !tPhone.value.trim()) {
        alert("From, To, departure date, naam aur WhatsApp number lazmi hai."); return;
      }
      var msg = ["TICKET", "Assalamualaikum Rockson Tours & Travels, flight ticket chahiye:", "",
        "From: " + tFrom.value.trim(), "To: " + tTo.value.trim(),
        "Departure: " + tDep.value, "Return: " + (tRet.value || "One way"),
        "Passengers: " + (tPax.value.trim() || "1 adult"), "Class: " + tClass.value,
        "", "Naam: " + tName.value.trim(), "Mera WhatsApp: " + tPhone.value.trim(), "",
        "Baraye meharbani total fare, baggage aur change conditions written mein bhejein."];
      window.open("https://wa.me/" + SERV + "?text=" + encodeURIComponent(msg.join("\n")), "_blank", "noopener");
    });
    var main = document.querySelector("main") || document.body;
    var oldForm = main.querySelector("form.r-form");
    if (oldForm && oldForm.parentNode) oldForm.parentNode.insertBefore(sec, oldForm);
    else main.appendChild(sec);
  }
})();
