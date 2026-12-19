'use strict';
/* Omni Genesis · organizaciones 1.2.5.5. Extensión compatible con los diálogos y permisos existentes. */
(()=>{
 const ORG='organizations080', AFF='affiliations080', REQ='requests080';
 const terminal=s=>['Disuelta','Destruida'].includes(s);
 const all=()=>rows080(ORG);
 const org=id=>record(ORG,id);
 const people=id=>rows080(AFF).filter(a=>a.org===id);
 const owned=o=>people(o.id).filter(a=>a.active&&a.owner===me.id);
 const write=()=>canWrite080()&&allow(ORG)&&dataAllowed(ORG,'content')&&dataAllowed(ORG,'actions');
 const caps=o=>o?.capabilities||{};
 const leader=o=>!!o&&(admin080()||o.canLead);
 const roleList=o=>Array.isArray(o?.roles)?o.roles:[];
 const rank=(o)=>Math.min(Infinity,...owned(o).map(a=>roleList(o).indexOf(a.role)).filter(i=>i>=0));
 const assignable=(o,reviewFallback=false)=>roleList(o).filter((_,i)=>i>0&&(leader(o)||reviewFallback||i>rank(o)));
 const lower=(o,a)=>a.sheet!==o.leader&&(admin080()||leader(o)||roleList(o).indexOf(a.role)>rank(o));
 const reqOrg=r=>r?.kind==='organization'?r.payload?.org?.id:r?.payload?.org;
 const isOrgReq=r=>['organization','join','invite','transfer','alliance'].includes(r?.kind);
 const related=(o,r)=>reqOrg(r)===o.id||r.kind==='alliance'&&r.payload?.target===o.id;
 const pending=()=>rows080(REQ).filter(r=>r.status==='pending'&&isOrgReq(r));
 const localReview=(o,r)=>!!o&&r.kind==='join'&&(admin080()||r.owner!==me.id&&(caps(o).accept||verify080()&&allow(REQ,'review')));
 const reviewOrg=r=>verify080()&&allow(REQ,'review')&&(admin080()||r.owner!==me.id&&!org(r.payload?.org?.id)?.canLead&&r.payload?.org?.owner!==me.id);
 const canResolve=r=>write()&&(r.kind==='invite'&&r.recipient===me.id||r.kind==='join'&&localReview(org(reqOrg(r)),r)||r.kind==='transfer'&&r.recipient===me.id||r.kind==='alliance'&&caps(org(r.payload?.target)).diplomacy||r.kind==='organization'&&reviewOrg(r));
 const requestLabel=r=>({organization:r.payload?.original?'Modificación de organización':'Creación de organización',join:'Solicitud de ingreso',invite:'Invitación',transfer:'Transferencia de liderazgo',alliance:'Propuesta de alianza'})[r.kind]||'Solicitud';
 const requestOrg=r=>r.kind==='organization'?r.payload?.org:org(reqOrg(r))||r.organizationPreview1255;
 const nameOf=r=>requestOrg(r)?.name||'Organización';
 const stateLabel=s=>({pending:'Pendiente',approved:'Aceptada',rejected:'Rechazada',cancelled:'Cancelada'})[s]||s||'';
 const short=(s,n)=>String(s||'').trim().length>n?String(s).trim().slice(0,n).trimEnd()+'…':String(s||'').trim();
 const initials=s=>String(s||'').trim().split(/\s+/).slice(0,2).map(x=>[...x][0]||'').join('').toUpperCase()||'OG';
 const textBlock=s=>'<div class="org-text1255">'+E(s||'')+'</div>';
 const metadata=(label,value)=>value?'<div class="org-fact1255"><span>'+E(label)+'</span><strong>'+E(value)+'</strong></div>':'';
 const narrativeDate=d=>d?date080(d):'';
 const smallEmpty=s=>'<p class="org-empty1255">'+E(s)+'</p>';
 function emblem(o,cls=''){
  const url=safeurl(o?.image);
  return '<div class="org-emblem1255 '+cls+'">'+(url?'<img src="'+url+'" alt="" loading="lazy">':'<span aria-hidden="true">'+E(initials(o?.name))+'</span>')+'</div>';
 }
 function orgState(o){return o.state&&o.state!=='Activa'?'<span class="org-status1255" data-org-status="'+E(o.state)+'">'+E(o.state)+'</span>':''}
 function personLabel(id){const s=record('sheets',id);return s?pName080(id):'Personaje no visible'}
 function eligible(o,ownOnly){
  if(!o||o.state!=='Activa')return [];
  const memberships=rows080(AFF),max=Number(config080().maxOrganizations)||0;
  return rows080('sheets').filter(s=>approved('sheets',s)&&(!ownOnly||s.owner===me.id)&&
   !(max>0&&memberships.filter(a=>a.sheet===s.id&&a.active).length>=max)&&
   !memberships.some(a=>a.sheet===s.id&&a.active&&(a.org===o.id||(o.incompatible||[]).includes(a.org)||(org(a.org)?.incompatible||[]).includes(o.id)))&&
   !pending().some(r=>['join','invite'].includes(r.kind)&&reqOrg(r)===o.id&&r.sheet===s.id))
   .map(s=>({value:s.id,label:personLabel(s.id)}));
 }
 function requestCard(r){
  const o=requestOrg(r),target=r.kind==='alliance'?org(r.payload.target):null,subject=r.sheet?personLabel(r.sheet):'';
  const detail=[subject,r.kind==='alliance'&&target?'Con '+target.name:'',r.kind==='invite'&&r.payload?.role?'Cargo: '+r.payload.role:''].filter(Boolean).join(' · ');
  return '<article class="org-request1255">'+emblem(o||{name:nameOf(r)},'org-emblem-small1255')+'<div class="org-request-info1255"><strong>'+E(requestLabel(r))+'</strong><p>'+E(nameOf(r))+(detail?' · '+E(detail):'')+'</p>'+
    (r.reason?'<p class="org-request-note1255">'+E(short(r.reason,160))+'</p>':'')+'</div>'+btn080(canResolve(r)?'Revisar':'Ver solicitud','orgRequest1255',[r.id],canResolve(r)?'primary':'')+'</article>';
 }
 function actionInbox(){
  const reqs=pending().filter(r=>canResolve(r)||r.owner===me.id||r.recipient===me.id).sort((a,b)=>String(b.created||'').localeCompare(String(a.created||'')));
  if(!reqs.length)return '';
  const review=reqs.filter(canResolve),sent=reqs.filter(r=>!canResolve(r));
  return '<section class="org-inbox1255"><div class="org-section-heading1255"><h2>Solicitudes pendientes</h2><span>'+reqs.length+'</span></div>'+
   (review.length?'<div class="org-request-list1255">'+review.slice(0,5).map(requestCard).join('')+(review.length>5?'<details class="org-disclosure1255"><summary>Ver las '+(review.length-5)+' restantes</summary>'+review.slice(5).map(requestCard).join('')+'</details>':'')+'</div>':'')+
   (sent.length?'<details class="org-disclosure1255"'+(!review.length?' open':'')+'><summary>Enviadas ('+sent.length+')</summary><div class="org-request-list1255">'+sent.map(requestCard).join('')+'</div></details>':'')+'</section>';
 }
 function listCard(o){
  const active=people(o.id).filter(a=>a.active),mine=owned(o),cover=safeurl(o.cover);
  const ownText=mine.length?'<div class="org-self1255">'+mine.map(a=>'<span>'+E(personLabel(a.sheet))+' · <b>'+E(a.role)+'</b></span>').join('')+'</div>':'';
  return '<article class="org-list-card1255" data-org-card1255 data-org-own="'+(mine.length?'yes':'no')+'" data-org-active="'+(o.state==='Activa'?'yes':'no')+'">'+
   (cover?'<div class="org-cover1255"><img src="'+cover+'" loading="lazy" alt=""></div>':'')+
   '<div class="org-list-content1255"><div class="org-list-title1255">'+emblem(o)+'<div class="org-name1255"><h2>'+E(o.name)+'</h2>'+(o.type?'<p>'+E(o.type)+'</p>':'')+'</div>'+orgState(o)+'</div>'+
   (o.description?'<p class="org-list-description1255">'+E(short(o.description,280))+'</p>':'')+
   '<div class="org-list-meta1255"><span>'+active.length+' '+(active.length===1?'miembro visible':'miembros visibles')+'</span>'+(o.leader?'<span>Líder: '+E(personLabel(o.leader))+'</span>':'')+'</div>'+
   ownText+'<div class="org-list-actions1255">'+btn080('Ver organización','orgView',[o.id])+'</div></div></article>';
 }
 organizationPage080=function(){
  const orgs=all().slice().sort((a,b)=>Number(!!owned(b).length)-Number(!!owned(a).length)||Number(b.state==='Activa')-Number(a.state==='Activa')||String(a.name).localeCompare(String(b.name),'es'));
  const create=write()&&allow(ORG,'create')?btn080(admin080()?'Crear organización':'Proponer organización','orgEdit',[],'primary'):'';
  return head('Organizaciones','',create)+actionInbox()+
   '<section class="org-directory1255" data-org-directory1255><div class="org-toolbar1255"><div class="org-filters1255" role="group" aria-label="Filtrar organizaciones">'+
   [['all','Todas'],['mine','Mis organizaciones'],['active','Activas'],['inactive','No activas']].map(([value,label],i)=>'<button type="button" data-org-filter1255="'+value+'" aria-pressed="'+(i===0)+'">'+label+'</button>').join('')+
   '</div><input type="search" data-org-search1255 class="search" aria-label="Buscar organización" placeholder="Buscar organización…"></div>'+
   '<div class="org-grid1255">'+orgs.map(listCard).join('')+'</div><p data-org-empty1255 class="org-empty1255"'+(orgs.length?' hidden':'')+'>'+(orgs.length?'No hay organizaciones que coincidan.':'Todavía no hay organizaciones visibles.')+'</p></section>';
 };
 function refreshDirectory(root){
  const mode=root.querySelector('[data-org-filter1255][aria-pressed=true]')?.dataset.orgFilter1255||'all';
  const norm=s=>String(s||'').normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().trim();
  const q=norm(root.querySelector('[data-org-search1255]')?.value);let count=0;
  root.querySelectorAll('[data-org-card1255]').forEach(card=>{const show=(mode==='all'||mode==='mine'&&card.dataset.orgOwn==='yes'||mode==='active'&&card.dataset.orgActive==='yes'||mode==='inactive'&&card.dataset.orgActive==='no')&&(!q||norm(card.textContent).includes(q));card.hidden=!show;if(show)count++;});
  const empty=root.querySelector('[data-org-empty1255]');if(empty)empty.hidden=count>0;
 }
 function section(title,body,actions=''){return '<section class="org-section1255"><div class="org-section-heading1255"><h3>'+E(title)+'</h3>'+(actions?'<div class="org-section-actions1255">'+actions+'</div>':'')+'</div>'+body+'</section>'}
 function membersPanel(o){
  const active=people(o.id).filter(a=>a.active).sort((a,b)=>{const i=roleList(o).indexOf(a.role),j=roleList(o).indexOf(b.role);return (i<0?999:i)-(j<0?999:j)||personLabel(a.sheet).localeCompare(personLabel(b.sheet),'es');}),c=caps(o);
  const actions=write()&&c.invite&&eligible(o,false).length&&assignable(o).length?btn080('Invitar personaje','orgInvite',[o.id],'primary'):'';
  const cards=active.map(a=>{
   const isOwn=a.owner===me.id,isLeader=a.sheet===o.leader,allowLeave=write()&&!isLeader&&(isOwn||c.expel&&lower(o,a)),allowRank=write()&&c.rank&&lower(o,a)&&assignable(o).some(r=>r!==a.role);
   return '<div class="org-member1255"><div class="org-member-id1255"><span class="org-person-mark1255">'+E(initials(personLabel(a.sheet)))+'</span><div><strong>'+E(personLabel(a.sheet))+'</strong><span>'+E(a.role||'Miembro')+(a.start?' · Desde '+E(narrativeDate(a.start)):'')+'</span></div></div>'+
    '<div class="org-member-actions1255">'+(allowRank?btn080('Cambiar cargo','affiliationRole',[a.id]):'')+(allowLeave?btn080(isOwn?'Salir':'Expulsar','affiliationLeave',[a.id],'danger'):'')+'</div></div>';
  }).join('');
  const ranks=roleList(o).map((role,i)=>'<div class="org-rank1255"><span class="org-rank-title1255">'+E(role)+'</span><span class="org-rank-count1255">'+active.filter(a=>a.role===role).length+' visibles</span>'+(i===0?'<span class="org-rank-note1255">Liderazgo</span>':(o.permissions?.[role]||[]).length?'<span class="org-rank-note1255">'+E((o.permissions[role]||[]).map(k=>orgPermLabels080[k]||k).join(' · '))+'</span>':'')+'</div>').join('');
  return section('Miembros visibles ('+active.length+')',cards?'<div class="org-members1255">'+cards+'</div>':smallEmpty('No hay miembros visibles.'),actions)+section('Jerarquía',ranks?'<div class="org-ranks1255">'+ranks+'</div>':smallEmpty('No hay cargos configurados.'));
 }
 function aboutPanel(o){
  const mine=owned(o),facts=metadata('Líder',o.leader?personLabel(o.leader):'')+metadata('Fundación',narrativeDate(o.founded))+metadata('Finalización',terminal(o.state)?narrativeDate(o.ended):'')+metadata('Origen',o.origin)+metadata('Fundadores',o.founders);
  const canJoin=write()&&o.state==='Activa'&&eligible(o,true).length,ownReq=pending().filter(r=>related(o,r)&&(r.owner===me.id||r.recipient===me.id));
  const about=(o.description?textBlock(o.description):smallEmpty('No se ha añadido una descripción.'))+(facts?'<div class="org-facts1255">'+facts+'</div>':'');
  const incompatible=(o.incompatible||[]).map(id=>org(id)?.name).filter(Boolean);
  return section('Información',about)+(mine.length?section('Tus personajes',mine.map(a=>'<div class="org-own-row1255"><strong>'+E(personLabel(a.sheet))+'</strong><span>'+E(a.role)+'</span>'+(write()&&a.sheet!==o.leader?btn080('Salir','affiliationLeave',[a.id],'danger'):'')+'</div>').join('')):'')+
   (canJoin||o.requirements||incompatible.length?section('Ingreso',(o.requirements?textBlock(o.requirements):smallEmpty('No hay requisitos adicionales indicados.'))+(incompatible.length?'<p class="org-incompat1255">Incompatible con: '+E(incompatible.join(', '))+'</p>':''),canJoin?btn080('Solicitar ingreso','orgJoin',[o.id],'primary'):''):'')+
   (o.lore?section('Historia',textBlock(o.lore)):'')+(ownReq.length?section('Tus solicitudes',ownReq.map(requestCard).join('')):'');
 }
 function diplomacyPanel(o){
  const actions=write()&&caps(o).diplomacy&&all().some(t=>t.id!==o.id)?btn080('Establecer relación','diplomacy',[o.id],'primary'):'';
  const rel=(o.diplomacy||[]).map(x=>{const t=org(x.target);return '<div class="org-member1255">'+emblem(t||{name:'Organización'},'org-emblem-small1255')+'<div class="org-relation-info1255"><strong>'+E(t?.name||'Organización')+'</strong><span>'+E(x.state)+(x.date?' · '+E(narrativeDate(x.date)):'')+'</span></div>'+(t?btn080('Ver','orgView',[t.id]):'')+'</div>'}).join('');
  const reqs=pending().filter(r=>r.kind==='alliance'&&related(o,r)&&canResolve(r));
  return section('Relaciones diplomáticas',rel||smallEmpty('No hay relaciones diplomáticas.'),actions)+(reqs.length?section('Propuestas de alianza',reqs.map(requestCard).join('')):'');
 }
 function historyPanel(o){
  const events=(o.events||[]).slice().reverse(),former=people(o.id).filter(a=>!a.active).sort((a,b)=>String(b.end||'').localeCompare(String(a.end||'')));
  const log=events.map(x=>'<article class="org-event1255"><time>'+E(narrativeDate(x.date))+'</time><h4>'+E(x.title)+'</h4>'+textBlock(x.body)+'</article>').join('');
  const previous=former.map(a=>'<div class="org-member1255"><div class="org-member-id1255"><span class="org-person-mark1255">'+E(initials(personLabel(a.sheet)))+'</span><div><strong>'+E(personLabel(a.sheet))+'</strong><span>'+E(a.role)+' · '+E(narrativeDate(a.start))+(a.end?' — '+E(narrativeDate(a.end)):'')+'</span></div></div></div>').join('');
  return section('Acontecimientos',log||smallEmpty('No hay acontecimientos registrados.'),write()&&caps(o).event?btn080('Registrar acontecimiento','orgEvent',[o.id],'primary'):'')+(former.length?section('Miembros anteriores',previous):'');
 }
 function managementPanel(o){
  const c=caps(o),reqs=pending().filter(r=>related(o,r)&&canResolve(r)),eligibleLeader=people(o.id).some(a=>a.active&&a.sheet!==o.leader&&record('sheets',a.sheet)&&approved('sheets',record('sheets',a.sheet)));
  const settings=write()&&c.edit?btn080('Editar organización','orgEdit',[o.id],'primary'):'';
  const leadership=write()&&leader(o)?btn080('Permisos por cargo','orgPermissions',[o.id])+(eligibleLeader?btn080('Transferir liderazgo','orgTransfer',[o.id]):''):'';
  return (reqs.length?section('Solicitudes por resolver',reqs.map(requestCard).join('')):'')+
   (settings||leadership?section('Administración','<div class="org-management-actions1255">'+settings+leadership+'</div>'):'')+
   (!reqs.length&&!settings&&!leadership?smallEmpty('No hay solicitudes ni operaciones disponibles.'):'');
 }
 organizationView080=function(id){
  const o=org(id);if(!o)return toast('Organización no disponible.');const cover=safeurl(o.cover),c=caps(o),active=people(o.id).filter(a=>a.active),manage=write()&&(c.edit||leader(o)||pending().some(r=>related(o,r)&&canResolve(r)));
  const tabs=[['about','Información',aboutPanel(o)],['members','Miembros',membersPanel(o)]];
  if((o.diplomacy||[]).length||write()&&c.diplomacy||pending().some(r=>r.kind==='alliance'&&related(o,r)&&canResolve(r)))tabs.push(['diplomacy','Diplomacia',diplomacyPanel(o)]);
  if((o.events||[]).length||people(o.id).some(a=>!a.active)||write()&&c.event)tabs.push(['history','Historial',historyPanel(o)]);
  if(manage)tabs.push(['management','Gestión',managementPanel(o)]);
  const pendingCount=pending().filter(r=>related(o,r)&&canResolve(r)).length;
  show('Organización','<div class="org-detail1255" data-org-detail1255>'+ (cover?'<div class="org-detail-cover1255"><img src="'+cover+'" alt=""></div>':'')+
   '<div class="org-detail-head1255">'+emblem(o,'org-emblem-large1255')+'<div class="org-detail-name1255"><h2>'+E(o.name)+'</h2><p>'+[o.type,active.length+' '+(active.length===1?'miembro visible':'miembros visibles')].filter(Boolean).map(E).join(' · ')+'</p></div>'+orgState(o)+'</div>'+
   '<div class="org-tabs1255" role="tablist" aria-label="Información de la organización">'+tabs.map(([key,label],i)=>'<button type="button" role="tab" id="org-tab-'+key+'" data-org-tab1255="'+key+'" aria-controls="org-panel-'+key+'" aria-selected="'+(!i)+'" tabindex="'+(!i?'0':'-1')+'">'+label+(key==='management'&&pendingCount?' ('+pendingCount+')':'')+'</button>').join('')+'</div>'+
   tabs.map(([key,label,html],i)=>'<div role="tabpanel" class="org-tab-panel1255" id="org-panel-'+key+'" aria-labelledby="org-tab-'+key+'" data-org-panel1255="'+key+'"'+(i?' hidden':'')+'>'+html+'</div>').join('')+'</div>');
 };
 function chooseTab(root,key,focus=false){
  root.querySelectorAll('[data-org-tab1255]').forEach(b=>{const selected=b.dataset.orgTab1255===key;b.setAttribute('aria-selected',String(selected));b.tabIndex=selected?0:-1;if(selected&&focus)b.focus();});
  root.querySelectorAll('[data-org-panel1255]').forEach(p=>p.hidden=p.dataset.orgPanel1255!==key);
 }
 document.addEventListener('click',e=>{
  const filter=e.target.closest?.('[data-org-filter1255]');if(filter){const root=filter.closest('[data-org-directory1255]');root.querySelectorAll('[data-org-filter1255]').forEach(b=>b.setAttribute('aria-pressed',String(b===filter)));refreshDirectory(root);}
  const tab=e.target.closest?.('[data-org-tab1255]');if(tab)chooseTab(tab.closest('[data-org-detail1255]'),tab.dataset.orgTab1255);
 });
 document.addEventListener('input',e=>{if(e.target.matches?.('[data-org-search1255]'))refreshDirectory(e.target.closest('[data-org-directory1255]'));});
 document.addEventListener('keydown',e=>{const tab=e.target.closest?.('[data-org-tab1255]');if(!tab||!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;e.preventDefault();const root=tab.closest('[data-org-detail1255]'),tabs=[...root.querySelectorAll('[data-org-tab1255]')],i=tabs.indexOf(tab);chooseTab(root,tabs[e.key==='Home'?0:e.key==='End'?tabs.length-1:(i+(e.key==='ArrowRight'?1:-1)+tabs.length)%tabs.length].dataset.orgTab1255,true);});

 // Usa los mismos botones de ayuda y ventanas emergentes que el resto de Omni Genesis.
 const organizationHelp1255={
  name:'Nombre oficial de la organización en el rol. Ejemplo: Escuela del Camino Errante. No puede coincidir con el nombre de otra organización.',
  typeChoice:'Clase de grupo que representa la organización: escuela, clan, orden, gremio, empresa, institución, ejército, banda, etc. Es opcional y descriptivo: no concede habilidades, multiplicadores, permisos ni afiliaciones. Si ninguna categoría encaja, elige Otro y escribe la tuya.',
  typeCustom:'Escribe el tipo de grupo en pocas palabras, no el nombre de la organización. Ejemplo: Academia de guardianes interplanetarios. Máximo 80 caracteres.',
  description:'Qué es la organización, a qué se dedica y cuál es su propósito. Es la presentación que se muestra en su tarjeta. No hace falta escribir toda su historia aquí.',
  leader:'Ficha del personaje que dirigirá la organización. Obtiene el primer cargo (liderazgo) y todas las facultades internas. Al crearla como jugador debe ser una ficha propia aprobada. Administración puede dejarla sin líder jugador.',
  image:'Imagen pequeña que identifica a la organización, por ejemplo un escudo o logotipo. Se muestra en sus tarjetas y junto a su nombre. Admite URL o archivo de imagen de hasta 600 KB.',
  cover:'Imagen panorámica para la cabecera de la organización. Es decorativa y distinta del emblema. Admite URL o archivo de imagen de hasta 600 KB.',
  lore:'Historia de la organización: cómo surgió, qué ha hecho y cómo ha evolucionado. Es opcional; no repitas la descripción.',
  origin:'Lugar donde nació la organización o de donde procede. Ejemplo: Ciudad del Oeste, Tierra. No modifica la ubicación actual de sus miembros.',
  founders:'Nombre de los personajes o personas que fundaron la organización. Pueden ser distintos del líder actual. No concede automáticamente cargos ni afiliaciones.',
  founded:'Fecha de fundación dentro del universo del rol, no la fecha real. Formato AAAA-MM-DD; por ejemplo, 0756-05-07. Por defecto se usa la fecha narrativa actual.',
  requirements:'Condiciones narrativas que debe cumplir quien quiera ingresar, por ejemplo conocer un estilo o recibir invitación. El solicitante explica cómo las cumple. Salvo las incompatibilidades, su comprobación corresponde al responsable que revisa el ingreso.',
  incompatible:'Selecciona las organizaciones a las que un mismo personaje no puede pertenecer simultáneamente con esta. El sistema impide ingresos incompatibles en ambas direcciones. Déjalo vacío si no hay incompatibilidades.',
  state:'Activa: permite nuevas afiliaciones. Inactiva: no admite nuevos miembros, pero conserva las afiliaciones existentes. Disuelta o Destruida: termina las afiliaciones activas y conserva el historial.',
  ended:'Fecha narrativa en que se disolvió o destruyó. Si se omite se usa la fecha actual del rol. No puede ser anterior a la fundación o al ingreso de un miembro activo, ni posterior a la fecha actual.',
  confirmClose:'Confirma expresamente que se cerrarán las afiliaciones activas. No elimina las fichas ni borra el historial.',
  sheet:'Personaje aprobado que participará en esta acción. La lista muestra los personajes disponibles según tus permisos, sus afiliaciones y la acción solicitada.',
  role:'Cargo dentro de la jerarquía de la organización (no un rango del Staff). Los disponibles dependen de la autoridad del responsable. El liderazgo se transfiere por separado.',
  approve:'Aceptar ejecuta el ingreso o invitación cuando se cumplen sus requisitos. Rechazar deniega la solicitud y no crea una afiliación.',
  reason:'Contexto o explicación para el historial. No hace falta repetir la información de los demás campos. Si se solicita un rechazo o expulsión, indica el motivo de la decisión.',
  title:'Nombre breve del acontecimiento que aparecerá en el historial de la organización.',
  body:'Describe lo sucedido dentro del rol y sus consecuencias para la organización. No es un campo de entrenamiento ni concede recompensas.',
  date:'Fecha dentro del rol en que ocurrió el acontecimiento, en formato AAAA-MM-DD. No puede ser posterior a la fecha narrativa actual.',
  target:'La otra organización con la que se va a establecer una relación diplomática. No puedes seleccionar la misma organización.'
 };
 const permissionHelp1255={
  accept:'Permite resolver solicitudes de ingreso y aceptar personajes en cargos inferiores al propio. No concede permisos globales de verificación.',
  invite:'Permite invitar personajes a la organización con un cargo inferior al propio. El destinatario decide si acepta.',
  expel:'Permite finalizar la afiliación de miembros con un cargo inferior al propio. No permite expulsar al líder.',
  rank:'Permite cambiar los cargos de miembros subordinados por otros inferiores al propio. No permite asignar el liderazgo.',
  edit:'Permite proponer cambios en la información de la organización. Los cambios de jugadores se revisan; las opciones reservadas al liderazgo no se delegan con este permiso.',
  event:'Permite añadir acontecimientos narrativos al historial de la organización. No otorga recompensas ni altera fichas.',
  diplomacy:'Permite proponer y aceptar alianzas y declarar relaciones neutrales, rivales o enemigas con otras organizaciones visibles.'
 };
 function orgField1255(label,name,type='text',value='',required=false,options=[],help=''){
  const permission=name.match(/^pr_\d+_(.+)$/)?.[1];
  const body=help||organizationHelp1255[name]||permissionHelp1255[permission];
  const html=field(label,name,type,value,required,options);
  if(!body)return html;
  // El atributo es reconocido por enhanceHelp087; no se crean popups paralelos.
  return html.replace(/<label(?=[ >])/,'<label data-custom-help125="'+E(body)+'"').replace(/>([^<>]*)<\/label>/,(match,bit)=>name==='reason'?'><span data-org-label1255>'+bit+'</span></label>':match);
 }
 const orgTypes1255=['Escuela de artes marciales','Clan / familia','Orden / hermandad','Gremio / asociación','Equipo de aventureros','Gobierno / institución','Ejército / fuerza de seguridad','Empresa / corporación','Organización religiosa','Grupo criminal'];
 const otherType1255='__other_org1255__';
 function organizationTypeFields1255(current=''){
  const custom=current&&!orgTypes1255.includes(current);
  return orgField1255('Tipo de organización (opcional)','typeChoice','select',custom?otherType1255:current,false,[...orgTypes1255,{value:otherType1255,label:'Otro (especificar)'}]).replace('<option value="">Seleccionar</option>','<option value="">Sin especificar</option>')+
   '<div data-org-custom-type1255'+(custom?'':' hidden')+'>'+orgField1255('Especifica el tipo','typeCustom','text',custom?current:'',!!custom)+'</div>';
 }
 function readOrganizationType1255(f){
  if(f.typeChoice===otherType1255){const type=String(f.typeCustom||'').trim();if(!type)throw Error('Especifica qué tipo de organización es.');if(type.length>80)throw Error('El tipo de organización no puede superar 80 caracteres.');return type;}
  if(!f.typeChoice)return '';
  if(!orgTypes1255.includes(f.typeChoice))throw Error('Selecciona un tipo de organización válido.');
  return f.typeChoice;
 }

 // Formularios: no duplicar el motivo con la información que ya forma parte de la solicitud.
 const reason=(label='Nota (opcional)',required=false)=>orgField1255(label,'reason','textarea','',required,label==='Cómo cumples los requisitos'?'Explica brevemente cómo satisface tu personaje las condiciones de ingreso. La organización revisará tu solicitud.':label==='Motivo de expulsión'?'Explica por qué se expulsa al miembro. Quedará registrado al cerrar su afiliación.':label==='Mensaje de invitación (opcional)'?'Mensaje opcional para el jugador invitado, por ejemplo por qué quieres que su personaje se una.':'Contexto de la acción. En una resolución, la nota es opcional al aceptar y obligatoria al rechazar. No hace falta repetir otros campos.');
 const note=(f,defaultText)=>String(f.reason||'').trim()||defaultText;
 const privacyFields=(p={},scope='organization')=>{
  const privateLabel=scope==='organization'?'Propietario, líder, miembros y Staff':scope==='event'?'Propietario, líder y Staff':'Propietario de la ficha y Staff';
  const options=[{value:'public',label:'Pública'},{value:'private',label:privateLabel},{value:'shared',label:privateLabel+', más usuarios seleccionados'},...(verify080()?[{value:'staff',label:'Solo Staff'}]:[])];
  const visibilityHelp=scope==='organization'?'Pública: visible para los usuarios con acceso al apartado. Restringida: solo propietario, líder, miembros y Staff autorizado. Compartida: añade los usuarios seleccionados. Solo Staff: reservada a verificadores y administración. No modifica los requisitos de ingreso.':scope==='event'?'Pública: visible al consultar la organización. Restringida: solo propietario de la organización, líder y Staff autorizado (no todos los miembros). Compartida: también los usuarios seleccionados. Solo Staff: reservada a verificadores y administración.':'Pública: la afiliación puede verse al consultar la organización. Restringida: solo el propietario de la ficha y Staff autorizado. Compartida: también usuarios seleccionados. Solo Staff: reservada a verificadores y administración. Nunca amplía la visibilidad de una organización privada.';
  if(p?.mode==='staff'&&!verify080())options.push({value:'staff',label:'Solo Staff (configuración actual)'});
  return orgField1255('Visibilidad','privacyMode','select',p?.mode||'public',true,options,visibilityHelp)+'<div data-org-privacy-users1255>'+orgField1255('Usuarios autorizados','privacyUsers','multiselect',(p?.users||[]).map(String),false,db.users.map(u=>({value:String(u.id),label:u.name})),'Usuarios adicionales que podrán ver esta información cuando se elija la visibilidad compartida. Selecciona hasta 30 cuentas. No les concede cargos, permisos ni membresía.')+'</div>';
 };
 const readPrivacy=f=>({mode:f.privacyMode||'public',users:f.privacyMode==='shared'?(f.privacyUsers||[]).map(Number):[]});
 const formSection=(title,body,hint='')=>'<section class="org-form-section1255"><h3>'+E(title)+'</h3>'+(hint?'<p class="org-form-help1255">'+E(hint)+'</p>':'')+body+'</section>';
 const disclosure=(title,body,open=false)=>'<details class="org-form-disclosure1255"'+(open?' open':'')+'><summary>'+E(title)+'</summary><div class="org-form-disclosure-body1255">'+body+'</div></details>';
 const hint=s=>'<p class="org-form-help1255">'+E(s)+'</p>';
 function conditional(root){
  const f=root.querySelector('form')||root;
  const mode=f.elements.privacyMode,users=f.querySelector('[data-org-privacy-users1255]');
  const state=f.elements.state,ended=f.querySelector('[data-org-end1255]'),close=f.querySelector('[data-org-close1255]');
  const resolution=f.elements.approve,role=f.querySelector('[data-org-decision-role1255]');
  const typeChoice=f.elements.typeChoice,customType=f.querySelector('[data-org-custom-type1255]');
  const refresh=()=>{
   if(typeChoice&&customType){customType.hidden=typeChoice.value!==otherType1255;const el=f.elements.typeCustom;if(el){el.disabled=customType.hidden;el.required=!customType.hidden;}}
   if(mode&&users){users.hidden=mode.value!=='shared';const el=f.elements.privacyUsers;if(el)el.disabled=users.hidden;}
   if(state&&ended){ended.hidden=!terminal(state.value);const el=f.elements.ended;if(el)el.disabled=ended.hidden;}
   if(state&&close){close.hidden=!terminal(state.value);const el=f.elements.confirmClose;if(el){el.disabled=close.hidden;el.required=!close.hidden;if(close.hidden)el.checked=false;}}
   if(resolution&&role){role.hidden=resolution.value!=='yes';const el=f.elements.role;if(el){el.disabled=role.hidden;el.required=!role.hidden;}}
   if(resolution&&f.elements.reason){f.elements.reason.required=resolution.value==='no';const label=f.elements.reason.closest('.field')?.querySelector('[data-org-label1255]');if(label)label.textContent=resolution.value==='no'?'Motivo del rechazo':'Nota (opcional)';}
  };
  [mode,state,resolution,typeChoice].filter(Boolean).forEach(el=>el.addEventListener('change',refresh));refresh();
 }
 function rolesInput(o){
  const current=roleList(o).length?roleList(o):['Líder','Miembro'];
  return '<div class="org-role-editor1255" data-org-role-editor1255><input type="hidden" name="roles" value="'+E(JSON.stringify(current))+'"><div data-org-role-list1255></div><button type="button" data-org-role-add1255>Añadir cargo</button></div>';
 }
 function bindRoles(root,o){
  const box=root.querySelector('[data-org-role-editor1255]');if(!box)return;
  const input=box.querySelector('[name=roles]'),host=box.querySelector('[data-org-role-list1255]'),add=box.querySelector('[data-org-role-add1255]');
  let roles=JSON.parse(input.value).map((name,i)=>({name,locked:!!o.id&&(i===0&&(!!o.leader||people(o.id).some(a=>a.active))||people(o.id).some(a=>a.active&&a.role===name))}));
  const sync=()=>{host.querySelectorAll('[data-org-role-name1255]').forEach((el,i)=>roles[i].name=el.value);input.value=JSON.stringify(roles.map(r=>r.name));};
  const paint=()=>{host.innerHTML=roles.map((r,i)=>'<div class="org-role-edit-row1255"><label><span data-org-role-help1255>'+(i===0?'Liderazgo':'Cargo '+i)+'</span><input type="text" data-org-role-name1255 maxlength="80" aria-label="'+(i===0?'Cargo de liderazgo':'Nombre del cargo '+i)+'" required value="'+E(r.name)+'"'+(r.locked?' readonly':'')+'></label><div class="org-role-edit-actions1255">'+(r.locked?'<small>En uso</small>':'')+(i>1?'<button type="button" data-org-role-move1255="'+i+'" data-direction="-1" aria-label="Subir cargo">↑</button>':'')+(i>0&&i<roles.length-1?'<button type="button" data-org-role-move1255="'+i+'" data-direction="1" aria-label="Bajar cargo">↓</button>':'')+(i>0&&roles.length>2&&!r.locked?'<button type="button" data-org-role-remove1255="'+i+'" aria-label="Eliminar cargo">Quitar</button>':'')+'</div></div>').join('');add.disabled=roles.length>=20;sync();
   if(typeof addHelp087==='function')for(const [i,label] of [...host.querySelectorAll('[data-org-role-help1255]')].entries())addHelp087(label,i===0?'Cargo de liderazgo':'Cargo '+i,i===0?'Cargo más alto. Su titular dirige la organización y dispone de todas las facultades. No puede sustituirse mientras haya un líder o miembros activos.':'Nombre del cargo, por ejemplo Instructor, Oficial o Miembro. El orden determina la autoridad: cuanto más arriba, mayor rango. No se puede borrar ni renombrar un cargo en uso hasta reasignar sus miembros.',true);
  };
  host.addEventListener('input',sync);box.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;sync();if(b.hasAttribute('data-org-role-add1255')){if(roles.length>=20)return;roles.push({name:'',locked:false});paint();host.querySelectorAll('[data-org-role-name1255]').item(roles.length-1)?.focus();}else if(b.hasAttribute('data-org-role-remove1255')){const i=+b.dataset.orgRoleRemove1255;if(i>0&&roles.length>2&&!roles[i].locked){roles.splice(i,1);paint();}}else if(b.hasAttribute('data-org-role-move1255')){const i=+b.dataset.orgRoleMove1255,j=i+Number(b.dataset.direction);if(i>0&&j>0&&j<roles.length){[roles[i],roles[j]]=[roles[j],roles[i]];paint();}}});
  paint();
 }
 function bindOrganization(root,o){conditional(root);bindRoles(root,o);const f=root.querySelector('form'),name=f?.elements.name;if(name)name.maxLength=100;const limits={typeCustom:80,description:3000,lore:12000,origin:200,founders:300,requirements:2000,reason:3000};for(const [key,max] of Object.entries(limits))if(f?.elements[key])f.elements[key].maxLength=max;}
 function editOrgDialog(id){
  const o=org(id)||{},editing=!!o.id,admin=admin080(),full=!editing||leader(o);
  if(!write()||editing&&!caps(o).edit||!editing&&!allow(ORG,'create'))return toast('No tienes permiso para modificar la organización.');
  const leaderOptions=rows080('sheets').filter(s=>approved('sheets',s)&&(admin||s.owner===me.id)).map(s=>({value:s.id,label:personLabel(s.id)}));
  if(editing&&o.leader&&!leaderOptions.some(x=>x.value===o.leader))leaderOptions.unshift({value:o.leader,label:personLabel(o.leader)+' (líder actual)'});
  if(!editing&&!admin&&!leaderOptions.length)return toast('Necesitas una ficha aprobada para dirigir una organización.');
  const chooseLeader=!editing||admin;
  const basic=formSection('Identidad',orgField1255('Nombre','name','text',o.name||'',true)+organizationTypeFields1255(o.type||'')+orgField1255('Descripción','description','textarea',o.description||''), 'Explica brevemente qué es la organización y qué hace.');
  const leadership=chooseLeader?formSection('Liderazgo',orgField1255(admin?'Líder (opcional)':'Tu personaje líder','leader','select',o.leader||(!editing&&!admin&&leaderOptions.length===1?leaderOptions[0].value:''),!editing&&!admin,leaderOptions),admin?'Puedes dejarlo vacío si se trata de una organización sin líder jugador.':'El personaje seleccionado será el líder al aprobarse la organización.'):editing&&o.leader?formSection('Liderazgo','<div class="org-fixed1255"><strong>'+E(personLabel(o.leader))+'</strong>'+(full?hint('Para cambiar de líder utiliza Transferir liderazgo desde Gestión.'):'')+'</div>'):'';
  const appearance=disclosure('Emblema y portada',orgField1255('Emblema','image','image',o.image||'')+orgField1255('Portada','cover','image',o.cover||''));
  const story=disclosure('Historia y origen',orgField1255('Historia','lore','textarea',o.lore||'')+orgField1255('Origen (lugar o procedencia)','origin','text',o.origin||'')+orgField1255('Fundadores','founders','text',o.founders||'')+orgField1255('Fecha de fundación','founded','text',o.founded||config080().date,true)+hint('Fecha del universo del rol, en formato AAAA-MM-DD. Se propone la fecha actual.'));
  const admissions=full?disclosure('Requisitos de ingreso',orgField1255('Condiciones para ingresar','requirements','textarea',o.requirements||'')+(all().some(x=>x.id!==id)?orgField1255('Organizaciones incompatibles','incompatible','multiselect',o.incompatible||[],false,selectPairs080(all().filter(x=>x.id!==id))):'')+hint('Las incompatibilidades se comprueban automáticamente. Los demás requisitos son narrativos.')):'';
  const ranks=full?disclosure('Jerarquía de cargos',hint('El primer cargo corresponde al líder. Los siguientes van de mayor a menor autoridad. Puedes mantener los dos cargos por defecto.')+rolesInput(o)):'';
  const stateEditor=full&&(editing||admin)?orgField1255('Estado','state','select',o.state||'Activa',true,['Activa','Inactiva','Disuelta','Destruida'])+'<div data-org-end1255>'+orgField1255('Fecha de finalización (opcional)','ended','text',o.ended||'')+hint('Si se deja vacía se registra la fecha actual del rol.')+'</div>'+(editing&&!terminal(o.state)?'<div data-org-close1255>'+hint('Disolver o destruir la organización finaliza sus afiliaciones activas.')+orgField1255('Confirmo el cierre de las afiliaciones','confirmClose','checkbox',false,true)+'</div>':''):'';
  const visibility=full?disclosure('Visibilidad y estado',privacyFields(o.privacy||{},'organization')+stateEditor):'';
  const body='<div class="org-form1255">'+basic+leadership+'<div class="org-form-advanced1255">'+appearance+story+admissions+ranks+visibility+'</div>'+(editing&&!admin?hint('Los cambios se enviarán al Staff para su revisión.'):'')+(!editing&&!admin?hint('La organización se publicará cuando el Staff apruebe la propuesta.'):'')+disclosure('Nota para el registro',reason())+'</div>';
  return modal080(editing?'Editar organización':admin?'Crear organización':'Proponer organización',body,'organization',f=>{
   const data={name:f.name,type:readOrganizationType1255(f),description:f.description,image:f.image??o.image??'',cover:f.cover??o.cover??'',lore:f.lore??o.lore??'',origin:f.origin??o.origin??'',founders:f.founders??o.founders??'',founded:f.founded||o.founded||config080().date,leader:chooseLeader?f.leader||null:o.leader||null,requirements:full?(f.requirements??o.requirements??''):o.requirements||'',incompatible:full?(f.incompatible??o.incompatible??[]):o.incompatible||[],state:full?(f.state||o.state||'Activa'):o.state||'Activa',privacy:full?readPrivacy(f):o.privacy||{mode:'public',users:[]},roles:full?JSON.parse(f.roles):roleList(o),confirmClose:!!f.confirmClose};
   data.ended=terminal(data.state)?f.ended||o.ended||'':'';
   data.roles=data.roles.map(r=>String(r).trim());if(data.roles.length<2||data.roles.some(r=>!r)||new Set(data.roles.map(nf080)).size!==data.roles.length)throw Error('Define entre 2 y 20 cargos diferentes, sin nombres vacíos.');
   return {id:editing?id:undefined,reason:note(f,(editing?'Modificación de ':'Creación de ')+data.name),data};
  },{label:admin?'Guardar':editing?'Enviar cambios':'Enviar propuesta',bind:root=>bindOrganization(root,o)});
 }
 function joinDialog(o,invite=false){
  const opts=eligible(o,!invite),roles=assignable(o);
  if(!write()||invite&&!caps(o).invite)return toast('No tienes permiso para realizar esta acción.');
  if(!opts.length)return toast(invite?'No hay personajes compatibles disponibles.':'No tienes personajes disponibles para solicitar el ingreso.');
  if(invite&&!roles.length)return toast('No puedes asignar ningún cargo inferior.');
  const body='<div class="org-form1255">'+formSection(o.name,orgField1255(invite?'Personaje invitado':'Tu personaje','sheet','select',opts.length===1?opts[0].value:'',true,opts,invite?'Personaje aprobado que recibirá la invitación. Debe ser compatible con la organización y no tener una afiliación o solicitud activa en ella.':'Elige qué ficha propia aprobada solicita ingresar. Solo se muestran personajes disponibles según sus afiliaciones y los límites del rol.')+(invite?orgField1255('Cargo inicial','role','select',roles.at(-1),true,roles):o.requirements?'<div class="org-context1255"><strong>Requisitos de ingreso</strong>'+textBlock(o.requirements)+'</div>':'')+reason(invite?'Mensaje de invitación (opcional)':o.requirements?'Cómo cumples los requisitos':'Motivo del ingreso (opcional)',!invite&&!!o.requirements))+disclosure('Visibilidad de la afiliación',privacyFields({},'membership'))+'</div>';
  return modal080(invite?'Invitar personaje':'Solicitar ingreso',body,invite?'orgInvite':'orgJoin',f=>({org:o.id,sheet:f.sheet,...(invite?{role:f.role}:{}),privacy:readPrivacy(f),reason:note(f,(invite?'Invitación a ':'Solicitud de ingreso en ')+o.name)}),{label:invite?'Enviar invitación':'Enviar solicitud',bind:conditional});
 }
 function decisionDialog(r){
  if(!r||!canResolve(r))return toast('No puedes resolver esta solicitud.');
  const o=org(reqOrg(r)),useRole=r.kind==='join',roles=useRole?assignable(o,verify080()&&!caps(o).accept):[];
  const allowAccept=!useRole||roles.length>0;
  const body='<div class="org-form1255">'+formSection(requestLabel(r)+' · '+nameOf(r),'<div class="org-context1255"><strong>'+E(personLabel(r.sheet))+'</strong>'+textBlock(r.reason)+(r.kind==='invite'?'<p>Cargo propuesto: '+E(r.payload?.role||'')+'</p>':'')+'</div>'+orgField1255('Decisión','approve','select',allowAccept?'yes':'no',true,[...(allowAccept?[{value:'yes',label:'Aceptar'}]:[]),{value:'no',label:'Rechazar'}])+(!allowAccept?hint('No hay cargos inferiores disponibles para aceptar el ingreso.'):'')+(useRole?'<div data-org-decision-role1255>'+orgField1255('Cargo inicial','role','select',roles.at(-1),true,roles)+'</div>':'')+reason())+'</div>';
  return modal080('Resolver solicitud',body,'orgDecision',f=>({id:r.id,approve:f.approve==='yes',...(useRole&&f.approve==='yes'?{role:f.role}:{}),reason:String(f.reason||'').trim()}),{label:'Confirmar',bind:conditional});
 }
 function permissionDialog(o){
  if(!write()||!leader(o))return toast('No tienes permiso para modificar los cargos.');
  const body='<div class="org-form1255">'+hint('El líder tiene todas las facultades. Los demás cargos solo pueden gestionar cargos inferiores y realizar las acciones marcadas.')+roleList(o).slice(1).map((role,i)=>formSection(role,'<div class="org-permission-grid1255">'+Object.entries(orgPermLabels080).map(([key,label])=>orgField1255(label,'pr_'+i+'_'+key,'checkbox',(o.permissions?.[role]||[]).includes(key))).join('')+'</div>')).join('')+'</div>';
  return modal080('Permisos por cargo',body,'orgPermissions',f=>({org:o.id,permissions:Object.fromEntries(roleList(o).slice(1).map((role,i)=>[role,Object.keys(orgPermLabels080).filter(key=>f['pr_'+i+'_'+key])])),reason:'Actualización de permisos por cargo'}),{label:'Guardar permisos'});
 }
 function transferDialog(o){
  if(!write()||!leader(o))return toast('No tienes permiso para transferir el liderazgo.');
  const opts=people(o.id).filter(a=>a.active&&a.sheet!==o.leader&&record('sheets',a.sheet)&&approved('sheets',record('sheets',a.sheet))).map(a=>({value:a.sheet,label:personLabel(a.sheet)+' · '+a.role}));
  if(!opts.length)return toast('No hay miembros aprobados a los que transferir el liderazgo.');
  return modal080('Transferir liderazgo','<div class="org-form1255">'+formSection(o.name,orgField1255('Nuevo líder','sheet','select','',true,opts,'Miembro activo con ficha aprobada que asumirá el cargo más alto y todas las facultades de liderazgo. Si pertenece a otro jugador debe aceptar la transferencia, salvo intervención de Administración.')+hint('El líder anterior pasa al cargo inferior. Si el destinatario es otro jugador, deberá aceptar la transferencia, salvo intervención administrativa.')+reason())+'</div>','orgTransfer',f=>({org:o.id,sheet:f.sheet,reason:note(f,'Transferencia de liderazgo de '+o.name)}),{label:'Transferir'});
 }
 function roleDialog(a){
  const o=org(a?.org);if(!write()||!o||!a.active||!caps(o).rank||!lower(o,a))return toast('No puedes modificar ese cargo.');
  const roles=assignable(o).filter(role=>role!==a.role);if(!roles.length)return toast('No hay cargos distintos disponibles.');
  return modal080('Cambiar cargo','<div class="org-form1255">'+formSection(personLabel(a.sheet),hint('Cargo actual: '+a.role)+orgField1255('Nuevo cargo','role','select','',true,roles)+reason())+'</div>','affiliation',f=>({id:a.id,role:f.role,reason:note(f,'Cambio de cargo en '+o.name)}),{label:'Cambiar cargo'});
 }
 function leaveDialog(a){
  const o=org(a?.org),mine=a?.owner===me.id;if(!write()||!o||!a.active||a.sheet===o.leader||!mine&&!(caps(o).expel&&lower(o,a)))return toast('No puedes finalizar esta afiliación.');
  return modal080(mine?'Salir de la organización':'Expulsar miembro','<div class="org-form1255">'+formSection(o.name,hint(personLabel(a.sheet)+' dejará de pertenecer a la organización. El historial se conservará.')+reason(mine?'Motivo (opcional)':'Motivo de expulsión',!mine))+'</div>','affiliation',f=>({id:a.id,leave:true,reason:note(f,'Salida de '+o.name)}),{label:mine?'Salir':'Expulsar'});
 }
 function eventDialog(o){
  if(!write()||!caps(o).event)return toast('No puedes registrar acontecimientos.');
  return modal080('Registrar acontecimiento','<div class="org-form1255">'+formSection(o.name,orgField1255('Título','title','text','',true)+orgField1255('Qué ocurrió','body','textarea','',true)+orgField1255('Fecha narrativa','date','text',config080().date,true)+hint('Formato AAAA-MM-DD. No puede ser posterior a la fecha actual del rol.'))+disclosure('Visibilidad',privacyFields({},'event'))+'</div>','orgEvent',f=>({org:o.id,title:f.title,body:f.body,date:f.date,privacy:readPrivacy(f),reason:f.title}),{label:'Registrar',bind:conditional});
 }
 function diplomacyDialog(o){
  if(!write()||!caps(o).diplomacy)return toast('No puedes gestionar relaciones diplomáticas.');
  const opts=selectPairs080(all().filter(x=>x.id!==o.id));if(!opts.length)return toast('No hay otras organizaciones disponibles.');
  return modal080('Establecer relación','<div class="org-form1255">'+formSection(o.name,orgField1255('Otra organización','target','select','',true,opts)+orgField1255('Relación','state','select','Neutral',true,['Aliada','Neutral','Rival','Enemiga'],'Aliada: propone una alianza que la otra organización debe aceptar. Neutral: declara ausencia de alianza o conflicto. Rival: declara una rivalidad. Enemiga: declara enemistad. Las tres últimas se aplican sin aceptación de la otra organización.')+hint('Las alianzas requieren aceptación. Las demás relaciones pueden declararse unilateralmente.')+reason('Contexto de la relación (opcional)'))+'</div>','diplomacy',f=>({org:o.id,target:f.target,state:f.state,reason:note(f,'Relación '+f.state+' con '+(org(f.target)?.name||'organización'))}),{label:'Establecer relación'});
 }
 function requestDetail(r){
  if(!r||!isOrgReq(r))return toast('Solicitud no disponible.');
  const o=requestOrg(r),other=r.kind==='alliance'?org(r.payload?.target):null,person=r.sheet?personLabel(r.sheet):'';
  let body='<div class="org-detail1255"><div class="org-detail-head1255">'+emblem(o||{name:nameOf(r)})+'<div class="org-detail-name1255"><h2>'+E(nameOf(r))+'</h2><p>'+E(stateLabel(r.status))+'</p></div></div>';
  if(r.kind==='organization'&&o){const current=org(o.id),keys=[['name','Nombre'],['type','Tipo'],['description','Descripción'],['lore','Historia'],['origin','Origen'],['founders','Fundadores'],['founded','Fundación'],['ended','Finalización'],['requirements','Requisitos'],['state','Estado'],['leader','Líder'],['roles','Cargos'],['incompatible','Incompatibilidades'],['privacy','Visibilidad']];
   const fmtOrg=(k,v)=>k==='leader'?(v?personLabel(v):'Sin líder'):k==='incompatible'?(v||[]).map(id=>org(id)?.name||'No visible').join(', '):k==='privacy'?({public:'Pública',private:'Privada',shared:'Compartida',staff:'Solo Staff'})[v?.mode]||'Pública':Array.isArray(v)?v.join(' · '):String(v??'');
   const diff=keys.filter(([key])=>!current||JSON.stringify(current[key]??'')!==JSON.stringify(o[key]??'')).map(([key,label])=>'<div class="org-request-diff1255"><strong>'+E(label)+'</strong>'+(current?'<p class="muted">Antes: '+E(fmtOrg(key,current[key])||'Sin definir')+'</p>':'')+textBlock(fmtOrg(key,o[key])||'Sin definir')+'</div>').join('');
   body+=section(current?'Cambios propuestos':'Datos propuestos',diff||smallEmpty('No se detectan diferencias en los campos visibles.'))+(o.image||o.cover?section('Imágenes propuestas','<div class="org-request-art1255">'+(safeurl(o.image)?'<img src="'+safeurl(o.image)+'" alt="Emblema">':'')+(safeurl(o.cover)?'<img src="'+safeurl(o.cover)+'" alt="Portada">':'')+'</div>'):'');
  } else body+=section(requestLabel(r),(person?metadata('Personaje',person):'')+(r.kind==='invite'?metadata('Cargo propuesto',r.payload?.role):'')+(other?metadata('Organización destinataria',other.name):'')+(o?.description?textBlock(o.description):''));
  if(r.reason||r.note)body+=section('Contexto',textBlock(r.reason)+(r.note?'<div class="org-context1255"><strong>Resolución</strong>'+textBlock(r.note)+'</div>':''));
  if(canResolve(r)){let actions=r.kind==='organization'?btn080('Revisar propuesta','requestReview',[r.id],'primary'):['join','invite'].includes(r.kind)?btn080('Resolver solicitud','orgDecision',[r.id],'primary'):r.kind==='transfer'?btn080('Aceptar liderazgo','orgTransferDecision',[r.id,true],'primary')+btn080('Rechazar','orgTransferDecision',[r.id,false]):btn080('Aceptar alianza','diplomacyDecision',[r.id,true],'primary')+btn080('Rechazar','diplomacyDecision',[r.id,false]);body+='<div class="org-management-actions1255">'+actions+'</div>';}
  show(requestLabel(r),body+'</div>');
 }
 const previousRequest=requestView080;requestView080=function(id){const r=record(REQ,id);return isOrgReq(r)?requestDetail(r):previousRequest.apply(this,arguments);};
 const previousClick=clickNarrative080;
 clickNarrative080=async function(act,args){
  if(!['orgView','orgEdit','orgJoin','orgInvite','orgDecision','orgPermissions','orgTransfer','orgEvent','diplomacy','affiliationRole','affiliationLeave','orgRequest1255'].includes(act))return previousClick.apply(this,arguments);
  const id=args?.[0],o=org(id);
  switch(act){
   case 'orgView':return organizationView080(id);
   case 'orgRequest1255':return requestDetail(record(REQ,id));
   case 'orgEdit':return editOrgDialog(id);
   case 'orgJoin':return o?joinDialog(o):toast('Organización no disponible.');
   case 'orgInvite':return o?joinDialog(o,true):toast('Organización no disponible.');
   case 'orgDecision':return decisionDialog(record(REQ,id));
   case 'orgPermissions':return o?permissionDialog(o):toast('Organización no disponible.');
   case 'orgTransfer':return o?transferDialog(o):toast('Organización no disponible.');
   case 'orgEvent':return o?eventDialog(o):toast('Organización no disponible.');
   case 'diplomacy':return o?diplomacyDialog(o):toast('Organización no disponible.');
   case 'affiliationLeave':return leaveDialog(record(AFF,id));
   case 'affiliationRole':return roleDialog(record(AFF,id));
  }
 };
 sheetOrganizations123=function(s){const list=visibleSheetMemberships123(s,true);if(!list.length)return '';return '<section class="card sheet-organizations123"><h2>Organizaciones</h2><div class="org-sheet-list1255">'+list.map(({a,o})=>'<div class="org-member1255">'+emblem(o,'org-emblem-small1255')+'<div class="org-relation-info1255"><strong>'+E(o.name)+'</strong><span>'+E(a.role||'Miembro')+'</span></div>'+btn080('Ver','orgView',[o.id])+'</div>').join('')+'</div></section>';};
})();
