'use strict';
document.querySelectorAll('form[data-wa]').forEach(form=>{
 const number=form.dataset.wa;
 if(!['923218830655','923229412011'].includes(number))return;
 form.hidden=false;
 form.addEventListener('input',e=>{e.target.setCustomValidity('')});
 form.addEventListener('submit',e=>{
  e.preventDefault();
  if(form.elements.namedItem('website')?.value)return;
  for(const el of form.querySelectorAll('input[required]')){
   if(!el.value.trim()){el.setCustomValidity('Please complete this field.');el.reportValidity();return}
  }
  const phone=form.elements.namedItem('WhatsApp number');
  if(phone){const digits=phone.value.replace(/\D/g,'');if(digits.length<7||digits.length>15){phone.setCustomValidity('Enter a valid phone or WhatsApp number.');phone.reportValidity();return}}
  if(!form.checkValidity()){form.reportValidity();return}
  const lines=[form.dataset.title];
  for(const [name,value] of new FormData(form)){
   if(name!=='website'&&String(value).trim())lines.push(name+': '+String(value).trim());
  }
  const link=document.querySelector('link[rel="canonical"]');
  if(link)lines.push(link.href);
  const draft=encodeURIComponent(lines.join('\n'));
  const byEmail=e.submitter?.value==='email';
  const division=number==='923229412011'?'trading':(/(?:flight|travel|umrah|hajj|hotel|visa|airport)/i.test(location.pathname+' '+(form.dataset.title||''))?'travel':'digital');
  window.dispatchEvent(new CustomEvent('rockson-enquiry-draft',{detail:{division,method:byEmail?'email':'whatsapp'}}));
  location.href=byEmail?'mailto:info@rocksongroupofcompanies.com?subject='+encodeURIComponent(form.dataset.title)+'&body='+draft:'https://wa.me/'+number+'?text='+draft;
 });
});
const nav=document.querySelector('header nav');
if(nav){
 const btn=document.createElement('button');
 btn.type='button';btn.textContent='Menu';btn.className='menu-toggle';
 nav.id='main-menu';btn.setAttribute('aria-controls',nav.id);nav.before(btn);
 function openMenu(active){btn.setAttribute('aria-expanded',String(active));btn.textContent=active?'Close':'Menu'}
 openMenu(false);
 btn.onclick=()=>openMenu(btn.getAttribute('aria-expanded')!=='true');
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&btn.getAttribute('aria-expanded')==='true'){openMenu(false);btn.focus()}});
}
