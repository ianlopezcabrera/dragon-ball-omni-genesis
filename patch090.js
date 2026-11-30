'use strict';
// 0.9 corrective patch. Shared catalogue for navigation and discovery; no extra network reads.
const patchNormal090=v=>String(v||'').normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase().trim();
const patchButton090=(text,action,args=[])=>`<button type="button" data-patch090="${E(action)}" data-patch-args090="${E(JSON.stringify(args))}">${E(text)}</button>`;
const patchStaff090=()=>!!db.features1513?.staff;
const patchDirection090=()=>!!features080().director;
const patchRealOwner090=()=>originalOwner(me)&&(!lab159||labArea159()==='staff')&&!preview157&&!me.temporary&&access080();
const labServicePaths090=new Set(['/mfa090','/sessions159','/password','/backup','/restore','/operations090','/health','/health/edge','/health/runtime','/health/version','/health/ready','/health/database','/security1512','/diagnostics060','/pranks088','/technicalReports087','/ghost']);
const labScope090=()=>JSON.stringify([tokenCloud,!!lab159,lab159?labArea159():'',lab159?labRole159:'',me?.id]);
const labRestricted090=()=>lab159&&labArea159()==='tester';
const patchToolsAllowed090=()=>!!me&&!me.temporary&&!preview157&&access080()&&!(lab159&&db.features159?.labBlocked);
// The same destination catalogue supplies the pages, finder and fallback shortcuts.
function patchToolGroups090(){
 if(!patchToolsAllowed090())return [];
 const f=db.features1513||{},write=can1513(),owner=originalOwner(me),groups=[];
 const add=(name,buttons,module)=>{buttons=buttons.filter(Boolean);if(buttons.length)groups.push([name,buttons,module]);};
 const bulk=copyModules159.some(k=>allow(k==='raceDefinitions'?'catalogs':['methods','locations','activities'].includes(k)?'training':k,'manage'));
 add('Mi cuenta',[ui1513('Preferencias','preferences'),ui1513('Notificaciones','notices'),button159('Favoritos','favorites'),ui1513('Consultados recientemente','recent013'),button159('Historial de actualizaciones','updates'),button159('Sesiones activas','sessions'),patchButton090('Autenticación en dos pasos','mfa'),me.id!==1&&patchButton090('Diagnóstico técnico de mi cuenta','accountDiagnostic')],'profile');
 add('Usuarios · Seguridad de cuentas',[canManageMfa090()&&patchButton090('Política de 2FA','mfaPolicy'),canManageMfa090()&&patchButton090('Gestionar 2FA de un usuario','mfaSelect'),securityOwner1512()&&securityButton1512('Coincidencias de cuentas'),patchDirection090()&&btn080('Alertas de invitaciones'+(features080().invitePending?' ('+features080().invitePending+')':''),'inviteAlerts',[0]),owner&&write&&staffButton157('Previsualizar usuario','preview'),owner&&write&&ui1513('Tipos de sanción','types013'),(owner||f.coowner070)&&write&&ui1513('Plantillas de sanciones','templates013',['sanction']),(owner||f.coowner070)&&write&&ui1513('Mensajes de acceso','messages013'),patchRealOwner090()&&patchButton090('Alertas privadas de autenticación','operations',['Alertas privadas de autenticación'])],'users');
 add('Roles y permisos',[owner&&write&&ui1513('Permisos efectivos','effective'),owner&&write&&ui1513('Comparar rangos','compareRoles'),owner&&write&&staffButton157('Delegaciones temporales','grants'),owner&&write&&ui1513('Plantillas de delegaciones','templates013',['grant']),owner&&write&&ui1513('Restricciones por campo','fields013'),owner&&write&&staffButton157('Bloqueo de apartados','locks'),owner&&write&&button159('Permisos de edición masiva','bulkPermissions')],'roles');
 add('Configuración',[button159('Previsualizar animaciones','motionPreview092'),owner&&write&&btn080('Excepciones de mantenimiento','maintenance'),admin080()&&canWrite080()&&btn080('Configuración narrativa','config'),document.querySelector('[data-pranks088]')&&patchButton090('Bromas','pranks'),document.querySelector('[data-visual088]')&&patchButton090('Personalización visual','visual')],'settings');
 add('Datos y consumo',[(owner||f.coowner070)&&write&&staffButton157('Diagnóstico de datos','diagnose'),patchRealOwner090()&&patchButton090('Diagnóstico y servicios','operations',['Comprobar servicios']),patchRealOwner090()&&patchButton090('Registro técnico','operations',['Registro técnico']),patchRealOwner090()&&patchButton090('Rendimiento del Worker','operations',['Rendimiento del Worker']),canReadTechnical087()&&patchButton090('Informes técnicos','technical')],'data');
 add('Reportes de errores',[patchRealOwner090()&&patchButton090('Seguimiento de incidencias','operations',['Seguimiento de incidencias'])],'bugs');
 add('Copias de seguridad',[patchRealOwner090()&&patchButton090('Copias operativas del Worker','operations',['Copias operativas del Worker'])],'backups');
 add('Trabajo del Staff',[f.staff&&ui1513('Tareas internas','tasks'),owner&&staffButton157('Estadísticas del Staff','stats'),(db.records.drafts159||[]).length||copyModules159.some(k=>allow(k,'manage'))?button159('Borradores','drafts'):'',write&&(db.features159?.bulk||[]).length&&button159('Edición masiva','bulkMenu'),write&&bulk&&button159('Duplicación y dependencias','copies'),f.admin&&write&&ui1513('Contenido incompleto','inspect')],null);
 add('Comunidad',[button159('Esferas del Dragón','dragons')],null);
 add('Pruebas',[db.features159?.testerGuide&&button159('FAQ de Tester','testerGuide'),lab159&&button159('Reportar fallo de pruebas','testerReport'),db.features159?.testerGuide&&button159('Mis reportes de pruebas','testerReports'),owner&&!labRestricted090()&&db.features159?.testerGuide&&button159('Editar FAQ de Tester','testerGuideEdit'),(lab159||db.features159?.testerGuide)&&button159('Historial de pruebas','testHistory092'),lab159&&patchButton090('Cobertura y límites de las pruebas','labCoverage')],null);
 return groups;
}
function patchControlKey090(b){const ds=b.dataset;for(const k of ['patch090','ui1513','staff157','nav159','narrative080','sec1512','act'])if(ds[k]!=null)return k+':'+ds[k];return null;}
function patchPageGroups090(){
 const content=$('#app .content');if(!content||!patchToolsAllowed090())return;
 for(const [name,buttons,module] of patchToolGroups090()){
  if(module!==view||!patchModuleVisible090(module))continue;
  const existing=new Set([...content.querySelectorAll('button')].map(patchControlKey090).filter(Boolean));
  const items=buttons.filter(html=>{const t=document.createElement('template');t.innerHTML=html;const button=t.content.querySelector('button');if(!button)return false;const key=patchControlKey090(button);if(key&&existing.has(key))return false;if(button.dataset.ui1513==='n080:config'&&content.querySelector('[data-ui1513="n080:raceList"]'))return false;if(button.dataset.patch090==='mfa'&&content.querySelector('[data-second-factor090]'))return false;if(button.dataset.patch090==='accountDiagnostic'&&content.querySelector('[data-diagnostic060]'))return false;return true;});
  if(!items.length)continue;
  const card=document.createElement('section');card.className='card patch-context090';card.innerHTML=`<h2>${E(name==='Mi cuenta'?'Preferencias y accesos':name==='Usuarios · Seguridad de cuentas'?'Seguridad de cuentas':name==='Configuración'?'Ajustes adicionales':name==='Roles y permisos'?'Gestión de permisos':name==='Datos y consumo'?'Supervisión técnica':name)}</h2><div class="patch-tools-grid090">${items.map(b=>`<div>${b}</div>`).join('')}</div>`;
  const head=content.querySelector(':scope > .head');if(head)head.after(card);else content.prepend(card);
 }
 if(view==='users'&&canManageMfa090())for(const el of content.querySelectorAll('button[data-act="userDetail"]')){try{const [id]=JSON.parse(el.dataset.args||'[]');if(db.users.some(x=>x.id===id)&&!el.parentElement.querySelector('[data-patch090="mfaAccount"]'))el.insertAdjacentHTML('afterend',patchButton090('2FA','mfaAccount',[id]));}catch{}}
 // Retain original handler buttons for internal dispatch; do not expose duplicate navigation.
 for(const [selector,module] of [['[data-pranks088]','settings'],['[data-visual088]','settings'],['[data-technical087]','data'],['[data-ops090]','data']]){const n=$('.side')?.querySelector(selector);if(n)n.classList.toggle('patch-routed090',patchModuleVisible090(module));}
}
function patchToolsPanel090(){
 if(!patchToolsAllowed090())return;
 const groups=patchToolGroups090(),destinations=groups.filter(([name,items,module])=>module&&patchModuleVisible090(module)),cross=groups.filter(([name,items,module])=>!module||!patchModuleVisible090(module));
 let html=`<section class="card"><h3>Ir al apartado correspondiente</h3><div class="patch-tools-grid090">${destinations.map(([name,items,module])=>patchButton090(name,'navigate',[module,''])).join('')}</div></section>`+cross.map(([name,items])=>`<section class="card patch-tools-group090"><h3>${E(name)}</h3><div class="patch-tools-grid090">${items.map(b=>`<div>${b}</div>`).join('')}</div></section>`).join('');
 if(lab159)html+=`<section class="card"><h3>Entorno de pruebas</h3><p class="muted">Operaciones guardadas: ${E(db.features159.labStats?.changes||0)} · Datos separados de producción.</p>${field('Perfil simulado','labrole','select',labRole159,true,labProfiles159())}<div class="actions">${button159('Cambiar perfil','labProfile',[],'',false)}${labDirector159()?button159(labArea159()==='tester'?'Ir a pruebas de Dirección':'Supervisar pruebas de Tester','labArea')+button159('Restablecer entorno','labReset',[],'danger'):''}${prod159?.db.features159?.owner?button159('Importar selección a producción','labExport'):''}</div></section>`;
 show('Herramientas',`<div class="patch-tools090"><p class="muted">Accesos a apartados y utilidades transversales. Las funciones de gestión están en su apartado correspondiente.</p>${patchButton090('Buscar función','finder')}${html}</div>`);
}
function patchModuleVisible090(k){if(labRestricted090()&&['logs','data','backups','bugs'].includes(k))return false;return k==='profile'||allow(k)&&(['sheets','training','users'].includes(k)||dataAllowed(k,'content'));}
// Operations that require a selected record go to the corresponding module instead of inventing an ID.
const patchLabBlocked090=new Set(['restore','backup','dataEdit','orphanDelete','deleteLogs','bugApprove','bugStatus','bugDelete']);
const patchLabPrivate090=new Set(['logs','data','backups','bugs']);
function patchSearchRows090(){
 if(!patchToolsAllowed090())return [];
 const out=[],seen=new Set();
 const add=(label,group,html,keywords='')=>{if(!label||!html)return;const sig=patchNormal090(label)+'|'+group;if(seen.has(sig))return;seen.add(sig);out.push({label,group,html,keywords});};
 const nav=(label,k,group,keywords='',target='')=>add(label,group,patchButton090('Ir al apartado','navigate',[k,target||label]),keywords);
 add('Historial de actualizaciones','Web',button159('Abrir historial','updates'),'actualizaciones actus actu update updates update log upd log changelog cambios versiones novedades parches publicaciones historial de actus');
 const items=[['Cuenta',[['profile','Mi cuenta']]],...(db.menu||[])];
 for(const [g,modules] of items)for(const [k,n] of modules){
  if(!patchModuleVisible090(k)||labRestricted090()&&patchLabPrivate090.has(k))continue;
  nav(n,k,g,k);
  for(const [act,label,perm] of controlsFor(k)){
   if(labRestricted090()&&patchLabBlocked090.has(act))continue;
   if(!faqActionAllowed(k,act)||['inviteEdit','inviteView','inviteToggle','inviteDelete'].includes(act)&&!patchDirection090())continue;
   if(k==='settings'&&['inviteEdit','inviteView','inviteToggle','inviteDelete'].includes(act)&&patchModuleVisible090('users')){nav(label,'users','Usuarios / Invitaciones',act+' '+perm,'Invitaciones');continue;}
   // Owner, roles and delegated permissions are checked again by the real control at destination.
   nav(label,k,g+' / '+n,act+' '+perm);
  }
  if(k==='catalogs'||k==='shop'||k==='pages'||k==='announcements')for(const c of db.categories.filter(c=>c.module===k))nav(c.name,k,g+' / '+n,'categoría catálogo');
 }
 for(const [g,buttons] of patchToolGroups090())for(const html of buttons){const t=document.createElement('template');t.innerHTML=html;const b=t.content.querySelector('button');if(b&&b.dataset.nav159!=='updates')add(b.textContent.trim(),g,html,Object.values(b.dataset).join(' ')+(['mfa','mfaPolicy','mfaSelect'].includes(b.dataset.patch090)?' 2FA TOTP QR autenticador recuperación restablecer retirar obligatorio':''));}
 const ui=(label,group,action,args=[],extra='')=>add(label,group,ui1513('Abrir',''+action,args),extra);
 const dir=patchDirection090(),owner=originalOwner(me),write=can1513(),f=db.features1513||{};
 if(dir){add('Alertas de invitaciones','Usuarios / Invitaciones',btn080('Abrir alertas','inviteAlerts',[0]),'registro códigos caducados agotados');}
 if(admin080()&&canWrite080())for(const [label,action,words] of [['Reglas raciales','raceList','coherencia madurez esperanza de vida ojos cabello género'],['Disponibilidad y requisitos físicos','availabilityList','fecha saga acontecimiento restricciones'],['Límites y relaciones','limits','organizaciones galería versiones historial']])add(label,'Configuración narrativa',btn080('Abrir',action),words);
 if(owner&&write){for(const [label,action,args,words] of [['Plantillas de delegaciones','templates013',['grant'],'delegar permisos'],['Plantillas de sanciones','templates013',['sanction'],'castigo suspensión restricción'],['Tipos de sanción','types013',[],'suspender'],['Mensajes de acceso','messages013',[],'suspensión deshabilitar'],['Restricciones por campo','fields013',[],'editar campos'],['Comparar rangos','compareRoles',[],'roles permisos']])ui(label,['templates013','fields013','compareRoles'].includes(action)&&args[0]!=='sanction'?'Roles y permisos':'Usuarios',action,args,words);}
 if(f.coowner070&&write){ui('Plantillas de sanciones','Usuarios','templates013',['sanction']);ui('Mensajes de acceso','Usuarios','messages013');}
 if(patchModuleVisible090('settings')){
  const config=[['Identidad visual','nombre web fuente colores fondo preset'],['Fondos y decoración','wall escritorio móvil opacidad blur contraste zoom posición'],['Registro de cuentas','registro abierto cerrado invitaciones rango predeterminado contraseña'],['Mantenimiento','activar desactivar acceso mantenimiento'],['Presencia','heartbeat tiempo offline conexión'],['Optimización','caché tamaño página sincronización consumo'],['Límites','cuotas fichas entrenamientos sugerencias votos'],['Economía','moneda zenis mercado spin créditos'],['Fórmulas y simulación','cálculos progresión'],['Reglas del rol','ki variantes estilos entrenamiento combates talentos']];
  for(const [label,words] of config)nav(label,'settings','Configuración',words);
  if(settingsFull())nav('Invitaciones',patchModuleVisible090('users')?'users':'settings',patchModuleVisible090('users')?'Usuarios':'Configuración','códigos crear editar vigencia usos caducidad','Invitaciones');
 }
 if(patchModuleVisible090('users'))for(const [label,words] of [['Filtros y columnas de usuarios','rango estado presencia id'],['Exportar usuarios CSV','descargar tabla'],['Detalles de cuenta','dispositivos historial sanciones presencia tiempo online'],['Acciones masivas','habilitar deshabilitar roles']])nav(label,'users','Usuarios',words);
 if(patchModuleVisible090('sheets'))for(const [label,words] of [['Desarrollo narrativo','relaciones galería títulos logros afiliaciones'],['Historial y versiones de ficha','cambios restaurar versiones'],['Inventario del personaje','objetos técnicas habilidades']])nav(label,'sheets','Fichas',words);
 if(patchRealOwner090())for(const [label,words] of [['Comprobar servicios','edge runtime versión ready database cloudflare github firebase laliga conexión latencia'],['Rendimiento del Worker','peticiones fallos transporte'],['Alertas privadas de autenticación','intentos fallidos origen'],['Registro técnico','errores código og incidencia'],['Seguimiento de incidencias','reportes agrupar responsable prioridad estado'],['Copias operativas del Worker','exportar comprobar restaurar copia cifrada']])add(label,'Diagnóstico e incidencias',patchButton090('Abrir','operations',[label]),words);
 // Record-independent controls currently rendered, including custom labels and extensions.
 // Do not index record text, hidden controls, IDs, field values or hidden dialogs.
 const current=document.querySelector('#app .content');
 if(current&&patchModuleVisible090(view))for(const b of current.querySelectorAll('button[data-act],button[data-ui1513],button[data-nav159],button[data-staff157]')){
  if(b.disabled||b.hidden||b.closest('[hidden],.context-help087')||b.matches('[aria-hidden=true]'))continue;
  const label=b.textContent.trim();if(label&&label.length<=80&&!/^(\d+|anterior|siguiente|editar|eliminar|ver|detalles|abrir)$/i.test(label))nav(label,view,'Apartado actual / '+(NAMES[view]||view),Object.values(b.dataset).filter(x=>!String(x).startsWith('[')).join(' '));
 }
 return out.sort((a,b)=>a.group.localeCompare(b.group,'es')||a.label.localeCompare(b.label,'es'));
}
function openFinderPatch090(){
 if(!patchToolsAllowed090())return;
 const rows=patchSearchRows090();
 show('Buscar función',`<div class="field"><label for="toolsearch1513">Nombre de la función o apartado</label><input id="toolsearch1513" type="search" placeholder="Ej. invitaciones, fórmulas, permisos, 2FA…" autocomplete="off"></div><p class="muted">Incluye apartados, herramientas y acciones de gestión accesibles para tu perfil. Las acciones sobre un registro se abren en su apartado para que elijas el registro.</p><p id="finderCount090" class="muted" role="status"></p><div id="finderResults090" class="patch-finder090"></div>`,{wide:true});
 const input=$('#toolsearch1513'),target=$('#finderResults090');if(!input||!target)return;
 const draw=()=>{const terms=patchNormal090(input.value).split(/\s+/).filter(Boolean);const visible=rows.filter(r=>terms.every(t=>patchNormal090(r.label+' '+r.group+' '+r.keywords).includes(t)));$('#finderCount090').textContent=visible.length+' funciones y accesos';target.innerHTML=visible.map(r=>`<div class="sub patch-finder-row090"><div><b>${E(r.label)}</b><small class="muted">${E(r.group)}</small></div><div class="patch-finder-action090">${r.html}</div></div>`).join('')||empty('No hay funciones que coincidan.');};input.addEventListener('input',draw);draw();input.focus();
}
function patchClearModal090(){modalTrail061=[];$('#modal').replaceChildren();closeHelp087();}
function patchNavigate090(k,label){
 if(!patchModuleVisible090(k)||labRestricted090()&&patchLabPrivate090.has(k))return toast('No tienes acceso a este apartado.');
 patchClearModal090();view=k;tab='';render();
 requestAnimationFrame(()=>{const container=$('#app .content');if(!container)return;const query=patchNormal090(label);const target=[...container.querySelectorAll('h1,h2,h3,button,label,summary')].find(el=>patchNormal090(el.textContent)===query&&!el.hidden&&!el.closest('[hidden]'));if(target){target.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});target.classList.add('patch-found090');setTimeout(()=>target.classList.remove('patch-found090'),2000);}});
}
function patchLabCoverage090(){if(!lab159)return;show('Cobertura de pruebas',`<div class="card"><h3>Funciones compartidas</h3><p>Los permisos, acciones del rol, gestión de usuarios, datos, configuración y novedades usan la misma lógica que producción sobre datos ficticios. El entorno conserva su progreso y aplica las migraciones de la web al actualizar.</p></div><div class="card"><h3>Servicios simulados</h3><p>2FA, sesiones, diagnóstico, seguridad de cuentas, copias, incidencias, métricas e informes usan datos y claves de pruebas. Para verificaciones usa la contraseña ficticia inicial Pruebas090! y el código 123456. Nunca uses contraseñas ni códigos reales. El diagnóstico no recopila datos del navegador y los resultados de servicios son ficticios.</p><p>El cambio de cuenta real y los premios de bromas ligados a una interacción en vivo no se ejecutan desde aquí. Los reportes de Tester y la importación selectiva confirmada son las excepciones explícitas.</p></div>`);}
const patchHelp090={
 'Tipos de sanción':'Configura los tipos y efectos de las sanciones disponibles.',
 'Plantillas de sanciones':'Crea o edita modelos reutilizables para gestionar sanciones.',
 'Mensajes de acceso':'Configura lo que ve un usuario cuya cuenta está suspendida o deshabilitada.',
 'Plantillas de delegaciones':'Define modelos reutilizables de delegaciones temporales.',
 'Restricciones por campo':'Limita la edición manual de campos por rango y apartado.',
 'Política de 2FA':'Configura los rangos que requieren 2FA por defecto. Puedes dar excepciones desde Usuarios.',
 'Gestionar 2FA de un usuario':'Consulta, restablece o exime una cuenta del 2FA obligatorio.',
 '2FA':'Consulta el 2FA de esta cuenta, cambia su obligación o restablécelo.',
 'Diagnóstico y servicios':'Comprueba las cinco capas técnicas bajo demanda. Los fallos se agrupan en notificaciones privadas.',
 'Registro técnico':'Consulta los errores técnicos agrupados, sin contenido privado de formularios.',
 'Rendimiento del Worker':'Consulta métricas de las peticiones existentes, sin ejecutar comprobaciones adicionales.',
 'Seguimiento de incidencias':'Agrupa reportes, cambia el estado, responsable y prioridad.',
 'Copias operativas del Worker':'Exporta, comprueba y restaura grupos operativos compatibles.',
 'Alertas privadas de autenticación':'Revisa intentos sospechosos de acceso, exclusivamente desde la sesión real del Owner.',
 'Gestionar 2FA':'Gestiona el 2FA de esta cuenta. Confirma los cambios antes de guardarlos.',
 'Autenticación en dos pasos':'Vincula o gestiona un autenticador. Algunos rangos deben tenerlo activo. Los códigos de recuperación se usan una sola vez; nunca los compartas.',
 'Alertas de invitaciones':'Muestra intentos de usar códigos existentes caducados o agotados. Son indicios de revisión, no una sanción automática.',
 'Excepciones de mantenimiento':'Autoriza a cuentas o rangos concretos durante el mantenimiento. El acceso completo prevalece sobre solo lectura.',
 'Buscar función':'Localiza apartados, funciones y herramientas por su nombre, categoría o palabras relacionadas. No ejecuta cambios automáticamente.',
 'Diagnóstico e incidencias':'Consulta comprobaciones técnicas bajo demanda, errores, alertas y reportes. Solo el Owner original autenticado puede acceder a datos reales.',
 'Cobertura y límites de las pruebas':'Explica las funciones compartidas, los servicios simulados y las operaciones que permanecen aisladas de producción.',
 'Historial de actualizaciones':'Consulta novedades publicadas y, con el permiso correspondiente, edita y publica borradores.',
 'Sesiones activas':'Consulta las sesiones reales de tu cuenta y las opciones de cierre disponibles.',
 'Mis reportes de pruebas':'Consulta los reportes que has enviado a Staff desde pruebas.',
 'Permisos efectivos':'Consulta los permisos resultantes de rangos, restricciones y delegaciones. No concede permisos nuevos.',
 'Bromas':'Gestiona las reglas de bromas según tus permisos. No modifica datos reales desde el entorno de pruebas.',
 'Personalización visual':'Configura la apariencia y estilos disponibles sin cambiar las reglas del rol.'
};
function installPatch090(){
 tools159=patchToolsPanel090;
 const baseUsers=usersPage;usersPage=function(){return baseUsers.apply(this,arguments)+(allow('settings')&&patchModuleVisible090('users')?invitationPanel():'');};
 // Legacy saved shortcuts are retained as navigation, not a second administration panel.
 config013=function(){if(!originalOwner(me)||!can1513())return;show('Configuración administrativa',`<p>La gestión se encuentra ahora en sus apartados correspondientes.</p><div class="patch-tools-grid090">${patchButton090('Usuarios','navigate',['users','Seguridad de cuentas'])}${patchButton090('Roles y permisos','navigate',['roles','Gestión de permisos'])}${patchButton090('Configuración','navigate',['settings','Ajustes adicionales'])}</div>`);};
 const baseRender=render;render=function(){const result=baseRender.apply(this,arguments);patchPageGroups090();if(patchToolsAllowed090()){const bar=$('.top .actions')||$('.mobile-account1512');if(bar&&!bar.querySelector('[data-nav159=updates],[data-ui1513=updates]'))bar.insertAdjacentHTML('beforeend',button159('Historial de actualizaciones','updates'));const side=$('.side'),anchor=side?.querySelector('[data-nav=profile]');if(side&&!side.querySelector('[data-history090]')){const b=document.createElement('button');b.type='button';b.className='nav';b.dataset.history090='';b.innerHTML='<span class="notice-nav-label155">'+icon080('logs')+'Historial de actualizaciones</span>';b.onclick=()=>{if(mobileQuery1512.matches)mobileClose1512();updates159();};if(anchor)anchor.after(b);else side.append(b);}}return result;};
 const detail=handlers.userDetail;handlers.userDetail=function(id){const result=detail.apply(this,arguments);if(canManageMfa090()&&db.users.some(x=>x.id===id)&&!directoryBlocked086(db.users.find(x=>x.id===id))){const form=$('#modal .modal form');if(form&&$('#modal .modalhead h2')?.textContent===db.users.find(x=>x.id===id).name&&!form.querySelector('[data-patch090="mfaAccount"]')){const card=document.createElement('section');card.className='card';card.innerHTML='<h3>Autenticación en dos pasos</h3><p class="muted">Consulta su estado o restablece el autenticador de esta cuenta.</p>'+patchButton090('Gestionar 2FA','mfaAccount',[id]);form.insertBefore(card,form.querySelector(':scope > .footer')||null);}}return result;};
 document.addEventListener('click',e=>{const b=e.target.closest('[data-patch090]');if(!b||b.disabled)return;e.preventDefault();e.stopPropagation();if(!patchToolsAllowed090())return;const act=b.dataset.patch090,args=JSON.parse(b.dataset.patchArgs090||'[]');if(act==='finder')return openFinderPatch090();if(act==='navigate')return patchNavigate090(...args);if(act==='labCoverage')return patchLabCoverage090();if(act==='operations'&&patchRealOwner090()){patchClearModal090();return openOperations090(args[0]).catch(notifyError);}if(act==='mfaPolicy'&&canManageMfa090()){patchClearModal090();return adminMfaPolicy090().catch(notifyError);}if(act==='mfaSelect'&&canManageMfa090()){patchClearModal090();return show('Usuarios · Gestionar 2FA',`<p>Selecciona una cuenta. También puedes hacerlo desde su fila o sus detalles en Usuarios.</p><div class="patch-tools-grid090">${db.users.map(x=>patchButton090(x.name,'mfaAccount',[x.id])).join('')||empty('No hay otras cuentas.')}</div>`);}if(act==='mfaAccount'&&canManageMfa090())return adminMfaAccount090(args[0]).catch(notifyError);if(act==='mfa'){patchClearModal090();return manageSecondFactor090().catch(notifyError);}const selectors={technical:'[data-technical087]',pranks:'[data-pranks088]',visual:'[data-visual088]',accountDiagnostic:'[data-diagnostic060=open]'};if(!selectors[act])return;if(act==='accountDiagnostic'){patchNavigate090('profile','Diagnóstico técnico');requestAnimationFrame(()=>document.querySelector(selectors[act])?.click());return;}const target=document.querySelector(selectors[act]);if(target){patchClearModal090();target.click();}});
 const addHelp=()=>{for(const root of [$('#app'),$('#modal')])if(root)for(const b of root.querySelectorAll('button:not(.context-help087)')){const label=b.textContent.trim().replace(/\s*\(\d+\)$/,'');if(patchHelp090[label]&&!b.dataset.contextHelp087&&!b.classList.contains('nav'))addHelp087(b,label,patchHelp090[label]);}};
 const observer=new MutationObserver(records=>{if(records.some(r=>[...r.addedNodes].some(n=>n.nodeType===1&&!n.classList.contains('context-help087'))))addHelp();});for(const root of [$('#app'),$('#modal')])if(root)observer.observe(root,{childList:true,subtree:true});
}
