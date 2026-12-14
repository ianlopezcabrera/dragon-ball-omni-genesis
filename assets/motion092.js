/* Omni Genesis 0.9.2. Purely local, delegated effects, no API or storage. */
(()=>{'use strict';
 if(window.__omniMotion092Loaded)return;window.__omniMotion092Loaded=true;
 const html=document.documentElement,reduce=matchMedia('(prefers-reduced-motion: reduce)'),fine=matchMedia('(hover:hover) and (pointer:fine)');
 const buttons='button:not(:disabled,[aria-disabled=true],.side-scroll088,.side-scroll-thumb088,.pick088-option)';
 const cards='.content :is(.card,.statbox,.narrative-card080,.gallery080 article)';
 let layer=null,hover=null,lit=null,frame=0,last=null;const active=new Set();
 const mode=e=>e?.closest?.('[data-demo-motion092]')?.dataset.demoMotion092||html.dataset.motion080||'full';
 const full=e=>!reduce.matches&&mode(e)==='full';
 function resetLit(){if(lit){lit.style.removeProperty('--m092-x');lit.style.removeProperty('--m092-y');lit=null;}}
 function resetHover(){if(hover){hover.classList.remove('m092-hover');hover.style.removeProperty('--m092-axis');hover.style.removeProperty('--m092-angle');hover=null;}}
 function clear(){for(const a of active)a.cancel();active.clear();layer?.replaceChildren();resetHover();resetLit();last=null;if(frame)cancelAnimationFrame(frame);frame=0;}
 function fxLayer(){if(!layer){layer=document.createElement('div');layer.className='m092-effects';layer.setAttribute('aria-hidden','true');layer.inert=true;document.body.append(layer);}return layer;}
 function particle(kind,x,y,frames,duration){if(active.size>=48||typeof Element.prototype.animate!=='function')return;const el=document.createElement('i');el.className=kind;el.style.left=x+'px';el.style.top=y+'px';fxLayer().append(el);const a=el.animate(frames,{duration,easing:'cubic-bezier(.16,1,.3,1)',fill:'forwards'});active.add(a);const done=()=>{active.delete(a);el.remove();};a.onfinish=done;a.oncancel=done;}
 function burst(x,y,large=false){
  particle('m092-ring',x,y,[{opacity:.95,transform:'translate(-50%,-50%) scale(.3)'},{opacity:0,transform:`translate(-50%,-50%) scale(${large?5:3.3})`}],large?650:470);
  const count=large?15:8;for(let i=0;i<count;i++){const angle=i*Math.PI*2/count,dist=(large?68:34)+(i%3)*9,dx=Math.cos(angle)*dist,dy=Math.sin(angle)*dist;
   particle(i%3===0?'m092-ray':'m092-spark',x,y,[{opacity:1,transform:`translate(-50%,-50%) rotate(${angle}rad) scale(.6)`},{opacity:0,transform:`translate(calc(-50% + ${dx}px),calc(-50% + ${dy}px)) rotate(${angle}rad) scale(.18)`}],420+(i%4)*55);
  }
 }
 function click(e){const btn=e.target instanceof Element?e.target.closest(buttons):null;if(!btn||!full(btn)||!btn.isConnected)return;if(!btn.closest('#app,#modal,.motion-demo092,dialog.confirm091'))return;
  const r=btn.getBoundingClientRect();const keyboard=e.detail===0,x=keyboard?r.left+r.width/2:e.clientX,y=keyboard?r.top+r.height/2:e.clientY;
  burst(x,y,btn.classList.contains('primary')||btn.hasAttribute('data-demo-action092'));
 }
 function update(){
  frame=0;if(!last)return;const {target,x,y}=last;
  const enabled=full(target)&&fine.matches;
  const next=enabled?target.closest(cards):null;
  if(next!==hover){resetHover();hover=next;if(hover?.isConnected)hover.classList.add('m092-hover');}
  if(hover?.isConnected&&hover.matches('.statbox,.gallery080 article,.narrative-card080')){const r=hover.getBoundingClientRect();if(r.width&&r.height){const dx=Math.max(-.5,Math.min(.5,(x-r.left)/r.width-.5)),dy=Math.max(-.5,Math.min(.5,(y-r.top)/r.height-.5));hover.style.setProperty('--m092-axis',`${-dy||.001} ${dx} 0`);hover.style.setProperty('--m092-angle',`${Math.min(7,Math.hypot(dx,dy)*11)}deg`);}}
  const button=enabled?target.closest(buttons):null;
  if(button!==lit){resetLit();lit=button;}
  if(lit?.isConnected){const r=lit.getBoundingClientRect();if(r.width&&r.height){lit.style.setProperty('--m092-x',`${Math.max(0,Math.min(100,(x-r.left)/r.width*100))}%`);lit.style.setProperty('--m092-y',`${Math.max(0,Math.min(100,(y-r.top)/r.height*100))}%`);}}
 }
 function pointer(e){if(!(e.target instanceof Element)||!fine.matches)return;last={target:e.target,x:e.clientX,y:e.clientY};if(!frame)frame=requestAnimationFrame(update);}
 document.addEventListener('click',click,{capture:true,passive:true});document.addEventListener('pointermove',pointer,{passive:true});document.addEventListener('pointerout',e=>{if(!e.relatedTarget){resetHover();resetLit();last=null;}},{passive:true});
 let previousMode=html.dataset.motion080;new MutationObserver(()=>{const next=html.dataset.motion080;if(next!==previousMode){previousMode=next;clear();}}).observe(html,{attributes:true,attributeFilter:['data-motion080']});
 document.addEventListener('change',e=>{if(e.target instanceof Element&&e.target.matches('#motion-mode092'))clear();});reduce.addEventListener?.('change',clear);document.addEventListener('visibilitychange',()=>{if(document.hidden)clear();});
})();
