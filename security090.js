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
  if(!info.active){
    const a=await securityPrompt090('Activar autenticación en dos pasos',[],[['password','Contraseña actual','password']],'Continuar');
    const creds={username:me.name,password:a.password,device:deviceInfo(),factorAction:'begin'};
    const result=await login090(false,creds);
    if(!result.token)throw Error('No se ha confirmado la activación.');
    tokenCloud=result.token;sessionStorage.setItem(CLOUD_TOKEN,tokenCloud);applyRemote(result);render();return;
  }
  if(!info.owner){if(info.required){await securityPrompt090('Autenticación en dos pasos',['Tu autenticador está activo y es obligatorio. Guarda tus códigos de recuperación en un lugar privado.'],[],'Cerrar');return;}if(!confirm('¿Retirar tu autenticador? Se cerrarán las sesiones de la cuenta.'))return;const a=await securityPrompt090('Retirar autenticador',[],[['password','Contraseña actual','password'],['code','Código nuevo de autenticación','password']],'Retirar 2FA');await rpc('/mfa090',{act:'selfRemove',password:a.password,secondFactor:a.code});await logout();return;}
  const state=await rpc('/mfa090',{act:'list'});
  const roleChoices=state.roles.filter(r=>!['owner','coowner','admin'].includes(r.id));
  const roles=roleChoices.map(r=>'<label><input type="checkbox" name="role090" value="'+E(r.id)+'" '+(state.configured.includes(r.id)?'checked':'')+'> '+E(r.name)+'</label>').join('');
  const rows=state.rows.map(r=>'<li>'+E(r.name)+' · '+(r.active?'Activo':'Sin vincular')+(r.required?' · Obligatorio':' · Opcional')+(r.lastAdminReset?' <small class="muted">· Última gestión: '+E(r.lastAdminReset.at)+'</small>':'')+'</li>').join('');
  dialog('Administrar autenticación en dos pasos','<p class="muted">Retirar o restablecer revoca las sesiones de la cuenta. Los rangos obligatorios deberán vincular un autenticador de nuevo.</p><ul>'+rows+'</ul>'+field('Operación','operation','select','roles',true,[{value:'roles',label:'Guardar rangos obligatorios'},{value:'reset',label:'Restablecer y exigir nueva vinculación'},{value:'remove',label:'Retirar 2FA (si el rango lo permite)'}])+roles+field('Cuenta para restablecer','target','select','',false,state.rows.filter(r=>r.id!==1).map(r=>({value:String(r.id),label:r.name})))+field('Tu contraseña','password','password','',true)+field('Un código nuevo de tu autenticador','proof','password','',true),async(f,form)=>{
    await rpc('/mfa090',{act:f.operation,id:Number(f.target),roles:[...form.querySelectorAll('[name=role090]:checked')].map(x=>x.value),password:f.password,secondFactor:f.proof});toast('Configuración de autenticación guardada.');return true;
  });
}

document.addEventListener('click',e=>{
  if(e.target.closest('[data-second-factor090]') && !lab159 && !preview157){
    manageSecondFactor090().catch(err=>toast(err.message));
  }
});
