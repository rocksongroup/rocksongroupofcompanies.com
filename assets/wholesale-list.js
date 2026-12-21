(()=>{
'use strict';
const dialog=document.getElementById('bulk-dialog');
if(!dialog||!dialog.showModal)return;
const button=document.querySelector('#bulk-open'), rows=document.getElementById('bulk-rows'), form=dialog.querySelector('form');
const selected=new Map();
const preview=document.getElementById('bulk-preview'), draft=document.getElementById('bulk-text');
const status=form.querySelector('output');
function showMessage(){
 const lines=['Assalam-o-Alaikum Rockson, please quote for the following wholesale items.',
 'Business: '+form.elements.business.value.trim(),'Delivery city: '+form.elements.city.value.trim()];
 let riceBags=0;
 for(const {name,rice,input} of selected.values()){
  const qty=input.value.trim();
  lines.push('• '+name+' — '+(qty||'[quantity]')+(rice?' bags × 25 kg':''));
  if(rice&&qty)riceBags+=input.valueAsNumber;
 }
 if(riceBags)lines.push('Rice total: '+riceBags+' bags ('+(25*riceBags)+' kg)');
 const note=form.elements.notes.value.trim();
 if(note)lines.push('Notes: '+note);
 lines.push('Please confirm the price, availability, freight and delivery date in writing.');
 draft.value=lines.join('\n');
}
const copy=document.getElementById('bulk-copy');
copy.onclick=async()=>{
 showMessage();
 try{await navigator.clipboard.writeText(draft.value);status.textContent='Message copied.'}
 catch{draft.focus();draft.select();status.textContent='Select Copy on your device.'}
};
// Keep the active quote reachable before the visitor makes a consent choice.
const consent=document.getElementById('rock-cookie');
if(consent){
 const placeButton=()=>{
  const height=consent.getBoundingClientRect().height;
  if(height>0)button.style.bottom=(height+24)+'px';
  else button.style.removeProperty('bottom');
 };
 placeButton();
 if(window.ResizeObserver)new ResizeObserver(placeButton).observe(consent);
 else{
  window.addEventListener('resize',placeButton);
  consent.addEventListener('click',()=>requestAnimationFrame(placeButton));
 }
}
function update(){
 showMessage();
 form.querySelector('output').textContent='';
 const n=selected.size;
 button.hidden=n===0;
 button.textContent='Review quote request ('+n+')';
 document.getElementById('bulk-msg').textContent=n?n+' selected for a quote.':'';
}
function remove(id){
 const item=selected.get(id);
 item.row.remove();
 item.btn.setAttribute('aria-pressed','false');
 item.btn.textContent='Add to quote';
 selected.delete(id);
 update();
 if(!selected.size&&dialog.open){dialog.close();item.btn.focus();}
}
document.querySelectorAll('#rockson-grains article[data-category]').forEach(card=>{
 const link=card.querySelector('a.r-item'), id=link.getAttribute('href'),name=card.querySelector('h2').textContent.trim(),rice=card.dataset.category==='Rice';
 if(card.dataset.category==='Other supplies'){
  const ask=document.createElement('a');
  ask.textContent='Ask about supply';
  ask.href='https://wa.me/923229412011?text='+encodeURIComponent('Assalam-o-Alaikum Rockson, please share available items and packing options for '+name+'.');
  card.querySelector('.r-links').append(ask);
  return;
 }
 const btn=document.createElement('button');
 btn.type='button';btn.className='bulk-add';btn.setAttribute('aria-label','Include '+name+' in quote request');btn.setAttribute('aria-pressed','false');btn.textContent='Add to quote';
 card.querySelector('.r-links').append(btn);
 btn.addEventListener('click',()=>{
  if(selected.has(id)){remove(id);return}
  const row=document.createElement('div'),label=document.createElement('label'),input=document.createElement('input'),rm=document.createElement('button');
  row.className='bulk-row';
  label.textContent=name+(rice?' · 25 kg bags':' · quantity and unit');
  input.type=rice?'number':'text';input.required=true;input.maxLength=45;
  if(rice){input.min='1';input.step='1';input.value='10'}else{input.placeholder='e.g. 50 kg';input.pattern='[0-9]+(?:[.][0-9]+)?\\s*\\p{L}.*';input.title='Use a quantity and a unit, e.g. 50 kg'}
  rm.type='button';rm.textContent='Remove';rm.setAttribute('aria-label','Remove '+name);rm.onclick=()=>{remove(id);if(dialog.open)dialog.querySelector('input').focus()};
  label.append(input);row.append(label,rm);rows.append(row);
  selected.set(id,{btn,row,input,name,rice});
  btn.textContent='Added ✓';btn.setAttribute('aria-pressed','true');update();
 });
});
button.onclick=()=>{showMessage();dialog.showModal();dialog.scrollTop=0};
dialog.querySelector('#bulk-close').onclick=()=>dialog.close();
form.addEventListener('input',e=>{showMessage();e.target.setCustomValidity('');form.querySelector('output').textContent=''});
form.onsubmit=e=>{
 e.preventDefault();
 if(!selected.size)return;
 for(const field of form.querySelectorAll('input[required]')){
  if(!field.value.trim()){field.setCustomValidity('Please enter a value.');field.reportValidity();return}
 }
 const bags=[...selected.values()].filter(it=>it.rice).reduce((a,b)=>a+b.input.valueAsNumber,0);
 if(bags&&bags<10){form.querySelector('output').textContent='Please enter at least 10 rice bags in total.';return}
 for(const it of selected.values()){
  if(!it.rice && !(parseFloat(it.input.value)>0)){it.input.setCustomValidity('Enter a quantity greater than zero.');it.input.reportValidity();return}
 }
 showMessage();
 const msg=encodeURIComponent(draft.value), email=e.submitter?.value==='email';
 const url=(email?'mailto:info@rocksongroupofcompanies.com?subject=Wholesale%20quotation&body=':'https://wa.me/923229412011?text=')+msg;
 if(url.length>1900){
  preview.open=true;
  status.textContent='Use Copy message above and paste it into '+(email?'an email to info@rocksongroupofcompanies.com.':'WhatsApp on +92 322 9412011.');
  draft.focus();draft.select();return;
 }
 location.href=url;
};
})();
