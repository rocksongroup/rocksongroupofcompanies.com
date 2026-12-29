(()=>{
'use strict';
const one=(s,p=document)=>p.querySelector(s);
const all=(s,p=document)=>Array.from(p.querySelectorAll(s));
const query=new URLSearchParams(location.search);
const search=one('#rock-find'),filter=one('#rock-filter');
if(search){
 const cards=all('[data-entry]'),counter=one('#rock-count');
 // Keep local spelling variants with each card. Normalise keyboard differences on both sides.
 const clean=t=>t.normalize('NFKD').toLowerCase()
   .replace(/[۰-۹٠-٩]/g,d=>String(d.charCodeAt(0)&15))
   .replace(/ي|ى/g,'ی').replace(/ك/g,'ک').replace(/ه/g,'ہ')
   .replace(/[\p{M}ـ]/gu,'')
   .replace(/rawaiti|rawayti/g,'rawayati').replace(/daal/g,'dal').replace(/\bsela\b/g,'sella')
   .replace(/[^\p{L}\d]/gu,'');
 const titles=cards.map(el=>clean(el.querySelector('h2,h3')?.textContent||''));
 const index=cards.map((el,i)=>[titles[i],clean(el.dataset.entry),clean(one('.r-pad p',el)?.textContent||'')]);
 function apply(){
  const words=search.value.trim().split(/\s+/).map(clean).filter(Boolean);
  const exact=clean(search.value);
  const inCategory=el=>!filter?.value||filter.value===el.dataset.category;
  // Prefer the full name, then a phrase such as "dal chana", then terms in any order.
  const match=exact && cards.some((el,i)=>inCategory(el)&&titles[i]===exact);
  const hasPhrase=i=>index[i].some(text=>text.includes(exact));
  const phrase=!match&&words.length>1&&cards.some((el,i)=>inCategory(el)&&hasPhrase(i));
  let n=0;
  cards.forEach((el,i)=>{
   const relevant=match?titles[i]===exact:phrase?hasPhrase(i):words.every(w=>index[i].some(text=>text.includes(w)));
   el.hidden=!inCategory(el)||!relevant;
   if(!el.hidden)n++;
  });
  for(const group of all('.rock-service-group')){
   group.hidden=!one('article:not([hidden])',group);
  }
  counter.textContent=n?n+' of '+cards.length+' '+counter.dataset.kind:'No match. Clear the filters or try a different spelling.';
  if(!n&&/[\u0600-\u06ff]/.test(search.value)){
   const hint=document.createElement('span');
   hint.lang='ur';hint.dir='rtl';hint.textContent='کوئی نتیجہ نہیں ملا۔ فلٹر ہٹائیں یا نام بدل کر تلاش کریں۔';
   counter.replaceChildren(hint);
  }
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
 const trading=target==='923229412011';
 const grade=el('Grade and packing');
 const isRice=()=>form.dataset.rice==='true'||product?.selectedOptions[0]?.parentElement.label==='Rice';
 let unitLabel=null,unitSelect=null;
 if(trading&&qty){
  unitLabel=document.createElement('label');unitLabel.textContent='Quantity unit';
  unitSelect=document.createElement('select');unitSelect.name='Quantity unit';
  [['','Choose a unit'],['25 kg bag','25 kg bag'],['kg','kg'],['bag','Bag (specify weight)'],['pack','Pack (specify size)'],['carton','Carton'],['piece','Piece'],['other','Other (specify packing)']].forEach(([value,label])=>{
   const o=document.createElement('option');o.value=value;o.textContent=label;unitSelect.append(o);
  });
  unitLabel.append(unitSelect);(weight||qty.closest('label')).insertAdjacentElement('afterend',unitLabel);
 }
 function update(){
  if(!qty)return;
  qty.setCustomValidity('');
  if(grade)grade.setCustomValidity('');
  if(trading&&isRice()){
   qty.min='10';qty.step='1';qty.placeholder='Number of 25 kg bags';
   if(unitLabel){unitLabel.hidden=true;unitLabel.style.display='none';unitSelect.disabled=true;unitSelect.required=false;}
   if(weight)weight.textContent=qty.value&&Number(qty.value)>0?(Number(qty.value)*25).toLocaleString('en-PK')+' kg in 25 kg bags. Minimum 10 bags.':'Enter the number of 25 kg bags. Minimum 10 bags.';
  }else if(trading){
   qty.min='0.01';qty.step='any';qty.placeholder='Enter quantity';
   if(unitLabel){unitLabel.hidden=false;unitLabel.style.display='';unitSelect.disabled=false;unitSelect.required=true;}
   if(weight)weight.textContent='Choose a quantity unit; specify bag or pack size if applicable. Confirm packing and MOQ in your written quote.';
  }
 }
 if(product)product.addEventListener('change',()=>{if(unitSelect)unitSelect.value='';update()});
 if(unitSelect)unitSelect.addEventListener('change',()=>{if(grade)grade.setCustomValidity('')});
 form.addEventListener('input',()=>{if(grade)grade.setCustomValidity('');const note=one('.r-note',form);if(note){note.hidden=true;note.replaceChildren()}});
 if(qty)qty.addEventListener('input',update);
 update();
 form.addEventListener('submit',event=>{
  event.preventDefault();
  if(trading&&qty){
   const amount=Number(qty.value);
   if(!Number.isFinite(amount)||amount<=0){qty.setCustomValidity('Enter a positive quantity.')}
   else if(isRice()&&(!Number.isInteger(amount)||amount<10)){qty.setCustomValidity('Rice orders start at 10 bags of 25 kg. Enter a whole number of bags.')}
   if(!isRice()&&grade&&(unitSelect?.value==='other'||unitSelect?.value==='bag'||unitSelect?.value==='pack'||product?.value==='Other product (specify below)'||/^(?:FMCG PRODUCTS|FOOD COMMODITIES)(?:\s|$)/i.test(form.dataset.product||product?.value||''))&&!grade.value.trim()){
    grade.setCustomValidity('Please specify the product or bag/pack size here.');
   }
  }
  if(!form.checkValidity()){form.reportValidity();return}
  const lines=['Assalam-o-Alaikum Rockson,',form.dataset.purpose];
  if(form.dataset.product)lines.push('Product: '+form.dataset.product);
  for(const [key,value] of new FormData(form)){
    const v=String(value).trim();
    if(v)lines.push(key+': '+v);
  }
  if(trading&&qty&&isRice())lines.push('Rice packing: 25 kg per bag, '+(25*Number(qty.value))+' kg total');
  if(form.dataset.product&&form.dataset.link)lines.push(form.dataset.link);
  if(form.dataset.end)lines.push(form.dataset.end);
  const text=lines.filter(Boolean).join('\n'),byEmail=event.submitter?.value==='email';
  const url=byEmail?'mailto:info@rocksongroupofcompanies.com?subject='+encodeURIComponent(form.dataset.purpose)+'&body='+encodeURIComponent(text):'https://wa.me/'+target+'?text='+encodeURIComponent(text);
  const note=one('.r-note',form);
  if(note){note.hidden=false;note.textContent='Review your request in '+(byEmail?'your email app':'WhatsApp')+' and press Send. ';
  const again=document.createElement('a');again.href=url;again.textContent='Open draft again';note.append(again);}
  window.dispatchEvent(new CustomEvent('rockson-enquiry-draft',{detail:{
   division:trading?'trading':(/(?:flight|travel|umrah|hajj|hotel|visa|airport)/i.test(location.pathname+' '+(form.dataset.purpose||''))?'travel':'digital'),
   method:byEmail?'email':'whatsapp'
  }}));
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
  for(const [label,href] of groups[group]){const a=document.createElement('a');a.href=href;a.textContent=label[0]+label.slice(1).toLowerCase().replace('Iptv','IPTV');if(href===herePage)a.className='on';inner.append(a)}
  // Keep a single navigation row. Prefer section anchors on relevant pages.
  for(const hub of all('.r-hub')){
   for(const a of all('a',hub)){
    const prev=Array.from(inner.querySelectorAll('a')).find(x=>x.pathname===a.pathname);
    if(prev){if(a.hash)prev.href=a.href;continue}
    if(a.pathname!==location.pathname)inner.append(a);
   }
   hub.remove();
  }
  if(group==='TRADING' && !one('a[href="https://wa.me/c/923229412011"]')){
   const catalogue=document.createElement('a');
   catalogue.href='https://wa.me/c/923229412011';
   catalogue.target='_blank';catalogue.rel='noopener noreferrer';
   catalogue.textContent='WhatsApp catalogue';
   const actions=one('.r-main .r-links');
   if(actions){
    const more=document.createElement('p');
    more.className='catalogue-alt';
    more.append(catalogue);
    actions.after(more);
   }else inner.append(catalogue);
  }
  inner.style.flexWrap='wrap';inner.style.minWidth='0';inner.style.gap='6px';
  for(const a of all('a',inner)){
   if(a.classList.contains('on'))a.setAttribute('aria-current','page');
   a.style.whiteSpace='normal';
   a.style.lineHeight='1.25';
  }
  const sectionButton=document.createElement('button');
  sectionButton.type='button';
  sectionButton.className='sections-switch';
  sectionButton.textContent={TRADING:'Trading menu',TOURS:'Travel menu',DIGITAL:'Business services menu'}[group];
  inner.id='division-links';
  sectionButton.setAttribute('aria-controls',inner.id);
  const expanded=()=>sectionButton.getAttribute('aria-expanded')==='true';
  const expand=value=>sectionButton.setAttribute('aria-expanded',String(value));
  expand(false);
  sectionButton.addEventListener('click',()=>expand(!expanded()));
  bar.addEventListener('keydown',e=>{
   if(e.key==='Escape'&&expanded()&&sectionButton.offsetWidth){
    expand(false);
    sectionButton.focus();
   }
  });
  inner.addEventListener('click',e=>{if(e.target.closest('a'))expand(false)});
  bar.append(sectionButton,inner); one('header.nav').after(bar);
 }
}
})();
