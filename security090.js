// Login forms are constructed with DOM nodes so secrets never enter HTML templates or storage.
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
    if(qr){const canvas=renderTotpQr090(qr);if(canvas)form.insertBefore(canvas,form.children[1]||null);}
    button('Cancelar',()=>close(null));
    const submit=document.createElement('button');submit.className='primary';submit.type='submit';submit.textContent=label;form.append(submit);
    form.onsubmit=e=>{e.preventDefault();close(Object.fromEntries(new FormData(form)));};
    modal.oncancel=e=>{e.preventDefault();close(null);};modal.append(form);document.body.append(modal);modal.showModal();
  });
}
async function login090(register,credentials,form){
  const send=extra=>rpc('/login',{...credentials,...extra});
  let r=await (register?rpc('/register',credentials):send({}));
  if(r.mfa==='registered')r=await send({});
  if(r.mfa==='verify'){
    const answer=await securityPrompt090('Verifica tu identidad',[],[['code','Código del autenticador o de recuperación','password']],'Entrar');
    return send({secondFactor:answer.code});
  }
  if(r.mfa==='begin')r=await send({factorAction:'begin'});
  if(r.mfa==='setup'){
    const a=await securityPrompt090('Vincula tu autenticador',
      ['Escanea el QR con tu autenticador o introduce manualmente esta clave (TOTP de seis dígitos, 30 segundos):',r.seed,
       'Guarda los códigos de recuperación de un solo uso en tu copia privada.',...r.codes],
      [['code','Código actual del autenticador','password']],'Ya he guardado la copia. Verificar',{username:credentials.username,seed:r.seed});
    return send({factorAction:'confirm',secondFactor:a.code});
  }
  return r;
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
  await rpc('/mfa090',{act:'selfRemove',confirm:true});await logout();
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
