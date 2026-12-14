(()=>{'use strict';
 const selector='img[data-art111], .profilehead img.portrait, .sheet-card080 img.thumb';
 const scope='#app .content,#modal,.preview-panel159';
 const excluded='button,a,label,.imagefield,[hidden],[aria-hidden="true"],.image-view130';
 let pending=false,viewer=null;
 function eligible(img){return img instanceof HTMLImageElement&&img.matches(selector)&&!!img.closest(scope)&&!img.closest(excluded)&&!!img.getAttribute('src');}
 function caption(img){return img.getAttribute('alt')?.trim()||img.getAttribute('data-art111')?.trim()||img.closest('.profilehead,.card')?.querySelector('h1,h2,h3')?.textContent?.trim()||'Imagen';}
 function enhance(){pending=false;for(const img of document.querySelectorAll(selector)){if(!eligible(img)||img.classList.contains('image-open130'))continue;img.classList.add('image-open130');img.tabIndex=0;img.setAttribute('role','button');img.setAttribute('aria-label','Ampliar imagen: '+caption(img));img.setAttribute('aria-haspopup','dialog');}}
 function schedule(){if(!pending){pending=true;requestAnimationFrame(enhance);}}
 function node(tag,cls='',text=''){const e=document.createElement(tag);if(cls)e.className=cls;if(text)e.textContent=text;return e;}
 function open(img){if(viewer||!eligible(img))return;const src=img.currentSrc||img.src;if(!src)return;
  const dlg=node('dialog','image-view130'),head=node('header','image-view130-head'),title=node('h2','',caption(img)),close=node('button','image-view130-close','Cerrar'),stage=node('div','image-view130-stage'),large=node('img'),notice=node('p','image-view130-status','Cargando imagen…');
  close.type='button';close.setAttribute('aria-label','Cerrar imagen');title.id='image-view130-title';dlg.setAttribute('aria-labelledby',title.id);dlg.setAttribute('aria-modal','true');notice.setAttribute('role','status');large.alt=caption(img);large.decoding='async';large.referrerPolicy=img.referrerPolicy||'no-referrer';
  head.append(title,close);stage.append(large,notice);dlg.append(head,stage);viewer=dlg;const focus=img;
  large.addEventListener('load',()=>{notice.hidden=true;},{once:true});large.addEventListener('error',()=>{large.hidden=true;notice.textContent='No se ha podido cargar la imagen.';notice.hidden=false;},{once:true});
  close.onclick=()=>dlg.close();dlg.addEventListener('click',e=>{if(e.target===dlg||e.target===stage)dlg.close();});
  dlg.addEventListener('close',()=>{dlg.remove();viewer=null;if(focus.isConnected)focus.focus({preventScroll:true});},{once:true});
  document.body.append(dlg);try{dlg.showModal();large.src=src;close.focus();}catch{dlg.remove();viewer=null;}
 }
 document.addEventListener('click',e=>{const img=e.target.closest?.(selector);if(!img||!eligible(img))return;e.preventDefault();e.stopPropagation();open(img);},true);
 document.addEventListener('keydown',e=>{if(e.key!=='Enter'&&e.key!==' ')return;const img=e.target;if(!img?.classList?.contains('image-open130')||!eligible(img))return;e.preventDefault();e.stopPropagation();open(img);},true);
 // The viewer uses only the rendered, permitted source, not a catalog lookup or API request.
 new MutationObserver(records=>{if(records.some(r=>r.type==='attributes'?(r.target.matches?.(selector)||r.target.querySelector?.(selector)):[...r.addedNodes].some(n=>n.nodeType===1&&(n.matches?.(selector)||n.querySelector?.(selector)))))schedule();}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden','aria-hidden','src']});schedule();
})();
