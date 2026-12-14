/* Navigation and pagination for the existing 1.2.2.1 interface. */
const pagination1221=(()=>{
 'use strict';
 const pages=new Map(),boundSearch=new WeakSet();
 let section=null,logFilters=null,renderingSearch=null;
 const searchValue=()=>renderingSearch??document.querySelector('#filter')?.value??'';
 const content=()=>document.querySelector('#app .content');
 const scope=()=>JSON.stringify([me?.id??null,view,tab,!!lab159,!!preview157,lab159?labRole159:null]);
 const scroll=(top)=>window.scrollTo({top:Math.max(0,top),left:window.scrollX,behavior:'instant'});
 function startList(anchor,focus){
  if(!anchor?.isConnected)return;
  const header=document.querySelector('#app .top'),rect=header?.getBoundingClientRect();
  const offset=rect&&rect.bottom>0&&rect.top<=1?rect.bottom:0;
  scroll(window.scrollY+anchor.getBoundingClientRect().top-offset-12);
  if(focus){const target=anchor.querySelector(`[data-page-step1221="${focus}"]:not(:disabled)` )||anchor.querySelector('[data-page-counter1221]');target?.focus({preventScroll:true});}
 }
 function controls(parent,delta){
  const box=document.createElement('nav');box.className='page-controls pagination1221';box.setAttribute('aria-label','Paginación');
  box.innerHTML='<button type="button" data-page-step1221="-1">Anterior</button><span data-page-counter1221 tabindex="-1" aria-live="polite"></span><button type="button" data-page-step1221="1">Siguiente</button>';
  const buttons=box.querySelectorAll('button');for(const b of buttons)b.onclick=()=>delta(Number(b.dataset.pageStep1221));
  return box;
 }
 function paint(box,page,total,count,unit){
  box.querySelector('[data-page-counter1221]').textContent=`${count} ${unit} · Página ${page+1} de ${total}`;
  box.querySelector('[data-page-step1221="-1"]').disabled=page===0;
  box.querySelector('[data-page-step1221="1"]').disabled=page>=total-1;
 }
 function filterKey(t){
  const headers=[...t.querySelectorAll('thead th')].map(h=>h.textContent.trim()).join('|');
  const q=t.previousElementSibling?.classList.contains('tabletools013')?t.previousElementSibling.querySelector('input[type=search]')?.value:undefined;
  // The tools insert their own details before the table, or before the upper pager.
  const tools=t.previousElementSibling?.previousElementSibling;
  const actual=q??(tools?.classList.contains('tabletools013')?tools.querySelector('input[type=search]')?.value:undefined);
  return JSON.stringify([searchValue(),actual??prefs1513().tablePrefs013?.[view+':'+headers]?.q??'',t.closest('#logresults')?logFilters:null,t.closest('#public-users-table')?publicUsersFilters():null]);
 }
 function bind(root){
  if(!root||!db.settings.optimization)return;
  const size=Math.max(1,Math.floor(Number(db.settings.optimization.pageSize)||25));
  const all=[...document.querySelectorAll('#app .content .tablewrap')];
  for(const [index,t] of all.entries()){
   if(t.closest('#users-table1513')||t.dataset.pagination1221)continue;
   const rows=[...t.querySelectorAll('tbody tr')];
   const key=scope()+':'+index+':'+[...t.querySelectorAll('thead th')].map(h=>h.textContent.trim()).join('|');
   let saved=pages.get(key),criteria=filterKey(t),page=saved?.criteria===criteria?saved.page:0;
   if(rows.length<=size){pages.delete(key);continue;}
   t.dataset.pagination1221='1';
   let top,bottom;
   const step=delta=>{const before=page;page+=delta;draw();if(page!==before)startList(top,delta);};
   top=controls(t,step);bottom=controls(t,step);top.dataset.paginationTop1221='1';t.before(top);t.after(bottom);
   function draw(){
    const q=searchValue().toLowerCase();
    const eligible=rows.filter(r=>!r.classList.contains('tableHidden013')&&r.textContent.toLowerCase().includes(q));
    const total=Math.max(1,Math.ceil(eligible.length/size));page=Math.max(0,Math.min(page,total-1));
    const visible=new Set(eligible.slice(page*size,(page+1)*size));rows.forEach(r=>r.hidden=!visible.has(r));
    paint(top,page,total,eligible.length,'resultados');paint(bottom,page,total,eligible.length,'resultados');pages.set(key,{page,criteria});
   }
   function filtered(){const next=filterKey(t);if(next!==criteria){criteria=next;page=0;}draw();}
   t.addEventListener('filter088',filtered);t.addEventListener('pagination-search1221',filtered);draw();
  }
  const search=document.querySelector('#filter');if(search&&!boundSearch.has(search)){boundSearch.add(search);search.addEventListener('input',()=>document.querySelectorAll('[data-pagination1221]').forEach(t=>t.dispatchEvent(new Event('pagination-search1221'))));}
 }
 function usersPager(page,pages,count,upper){
  if(pages<=1)return '';
  const button=(label,delta,disabled)=>`<button type="button" data-ui1513="userPage" data-args1513="${E(JSON.stringify([page+delta]))}" data-page-step1221="${delta}" ${disabled?'disabled':''}>${label}</button>`;
  return `<nav class="page-controls pagination1221" aria-label="Paginación de usuarios" ${upper?'data-pagination-top1221="1"':''}>${button('Anterior',-1,page<=1)}<span data-page-counter1221 tabindex="-1" aria-live="polite">${count} cuentas · Página ${page} de ${pages}</span>${button('Siguiente',1,page>=pages)}</nav>`;
 }
 function userPage(requested){
  const root=document.querySelector('#users-table1513');if(!root)return false;
  const f=filter1513(),total=Math.max(1,Math.ceil(userRows1513(f).length/f.size)),old=Math.min(total,Math.max(1,f.page)),next=Math.min(total,Math.max(1,Number(requested)||1));
  if(next===old)return true;
  pref1513('users',{...f,page:next});root.innerHTML=userTable1513();applyControlVisibility(root);startList(root.querySelector('[data-pagination-top1221]')||root,next>old?1:-1);return true;
 }
 const fields={from:'logFrom',to:'logTo',actor:'logActor',kind:'logType',module:'logModule',text:'logText'};
 function restoreLog(root){if(!logFilters)return;for(const [k,name] of Object.entries(fields)){const el=root.querySelector(`[name="${name}"]`);if(el)el.value=logFilters[k]||'';}}
 function rememberLog(f){logFilters={...f};}
 function install(){
  if(content())section=scope();
  const previous=render;
  render=function(){
   const current=scope(),changed=current!==section,oldY=window.scrollY,oldSearch=!changed?document.querySelector('#filter')?.value:undefined;
   if(changed){pages.clear();logFilters=null;section=current;scroll(0);}
   let result;renderingSearch=oldSearch??null;try{result=previous.apply(this,arguments);}finally{renderingSearch=null;}
   const after=scope();if(after!==section){pages.clear();logFilters=null;section=after;scroll(0);return result;}
   if(changed)scroll(0);else if(content()){
    const f=document.querySelector('#filter');if(f&&oldSearch&&f.value!==oldSearch){f.value=oldSearch;f.dispatchEvent(new Event('input',{bubbles:true}));}
    scroll(oldY);
   }
   return result;
  };
  // Re-entering the current sidebar section is also intentional navigation.
  document.addEventListener('click',e=>{const b=e.target.closest?.('#app .side [data-nav]');if(b&&!b.disabled&&b.dataset.nav===view)scroll(0);},true);
 }
 return {bind,usersPager,userPage,restoreLog,rememberLog,install};
})();
