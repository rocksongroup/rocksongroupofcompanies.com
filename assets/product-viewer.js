/* A full-size image is requested only after the visitor asks for it. */
(()=>{
  const list=document.getElementById('rockson-grains');
  if(!list || !window.HTMLDialogElement || !HTMLDialogElement.prototype.showModal)return;
  const dlg=document.createElement('dialog');
  dlg.className='card-viewer';
  dlg.setAttribute('aria-labelledby','card-heading');
  dlg.innerHTML='<div><strong id="card-heading"></strong><button type="button" autofocus>Close ×</button></div><img alt=""><div><a class="original">Full image</a><a class="product">Details &amp; quote</a></div>';
  const name=dlg.querySelector('strong'),photo=dlg.querySelector('img');
  const original=dlg.querySelector('.original'),details=dlg.querySelector('.product');
  dlg.querySelector('button').onclick=()=>dlg.close();
  dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
  dlg.addEventListener('close',()=>{photo.removeAttribute('src')});
  document.body.append(dlg);
  for(const link of list.querySelectorAll('a.view-card')){
    link.setAttribute('aria-haspopup','dialog');
    link.addEventListener('click',ev=>{
      if(ev.defaultPrevented||ev.button!==0||ev.altKey||ev.ctrlKey||ev.shiftKey||ev.metaKey)return;
      const tile=link.closest('article'), product=tile.querySelector('.r-item');
      ev.preventDefault();
      name.textContent=tile.querySelector('h2').textContent;
      photo.alt=name.textContent+' · '+tile.querySelector('.r-pad p').textContent;
      photo.src=original.href=link.href;
      details.href=product.href;
      dlg.showModal();
    });
  }
})();
