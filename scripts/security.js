                                                                                               
function securityPrompt090(title, lines, inputs, label, qr=null) {
  return new Promise((resolve,reject)=>{
    const modal=document.createElement('dialog'), form=document.createElement('form');
    modal.className='security090';
    const heading=document.createElement('h2');heading.textContent=title;form.append(heading);
    for(const text of lines){const p=document.createElement('p');p.textContent=text;form.append(p);}
    for(const [name,caption,type] of inputs){
      const wrapper=document.createElement('label'),input=document.createElement('input');
      wrapper.textContent=caption;input.name=name;input.type=type;input.required=true;
      input.autocomplete=name==='code'?'one-time-code':'off';wrapper.append(input);form.append(wrapper);
    }
    const button=(text,run)=>{const b=document.createElement('button');b.type='button';b.textContent=text;b.onclick=run;form.append(b);};
    const close=(v)=>{modal.close();modal.remove();v?resolve(v):reject(Error('Operación cancelada.'));};
    if(qr){loadQr130().then(ok=>{if(ok&&modal.isConnected){const canvas=renderTotpQr090(qr);if(canvas)form.insertBefore(canvas,form.children[1]||null);}}).catch(()=>{});}
    button('Cancelar',()=>close(null));
    const submit=document.createElement('button');submit.className='primary';submit.type='submit';submit.textContent=label;form.append(submit);
    form.onsubmit=e=>{e.preventDefault();close(Object.fromEntries(new FormData(form)));};
    modal.oncancel=e=>{e.preventDefault();close(null);};modal.append(form);document.body.append(modal);modal.showModal();
  });
}
let qrLoad130;
function loadQr130(){
 if(typeof renderTotpQr090==='function')return Promise.resolve(true);
 if(!qrLoad130)qrLoad130=new Promise(resolve=>{const s=document.createElement('script');s.src='scripts/qr.js';s.onload=()=>resolve(typeof renderTotpQr090==='function');s.onerror=()=>{s.remove();qrLoad130=null;resolve(false);};document.head.append(s);});return qrLoad130;
}
function setupMfa130(data,username,send){
 return new Promise((resolve,reject)=>{
 const dlg=document.createElement('dialog');dlg.className='security090 mfa130';dlg.setAttribute('aria-labelledby','mfa130-title');let step=0,busy=false,closed=false,acknowledged=false;
 const node=(tag,text,cls)=>{let n=document.createElement(tag);if(text)n.textContent=text;if(cls)n.className=cls;return n;};
 const close=(result,error)=>{if(closed)return;closed=true;dlg.replaceChildren();dlg.close();dlg.remove();error?reject(error):resolve(result);};
 const button=(text,fn,primary=false)=>{const b=node('button',text,primary?'primary':'');b.type='button';b.onclick=fn;return b;};
 const cancel=()=>{if(!busy)close(null,Error('Operación cancelada.'));};dlg.oncancel=e=>{e.preventDefault();cancel();};
 function render(){dlg.replaceChildren();const h=node('h2','Configura la autenticación en dos pasos');h.id='mfa130-title';dlg.append(h);const progress=node('ol','','mfa130-progress');['Vincular','Recuperación','Verificar'].forEach((label,i)=>{const item=node('li',`${i+1}. ${label}`);if(i===step)item.setAttribute('aria-current','step');if(i<step)item.className='completed';progress.append(item);});dlg.append(progress);const content=node('section','','mfa130-content');dlg.append(content);let next;
 if(step===0){content.append(node('h3','Vincula una aplicación de autenticación'),node('p','Instala o abre una aplicación compatible con TOTP, como Aegis, Google Authenticator o Microsoft Authenticator. Añade una cuenta nueva y escanea este código QR. La aplicación generará un código de seis cifras cada 30 segundos.'));const qr=node('div','Cargando código QR…','mfa130-qr');content.append(qr);loadQr130().then(ok=>{if(closed||!qr.isConnected)return;const canvas=ok?renderTotpQr090({username,seed:data.seed}):null;qr.replaceChildren(canvas||node('p','No se pudo mostrar el QR. Puedes introducir la clave manualmente.'));}).catch(()=>{if(qr.isConnected)qr.textContent='Utiliza la clave manual.';});const key=node('details');key.append(node('summary','Introducir la clave manualmente'),node('p','Cuenta: '+username+' · TOTP, 6 cifras, 30 segundos.'),node('code',data.seed,'mfa130-key'),node('p','No compartas esta clave.'));content.append(key);next=button('Continuar',()=>{step++;render();},true);}
 if(step===1){content.append(node('h3','Guarda tus códigos de recuperación'),node('p','Si pierdes acceso al autenticador, podrás iniciar sesión con uno de estos códigos. Cada código funciona una sola vez. Guárdalos fuera de esta web, en un lugar privado.'));const list=node('div','','mfa130-codes');for(const code of data.codes)list.append(node('code',code));content.append(list);const ack=node('label','','mfa130-ack');const box=node('input');box.type='checkbox';box.checked=acknowledged;ack.append(box,document.createTextNode(' He guardado los códigos en un lugar seguro.'));content.append(ack);next=button('Continuar',()=>{if(box.checked){step++;render();}},true);next.disabled=!box.checked;box.onchange=()=>{acknowledged=box.checked;next.disabled=!box.checked;};}
 if(step===2){content.append(node('h3','Comprueba que la vinculación funciona'),node('p','Introduce el código de seis cifras que aparece ahora mismo en tu aplicación. No utilices un código de recuperación en este paso.'));const form=node('form');const label=node('label','Código del autenticador');const input=node('input');input.type='text';input.inputMode='numeric';input.autocomplete='one-time-code';input.maxLength=6;input.spellcheck=false;input.setAttribute('aria-describedby','mfa130-feedback');input.pattern='[0-9]{6}';input.required=true;label.append(input);const feedback=node('p','','mfa130-feedback');feedback.setAttribute('role','status');feedback.id='mfa130-feedback';form.append(label,feedback);content.append(form);next=button('Activar 2FA',()=>form.requestSubmit(),true);form.onsubmit=async e=>{e.preventDefault();if(busy)return;busy=true;next.disabled=true;for(const b of dlg.querySelectorAll('button'))b.disabled=true;input.disabled=true;feedback.textContent='Comprobando código…';try{const result=await send({factorAction:'confirm',secondFactor:input.value});if(!result?.token)throw Error('No se pudo confirmar la activación.');close(result);}catch(err){if(err.status===403&&/Código de autenticador incorrecto/i.test(err.message)){feedback.textContent='Código incorrecto. Espera al siguiente código e inténtalo de nuevo.';input.value='';}else{close(null,err);return;}}finally{busy=false;if(!closed){for(const b of dlg.querySelectorAll('button'))b.disabled=false;input.disabled=false;input.focus();}}};}
 const foot=node('div','','mfa130-actions');foot.append(button('Cancelar',cancel));if(step)foot.append(button('Atrás',()=>{if(!busy){step--;render();}}));foot.append(next);dlg.append(foot);}
 document.body.append(dlg);render();dlg.showModal();
 });
}

