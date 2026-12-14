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
 const artKeys=new Set(["akkuman", "androides", "arco-electrico-de-ki", "armadura-de-combate", "artista-marcial", "audicion-mejorada", "auto-explosion", "baculo-sagrado", "barrera-androide", "barrera-de-energia", "baston-metalico", "blaster-devastador", "bojutsu", "bomba-androide", "botiquin", "boxeo", "canon-borrador", "capsula-de-transporte", "cereal", "ceresianos", "chaoz", "chou-makouhou", "clonacion", "cola-saiyajin", "comienza-el-debate", "control-de-ki", "control-del-cuerpo", "control-externo-del-ki", "control-interno-del-ki", "control-perfecto-del-ki", "corazon-roto", "corrupcion", "disciplina-ceresiana-primera-etapa", "dispersion-de-bala", "do-gi-del-demonio", "doble-tsuihikidan", "dodompa", "dogi-de-la-escuela-grulla", "dogi-de-la-escuela-tortuga", "dojo-de-la-grulla", "el-mas-fuerte", "energia-ilimitada", "equipo-agricola", "equipo-de-pesca", "equipo-policial", "esferas-del-dragon-tierra", "estilo-del-lobo", "estilo-elite-primera-etapa", "estilo-grulla", "estilo-tortuga", "estiramiento", "evento-canon", "geiser-borrador", "gran-mono-ozaru", "granjero", "hibridos-saiyajin-humano", "humano-musculoso", "humanos", "invernadero", "ira-saiyajin", "kaikosen", "kaioken", "kame-house", "kamehameha", "karate-kyokushin", "karin", "ki-blast", "ki-infinito", "ki-legendario", "ki-maligno", "ki-ordinario", "kiai-basico", "kienzan", "kikoho", "krillin", "lugar-ordinario", "luna-artificial", "maestro-marcial", "makosen", "marengeki", "mesero", "migime-ojo-derecho", "mira-tiene-tus-ojos", "multiforma", "namek", "namekiano-gigante", "namekianos", "nube-kinton", "padre-e-hijo", "palacio-de-uranai-baba", "paralisis-psiquica", "pescador", "policia", "radar-del-dragon", "rastreador-de-ultima-generacion", "redencion", "regeneracion-de-extremidades", "region-polar", "ropa-de-entrenamiento", "roshi", "rugido-gigantesco", "saiyajin", "salva-dactilar", "self-sacrificing-attack", "semillas-del-ermitano", "sentidos-agudizados", "sentir-el-ki", "shuyoken", "sokidan", "super-dodompa", "super-kamehameha", "super-saiyajin", "super-saiyajin-2", "super-saiyajin-3", "super-saiyajin-blue", "super-saiyajin-blue-evolution", "super-saiyajin-god", "super-sokidan", "taiyoken", "tajo-de-ki", "telepatia", "telequinesis", "telequinesis-leve", "ten-shin-han", "tierra", "torre-de-karin", "tsuru", "una-victoria-es-una-victoria", "uniforme-de-mesero", "vegeta", "vision-evolucionada", "vista-laser", "vivan-los-novios", "vuelo", "yamcha", "zanzoken", "zona-volcanica"]);
 const artSlug=v=>String(v||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
 const attempted=new WeakMap();
 const imageSelector='img.pic,img.thumb,.imagefield img,.ux110-race img';
 function imageFailed(img){if(!img.matches(imageSelector)||!img.isConnected||img.classList.contains('ux111patch-image-failed')||!img.getAttribute('src'))return;const key=artSlug(img.dataset.art111||img.alt);if(artKeys.has(key)){const local=new URL('catalog-art111/'+key+'.svg',document.baseURI).href;if(img.src!==local&&attempted.get(img)!==local){attempted.set(img,local);img.src=local;return;}}img.classList.add('ux111patch-image-failed');const p=document.createElement('span');p.className='ux111patch-image-error';p.textContent='Imagen no disponible';img.after(p);}
 function imageLoaded(img){if(!img.matches(imageSelector))return;img.classList.remove('ux111patch-image-failed');if(img.nextElementSibling?.classList.contains('ux111patch-image-error'))img.nextElementSibling.remove();}
 document.addEventListener('error',e=>{if(e.target instanceof HTMLImageElement)imageFailed(e.target);},true);
 document.addEventListener('load',e=>{if(e.target instanceof HTMLImageElement)imageLoaded(e.target);},true);
 let pending=false;
 function run(){pending=false;for(const form of document.querySelectorAll('#modal .edit-modal158>form')){installJump(form);contextual(form);}for(const img of document.querySelectorAll(imageSelector))if(img.complete&&img.naturalWidth===0&&img.getAttribute('src'))imageFailed(img);}
 function schedule(){if(!pending){pending=true;requestAnimationFrame(run);}}
 new MutationObserver(schedule).observe(document.body,{childList:true,subtree:true});schedule();
})();
