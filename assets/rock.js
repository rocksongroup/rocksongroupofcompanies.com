(()=>{
'use strict';
const one=(s,p=document)=>p.querySelector(s);
const all=(s,p=document)=>Array.from(p.querySelectorAll(s));
const query=new URLSearchParams(location.search);
const search=one('#rock-find'),filter=one('#rock-filter');
if(search){
 const cards=all('[data-entry]'),counter=one('#rock-count');
 const clean=t=>t.normalize('NFKD').toLowerCase().replace(/rawaiti|rawayti/g,'rawayati').replace(/daal/g,'dal').replace(/\bsela\b/g,'sella').replace(/[^\p{L}\d]/gu,'');
 const index=cards.map(el=>clean(el.dataset.entry+' '+el.textContent));
 function apply(){
  const words=search.value.trim().split(/\s+/).map(clean);
  let n=0;
  cards.forEach((el,i)=>{
   el.hidden=(filter&&filter.value&&filter.value!==el.dataset.category)||!words.every(w=>index[i].includes(w));
   if(!el.hidden)n++;
  });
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
})();
