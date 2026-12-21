(()=>{
'use strict';
const one=(s,p=document)=>p.querySelector(s);
const all=(s,p=document)=>Array.from(p.querySelectorAll(s));
const query=new URLSearchParams(location.search);
const search=one('#rock-find'),filter=one('#rock-filter');
if(search){
 const cards=all('[data-entry]'),counter=one('#rock-count');
 const clean=t=>t.normalize('NFKD').toLowerCase().replace(/rawaiti|rawayti/g,'rawayati').replace(/daal/g,'dal').replace(/\bsela\b/g,'sella').replace(/[^\p{L}\d]/gu,'');
 const titles=cards.map(el=>clean(el.querySelector('h2,h3')?.textContent||''));
 const index=cards.map(el=>clean(el.dataset.entry+' '+el.textContent));
 function apply(){
  const words=search.value.trim().split(/\s+/).map(clean);
  const exact=clean(search.value);
  const match=exact && titles.some((t,i)=>t===exact&&(!filter||!filter.value||cards[i].dataset.category===filter.value));
  let n=0;
  cards.forEach((el,i)=>{
   el.hidden=(filter&&filter.value&&filter.value!==el.dataset.category)||(match?titles[i]!==exact:!words.every(w=>index[i].includes(w)));
   if(!el.hidden)n++;
  });
  for(const group of all('.rock-service-group')){
   group.hidden=!one('article:not([hidden])',group);
  }
  counter.textContent=n?n+' of '+cards.length+' '+counter.dataset.kind:'No match. Clear the filters or try a different spelling.';
 }
 if(filter){if(Array.from(filter.options).some(o=>o.value===query.get('category')))filter.value=query.get('category');filter.onchange=apply}
 search.addEventListener('input',apply);
 search.value=(query.get('q')||'').slice(0,65);
 one('#rock-reset').onclick=()=>{search.value='';if(filter)filter.value='';apply();search.focus()};
 apply();
}
for(const form of all('.r-form')){
 const el=key=>form.elements.namedItem(key);
 const target=form.dataset.to;
 if(!['923229412011','923218830655'].includes(target))continue;
 const qty=el('Quantity'),product=el('Product'),weight=one('[data-weight]',form);
 function update(){
   if(!weight)return;
   const rice=form.dataset.rice==='true'||product?.selectedOptions[0]?.parentElement.label==='Rice';
   if(rice){
    qty.min='10';qty.step='1';
    weight.textContent=qty.value? (Number(qty.value)*25).toLocaleString('en-PK')+' kg in 25 kg bags. Minimum 10 bags.':'Enter the number of 25 kg bags. Minimum 10 bags.';
   }else{
    qty.min='1';qty.step='any';
    weight.textContent='Add your preferred unit and pack size below.';
   }
 }
 if(product)product.addEventListener('change',update);
 if(qty)qty.addEventListener('input',update);
 update();
 form.addEventListener('submit',event=>{
  event.preventDefault();
  const lines=['Assalam-o-Alaikum Rockson,',form.dataset.purpose];
  if(form.dataset.product)lines.push('Product: '+form.dataset.product);
  for(const [key,value] of new FormData(form)){
    const v=value.trim();
    if(v)lines.push(key+': '+v);
  }
  if(qty&&qty.min==='10')lines.push('Rice packing: 25 kg per bag, '+(25*Number(qty.value))+' kg total');
  if(form.dataset.product)lines.push(form.dataset.link);
  lines.push(form.dataset.end);
  const text=lines.join('\n'),byEmail=event.submitter?.value==='email';
  const url=byEmail?'mailto:info@rocksongroupofcompanies.com?subject='+encodeURIComponent(form.dataset.purpose)+'&body='+encodeURIComponent(text):'https://wa.me/'+target+'?text='+encodeURIComponent(text);
  const note=one('.r-note',form);
  note.hidden=false;note.textContent='Review your request in '+(byEmail?'your email app':'WhatsApp')+' and press Send. ';
  const again=document.createElement('a');again.href=url;again.textContent='Open draft again';note.append(again);
  location.href=url;
 });
}

// Homepage nav dropdowns: first tap/click opens sub-options, second follows link (touch laptops/tablets)
for(const dd of all('header.nav .menu .dd')){
 const link=dd.querySelector(':scope > a'); if(!link)continue;
 link.setAttribute('aria-haspopup','true'); link.setAttribute('aria-expanded','false');
 link.addEventListener('click',e=>{
  if(window.innerWidth<1025)return;
  if(!dd.classList.contains('open') && window.matchMedia('(hover: none)').matches){
   e.preventDefault();
   all('header.nav .menu .dd.open').forEach(o=>{o.classList.remove('open');o.querySelector(':scope > a')?.setAttribute('aria-expanded','false')});
   dd.classList.add('open'); link.setAttribute('aria-expanded','true');
  }
 });
 dd.addEventListener('mouseenter',()=>link.setAttribute('aria-expanded','true'));
 dd.addEventListener('mouseleave',()=>{dd.classList.remove('open');link.setAttribute('aria-expanded','false')});
}
document.addEventListener('click',e=>{if(!e.target.closest('header.nav .menu .dd'))all('header.nav .menu .dd.open').forEach(o=>o.classList.remove('open'))});

// CAPITAL short tabs: only the relevant group per page (no duplication with nav); none on homepage
const herePage=location.pathname.split('/').pop()||'index.html';
if(herePage!=='index.html' && !one('.r-tabs') && one('header.nav')){
 const groups={TOURS:[['UMRAH PACKAGES','travel-packages.html'],['TOUR & TRAVEL','travel.html'],['FLIGHTS','flights.html'],['VISA','travel-visa.html'],['URDU GUIDE','urdu-umrah-guide.html']],
 DIGITAL:[['TAX','digital-tax.html'],['IPTV SETUP','digital-iptv.html'],['DIGITAL STORE','digital.html'],['WEB DEVELOPMENT','website-development.html'],['SOCIAL MEDIA','social-media-management.html'],['COMPANY','digital-corporate.html'],['TRADEMARK','trademark.html'],['ALL SERVICES','services.html']],
 TRADING:[['RICE & GRAINS','enterprises-rice.html'],['PRODUCTS','products.html'],['WHOLESALE','wholesale-inquiry.html'],['DEALER','dealer-registration.html'],['ORDER','order-help.html']]};
 const group=/^(travel|flights|umrah|urdu-umrah|hajj|hotel|transportation)/.test(herePage)?'TOURS'
  :/^(digital|services|trademark|legal|website|social|bill|tax|ntn|fbr|secp|logo|ngo|partnership|private|public|single|sole|software|company-registration)/.test(herePage)?'DIGITAL'
  :/^(enterprises|products|product-|grain-|wholesale|dealer|order|rice-|delivery)/.test(herePage)?'TRADING':null;
 if(group){
  const bar=document.createElement('nav');bar.className='r-tabs';bar.setAttribute('aria-label','Rockson '+group.toLowerCase()+' pages');
  const inner=document.createElement('div');inner.className='r-tabs-in';
  const b=document.createElement('b');b.textContent=group;inner.append(b);
  for(const [label,href] of groups[group]){const a=document.createElement('a');a.href=href;a.textContent=label;if(href===herePage)a.className='on';inner.append(a)}
  // Keep a single navigation row. Prefer section anchors on relevant pages.
  for(const hub of all('.r-hub')){
   for(const a of all('a',hub)){
    const prev=Array.from(inner.querySelectorAll('a')).find(x=>x.pathname===a.pathname);
    if(prev){if(a.hash)prev.href=a.href;continue}
    if(a.pathname!==location.pathname)inner.append(a);
   }
   hub.remove();
  }
  inner.style.flexWrap='wrap';inner.style.minWidth='0';inner.style.gap='6px';
  for(const a of all('a',inner)){
   if(a.classList.contains('on'))a.setAttribute('aria-current','page');
   a.style.whiteSpace='normal';
   a.style.lineHeight='1.25';
  }
  bar.append(inner); one('header.nav').after(bar);
 }
}
})();