const registrationIds1278=new Map();
function registrationId1278(username){
  const name=String(username??'').trim().normalize('NFKC').toLowerCase(),key='og:registration1278:'+name;
  let id=registrationIds1278.get(key);
  try{id=sessionStorage.getItem(key)||id;}catch{}
  if(!id||!/^[0-9a-f-]{36}$/i.test(id))id=crypto.randomUUID();
  registrationIds1278.set(key,id);try{sessionStorage.setItem(key,id);}catch{}
  return {id,clear(){registrationIds1278.delete(key);try{sessionStorage.removeItem(key);}catch{}}};
}
async function login090(register,credentials,form){if(register&&String(credentials.username??'').trim().length>24)throw Error('El nombre de usuario admite hasta 24 caracteres.');
  const send=extra=>rpc('/login',{...credentials,...extra});
  const pending=register?registrationId1278(credentials.username):null;
  let r=await (register?rpc('/register',{...credentials,requestId:pending.id}):send({}));
  const registered=register&&r.mfa==='registered';
  if(register)pending.clear();
  try{
    if(r.mfa==='registered')r=await send({});
    if(r.mfa==='verify'){
      const answer=await securityPrompt090('Verifica tu identidad',[],[['code','Código del autenticador o de recuperación','text']],'Entrar');
      return await send({secondFactor:answer.code});
    }
    if(r.mfa==='begin')r=await send({factorAction:'begin'});
    if(r.mfa==='setup')return await setupMfa130(r,credentials.username,send);
    if(registered&&(!r?.token||!r.state))throw Error('No se pudo confirmar la sesión.');
    return r;
  }catch(e){
    if(registered)throw Object.assign(Error('Tu cuenta se ha creado. No se pudo iniciar sesión automáticamente. '+(e?.message||'Inicia sesión con tu usuario y contraseña.')),{registered1278:true,username1278:credentials.username});
    throw e;
  }
}

