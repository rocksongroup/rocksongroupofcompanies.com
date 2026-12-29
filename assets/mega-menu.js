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
  var ICONS = {
    facebook: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBAUEBAYFBQUGBgYHCQ4JCQgICRINDQoOFRIWFhUSFBQXGiEcFxgfGRQUHScdHyIjJSUlFhwpLCgkKyEkJST/2wBDAQYGBgkICREJCREkGBQYJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCT/wAARCAA4ADgDASIAAhEBAxEB/8QAGwAAAgMBAQEAAAAAAAAAAAAAAAYEBwgFAgP/xAA5EAABAwMCAgcFBAsAAAAAAAABAgMEAAURBiEHEhMxQVFhgaEIFGNxsSIjwdMVJTJCUmSCg5KT0f/EABgBAQEBAQEAAAAAAAAAAAAAAAUEBgMC/8QALxEAAQIEAwUHBQEAAAAAAAAAAQACAwQFESFhcQYSQVHBExQjMZGx0RUWM4Gh8f/aAAwDAQACEQMRAD8AzwBTjo3hdfdZJS9GSiNGVulx0FSnAOsoQNyPE4HjS/p63i6XmNFWMtqVlY70gZI9MedaIj6jRY7emLECEHlAWUjGcDYfIdQHYK2EnIPmGl40WUqNSEs4MHmcUkO+zvPYH3lyUMfDaHoXKiOcDXGv27o75NNfmU1y9VSXlElw7+NerM3etTzhAtcZ2U+RzEJOAkd6idgPE0wKO1jd+LYAa/KIbVoz3BsMkk5D4SS5weS313N//S3+ZXNuHDF2M2TGuba1j9yQ30efAKBUB54q6Lrwt1jbbdIuEhEHoY7SnnAmTlQSkZPZucCq2euSlDdVdZWmSU00mEQbcj/qqfOTcEgRRbUKrpEZ2I+tiQ2pp1s8qkKG4NFMWq0JfS3JA+02Q2T3pPUPI/WigJ+TMpGMI48tE1LxhFYHqHodXLf0q/hYcPpVgvSyrtqutHHlvRP8u79BTgp8ntrT7OsvLE5n2CztZhb0yDkOqlrkE9taH9n23sM6NenpQPeJUpYWvtKUYCR8hufOqe4R6dtusNYC13Vpx2MYzrvK24UHmTy43HzrTemtNW7SNrTa7U043GStTgS4srOVHJ3O9FbW1CGIfcxfewOVseqToEg5r+8G1sRndUxxF45ThNvum4lqie6p6aAp51ai4dilSgBgDfOBvVIOu7YzWi+K3DHSdr0zqDU/ukn9IFKnwsyF8vTLWADy9WOZXVWalrpXZ2LKOlyZVpHkDfibalcqnDj9qO2N+WihXve1PH4jf1NFF33tD5+K19TRQ+0JvNDQdVZT/wAR1+FzNLK5bt/ZcHpTQXdqTrPKTEuTS1nCFZbUe4EYpn5iCQesUxs5EHdnN4g9AoqlDJih2SmRrhJgu9NEkvR3MFPOy4UKwezIOa1LwDmSJvDuM9KkPSHTKfBW6srUQF95OayaVVp/gBdIMXhxFbkTYrLnvT5KXHkpOOfuJqXa5oMmCBjvD2KqouEYi+FlQ/EO83J7V+oYjtxmuRhcXwGVPrLYAcOByk42pVKs13NdEPa31AttSVoVcZBSpJyCOkO4Nc2Lb3H1AJSTml5QBsBgaLYD2R8y/wARxJ4rmXU/qd7xda+por6arCYLTcDbpFrC1DuAH/T6UVlq08OmcOACTp48K/MpWUjIrpQdQrjoSzLZL6E7BaVYWB+NFFGQZqLLO34RsVY+EyKN14U0ajtvaiX/AIpr0NRWlR+0zKP9CaKKt+4ZvL0XH6bBz9V9m9U2hvH3EzA8E1MVxEYisFFugKLqtgt7AA8hRRXl1cmni1wP0vBpkC9yP6lV2RInyFypSyt1fWfw+VFFFRAl2J8yqLWwC//Z",
    instagram: "data:image/jpeg;base64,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",
    threads: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBAUEBAYFBQUGBgYHCQ4JCQgICRINDQoOFRIWFhUSFBQXGiEcFxgfGRQUHScdHyIjJSUlFhwpLCgkKyEkJST/2wBDAQYGBgkICREJCREkGBQYJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCT/wAARCAA4ADgDASIAAhEBAxEB/8QAHAAAAQUBAQEAAAAAAAAAAAAAAAMEBQYHAggB/8QAOhAAAQIFAgMGAwMNAQAAAAAAAQIDAAQFBhESIQcxQQgTFCJRYTJxgVKhwRUzQkRUcoORkrHR0uHw/8QAGQEAAgMBAAAAAAAAAAAAAAAABAUAAQID/8QAIxEAAgEDAwQDAAAAAAAAAAAAAAECAwQREhMxFDIzUSJBgf/aAAwDAQACEQMRAD8AwFKSogJBJOwA5kxodrWJS3qauoVmaQhvkFEkhR6hCARqA5FaiBnIAOMxnffdydYJBGcEdDyzD6fuh9bCJdLhS22kISkcgkbAQzvK0ovRFgVtSTWpluqkpZsmtSGG3XdPVSUgH6CIJ+foLasNyCD8x/2LDws4STvEOUm7grVURQrVk9Xf1F0gFZHxBGrbbqo7AnGCdhaFVPsy0VfhPBXDXSjymcSXiFe48yPuTC/cl7C9EfRlqqvSQdqZLfUK/wBoVZqVBmhoep4YKjgOS7ikqT74JIP1Eaa/wc4e8UqZMzvCO43U1SVQXF0aorIKh6Ar8yfTVlSc4yRGATSJumTz0lOMuS8zLuKadacGFNrScFJHQgiLVWa4ZThF/RZ32UtOHu3Q62fhWBjI9x0PtBEPTZxbjgbJyIIdW1bchl8iyvT0Twj7NnDKvlEc029OzTUsyNTrziW0D1UogD7zD+f/ADCvlHNnvNs3jQnXsd2ioyyl5+yHU5hZe+QOtuw2jtN1ZNqSlscK6S74elUmRafmgnOHnSSElQHPGFL9yvPQRy052cLNkpKnz7NVu+amWUOTFRlytKGyob4TrRpI+yASOROYZdpChvV3tEt0gud1+VPAS7bitwkLARn6HMW69+IFjcAq0bKt3h1TqpNSjTZmp+oaStxSkhXxFCirYgk5ABOANoECCi8RrUb4I3PbN92BUnZiiVMCbkHFqyU4wVNKP6SFJUOe+CQdxmK/x5u61b5vxVwWsmYSiblm/GB1nuwXwMEp6ny6QTgbg+sel7ik7P4q2HZlCuuRFt1C4GXJijsSuyZR0IzgbAYKVA6SMHONjgx40ue3J20LjqNAqKQJuQmFMOFPJRB2UPYjBHsYhD7Sdngf/cjBBShh0e5/AwQ3sfH+i677xeobS5iFLim3AtKilSTkEdCORidnG+8ZUB03xERMyigErSMpWMpPrAl8nuZCLV/DB6L4sU2c4vWJbPFu1UrfqtLl0y1VZlhl5hxs6tYA38i9R9dK0nkDDJrtJ2bcjErUL84aydZr8kgIE633el3G4JChkDO+PMBk49IyfhxxTujhXU1TlAmkht4gTEo8NTMwBy1J6EdFAgj1jVnO0Vw6rKvF3DwcpMzUTut5ruiHFepygH+eYDCRSyKzdXaE43Ua535PwVFoDqHtLWe5k20HWEaj8S1qAz7dAExlvGi45O7uKtx1inrS5KPTWhlxPJxLaUthQ9jpz9Ytl+9pKtXLRF21bNHkrSoS0lDkvI47xxB5pKgEhIPUJAzyJIjI2WCpWwiEJGljDqD7/gYIdsyipWYbaVstCdSx9knkk+4H94IcWKe2LbppzFFjIhsA4zqCNKkHm2sZT8x6H5QQR1q04zWJGKc3F5QktCVnJlGh8lqhPwyP2ZH9aoIIF6Wmd9+Z2iXbH6qk/wAVX+Iey0wuWGZSWYYdzs6cuLT+7q2B98QQRataeeDLuJ4HEqzpyTkkkkknJJPUn1ggghjCKSwgKUm3k//Z",
    tiktok: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBAUEBAYFBQUGBgYHCQ4JCQgICRINDQoOFRIWFhUSFBQXGiEcFxgfGRQUHScdHyIjJSUlFhwpLCgkKyEkJST/2wBDAQYGBgkICREJCREkGBQYJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCT/wAARCAA4ADgDASIAAhEBAxEB/8QAHAAAAQQDAQAAAAAAAAAAAAAAAAQFBgcBAggD/8QAOBAAAQIEBAMECAQHAAAAAAAAAQIDAAQFEQYHEiExQWEIExRRFWJxcoGhsdEiMjORI1ODk7LB0v/EABoBAAIDAQEAAAAAAAAAAAAAAAQFAAIDAQb/xAAoEQABBAEDAgUFAAAAAAAAAAABAAIDEQQSITFBURMUIjKRM2GBwfD/2gAMAwEAAhEDEQA/AKVptPcqc4iXQSnUQCQnUdzYADmokgAcz5C5iw38F4Vock36VfKpqx1NNr7xST6y7hN+iU2HmeMV7S6qaZNl1Oy0JKknyURYH4Aq/eENWr0xNuKUt1Rv1g/KyHF5aDsELjQtDQ4jcqSzzuFGCQzJrX76j/ow1O1ShpNkUpo+1a/+oiT02tRP4jF99mbLPC2YtJq7uIaambdlZkBtetQIToTtseFyYGa5zj7lad7Ymg6bs10/aqr0xRlKANHZtzs86D/lHvMsUafli7TS/KzCRcy7q+8QseqrYg9De/nBnHgV7LbHlQo4adRJKV38ktfBxlRuLHnb8p9kRGWnVtqFlHaI2Z7TYK2fC0ekhOsEaNO96LwQ6jfraHJW9ukkLE46Wn1dUw2PvFRhVVl6Zk+7EryQwS1j/MKTp00gOSjCTMvIVwWAQAk9CSL9AYTytLpi0d0YZhDB4h3ofP2/KaqBlhjPFUqJyk0Cafl1C6XVWQlY806iLj2R0T2Lm1s0fETTiSlaZwApULEHQmJxmTnJh7JkM0lmQ8VMltJWlKtFgRsNgSTbe2wAtES7JE+1VDiydYCu6fngtOoWP5ERVpbZDeyvPh5EcEc2UWguc2mjmjq3O99qNC7sKwarW8rs02X6PXHKVMzEg4pKpafKW3mFjYlJPI24pNjHB9fk2aZXJyTlyrumnSlGo3NoeM0nXGswq0tC1JV4le6TY8YixdcecLji1LWrcqUbk/GMASQnGdFjwPkhjadQdyT0Fjt1sfCepLdpPsH0ggkv0k+6PoIIe430wvNTe8pNWzpm7erFidmTFklhfNaS9IOpZl6g2qT7xZslK1EFFz1It8RFe19lXfocAuCLfGGbfiIVz22ZyLawSwhv9YXZHaQyBr2YNXlcRYZcYdfDYZmZV5eg7WAWk232ABHSJDktgA5H4GqM9XphAcUDMTFthqsAEpvvyAHMkmKHwJ2scZYVpbVMqSJetMMI0NPTIJeSkcAVAjVbzO8MuYvaGxPj9nwrq/DS3FLbY0pSfMAcT1JNuVoxD9IIA3KaNwosiVk+XP6G16RdmhQHHbizXWzwoLjmpCr4sqc6CD3r5Jtwvz+d4ZUDeMpQVHeF8hTlzTmlIslIK1qPBCRxUegigFLPKnM8z5iK1En5NpdJ/ppHkB9BBG8uAdSkiyVG6QeIHL5QQ+gBEYBSOU28pZOS6XkFKhcGGhyngbFtCzxuSUn5bH9oIIk8LH+4LkMrm8LTwKP5Cf7h+0ZEo0OMsD/VP2gggXysa38w9eiGmWzfwYV0LyvtCxU068wZZDbUtLG2ppoH+IRw1KO6vZw6QQRZmPGDdLjp3kLZtOkWgggg4BDL/9k=",
    youtube: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBAUEBAYFBQUGBgYHCQ4JCQgICRINDQoOFRIWFhUSFBQXGiEcFxgfGRQUHScdHyIjJSUlFhwpLCgkKyEkJST/2wBDAQYGBgkICREJCREkGBQYJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCT/wAARCAA4ADgDASIAAhEBAxEB/8QAGwAAAQUBAQAAAAAAAAAAAAAAAAIEBQcIAwb/xAA+EAABAwMBBAYFBw0AAAAAAAABAgMEAAURBhIhMUEHFFFhcYETIpGSsQgjMlJig9IVFyQ0Q1VjcoKhssHR/8QAGgEAAgMBAQAAAAAAAAAAAAAAAwYCBAUHAP/EADcRAAECBAMFBAYLAAAAAAAAAAECAwAEBREGITESQXGR0RWBobEHEyJRYsEWIzQ1UmFygrLh8P/aAAwDAQACEQMRAD8AoJIKlBKQSScADiatLRXRKzc4XXLqtKEElJU4shtChxSkJ9ZwjmcpSDu31Xdga9NdWB9U7Xnyq2JupVoitxmVbDTSQhKRwAFerNRW0sMoNsrmGvB2G0TjBnHAD7VhfMCwBJtodcr5ZGET+j3SkIkJkBwj+Bu/zqGfsGnWNyWGV+LR/HTaXdHXSfXPtpgt5S+Ks+dLSp57cs8z1jpzOHZJI+saSf2J6Q8cgWNH0YEQ/dq/HXLqVidBQ7bggH9pGcUhae/BKknwI86aFffSSs5qKZ+ZSbhZ5mDOUClKSUql0WPwgeQiKuELqEpTaXPStHe25jG0O8cj2iinF1X6RlJ+qof3op8pE4qalwteoyMcHxZSGqZUVMMH2CAoX3A7u4g90R9gVs3IKHJCj8KsbQlmb1frK1WaSpYYkvYd2DglCQVKAPLIBGe+q2spxP8Au1Vb/QMoHpTs+1jg/jx9CulqsgKn0pO+3nHRMIvqZw684g2I2yOOyI01B6P9JW9pLcfTdpQEjAJioUfMkEmu7Wn9NOOOstWmzqcZIDiExmyWyRkAjG7I31M8qzJ0n3TUVu6bZqtMOzE3FaY6EIjAqLnzSdxTwUPEYo0w4lhIOzfO0KVJlH6m8tsvEEJKrkm2RGvPWNBO6N00+nDmnrQsH60Nv/lUh8ojo5slgtUK/wBlgswCqR1Z9pgbLaspJSrZ4A+qRu45q7tHv6hk2KO5qeJEi3Mj5xuMsqTjkTyB7QCR314H5S+Pzcoz+8Gce6uozKEKZJtug1DmphipNt+suNqxsbg7uBjJtwP6Gs/aT8aKLh+pL/mR8aK08O/ZjxPkID6QvvJH6B/JUR1oOJv9CqsLo11DH0xruzXaYsojMP4dVjOyhSSknyCs+VVtAdDUxClHAOU58an1ZrIrt0zYX+Q8Ia8EbD9IclydVKB4ECN7wrxbrgwh2JPiSG1jKVtPJUFDuINIj2m2R7jKubEWOibLCQ9IAG24EgAAnsAA3cKwTtYOU7j2ildafA3POe8aD2l70+MVzgkpvsP2B+H+43+uQy0MrdbSPtKAqiPlMaxtcuz2/T0KaxJlda6y8llYX6JKUqACiOBJVw7qzopxxz6S1K8TmnUSG5JcCG0k+VDeny4goAteL1KwimVmEzC3NrZzta3zMMronEAntWn40U61e0m3BiCTh7AWtPNPPHsx7aKY6CCmWN95PyhMx+6hypgJOiADzJ8iI8msZFSUG/pabDM1ouAcFp3HFFFXJ2UamE2cEYNJq81TnC5LKtfUag8RDwXuzc1SvdFKF7snMy/dFFFZPYrHvPh0hn+ndR/Cjkesdm9QafQQVJmK9g/1Ukx0j221sn8l2vak49V2QdrYPaE4Az458KKKkijMA6n/AHdA3scVFaCmyRwB625x5KRMkXSa5MlOKcdcJUSTmiiimBltKEBKRYCEmYfcecLjhuo6mP/Z",
    linkedin: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBAUEBAYFBQUGBgYHCQ4JCQgICRINDQoOFRIWFhUSFBQXGiEcFxgfGRQUHScdHyIjJSUlFhwpLCgkKyEkJST/2wBDAQYGBgkICREJCREkGBQYJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCT/wAARCAA4ADgDASIAAhEBAxEB/8QAHAAAAQQDAQAAAAAAAAAAAAAAAAUGBwgBAgQD/8QAPhAAAQIFAQMGCggHAAAAAAAAAQIDAAQFBhESByExExRBUXGxCBU0QmFzgZGhwRgiJTJDcrLSMzVEVGSEkv/EABoBAQACAwEAAAAAAAAAAAAAAAQCBQADBgH/xAAtEQACAQMABwcFAQAAAAAAAAABAgMABBEFEiExUXGRIjNBYYGx4RQVMkJS0f/aAAwDAQACEQMRAD8AiS36C/cVQTKNKKE5GtYTqIycAJT5yidwHcBEqK2QW9T5VPPnEpd4FClF5wfmIKUg+hIPaYaOzuaTTG1Tg/iAqKT1H7ufYM++HjS2azfFXTTKWgPTCklwlatKUJHFSj0DePfHdxW6ogkcjGMnPzXDXFxJJKYkzvwMfFIs1ZNqS5IQ2leOts/uhPdtu2kHdJsq7Un90d95UCtWbVfF9YbS26tAcQptepDic4yk9oIhuKmlZ3mHxxwMoZQCD5CgSfUKxUswI8zXaaDbmr+Xy+OxX7o5KvZ1JmZVTlLzKzCBnQVlTa/QQclPaCR1jpjyVNHrjKZ5SOmPXt4HGCo9KyOS5jOsrn1OaZC0KbWpC0lKkkgg8QRBHZWwBUlqH4iQo93ygjm5E1HK8K6uJ9dA3GnHQHy1Tk7+JV+qH5squSvUO6+XoNJXV33GFIdlEnBW1kEkHoIIG+I3pbmmntjPnL74lnwcl69o4GP6B8/FEW9w4FkSRns1TwRE3mw421zbU6hdt7XpJSk/br9Om1MaJKnghS1IJUSrO7JJB6vuw2ZrZ5d8rPSkg9b1QRNTmrm7RbyXNONRGDwGRkncMxNV9Y+kRaA/x0d70Ofa/tITs2kZCalqcxN1GcUtpkukhKGxgrJI3nfp3bvhFVHpCSMRRQoO0N3WrN7GNzJJKx2Hf0qt9x7ObutSUE7WKJMy0ruBeBS4hJPAKKSdPthsa8xcqx7lldqli87nZFDSJsOyk1L51JyPqqwT0EEEdXsimb6eQmHWck8mtSM9eCR8odo++ecukowy0S9skiCvGcg0i1zy5Hqk/OCMVs5nkepT84IFcd63OnW/dLypSkF4kG/zL74lnwbF52lf6D/eiIhpRL7DjSd6myVY9BhTodyVe1qjz+jTzsjN6FN8q3jOk4yN4PUPdD5EMtrqL4jFBjYR3GsfA5qxV9kfSNs7ePJkd70JnhXrwxbGDxVM9zcQjO39c1Qr0rXpqszLtUlEhDE0rTqbAzuG7HnK6OmPK5L5uO70sJrtWmKgJYqLId0/U1YzjAHHA90BisXSSJyR2Rj3/wBpkl0rJIoH5HPtVnvBpVnZojP98/3piq1QV9pTfr3P1GFWgbSLutiQFPo1dmpKU1KXyTYTjUeJ3gwjykrMVGawMrccUVKJ95J+JhFpavHNJIf2rTc3CtEi/wA0j1ny5G/8FHzgjyqjzb1SdLRyhOEJPWBBBJzmRiONJhGI1B4VhEy9JPpfYVpWn4wrC4qXMNgzcq8070lo5B9kEERW6kh2LurHto5trb/KtPGlCPFc6OxIg8a2+PPn/wDhMEES+5S8B0qIsE4nrW6KxbqTkmoK9GlMbVK9WuYrkKHI80bdGl2YcVqdcHVnoHoA7cwQRFtISsNXYOVerYRKdY5POm42nAyYIII1rurea//Z",
    x: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBAUEBAYFBQUGBgYHCQ4JCQgICRINDQoOFRIWFhUSFBQXGiEcFxgfGRQUHScdHyIjJSUlFhwpLCgkKyEkJST/2wBDAQYGBgkICREJCREkGBQYJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCT/wAARCAA4ADgDASIAAhEBAxEB/8QAHAAAAQUBAQEAAAAAAAAAAAAAAAMEBQYHCAIB/8QAOhAAAQMDAQUFAwoHAQAAAAAAAQIDBAAFEQYHEiExQRMiUWFxCDJCFiNSYoGDkbHC0RUzNEOUodLh/8QAGQEAAwADAAAAAAAAAAAAAAAAAAQFAQID/8QAIREAAgICAQUBAQAAAAAAAAAAAAECBAMREhMhMTIzcYH/2gAMAwEAAhEDEQA/AOf2m1vOIabTvLWQlI8Sa1PS2i9PsWhN0uslKULSSghCVvSPrJCwUtN+BKVKVz7owKyxh4MvBR8Cn0zwP+ialbpqN+QrAWUoAwlIPADkAKo3M0lLghStjWuTLhdLhpKKsiLClHHHKnkn9FQr2praj+VFWPVSD+ipKz7CtouqbPEvNptUWXBmIDrLqJ7OFJPkVZB6EHiCCKoWqbDeNHXyVZL5EXDnRSA42ohQwRkEEcCCDwIpHkxrSLH8q2cjDPDzCP8AmnUa72S5DsZkJIKv7mEnH4AH8CPtqs6M0hqHX93Np03b1TZYbU8pO+EJQgdVKVgAZIAzzJxSF6t83TN6lWmcWRLhr7J5LLyXUoWOad5JIJHI45HIoU2vDMcUSVwjNxZS0sqKms90k5I8s9fXqPDiKKixOU84y2T0Ofs5fmaKs1srnDb8kyxjUJ6Qi4rdBPlTV94k86WknCCfKo15zPWp1z6D1b0Ns2Ba9Zksz9mF+uMiHa78CmBLadKFwZh93dUCCAogcOW8B9I1Y9ZaMu+1PS8myzWO02maJIiyEDgq7QSe44kn3jghQPjnPviuaUuqQsKQSFJOQQcEHxrsiZatafIfSm1VyB2etrHEzPig9+6W74kuJ6L3CF46EnrgBQ7lV1Lc4PsybN0aVs0hp3XV9aDs6Y2cmKg5G8D0A4pQPHeX5VzOHlKWVKUVEnJJOSTWt+0XplEy5w9plklPz9P6pSHkPOKKlRnwnCmVeGN04HTdUn4ax5vnQBKQlZeSfCivEE/OJoqtR+b/AEQte4tNVho+lRDis1LTRlr86iXmlNrwQRSlz6DFb0N09nbZfb3GZG07WnZx9NWXedYD47sl1HxY+JKTgAfEvA6EVD3b2j9QzdrrGt45cRBiKMdi2qV3TEJ7zaum8rmT9IDokVn9x1/qq7WBjTs2+znrRHCA1CLmGkhAwnujwqvhNKHc7MsujId7M+w26FIuWzPXEc3GFIYRvfwOZzUCPgG8OHgRu/SrlLV2kbnofUs7T92b3JcNwoJHuuJ5pWnxSoYI9ae6c2na10pbhbLHqa52+EFKWGGHsICjzIHTNNb/AKov2spzU2/3STc5LbYaQ7IUFKCMk7ufDJP40ANIacKQfM0Uulks9ikjCiCv7DwFFVaXbH/RCz7n1xO8nB5Uh82pHZyGlLCeCVo94DwIPOiit7GKM13MYpuPgSMWGeTr4+6/9oEOHn+oeH3B/eiikOjEZ6rFUxoI5yXv8c/vT6I7aoXzvYvznB7ra09m3n63EkjyGPWiito4Itg8r0eFPOzJK5LxBccOTgYHoB0FFFFU8cVGOkIyk29s/9k=",
    telegram: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBAUEBAYFBQUGBgYHCQ4JCQgICRINDQoOFRIWFhUSFBQXGiEcFxgfGRQUHScdHyIjJSUlFhwpLCgkKyEkJST/2wBDAQYGBgkICREJCREkGBQYJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCT/wAARCAA4ADgDASIAAhEBAxEB/8QAGwAAAgMBAQEAAAAAAAAAAAAAAAYEBQcIAgP/xAA6EAABAgUBBAcDCwUAAAAAAAABAgMABAUGESESMVFhBxMiQXGBsTJyoRU1Q2JjZJGywtHSCBYjNqL/xAAaAQACAwEBAAAAAAAAAAAAAAAEBgADBQcB/8QALREAAQMEAQEFCAMAAAAAAAAAAQIDBAAFETFRIRITYbHxBhUyM3Gh0fA0gcH/2gAMAwEAAhEDEQA/AMmsu0n7wq4lELU1LtgKfdSnaUlJOAlI71KOgHiToI6Dkejqz6BJoQZCWS4lPa7CXXCfrOLByfdAHARnXQ6UU6jPTgH+R55Zz7oCR6q/GGycqjryjlZh4jwStIVzXMrreSl1bQ0On5NWExS7abJCJBrHNlr+EQlydCTnYp8v5stfwitXMk7yTHyU9GkmGgUvqmPK0cVOclKSQQJGV85do/phYuSyqJWmFliWYp84B2H2EbCSeC0DQjmACOcNdHtuuXEFKpdPemEIztODCUDHdtHTPKF6ZfVqk6HcRE7lhzKOhI3yKJZdmMlLoJAOt4P+GsUmpd2TmXZZ9BbdaUULSe4jfBF7fqEpuDrEjCnmG3Fc1YIz8BBC4833ayjiuixne+ZS5yKeejlzYtdvX6Z38whhcdJO+FWwXMWy0PtnfURqnR1TbSqk0r+4qgGngsBmVcV1bbo4lffrpjI84YUPBiKlxQJwBrrSE/CMm4LbSQCVHZwN1S0O26vcr/U0uTcfwcKc3No95R0HrGmUrosodsSnypdM6iZ6sAqb1DKT3DHtLOdAO/hDdX7noNiUdC3Opab2cS0rLgAue6Bpjid0U1oU6q3VONXTcqQhCe3TaePYYB3OkHeojcTr36aYXZF0kPoLnwN/c+AP7jxprh2SLFcDeO8d31+FPiR5Z34Ux1SfapNpzc80wZNuXk1uoZKAgt4SSE7I0BzjSOUlrOBk5ONfGOjemeo/J9hTjYOFTbjcuPNWT8EmOcPaMGezjeGlucny9aG9qHMvNtcDz9KQb++e2D90b9VQR5v/AOfWh91b9VQQPL+ev61q23+K39KaLGd2bcaH2zvqIvVOZhQsefSqluyxPaZeKsfVUBr+IMMnW5hhhqBYTjik+4skSV55NWVNqDcjUZSafYTNtS7iVqYcPZcSDkp8DHT1p3pR7wkevpj46xAHWy69HGTzHDmNI5P28xIplVnaNPNz1PmnZWZbOUONnBHLmOR0gK521MxIIOFDXFHWm6KgqIIyk75rZf6hqmEy1GpoVqtxyZUOSQEj8xjGWxtGLC5rsqt4z7U7VXW1utNBlAbRsJSnJO7iScx5pcgp9W2rstoBUtR3ADUxdbo5ix0tr2N0Nd5QlSVOo0dVl/SB/sCRwl0D4qgiLec4mcuOYUg6NgN+Y1PrBGHJVl5RHNN0BBTGbB4FV9Oqb9InkzLGD3LQdy08DDpKXjRplAK5kyq+9DqTp4EQQRGJjjB7KdV5Kt7UgdpfQjipYuehg61WW/6/aPQuigjfVJc+av2gggv3o7wP3+6zfcrHJ+34qQxd9stqyueaXyCiP0xFubpYljTl0+htDJ+kCTsjmSdVHgMAeMEEUPXJ1Qx0FXx7LHSrtHJxz6VmgKlEqUSpSjtEneTBBBAg1Wwa/9k=",
    whatsapp: "data:image/jpeg;base64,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",
    google: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBAUEBAYFBQUGBgYHCQ4JCQgICRINDQoOFRIWFhUSFBQXGiEcFxgfGRQUHScdHyIjJSUlFhwpLCgkKyEkJST/2wBDAQYGBgkICREJCREkGBQYJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCT/wAARCAA4ADgDASIAAhEBAxEB/8QAGwAAAwEBAQEBAAAAAAAAAAAAAAYHCAUBBAn/xABCEAABAgQCBgUHBw0AAAAAAAABAgMABAURBgcIEiExYXETIkFRgRQyYpSy0dIXGFZ0kaGzFSc3QkZSZHWDkpOisf/EABkBAAMBAQEAAAAAAAAAAAAAAAQFBgMBAv/EAC0RAAIBAwIEBAUFAAAAAAAAAAECAwAEEQUSBhMhMTJBsdEUM1GBoWFxkcHw/9oADAMBAAIRAxEAPwCP4CwHVsxcQN0akpSlWr0j8w5fo5doGxWq3MAAbSTaNQ0DRWwHTpRCKm1PVaYt13X5hTQJ4IbIAHMk8Y5+iVQmJPAs5WejT5TUJ5aSu23o2gEpHK5WfGLqTBtzcMXKqcAUNDCoXJqXfNoyx+j6vXH/AI4Pm05Y/R5Xrj/xx9eK866PQZlclTmVVWZRcLWhYSyg92tt1jyFuMKzWkFU0PpL9Eklsk7Q26tKrczcfdCp9URG2lz+apbfhbUJ4+YkXQ9s4H4Nd06NOWJ/Z5frr/xwiZh6KlMXT3ZvBT8zLTrQKkyMy70jT/opWeshXdckHhviyYOzEo2M0KRJuLYnGxdcq9YLA709ihxHjaGN4BSCDBcV0zAMjZFJrqyeBzFMm1h5V+bbzTku84y82tp1tRQtCxZSVA2II7CDBFK0jqOxSc1KguXSECeZanFpG7XUClR8Sm/jBDuN9yhqUOu04q/6LirZTSZ/jJr8SGbNmq1OUw2qUpF/KJolLhQbLDI87V4nYOV4VtF82ymkvrk1+JDRjYlVSZv5oZFv7jEVxRfPZ2rzR98gfyfaqTQ1U3MZYZA64P6VLcucsnMZl2cnXXJWmMr6PWbA13lDelN9gA7T4cqROZIYUmJIsy6Z6VdA6r4fKyDxCth+6GrDKW2qFKJaSlIKSpVha6io3PO8S7NyvVyn4rbYp1RqEsx5I2ool3FJSVEqudnbuhjoGjx36IvQFl3ZP7A0XxBxheRStMjFVBwAD6/X7075fZcSeCGXHnHETlSeuFTOpYIRfYlAO4d/eeAhucV1TGYV40xS2QF12rJPYFPrEXLLWoTVRwRT5qdmHZh9Zd1nHVFSlAOKAuTwh/fcPtp0CvuBGcdPv7VLpxA2qXDNLnceuTWYtKbZmgjjTGPacgg0p/0oNfytj2nII7b/ACxWc3jNWjRhV+aeS+uTftwzZrNVFvDpqNLQFPSxs6bXUho71AcDbkCT2RP9FivsTWBH6SFgPU+ecKk326rgCkn7QoeEW8LCkkEAgixB2giEWo2kdyGhlGQffIowF+WRExUkYyO4zUSy0zQThwO02tKdckXVlxD4BWplZ8643lJ37NoPOKVM5pYRlpYvfltl3ZcNspUpZ4Wt/wBtClirJWWnphU1h+ZbkislSpV4Etg+iRtSOBBEK7eSuJ1uBLjlOaTexWXyrZyAvACfEQjlhcjyqXik1W0HICbx5Hv/AH61xsX4km8eYnEyywu7urLSkuDdQF9g5kkk8+EaBw5SE4fw/IUpKgoyrKUKUP1lb1H7SYW8EZaU3B6/LHHfLqiRYPqTqpaB3hA7OZ28odUJ1+AG0mKS41SS5tooGULt+nmf96000qyliLT3HjasgaU5vmg3wpjA/wBnII5ekZW2a1mpPhhQUmSZalFEfvJBUoeBVbwggi3+WKIl8ZpYwBj6p5c19NWkEh5taejmZZSrJfbve1+wg7Qew8CY09h3SOwJVJRtyZqwprxHXZnUKQpJ7tYApPMGCCMbiJWOa1hc9q7Iz1y7O/FdMH9Q+6Pflzy6O/FlM/yH3QQQJyhROa9+XXLZO1WK6ebdzh90IuZGlNRZOmuyGCtaennElImlNlLLPpdYArI7ABbvPZBBGkcKk9a8O5A6Vlx196amHZmYcW688suOOLN1LUTcknvJggghmOgoE96//9k="
  };
  var LINKS = [
    ["Facebook", "https://www.facebook.com/rocksongroupofficial", "facebook"],
    ["Instagram", "https://www.instagram.com/rocksongroupofficial", "instagram"],
    ["Threads", "https://www.threads.com/@rocksongroupofficial", "threads"],
    ["TikTok", "https://www.tiktok.com/@rocksongroupofficial", "tiktok"],
    ["YouTube", "https://www.youtube.com/@rocksongroupofficial", "youtube"],
    ["LinkedIn", "https://www.linkedin.com/company/rocksongroupofficial", "linkedin"],
    ["X", "https://x.com/therocksongroup", "x"],
    ["Telegram", "https://t.me/rocksongroupofficial", "telegram"],
    ["WhatsApp Channel", "https://whatsapp.com/channel/0029Vb8bF2D2ER6gi0taCw3b", "whatsapp"],
    ["Google Business Profile", "https://share.google/cWwuxYw0gq7zSNQZV", "google"],
    ["Website", "https://www.rocksongroupofcompanies.com", null]
  ];

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  var css = [
    ".rk-connect,.rk-alllinks{display:none!important}",
    "footer .rk-footer-contact{margin:0 0 18px;text-align:start}footer .rk-footer-contact h4{margin:0 0 10px;color:inherit;font-size:14px;letter-spacing:.05em;text-transform:uppercase}",
    "footer .rk-social-icons{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:10px 0 16px;max-width:100%}",
    "footer .rk-social-icons a{position:relative;display:grid;place-items:center;width:44px;height:44px;flex:0 0 44px;margin:0;padding:0;border:1px solid #ffffff38;border-radius:10px;background:#ffffff0f;text-decoration:none;transition:background .15s,transform .15s;box-sizing:border-box}",
    "footer .rk-social-icons a:hover{background:#ffffff28;transform:translateY(-2px)}footer .rk-social-icons a:focus-visible{outline:2px solid #e4bf57;outline-offset:2px}",
    "footer .rk-social-icons img{display:block;width:34px;height:34px;object-fit:contain;border-radius:7px;margin:0}",
    ".rk-wa-float{position:fixed;right:16px;bottom:16px;z-index:9998;width:46px;height:46px;border-radius:50%;background:#25d366;color:#fff;display:grid;place-items:center;box-shadow:0 10px 28px rgba(0,0,0,.35);text-decoration:none}",
    ".rk-wa-float svg{width:26px;height:26px;fill:#fff}",
    ".rk-cart-btn{position:fixed;right:16px;bottom:72px;z-index:9998;background:#0b1a47;color:#fff;border:0;border-radius:999px;padding:11px 16px;font:800 13px system-ui,sans-serif;letter-spacing:.05em;cursor:pointer;box-shadow:0 10px 28px rgba(0,0,0,.3);text-transform:uppercase}",
    ".rk-cart-btn[hidden]{display:none!important}.rk-cart-count{display:inline-grid;place-items:center;min-width:22px;height:22px;padding:0 5px;margin-left:8px;border-radius:999px;background:#C9A227;color:#0B1A47;font-size:12px;vertical-align:middle}",
    ".rk-add-row{display:flex;gap:8px;align-items:center;margin-top:10px;flex-wrap:wrap}.rk-add-row button{min-height:42px}",
    ".rk-add{background:#C9A227;color:#0B1A47;border:0;border-radius:9px;padding:10px 14px;font:800 13px system-ui,sans-serif;letter-spacing:.04em;cursor:pointer;text-transform:uppercase}",
    ".rk-add:hover{background:#B8911F}.rk-add[aria-pressed=true]{background:#fff;border:1px solid #0B1A47;color:#0B1A47}",
    "dialog.rk-drawer{position:fixed;inset:0 0 0 auto;margin:0;box-sizing:border-box;border:0;max-width:94vw;width:430px;height:100vh;height:100dvh;max-height:100vh;max-height:100dvh;overflow:auto;padding:22px;background:#fff;color:#12244d;box-shadow:-18px 0 50px rgba(0,0,0,.35);font:15px/1.55 system-ui,sans-serif}",
    "dialog.rk-drawer::backdrop{background:rgba(4,12,34,.62)}dialog.rk-drawer:not([open]){display:none}",
    ".rk-drawer h2{text-transform:uppercase;letter-spacing:.05em;margin:0 34px 6px 0;font-size:20px}",
    ".rk-close{position:absolute;right:14px;top:12px;background:none;border:0;font-size:26px;min-width:44px;min-height:44px;cursor:pointer;color:#12244d}",
    ".rk-line{display:flex;align-items:flex-end;justify-content:space-between;gap:10px;border-bottom:1px solid #e2e8f5;padding:10px 0;flex-wrap:wrap}",
    ".rk-line .rk-field{flex:1 1 220px;margin:0}.rk-line button{background:none;border:0;color:#b91c1c;font-weight:700;min-height:40px;cursor:pointer}",
    ".rk-field{display:block;margin:12px 0;font-weight:700;font-size:13px;text-transform:none;letter-spacing:.02em}",
    ".rk-field input,.rk-field textarea{width:100%;box-sizing:border-box;margin-top:5px;padding:11px;border:1px solid #b9c6de;border-radius:9px;font:600 15px system-ui,sans-serif;text-transform:none;letter-spacing:0}",
    ".rk-send{width:100%;background:#C9A227;color:#0B1A47;border:0;border-radius:11px;padding:14px;font:800 15px system-ui,sans-serif;cursor:pointer;text-transform:uppercase;letter-spacing:.04em;margin-top:10px}",
    ".rk-send.rk-email{background:#fff;border:1px solid #0B1A47;color:#0B1A47}.rk-send:disabled{opacity:.5;cursor:not-allowed}",
    ".rk-warn{background:#fff7e0;border:1px solid #e5c15c;border-radius:9px;padding:10px 12px;margin:12px 0;font-weight:600}.rk-warn[hidden]{display:none}",
    ".rk-drawer output{display:block;margin-top:8px}.rk-drawer output textarea{width:100%;box-sizing:border-box;margin-top:8px}.rk-cart-status{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}",
    ".rk-trust{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:14px 0 4px}",
    ".rk-trust span,.rk-trust a{border:1px solid rgba(255,255,255,.35);border-radius:999px;padding:6px 12px;font:700 12px system-ui,sans-serif;letter-spacing:.05em;text-transform:uppercase;color:#dbe7ff;text-decoration:none}",
    "@media(max-width:640px){.rk-cart-btn{bottom:70px;right:12px;padding:10px 13px}.rk-wa-float{right:12px;bottom:14px}}"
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

  /* Clear visual and accessible current-page indication. */
  var navHome = document.querySelector('header .menu>a[href="index.html"]');
  if (navHome && (location.pathname === "/" || /\/index\.html$/.test(location.pathname))) {
    navHome.classList.add("on");
    navHome.setAttribute("aria-current", "page");
  }
  /* One icon-only social group, directly under Get in touch. */
  document.querySelectorAll(".rk-connect,.rk-alllinks").forEach(function (n) { n.remove(); });
  var footer = document.querySelector("footer .wrap") || document.querySelector("footer");
  if (footer) {
    var contactTitle = Array.from(footer.querySelectorAll("h2,h3,h4,h5")).find(function (h) {
      return h.textContent.trim().toLowerCase() === "get in touch";
    });
    var oldSocial = footer.querySelector(".soc");
    var contact = contactTitle ? contactTitle.parentElement : (oldSocial ? oldSocial.parentElement : footer);
    if (!contactTitle) {
      var block = el("div", "rk-footer-contact");
      contactTitle = el("h4", null, "Get in touch");
      block.appendChild(contactTitle);
      if (oldSocial) oldSocial.insertAdjacentElement("beforebegin", block);
      else footer.insertBefore(block, footer.firstChild);
      if (oldSocial) oldSocial.remove();
      contact = block;
    }
    if (!contact.querySelector(".rk-social-icons")) {
      var icons = el("div", "rk-social-icons");
      icons.setAttribute("role", "group");
      icons.setAttribute("aria-label", "Rockson official social profiles");
      LINKS.forEach(function (l) {
        if (!l[2] || !ICONS[l[2]]) return;
        var a = el("a");
        a.href = l[1]; a.target = "_blank"; a.rel = "noopener noreferrer";
        a.setAttribute("aria-label", l[0]);
        var im = el("img"); im.src = ICONS[l[2]]; im.alt = ""; im.width = 34; im.height = 34;
        a.appendChild(im);
        icons.appendChild(a);
      });
      if (contactTitle) {
        var adjacent = contactTitle.nextElementSibling;
        var insertAfter = adjacent && adjacent.matches('a[href^="https://wa.me/"]') ? adjacent : contactTitle;
        insertAfter.insertAdjacentElement("afterend", icons);
      }
      else if (oldSocial) oldSocial.insertAdjacentElement("beforebegin", icons);
      else contact.appendChild(icons);
      // Remove duplicated old icon row and standalone Google Business text link.
      contact.querySelectorAll(".soc").forEach(function (n) { n.remove(); });
      Array.from(contact.children).forEach(function (n) {
        if (n.tagName === "A" && (n.href === "https://share.google/cWwuxYw0gq7zSNQZV" ||
            n.href === "https://g.page/r/CSOWU7x2NG8/review")) n.remove();
      });
    }
    // Retain commercial trust information, without duplicated social links.
    if (!footer.querySelector(".rk-trust")) {
      var trust = el("div", "rk-trust");
      ["FBR Registered", "Written Quotation Before Payment", "Company Account Payment Only"].forEach(function (b) {
        trust.appendChild(el("span", null, b));
      });
      footer.appendChild(trust);
    }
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

  /* One catalogue quotation cart. Product selection is stored locally; contact
     details are never stored. Drafts are opened, never submitted by the site. */
  var tiles = Array.from(document.querySelectorAll("#rockson-grains .r-tile[data-category]"));
  var cart = Object.create(null), CART_KEY = "rocksonCart";
  function packFor(category, name) {
    if (category === "Rice") return "bags × 25 kg";
    if (/LAL LOBIA/i.test(name) && /25\s*kg\s*bag/i.test(name)) return "bags × 25 kg";
    var match = name.match(/(?:·|\()\s*(\d+(?:\.\d+)?)\s*(kg|g)\s*\)?$/i);
    return match ? "packs × " + match[1] + " " + match[2].toLowerCase() : "";
  }
  function whole(value) { return /^[1-9]\d*$/.test(String(value).trim()) && Number.isSafeInteger(Number(value)); }
  function specified(value) {
    var m = String(value).trim().match(/^(\d+(?:[.,]\d+)?)\s*([^\d\s.,].*)$/u);
    return !!m && Number(m[1].replace(",", ".")) > 0 && /[\p{L}]/u.test(m[2]);
  }
  function validQuantity(it) { return it.pack ? whole(it.qty) : specified(it.qty); }
  try {
    var previous = JSON.parse(localStorage.getItem(CART_KEY) || "{}");
    if (previous && typeof previous === "object" && !Array.isArray(previous)) {
      Object.keys(previous).forEach(function (k) {
        var it = previous[k];
        if (!it || typeof it.name !== "string" || !it.name.trim() || typeof it.cat !== "string") return;
        var pack = packFor(it.cat, it.name);
        // Numeric legacy quantities for unknown pack sizes did not specify a unit.
        var qty = pack ? (whole(it.qty) ? String(it.qty) : "") : (specified(it.qty) ? String(it.qty) : "");
        cart[it.name] = {name:it.name, cat:it.cat, pack:pack, qty:qty};
      });
    }
  } catch (e) {}
  function saveCart() { try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch (e) {} }
  function riceTotal() {
    return Object.keys(cart).reduce(function (sum, k) {
      return sum + (cart[k].cat === "Rice" && whole(cart[k].qty) ? Number(cart[k].qty) : 0);
    }, 0);
  }
  function riceSelected() { return Object.keys(cart).some(function (k) { return cart[k].cat === "Rice"; }); }
  var cartBtn = el("button", "rk-cart-btn"); cartBtn.type = "button";
  cartBtn.setAttribute("aria-haspopup", "dialog");
  cartBtn.setAttribute("aria-controls", "rockson-request-cart");
  var drawer = el("dialog", "rk-drawer"); drawer.id = "rockson-request-cart";
  drawer.setAttribute("aria-labelledby", "rockson-cart-title");
  var close = el("button", "rk-close", "×"); close.type = "button"; close.setAttribute("aria-label", "Close request cart");
  drawer.appendChild(close);
  var title = el("h2", null, "Request Cart"); title.id = "rockson-cart-title"; drawer.appendChild(title);
  drawer.appendChild(el("p", null, "Choose quantities and review one quotation draft in WhatsApp or email. Rate, availability, freight and delivery are confirmed by Rockson before payment."));
  var form = el("form"); drawer.appendChild(form);
  var lines = el("div"); form.appendChild(lines);
  var warn = el("div", "rk-warn"); warn.hidden = true; warn.setAttribute("role", "status"); form.appendChild(warn);
  function field(label, type, ph, required, maxLength, autocomplete) {
    var l = el("label", "rk-field", label);
    var i = el("input"); i.type = type; i.placeholder = ph; i.required = !!required; i.maxLength = maxLength;
    if (autocomplete) i.autocomplete = autocomplete;
    l.appendChild(i); form.appendChild(l); return i;
  }
  var fName = field("Your name / business name", "text", "Name or company", true, 85, "organization");
  var fPhone = field("Your WhatsApp number (optional)", "tel", "03xx xxxxxxx", false, 25, "tel");
  var fCity = field("Delivery city", "text", "City name", true, 60, "address-level2");
  var notesLabel = el("label", "rk-field", "Delivery date or packing notes (optional)");
  var fNotes = el("textarea"); fNotes.rows = 2; fNotes.maxLength = 220; notesLabel.appendChild(fNotes); form.appendChild(notesLabel);
  var send = el("button", "rk-send", "Open WhatsApp draft"); send.type = "submit"; send.value = "whatsapp";
  var email = el("button", "rk-send rk-email", "Open email draft"); email.type = "submit"; email.value = "email";
  form.appendChild(send); form.appendChild(email);
  var output = el("output"); output.setAttribute("aria-live", "polite"); form.appendChild(output);
  drawer.appendChild(el("p", null, "Trading WhatsApp: +92 322 9412011 · Keyword: RATE. Your contact details are not saved by this page."));
  document.body.appendChild(drawer); document.body.appendChild(cartBtn);
  var status = el("div", "rk-cart-status"); status.setAttribute("role", "status"); document.body.appendChild(status);
  var tileButtons = Object.create(null);
  function paintCartBtn() {
    var count = Object.keys(cart).length;
    cartBtn.hidden = !tiles.length && !count;
    cartBtn.replaceChildren(document.createTextNode("Request Cart"), el("span", "rk-cart-count", String(count)));
    cartBtn.setAttribute("aria-label", "Request Cart: " + count + (count === 1 ? " item" : " items"));
    Object.keys(tileButtons).forEach(function (k) {
      var b = tileButtons[k];
      b.setAttribute("aria-pressed", cart[k] ? "true" : "false");
      b.textContent = cart[k] ? "Added — edit quantity" : "Add to Request Cart";
    });
  }
  function paintWarning() {
    var count = Object.keys(cart).length, bags = riceTotal();
    var incomplete = Object.keys(cart).some(function (k) { return !validQuantity(cart[k]); });
    warn.hidden = !riceSelected() || bags >= 10;
    warn.textContent = warn.hidden ? "" : "Rice orders require at least 10 × 25 kg bags in total (250 kg). Currently selected: " + bags + " bags.";
    send.disabled = email.disabled = !count || incomplete || (riceSelected() && bags < 10);
  }
  function paintLines() {
    lines.replaceChildren();
    var keys = Object.keys(cart);
    if (!keys.length) {
      var empty = el("p", null, "Your cart is empty. ");
      var browse = el("a", null, "Browse products"); browse.href = "products.html#items-list"; empty.appendChild(browse); lines.appendChild(empty);
    }
    keys.forEach(function (k) {
      var it = cart[k], row = el("div", "rk-line"), label = el("label", "rk-field", it.name + " — " + (it.pack || "quantity and unit"));
      var input = el("input"); input.type = it.pack ? "number" : "text";
      input.required = true; input.value = it.qty;
      if (it.pack) { input.min = "1"; input.step = "1"; }
      else { input.placeholder = "e.g. 50 kg or 2 cartons"; input.maxLength = 45; }
      input.setAttribute("aria-label", it.name + " quantity" + (it.pack ? " (" + it.pack + ")" : " and unit"));
      input.addEventListener("input", function () {
        it.qty = input.value.trim();
        input.setCustomValidity(validQuantity(it) ? "" : (it.pack ? "Enter a positive whole number of packs." : "Enter a quantity greater than zero and a unit, e.g. 50 kg."));
        saveCart(); output.replaceChildren(); paintWarning();
      });
      if (!validQuantity(it)) input.setCustomValidity(it.pack ? "Enter a positive whole number." : "Enter a quantity and unit.");
      label.appendChild(input); row.appendChild(label);
      var rm = el("button", null, "Remove"); rm.type = "button"; rm.setAttribute("aria-label", "Remove " + it.name);
      rm.addEventListener("click", function () {
        delete cart[k]; saveCart(); paintLines(); paintCartBtn(); output.replaceChildren();
        status.textContent = it.name + " removed from request cart.";
        var next = lines.querySelector("input"); if (next) next.focus(); else close.focus();
      });
      row.appendChild(rm); lines.appendChild(row);
    });
    paintWarning();
  }
  var opener;
  function openCart(from) {
    if (!drawer.showModal) { location.href = "wholesale-inquiry.html"; return; }
    if (drawer.open) return;
    opener = from || document.activeElement; paintLines(); output.replaceChildren();
    drawer.showModal(); close.focus();
  }
  cartBtn.addEventListener("click", function () { openCart(cartBtn); });
  close.addEventListener("click", function () { drawer.close(); });
  drawer.addEventListener("close", function () {
    if (opener && opener.isConnected && !opener.hidden) opener.focus();
    else if (!cartBtn.hidden) cartBtn.focus();
  });
  form.addEventListener("input", function () { output.replaceChildren(); });
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var keys = Object.keys(cart), byEmail = e.submitter && e.submitter.value === "email";
    if (!keys.length || keys.some(function (k) { return !validQuantity(cart[k]); }) || (riceSelected() && riceTotal() < 10)) {
      output.textContent = "Please review quantities and the rice minimum before opening a draft."; paintWarning(); return;
    }
    if (!fName.value.trim() || !fCity.value.trim()) { output.textContent = "Please enter your name or business name and delivery city."; return; }
    var phone = fPhone.value.trim();
    if (phone && (!/^[+\d() .-]+$/.test(phone) || phone.replace(/\D/g, "").length < 7 || phone.replace(/\D/g, "").length > 15)) {
      fPhone.setCustomValidity("Enter a valid contact number or leave this optional field empty."); fPhone.reportValidity(); return;
    }
    var msg = ["RATE", "Assalam-o-Alaikum Rockson Group of Enterprises, please quote for these wholesale products:", ""];
    keys.forEach(function (k, i) {
      var it = cart[k];
      msg.push((i+1) + ". " + it.name + " — " + it.qty + (it.pack ? " " + it.pack : ""));
    });
    if (riceSelected()) msg.push("Rice total: " + riceTotal() + " × 25 kg bags (" + (25 * riceTotal()) + " kg)");
    msg.push("", "Name / business: " + fName.value.trim(), "Delivery city: " + fCity.value.trim());
    if (phone) msg.push("WhatsApp: " + phone);
    if (fNotes.value.trim()) msg.push("Notes: " + fNotes.value.trim());
    msg.push("Please confirm the rate, availability, freight and delivery date in writing.");
    var draft = msg.join("\n"), channel = byEmail ? "email" : "whatsapp";
    var url = byEmail ? "mailto:info@rocksongroupofcompanies.com?subject=Wholesale%20quotation&body=" + encodeURIComponent(draft)
                      : "https://wa.me/" + TRADE + "?text=" + encodeURIComponent(draft);
    output.replaceChildren();
    if (url.length > 1900) {
      var area = el("textarea"); area.value = draft; area.readOnly = true; area.rows = 7; area.setAttribute("aria-label", "Long quotation draft to copy");
      output.appendChild(document.createTextNode("This draft is long. Copy it into " + (byEmail ? "an email to info@rocksongroupofcompanies.com." : "WhatsApp on +92 322 9412011.")));
      output.appendChild(area); area.focus(); area.select(); return;
    }
    window.dispatchEvent(new CustomEvent("rockson-enquiry-draft", {detail:{division:"trading", method:channel}}));
    output.appendChild(document.createTextNode("Review the draft in " + (byEmail ? "your email app" : "WhatsApp") + " before pressing Send. "));
    var again = el("a", null, "Open draft again"); again.href = url; output.appendChild(again);
    location.href = url;
  });
  fPhone.addEventListener("input", function () { fPhone.setCustomValidity(""); });

  /* Keep exactly one add-to-cart control on each catalogue tile. */
  tiles.forEach(function (tile) {
    var h = tile.querySelector("h2,h3"), meta = tile.querySelector(".r-pad p");
    if (!h || tile.querySelector(".rk-add-row")) return;
    var name = h.textContent.trim(), full = meta ? name + " (" + meta.textContent.trim() + ")" : name;
    var category = tile.getAttribute("data-category") || "";
    var pack = packFor(category, full);
    var row = el("div", "rk-add-row"), add = el("button", "rk-add", "Add to Request Cart");
    add.type = "button"; add.setAttribute("aria-label", "Add or edit " + name + " in request cart");
    tileButtons[full] = add;
    add.addEventListener("click", function () {
      if (cart[full]) { openCart(add); return; }
      cart[full] = {name:full, cat:category, pack:pack, qty:category === "Rice" ? "10" : pack ? "1" : ""};
      saveCart(); paintCartBtn(); status.textContent = name + " added to request cart. Review quantity before sending.";
    });
    row.appendChild(add); (tile.querySelector(".r-pad") || tile).appendChild(row);
  });
  paintCartBtn(); paintLines();

  // Avoid placing fixed WhatsApp and cart controls behind the consent banner.
  var watchedCookie = null, observer = window.ResizeObserver ? new ResizeObserver(placeControls) : null;
  function placeControls() {
    var cookie = document.getElementById("rock-cookie");
    if (observer && watchedCookie !== cookie) {
      if (watchedCookie) observer.unobserve(watchedCookie);
      watchedCookie = cookie; if (cookie) observer.observe(cookie);
    }
    var base = window.innerWidth <= 640 ? 14 : 16;
    var c = cookie && cookie.getBoundingClientRect();
    var raise = c && c.height && c.right > window.innerWidth - 210 ? Math.max(base, Math.ceil(window.innerHeight - c.top + 8)) : base;
    wa.style.bottom = raise + "px"; cartBtn.style.bottom = (raise + 56) + "px";
  }
  window.addEventListener("resize", placeControls);
  if (window.MutationObserver) new MutationObserver(placeControls).observe(document.body, {childList:true});
  placeControls();

  // Flight pages retain one native .r-form, including WhatsApp and email drafts.
  var flight = document.querySelector('form.r-form[data-purpose="Flight quotation"]');
  if (flight) {
    var dep = flight.elements.namedItem("Departure date"), ret = flight.elements.namedItem("Return date");
    var from = flight.elements.namedItem("From"), to = flight.elements.namedItem("To");
    if (dep && ret && from && to) {
      function localToday() { var d = new Date(); return d.getFullYear() + "-" + String(d.getMonth()+1).padStart(2,"0") + "-" + String(d.getDate()).padStart(2,"0"); }
      function validateFlight() {
        dep.min = localToday(); ret.min = dep.value && dep.value >= dep.min ? dep.value : dep.min;
        to.setCustomValidity(from.value.trim() && from.value.trim().toLowerCase() === to.value.trim().toLowerCase() ? "Departure and destination must be different." : "");
      }
      flight.addEventListener("input", validateFlight); validateFlight();
    }
  }
})();
