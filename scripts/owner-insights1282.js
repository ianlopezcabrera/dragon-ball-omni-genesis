(()=>{
'use strict';
const allowed=()=>!!me&&originalOwner(me)&&!me.temporary&&!me.disabled&&!preview157&&!lab159&&access080()&&!viewMode();
const num=n=>Number.isFinite(Number(n))?Number(n):0;
const fmt=n=>num(n).toLocaleString('es-ES',{maximumFractionDigits:2});
const duration=n=>fmt(num(n)/3600)+' h';
const pct=(n,d)=>num(d)>0?fmt(100*num(n)/num(d))+' %':'—';
const totalText=(n,d)=>num(d)>0?pct(n,d)+' del total':'Sin total de referencia';
const sum=(rows,k)=>rows.reduce((n,r)=>n+num(r[k]),0);
const names={seconds:'Tiempo en la web',totalSeconds:'Tiempo histórico en la web',sessions:'Sesiones históricas',days:'Días con presencia',actions:'Acciones registradas',sheets:'Fichas actuales',approvedSheets:'Fichas aprobadas',reports:'Informes enviados',training:'Entrenamientos enviados',approvedTraining:'Entrenamientos aprobados',points:'Puntos concedidos en informes',hours:'Horas de rol aprobadas',combats:'Combates enviados',wins:'Victorias aprobadas',suggestions:'Sugerencias',votes:'Votos en sugerencias',comments:'Comentarios',polls:'Encuestas participadas',draws:'Sorteos participados',honors:'Distinciones activas',organizations:'Afiliaciones activas',reviews:'Acciones de revisión',balance:'Zenis actuales',credits:'Créditos actuales',strength:'Fuerza actual',speed:'Velocidad actual',resistance:'Resistencia actual',ki:'Ki actual'};
const formats=(k,n)=>['seconds','totalSeconds'].includes(k)?duration(n):k==='hours'?fmt(n)+' h':fmt(n);
const groups={roles:'Distribución de roles',fichas:'Estados de fichas',razas:'Razas de fichas aprobadas',informes:'Estados de informes',metodos:'Métodos utilizados',lugares:'Lugares utilizados'};
const userGroups=[['Actividad web',['seconds','days','actions','totalSeconds','sessions']],['Rol y progresión',['sheets','approvedSheets','reports','training','approvedTraining','points','hours','combats','wins']],['Comunidad',['suggestions','votes','comments','polls','draws','honors','organizations']],['Economía y staff',['balance','credits','reviews']]];
const userKeys=userGroups.flatMap(([,keys])=>keys),charKeys=['reports','training','approvedTraining','points','hours','combats','wins','honors','balance','credits','strength','speed','resistance','ki'];
const currentKeys=new Set(['sheets','approvedSheets','honors','organizations','balance','credits','strength','speed','resistance','ki']),historyKeys=new Set(['totalSeconds','sessions']);
const scopeLabel=k=>currentKeys.has(k)?'Estado actual':historyKeys.has(k)?'Histórico total':'Periodo seleccionado';
const option=(v,l)=>'<option value="'+E(v)+'">'+E(l)+'</option>';
const dateES=value=>{const m=String(value||'').match(/^(\d{4})-(\d{2})-(\d{2})(?:$|T)/);return m?m[3]+'/'+m[2]+'/'+m[1]:'Sin datos'};
const dateTimeES=value=>{if(!value)return 'Sin datos';const d=new Date(value);return Number.isFinite(d.getTime())?new Intl.DateTimeFormat('es-ES',{timeZone:'Atlantic/Canary',day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(d):'Sin datos'};
function metricIndex(rows,k){
 const total=sum(rows,k),mean=rows.length?total/rows.length:0,max=rows.reduce((m,x)=>Math.max(m,num(x[k])),0),positions=new Map(),counts=new Map();
 const sorted=[...rows].sort((a,b)=>num(b[k])-num(a[k])||String(a.name).localeCompare(String(b.name),'es',{sensitivity:'base'}));
 let previous=null,position=0;sorted.forEach((x,i)=>{const v=num(x[k]);if(i===0||v!==previous)position=i+1;previous=v;positions.set(x.id,position);counts.set(v,(counts.get(v)||0)+1)});
 return {total,mean,max,count:rows.length,positions,counts,sorted};
}
function relative(n,mean){if(!(mean>0))return {text:'Sin media de referencia',tone:'neutral'};const delta=100*(num(n)-mean)/mean;if(Math.abs(delta)<.005)return {text:'En la media',tone:'neutral'};return {text:fmt(Math.abs(delta))+' % '+(delta>0?'por encima':'por debajo')+' de la media',tone:delta>0?'above':'below'};}
const share=(n,ref)=>ref.total>0?Math.max(0,Math.min(100,100*num(n)/ref.total)):0;
function referenceCell(k,n,ref){
 const r=relative(n,ref.mean);return '<div class="og-s-ref"><b>'+E(totalText(n,ref.total))+'</b><small>'+E(formats(k,n))+' de '+E(formats(k,ref.total))+'</small><div class="og-s-track" aria-hidden="true"><i style="width:'+share(n,ref)+'%"></i></div><span class="og-s-'+r.tone+'">'+E(r.text)+'</span><small>Media: '+E(formats(k,ref.mean))+'</small></div>';
}
const place=(x,k,ref)=>{const p=ref.positions.get(x.id),ties=ref.counts.get(num(x[k]))||0;return p==null?'—':'#'+fmt(p)+' de '+fmt(ref.count)+(ties>1?' · empate ('+fmt(ties)+')':'');};
const field=(label,control)=>'<div class="field"><label>'+E(label)+'</label>'+control.replace(/^<(select|input)/,'<$1 aria-label="'+E(label)+'"')+'</div>';
const info=(label,value,detail='')=>'<article class="og-s-kpi"><small>'+E(label)+'</small><strong>'+E(value)+'</strong>'+(detail?'<span>'+E(detail)+'</span>':'')+'</article>';
const panel=(key,body)=>'<section class="og-s-panel" data-stats-panel="'+key+'"'+(key==='summary'?'':' hidden')+'>'+body+'</section>';
function responsiveTable(heads,rows,kind){
 if(!rows.length)return '<p class="og-s-empty">No hay resultados con esta selección.</p>';
 return '<div class="og-s-table og-s-table-'+kind+'"><table><thead><tr>'+heads.map(h=>'<th scope="col">'+E(h)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map((v,i)=>'<td data-label="'+E(heads[i])+'">'+v+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
}
function open(){
 if(!allowed())return;const actor=me.id;
 const tabs=[['summary','Resumen'],['user','Usuario'],['rank','Rankings'],['compare','Comparar'],['dist','Distribución']];
 const shell='<section class="og-stats1282" data-owner-insights1282><div class="og-s-top">'+field('Periodo','<select data-stat-period1282>'+option(7,'Últimos 7 días')+option(30,'Últimos 30 días')+option(90,'Últimos 90 días')+option(0,'Todo el histórico disponible')+'</select>')+'<button type="button" class="og-s-refresh" data-stat-refresh1282>Actualizar</button></div><p data-stat-status1282 role="status" class="og-s-status muted"></p><nav class="og-s-tabs" aria-label="Apartados de estadísticas">'+tabs.map(([k,label])=>'<button type="button" data-stats-tab="'+k+'" aria-pressed="'+(k==='summary')+'">'+E(label)+'</button>').join('')+'</nav><div data-stat-content1282></div></section>';
 dialog('Estadísticas privadas',shell,null,{wide:true,bind:root=>{
  const box=root.querySelector('[data-owner-insights1282]'),period=box.querySelector('[data-stat-period1282]'),target=box.querySelector('[data-stat-content1282]'),status=box.querySelector('[data-stat-status1282]'),refresh=box.querySelector('[data-stat-refresh1282]'),modal=root.querySelector('.modal');period.value='30';modal?.classList.add('og-stats-modal1282');let serial=0,active='summary',selected=String(actor),rankGroup='users',rankMetric='seconds',dailyKey='seconds',rankOrder='desc',compareA=String(actor),compareB='';
  const $x=s=>target.querySelector(s);
  function selectTab(key,scroll=false){
   active=tabs.some(x=>x[0]===key)?key:'summary';
   for(const b of box.querySelectorAll('[data-stats-tab]'))b.setAttribute('aria-pressed',String(b.dataset.statsTab===active));
   for(const p of target.querySelectorAll('[data-stats-panel]'))p.hidden=p.dataset.statsPanel!==active;
   if(scroll){const parent=box.closest('form');if(parent)parent.scrollTop=0;else box.scrollIntoView({block:'start'});}
  }
  box.querySelector('.og-s-tabs').addEventListener('click',e=>{const b=e.target.closest('[data-stats-tab]');if(b)selectTab(b.dataset.statsTab,true);});
  addHelp087(period.previousElementSibling,'Periodo','El periodo se aplica a la presencia, actividad y fecha de envío de registros. Las fichas, saldos y distinciones son valores actuales. Las sesiones y el tiempo históricos no se filtran.',true);
  async function load(){
   const token=++serial;if(!allowed()||me.id!==actor)return;
   target.replaceChildren();status.textContent='Recopilando estadísticas…';period.disabled=refresh.disabled=true;
   try{const a=await rpc('/features1513',{act:'ownerStats1282',days:Number(period.value)});if(!allowed()||me.id!==actor||!box.isConnected||token!==serial)return;
    status.innerHTML='<span>Actualizado: <b>'+E(dateTimeES(a.generated))+'</b></span><span>Presencia desde '+E(dateES(a.earliest))+' · Actividad desde '+E(dateES(a.monitorFirst))+'</span>';paint(a);
   }catch(e){if(box.isConnected&&token===serial)status.textContent=e.message||'No se pudo consultar la información.';}finally{if(box.isConnected&&token===serial)period.disabled=refresh.disabled=false;}
  }
  function paint(a){
   const t=a.totals,users=Array.isArray(a.users)?a.users:[],characters=Array.isArray(a.characters)?a.characters:[];
   for(const c of characters){[c.strength,c.speed,c.resistance,c.ki]=c.stats||[0,0,0,0]}
   const byName=users.slice().sort((x,y)=>String(x.name).localeCompare(String(y.name),'es',{sensitivity:'base'})),opts=byName.map(x=>option(x.id,x.name+(x.disabled?' (deshabilitada)':''))).join(''),refs=new Map();
   const index=(group,key)=>{const id=group+':'+key;if(!refs.has(id))refs.set(id,metricIndex(group==='users'?users:characters,key));return refs.get(id)};
   const find=id=>users.find(u=>String(u.id)===String(id));
   if(!find(selected))selected=String(byName[0]?.id??'');if(!find(compareA))compareA=selected;if(!find(compareB)||compareA===compareB)compareB=String(byName.find(u=>String(u.id)!==compareA)?.id??compareA);
   const summaryCards=[['Cuentas registradas',fmt(t.accounts),fmt(t.enabled)+' habilitadas'],['Usuarios activos',fmt(t.active),pct(t.active,t.accounts)+' de las cuentas'],['Tiempo online',duration(t.seconds),duration(t.active?t.seconds/t.active:0)+' por usuario activo'],['Fichas aprobadas',fmt(t.approvedSheets),pct(t.approvedSheets,t.sheets)+' de '+fmt(t.sheets)],['Informes enviados',fmt(t.reports),fmt(t.actions)+' acciones registradas'],['Entrenamientos aprobados',fmt(t.approvedTraining),pct(t.approvedTraining,t.training)+' de '+fmt(t.training)+' enviados'],['Puntos concedidos',fmt(t.points),fmt(t.hours)+' horas de rol aprobadas'],['Combates',fmt(t.combats),fmt(t.wins)+' victorias aprobadas'],['Economía',fmt(t.balance)+' zenis',fmt(t.credits)+' créditos en fichas'],['Comunidad',fmt(t.suggestions)+' sugerencias',fmt(t.honors)+' distinciones activas · '+fmt(t.organizations)+' organizaciones']];
   const legend='<div class="og-s-legend"><div><b>% del total</b><span>Valor personal ÷ suma de todo el grupo × 100. Ej.: 20 h de 100 h = 20 % del total.</span></div><div><b>Respecto a la media</b><span>Diferencia porcentual frente al valor medio. Ej.: 50 % por encima = una vez y media la media.</span></div><div><b>Puesto</b><span>Posición de mayor a menor entre todas las cuentas registradas o personajes del grupo. En caso de empate, comparten puesto.</span></div></div>';
   const summary=panel('summary','<h3>Resumen general</h3><div class="og-s-kpis">'+summaryCards.map(x=>info(...x)).join('')+'</div><section class="og-s-section"><div class="og-s-section-head"><h3>Evolución diaria</h3><select data-daily-metric1282 aria-label="Métrica de evolución">'+option('seconds','Tiempo online')+option('active','Usuarios con presencia')+option('reports','Informes')+option('training','Entrenamientos')+option('actions','Acciones')+option('registrations','Registros nuevos')+'</select></div><p data-daily-summary class="og-s-muted"></p><div data-daily-bars1282></div></section>');
   const user=panel('user','<h3>Estadísticas de un usuario</h3><div class="og-s-controls og-s-user-controls">'+field('Usuario','<select data-user-select1284>'+opts+'</select>')+field('Buscar usuario','<input type="search" data-user-search1284 placeholder="Escribe su nombre" autocomplete="off">')+'</div><div data-user-details1284></div>');
   const rank=panel('rank','<h3>Rankings</h3><div class="og-s-controls og-s-rank-controls">'+field('Clasificación','<select data-stat-group1282>'+option('users','Usuarios')+option('characters','Personajes')+'</select>')+field('Métrica','<select data-stat-metric1282></select>')+field('Buscar','<input type="search" data-stat-search1282 placeholder="Nombre o rango">')+field('Orden','<select data-stat-order1282>'+option('desc','Mayor a menor')+option('asc','Menor a mayor')+'</select>')+'</div><div class="og-s-rank-summary" data-stat-meta1282></div><div data-stat-rank1282></div><details class="og-s-explain"><summary>Cómo se calculan los puestos y porcentajes</summary>'+legend+'</details>');
   const comparePanel=panel('compare','<h3>Comparar usuarios</h3><div class="og-s-controls">'+field('Usuario A','<select data-compare-a1282>'+opts+'</select>')+field('Usuario B','<select data-compare-b1282>'+opts+'</select>')+'</div><p class="og-s-muted">Diferencia = A menos B. Los porcentajes de la web son la parte del total que aporta cada usuario.</p><div data-stat-compare1282></div>');
   const dist=panel('dist','<h3>Distribuciones y porcentajes</h3><p class="og-s-muted">Cada porcentaje se calcula sobre el total de su grupo. Un usuario puede tener varios roles.</p><div class="og-s-distributions" data-stat-dist1282></div>');
   target.innerHTML=summary+user+rank+comparePanel+dist+'<details class="og-s-explain og-s-method"><summary>Sobre los datos recopilados</summary><p>La presencia es una estimación a partir de las conexiones registradas. Se incluye a todas las cuentas registradas, también las deshabilitadas, sin cuentas temporales. Las fichas, distinciones, saldos y afiliaciones representan el estado actual. Las participaciones de encuestas y sorteos se agrupan por fecha de creación del evento. Las aprobaciones reflejan el estado actual de los informes enviados durante el periodo. Los puntos incluyen todos los tipos de informes aplicados. Los días de presencia se agrupan por fecha UTC; las horas de actualización y última conexión se muestran en horario canario.</p></details>';
   const userSelect=$x('[data-user-select1284]'),userSearch=$x('[data-user-search1284]'),userTarget=$x('[data-user-details1284]');
   const setUser=(id,go=true)=>{if(!find(id))return;selected=String(id);userSearch.value='';userSelect.innerHTML=opts;userSelect.value=selected;paintUser();if(go)selectTab('user',true)};
   userSelect.value=selected;
   userSelect.onchange=()=>{selected=userSelect.value;paintUser()};
   userSearch.oninput=()=>{const q=userSearch.value.trim().toLocaleLowerCase('es-ES'),matches=byName.filter(x=>String(x.name).toLocaleLowerCase('es-ES').includes(q));userSelect.innerHTML=matches.map(x=>option(x.id,x.name+(x.disabled?' (deshabilitada)':''))).join('');if(matches.some(x=>String(x.id)===selected))userSelect.value=selected;else userSelect.value=String(matches[0]?.id??'');selected=userSelect.value;paintUser();};
   function paintUser(){
    const u=find(selected);if(!u){userTarget.innerHTML='<p class="og-s-empty">No hay usuarios que coincidan.</p>';return;}
    const hoursRef=index('users','seconds'),trainingRef=index('users','training'),approval=pct(u.approvedTraining,u.training);
    const header='<div class="og-s-userhead"><div><h3>'+E(u.name)+'</h3><p>'+E((u.roles||[]).join(' · ')||'Sin rango')+(u.disabled?' · Cuenta deshabilitada':'')+'</p></div><div class="og-s-last"><span>Última conexión registrada</span><strong>'+E(dateTimeES(num(u.last)))+'</strong></div></div>';
    const highlights='<div class="og-s-kpis og-s-user-kpis">'+info('Tiempo online',duration(u.seconds),place(u,'seconds',hoursRef)+' · '+totalText(u.seconds,hoursRef.total))+info('Entrenamientos',fmt(u.training),place(u,'training',trainingRef)+' · '+totalText(u.training,trainingRef.total))+info('Entrenamientos aprobados',fmt(u.approvedTraining),approval==='—'?'Sin entrenamientos enviados':approval+' de sus '+fmt(u.training)+' entrenamientos')+info('Puntos concedidos',fmt(u.points),place(u,'points',index('users','points')))+' </div>';
    const sections=userGroups.map(([title,keys],i)=>'<details class="og-s-section og-s-metric-group"'+(i===0?' open':'')+'><summary>'+E(title)+' <span>'+fmt(keys.length)+' métricas</span></summary>'+responsiveTable(['Métrica','Valor personal','Puesto','Participación y media'],keys.map(k=>{const ref=index('users',k);return ['<b>'+E(names[k])+'</b><small>'+E(scopeLabel(k))+'</small>','<strong class="og-s-value">'+E(formats(k,u[k]))+'</strong>','<span class="og-s-place">'+E(place(u,k,ref))+'</span>',referenceCell(k,u[k],ref)]}),'user')+'</details>').join('');
    const owned=characters.filter(c=>c.owner===u.name);
    const personal=owned.length?'<section class="og-s-section"><h3>Personajes de '+E(u.name)+'</h3><div class="og-s-character-list">'+owned.map(c=>'<div class="og-s-character"><b>'+E(c.name)+'</b><span>'+E(c.race)+' · '+E(c.status)+'</span><div><span>Entrenamientos: <b>'+E(fmt(c.training))+'</b></span><span>Puntos: <b>'+E(fmt(c.points))+'</b></span><span>Zenis: <b>'+E(fmt(c.balance))+'</b></span></div></div>').join('')+'</div></section>':'<p class="og-s-muted">No tiene personajes registrados.</p>';
    userTarget.innerHTML=header+highlights+'<details class="og-s-explain"><summary>Qué significa cada porcentaje y puesto</summary>'+legend+'</details>'+sections+personal;
   }
   paintUser();
   const group=$x('[data-stat-group1282]'),metric=$x('[data-stat-metric1282]'),search=$x('[data-stat-search1282]'),order=$x('[data-stat-order1282]'),rankTarget=$x('[data-stat-rank1282]'),meta=$x('[data-stat-meta1282]');
   group.value=rankGroup;order.value=rankOrder;
   function setMetrics(){rankGroup=group.value;const keys=rankGroup==='users'?userKeys:charKeys;metric.innerHTML=keys.map(k=>option(k,names[k])).join('');metric.value=keys.includes(rankMetric)?rankMetric:rankGroup==='users'?'seconds':'training';rankings()}
   function rankings(){
    rankMetric=metric.value;rankOrder=order.value;const k=rankMetric,ref=index(rankGroup,k),q=search.value.trim().toLocaleLowerCase('es-ES'),rows=rankOrder==='asc'?[...ref.sorted].reverse():ref.sorted,filtered=rows.filter(x=>[x.name,x.owner,x.race,...x.roles||[]].join(' ').toLocaleLowerCase('es-ES').includes(q));
    meta.innerHTML='<p class="og-s-muted">'+E(scopeLabel(k))+' · '+fmt(filtered.length)+' de '+fmt(ref.count)+' resultados. El puesto siempre se calcula de mayor a menor.</p><div class="og-s-kpis og-s-rank-kpis">'+info('Total',formats(k,ref.total))+info('Media',formats(k,ref.mean))+info('Máximo',formats(k,ref.max))+'</div>';
    rankTarget.innerHTML=responsiveTable(['Puesto','Nombre','Valor','Participación y media'],filtered.map(x=>['<span class="og-s-place">'+E(place(x,k,ref))+'</span>',(rankGroup==='users'?'<button type="button" class="og-s-name" data-stat-open-user="'+E(x.id)+'">'+E(x.name)+'</button>':'<b>'+E(x.name)+'</b>')+'<small>'+E(x.owner?x.owner+' · '+x.race:(x.roles||[]).join(', ')+(x.disabled?' · Deshabilitada':''))+'</small>','<strong class="og-s-value">'+E(formats(k,x[k]))+'</strong>',referenceCell(k,x[k],ref)]),'rank')
   }
   rankTarget.addEventListener('click',e=>{const b=e.target.closest('[data-stat-open-user]');if(b)setUser(b.dataset.statOpenUser)});
   group.onchange=setMetrics;metric.onchange=search.oninput=order.onchange=rankings;setMetrics();
   const one=$x('[data-compare-a1282]'),two=$x('[data-compare-b1282]'),compareTarget=$x('[data-stat-compare1282]');one.value=compareA;two.value=compareB;
   function compare(){compareA=one.value;compareB=two.value;const x=find(compareA),y=find(compareB);if(!x||!y){compareTarget.innerHTML='<p class="og-s-empty">No hay usuarios para comparar.</p>';return;}
    compareTarget.innerHTML=userGroups.map(([title,keys])=>'<section class="og-s-section"><h3>'+E(title)+'</h3>'+responsiveTable(['Métrica',x.name,y.name,'Diferencia A − B'],keys.map(k=>{const ref=index('users',k),v=num(x[k])-num(y[k]);return ['<b>'+E(names[k])+'</b><small>'+E(scopeLabel(k))+'</small>','<b>'+E(formats(k,x[k]))+'</b><small>'+E(place(x,k,ref))+'</small><small>'+E(totalText(x[k],ref.total))+'</small>','<b>'+E(formats(k,y[k]))+'</b><small>'+E(place(y,k,ref))+'</small><small>'+E(totalText(y[k],ref.total))+'</small>','<b>'+E((v>0?'+':'')+formats(k,v))+'</b>']}),'compare')+'</section>').join('')
   }one.onchange=two.onchange=compare;compare();
   const dailyMetric=$x('[data-daily-metric1282]');dailyMetric.value=dailyKey;
   function daily(){dailyKey=dailyMetric.value;const rows=(a.daily||[]).slice(-90),max=rows.reduce((m,r)=>Math.max(m,num(r[dailyKey])),0);$x('[data-daily-summary]').textContent='Últimos '+fmt(rows.length)+' días con datos · '+(rows.length?'máximo diario: '+formats(dailyKey,max):'sin datos');$x('[data-daily-bars1282]').innerHTML=rows.length?'<div class="og-s-daily">'+rows.slice().reverse().map(r=>'<div class="og-s-day"><time datetime="'+E(r.day)+'">'+E(dateES(r.day))+'</time><div class="og-s-track" aria-hidden="true"><i style="width:'+(max>0?Math.min(100,100*num(r[dailyKey])/max):0)+'%"></i></div><b>'+E(formats(dailyKey,r[dailyKey]))+'</b></div>').join('')+'</div>':'<p class="og-s-empty">No hay datos diarios.</p>'}
   dailyMetric.onchange=daily;daily();
   $x('[data-stat-dist1282]').innerHTML=Object.entries(a.distributions||{}).map(([k,rows])=>{const total=rows.reduce((n,[,v])=>n+num(v),0);return '<article class="og-s-section"><h3>'+E(groups[k]||k)+'</h3><p class="og-s-muted">Total: '+E(fmt(total))+'</p>'+rows.map(([name,v])=>'<div class="og-s-dist"><span>'+E(name)+'</span><div><b>'+E(fmt(v))+' de '+E(fmt(total))+'</b><small>'+E(pct(v,total))+'</small></div><div class="og-s-track" aria-hidden="true"><i style="width:'+(total?100*num(v)/total:0)+'%"></i></div></div>').join('')+'</article>'}).join('')||'<p class="og-s-empty">No hay datos de distribución.</p>';
   selectTab(active);
  }
  period.onchange=load;refresh.onclick=load;load();
 }});
}
const old=render;render=function(){const r=old.apply(this,arguments);if(allowed()){const side=document.querySelector('.side'),anchor=side?.querySelector('[data-nav="profile"]');if(anchor&&!side.querySelector('[data-owner-stats1282]')){const b=document.createElement('button');b.type='button';b.className='nav';b.dataset.ownerStats1282='1';b.innerHTML='<span class="notice-nav-label155">'+icon080('ranking')+'Estadísticas privadas</span>';b.onclick=()=>{if(mobileQuery1512.matches)mobileClose1512();open();};anchor.before(b);}}return r;};
if(me&&allowed())render();
})();