async function manageSecondFactor090(){
  const info=await rpc('/mfa090',{act:'status'});
  if(lab159){const scope=labScope090();if(info.active&&info.required){await securityPrompt090('Autenticación simulada',['Autenticador ficticio activo y obligatorio. No uses códigos reales.'],[],'Cerrar');return;}const act=info.active?'selfRemove':'selfActivate';if(info.active){if(!await confirm091('¿Retirar el autenticador ficticio?'))return;if(scope!==labScope090())throw Error('Perfil cambiado.');await rpc('/mfa090',{act,confirm:true});toast('Autenticación ficticia actualizada.');return;}const a=await securityPrompt090('Vincular autenticador ficticio',['Usa la contraseña de pruebas (inicial: Pruebas090!) y el código ficticio 123456. No se genera ningún acceso real.'],[['password','Contraseña ficticia','password'],['code','Código ficticio','text']],'Confirmar');if(scope!==labScope090())throw Error('Perfil cambiado.');await rpc('/mfa090',{act,password:a.password,secondFactor:a.code});toast('Autenticación ficticia actualizada.');return;}
  if(!info.active){
    const a=await securityPrompt090('Activar autenticación en dos pasos',[],[['password','Contraseña actual','password']],'Continuar');
    const creds={username:me.name,password:a.password,device:deviceInfo(),factorAction:'begin'};
    const result=await login090(false,creds);
    if(!result.token)throw Error('No se ha confirmado la activación.');
    tokenCloud=result.token;durableSession091.setItem(CLOUD_TOKEN,tokenCloud);applyRemote(result);render();return;
  }
  if(info.required){await securityPrompt090('Autenticación en dos pasos',['Tu autenticador está activo y es obligatorio. Conserva tus códigos de recuperación en privado.'],[],'Cerrar');return;}
  if(!await confirm091('¿Retirar tu autenticador? Se cerrarán las sesiones de la cuenta.'))return;
  const proof=await securityPrompt090('Confirma tu identidad',['Introduce tu contraseña y un código de autenticación válido. Al desactivar el 2FA se cerrarán las sesiones de la cuenta.'],[['password','Contraseña actual','password'],['code','Código del autenticador o de recuperación','text']],'Desactivar 2FA');
  await rpc('/mfa090',{act:'selfRemove',confirm:true,password:proof.password,secondFactor:proof.code});await logout();
}
function canManageMfa090(){return originalOwner(me)&&!me.temporary&&(!lab159||labArea159()==='staff')&&!preview157&&canWrite080()&&allow('users');}
async function adminMfaAccount090(id){
 if(!canManageMfa090()||!db.users.some(x=>x.id===id))return;
 const session=labScope090(),state=await rpc('/mfa090',{act:'account',id});
 if(session!==labScope090()||!canManageMfa090())return;
 const t=state.account,ops=[{value:'reset',label:'Restablecer autenticador'},...(t.required?[]:[{value:'remove',label:'Retirar autenticador'}]),{value:t.exempt?'require':'exempt',label:t.exempt?'Retirar excepción':'Eximir del 2FA obligatorio'}];
 dialog('2FA · '+t.name,`<div class="card"><p><b>${t.active?'Autenticador activo':'Sin autenticador'}</b> · ${t.exempt?'Exento':t.required?'Obligatorio':'Opcional'}</p><p>La excepción elimina la obligación por rango. Si la cuenta tiene un autenticador vinculado, seguirá pidiéndolo hasta que lo retires. Restablecer o retirar el autenticador cierra sus sesiones.</p></div>`+field('Acción','operation','select',ops[ops.length-1].value,true,ops),async data=>{
 if(session!==labScope090()||!canManageMfa090())throw Error('Sesión no autorizada.');
 if(!await confirm091('¿Confirmas este cambio de seguridad para '+t.name+'?'))return false;
 if(session!==labScope090())throw Error('Ha cambiado la sesión.');await rpc('/mfa090',{act:data.operation,id,confirm:true});toast('Cambio guardado.');return true;});
}
async function adminMfaPolicy090(){
 if(!canManageMfa090())return;const session=labScope090(),state=await rpc('/mfa090',{act:'policy'});if(session!==labScope090()||!canManageMfa090())return;
 const roles=state.roles.filter(r=>!['owner','coowner','admin'].includes(r.id));
 dialog('Usuarios · Política de 2FA','<p>Owner, Co-Owner y Admin requieren 2FA por defecto. Puedes dar excepciones individuales desde Usuarios. Selecciona los demás rangos para los que será obligatorio.</p>'+roles.map(r=>'<label class="field"><input type="checkbox" name="role090" value="'+E(r.id)+'" '+(state.configured.includes(r.id)?'checked':'')+'> '+E(r.name)+'</label>').join(''),async(data,form)=>{if(session!==labScope090()||!canManageMfa090())throw Error('Sesión no autorizada.');if(!await confirm091('¿Guardar los requisitos de 2FA?'))return false;if(session!==labScope090())throw Error('Ha cambiado la sesión.');await rpc('/mfa090',{act:'roles',roles:[...form.querySelectorAll('[name=role090]:checked')].map(x=>x.value),confirm:true});toast('Requisitos guardados.');return true;});
}

document.addEventListener('click',e=>{
  if(e.target.closest('[data-second-factor090]') && !preview157){
    manageSecondFactor090().catch(err=>toast(err.message));
  }
});
