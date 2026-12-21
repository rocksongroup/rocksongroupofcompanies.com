(()=>{
const images=document.querySelectorAll('img[data-product],img[data-grain],img[data-rice]');
if(!images.length)return;
const dialog=document.createElement('dialog');
dialog.className='rzoom';
dialog.setAttribute('aria-label','Product photo');
dialog.innerHTML='<button type="button">Close ×</button><img alt="">';
document.body.append(dialog);
const flip=document.createElement('button');
flip.type='button';
flip.style.marginRight='10px';
dialog.prepend(flip);
dialog.onclick=e=>{if(e.target===dialog||e.target.textContent==='Close ×')dialog.close()};
for(const im of images){
 if(im.closest('a,button'))continue;
 im.tabIndex=0;im.setAttribute('role','button');im.setAttribute('aria-label','Enlarge '+im.alt);
 im.onclick=()=>{const pic=dialog.querySelector('img');pic.src=im.src;pic.alt=im.alt;
 const item=im.closest('.pcard');
 flip.hidden=!item;
 let details=false;
 flip.textContent='View product card';
 flip.onclick=()=>{
   details=!details;
   pic.src=details?im.src.replace('/assets/','/assets/card-').replace('.jpg','.webp'):im.src;
   pic.alt=details?item.querySelector('h3').textContent+' · '+item.querySelector('.pmeta').textContent+' · WhatsApp +92 322 9412011':im.alt;
   flip.textContent=details?'View original photo':'View product card';
 };
 dialog.showModal()};
 im.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();im.click()}};
}
const cards=[...document.querySelectorAll('.pcard')];
if(!cards.length)return;
const box=document.createElement('div');box.style='text-align:center;margin:28px auto 0';
box.innerHTML='<input type="search" id="catalogue-find" aria-label="Search products" placeholder="Search by product, variety or pack size"><p aria-live="polite"></p>';
document.querySelector('.pgrid').closest('section').before(box);
const input=box.firstChild;
input.oninput=()=>{
 const terms=input.value.toLowerCase().trim().split(/\s+/);
 for(const c of cards)c.hidden=!terms.every(t=>c.textContent.toLowerCase().includes(t));
 for(const g of document.querySelectorAll('.pgrid'))g.closest('section').hidden=!g.querySelector('.pcard:not([hidden])');
 const n=cards.filter(c=>!c.hidden).length;
 box.lastChild.textContent=n?n+' of '+cards.length+' products · Select a photo to enlarge':'No products found. Try a shorter name or clear the search.';
};input.oninput();
})();
