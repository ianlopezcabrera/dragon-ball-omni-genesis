(()=>{'use strict';
 const q=(s,r=document)=>r.querySelector(s);
 const groups={
  tech:['techTier','techSub','techMultiplier','techCooldown','turnKind','upgradeFrom','upgradeMode1513','kiInitial','legendaryException'],
  learning:['learnHours','unlockTransform','unlockTransform2','unlockVariant2'],
  item:['equipTrain','equipCombat'],
  style:['styleStages','stageRequirements','humanInitial'],
  achievement:['achievementStats','achievementZenis']
 };
 const tracked=new WeakMap();
 function contextual(form){
  if(!form.elements.namedItem('category')||!form.elements.namedItem('techTier')||!form.elements.namedItem('upgradeFrom'))return;
  if(tracked.has(form))return;
  const cat=form.elements.namedItem('category');let advanced=false;
  const button=document.createElement('button');button.type='button';button.className='ux111patch-advanced';button.textContent='Mostrar campos avanzados';button.setAttribute('aria-expanded','false');
  const container=q('.edit-body158',form)||form;
  const first=form.elements.namedItem('techTier')?.closest('.field');if(!first)return;
  first.before(button);
  function update(){
   let selected=cat.selectedOptions[0]?.textContent||'';
   try{const c=db.categories.find(x=>x.id===cat.value);if(c)selected=c.name;}catch{}
   const type=selected.toLowerCase();const technique=/técnica/.test(type);const style=/estilo/.test(type);const transform=/transformaci/.test(type);const item=/arma|objeto|cápsula|accesorio|ropa|equipamiento/.test(type);const achievement=/logro/.test(type);
   const visible={tech:technique,learning:technique||style||transform,item,style,achievement};
   for(const [group,keys] of Object.entries(groups))for(const key of keys){const field=form.elements.namedItem(key);if(!field||!field.closest)continue;const wrapper=field.closest('.field')||field.closest('label.check');if(!wrapper)continue;
    const value=field.type==='checkbox'?field.checked:field.multiple?field.selectedOptions.length:field.value;
    const configured=value!==''&&value!==0&&value!==false&&value!=='0'&&!(key==='upgradeMode1513'&&value==='all');
    wrapper.classList.toggle('ux111patch-irrelevant',!advanced&&!visible[group]&&!configured);
   }
  }
  tracked.set(form,update);button.addEventListener('click',()=>{advanced=!advanced;button.textContent=advanced?'Ocultar campos no aplicables':'Mostrar campos avanzados';button.setAttribute('aria-expanded',String(advanced));update();});cat.addEventListener('change',update);form.addEventListener('change',update);update();
 }
 function installJump(form){
  const modal=form.closest('.edit-modal158'),dock=q('.save-dock158',form),head=modal&&q('.modalhead',modal);if(!head||!dock||q('.ux111patch-savejump',head))return;
  const b=document.createElement('button');b.type='button';b.className='ux111patch-savejump';b.textContent='Ir a guardar';b.title='Ir al final del formulario';b.onclick=()=>{form.scrollTop=form.scrollHeight;const target=dock.querySelector('textarea,button[type=submit]');if(target)target.focus({preventScroll:true});};
  head.insertBefore(b,head.lastElementChild);
 }
 const imageSelector='img.pic,img.thumb,.imagefield img,.ux110-race img';
 const rejectedArt=img=>{try{const u=new URL(img.getAttribute('src')||'',document.baseURI);return u.hostname==='ianlopezcabrera.github.io'&&u.pathname.startsWith('/dragon-ball-omni-genesis/catalog-art111/');}catch{return false;}};
 function imageFailed(img){if(!img.matches(imageSelector)||!img.isConnected||img.classList.contains('ux111patch-image-failed')||!img.getAttribute('src'))return;img.classList.add('ux111patch-image-failed');}
 function removeRejectedArt(img){if(!rejectedArt(img))return false;img.classList.add('ux111patch-image-failed');img.removeAttribute('src');return true;}
 function imageLoaded(img){if(!img.matches(imageSelector))return;img.classList.remove('ux111patch-image-failed');if(img.nextElementSibling?.classList.contains('ux111patch-image-error'))img.nextElementSibling.remove();}
 document.addEventListener('error',e=>{if(e.target instanceof HTMLImageElement)imageFailed(e.target);},true);
 document.addEventListener('load',e=>{if(e.target instanceof HTMLImageElement)imageLoaded(e.target);},true);
 let pending=false;
 function run(){pending=false;for(const form of document.querySelectorAll('#modal .edit-modal158>form')){installJump(form);contextual(form);}for(const img of document.querySelectorAll(imageSelector)){if(removeRejectedArt(img))continue;if(img.complete&&img.naturalWidth===0&&img.getAttribute('src'))imageFailed(img);}}
 function schedule(){if(!pending){pending=true;requestAnimationFrame(run);}}
 new MutationObserver(schedule).observe(document.body,{childList:true,subtree:true});schedule();
})();
