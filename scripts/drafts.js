function bindLocalDraft090(form,context) {
  if(!me || lab159 || preview157 || !['contentEdit','formEdit','suggestEdit'].includes(context.act))return;
  if(form.querySelector('input[type=password]'))return;
  const controls=[...form.querySelectorAll('textarea[name]')].filter(el=>!el.disabled && !el.readOnly && !/password|token|secret|recovery|totp/i.test(el.name));
  if(!controls.length)return;
  const user=String(me.id), key='omni:draft090:'+JSON.stringify([cloudEndpoint(),user,me.created||'',context.act,context.args]);
  const initial=Object.fromEntries(controls.map(el=>[el.name,el.value]));
  const box=document.createElement('aside'), note=document.createElement('p');box.append(note);
  box.className='card';form.querySelector('.footer')?.before(box);
  let prior=null;
  try{prior=JSON.parse(localStorage.getItem(key));}catch{note.textContent='Almacenamiento local no disponible.';return;}
  let unresolved=!!prior;
  const sameAccount=()=>me && String(me.id)===user && !lab159 && !preview157;
  const clear=()=>{try{localStorage.removeItem(key);}catch{}};
  form.clearDraft090=()=>{if(sameAccount())clear();};
  const save=()=>{
    if(unresolved || !sameAccount())return;
    const fields={};
    for(const el of controls)if(el.value!==initial[el.name])fields[el.name]={before:initial[el.name],text:el.value};
    if(!Object.keys(fields).length){clear();note.textContent='';return;}
    try{
      localStorage.setItem(key,JSON.stringify({fields,saved:new Date().toISOString()}));
      note.textContent='Borrador de texto guardado en este navegador.';
    }catch{note.textContent='El navegador no ha podido guardar el borrador local.';}
  };
  if(prior?.fields){
    note.textContent='Hay un borrador de texto de esta cuenta. Revisa los campos que quieras recuperar.';
    const choices=[];
    for(const el of controls){
      const old=prior.fields[el.name];
      if(!old || typeof old.text!=='string')continue;
      const row=document.createElement('details'),head=document.createElement('summary'),check=document.createElement('input');
      const conflict=old.before!==el.value;check.type='checkbox';check.checked=!conflict;
      const label=document.createElement('label');label.append(check, ' Recuperar este texto');
      head.textContent=(el.labels?.[0]?.textContent?.trim()||el.name)+(conflict?' · El texto del servidor ha cambiado':'');
      const preview=document.createElement('p');preview.textContent=old.text;
      row.append(head,label,preview);box.append(row);choices.push([el,check,old.text]);
    }
    const finish=restore=>{if(!sameAccount())return;unresolved=false;
      if(restore)for(const [el,check,text] of choices)if(check.checked){el.value=text;el.dispatchEvent(new Event('input',{bubbles:true}));}
      box.replaceChildren(note);clear();save();};
    for(const [caption,use] of [['Aplicar selección',true],['Descartar borrador',false]]){
      const b=document.createElement('button');b.type='button';b.textContent=caption;b.onclick=()=>finish(use);box.append(b);
    }
  }else{unresolved=false;note.textContent='Los cambios de texto se guardan en este navegador hasta confirmar el envío.';}
  for(const el of controls)el.addEventListener('input',save);
}
