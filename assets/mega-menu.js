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
    ".rk-cats{background:#eef2fa;padding:20px 0;border-right:1px solid #dbe3f2}",
    ".rk-cats h4,.rk-prods h4{font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:#7a879f;padding:0 24px 12px;margin:0}",
    ".rk-cat{display:flex;justify-content:space-between;align-items:center;width:100%;text-align:left;background:none;border:0;font:inherit;font-weight:700;font-size:15px;color:#12244d;padding:13px 24px;cursor:pointer;text-transform:uppercase}",
    ".rk-cat:hover,.rk-cat.active{background:#fff;box-shadow:inset 4px 0 0 #c9a24b}",
    ".rk-cat .arr,.rk-prod .arr{color:#c9a24b}",
    ".rk-prods{padding:20px 8px 24px}",
    ".rk-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:10px;padding:0 16px}",
    ".rk-prod{display:flex;justify-content:space-between;align-items:center;gap:8px;background:#f7f9fd;border:1px solid #dbe3f2;border-radius:10px;padding:14px 16px;font-weight:700;font-size:14px;color:#12244d;text-decoration:none;text-transform:uppercase}",
    ".rk-prod:hover{border-color:#c9a24b;background:#fff8ea}",
    ".rk-toggle{background:none;border:0;color:#c9a24b;font-size:12px;cursor:pointer;padding:6px 4px;vertical-align:middle}",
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
    var PAL=[["#e8f0fe","#1a56db"],["#fef3c7","#92400e"],["#dcfce7","#166534"],["#fae8ff","#86198f"],["#ffe4e6","#9f1239"],["#ccfbf1","#115e59"],["#ffedd5","#9a3412"],["#e0e7ff","#3730a3"]]; items.forEach(function (p,i) {
      var a = document.createElement("a");
      a.className = "rk-prod"; a.href = p[1]; a.style.background=PAL[i%8][0]; a.style.color=PAL[i%8][1]; a.style.borderColor=PAL[i%8][1];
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
      b.type = "button"; b.className = "rk-cat"; var CP=["#1a56db","#b45309","#15803d","#a21caf","#be123c","#0f766e"]; b.style.color=CP[i%6]; b.style.borderLeft="6px solid "+CP[i%6];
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
