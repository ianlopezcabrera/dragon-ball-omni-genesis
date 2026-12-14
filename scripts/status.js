const button = document.querySelector('#probe');
const output = document.querySelector('#result');
button.addEventListener('click', async () => {
  button.disabled = true;
  output.textContent = 'Comprobando…';
  try {
    const response = await fetch(window.OMNI_API + '/health/edge', {
      signal: AbortSignal.timeout(10000), cache: 'no-store', credentials: 'omit'
    });
    const data = response.ok && await response.json();
    output.textContent = data?.layer === 'edge' && data.ok
      ? 'Tu navegador ha recibido respuesta del Worker principal.'
      : 'Hubo respuesta HTTP, pero no se pudo confirmar el estado del acceso principal.';
  } catch {
    output.textContent = 'No se pudo confirmar la conexión. Anota la hora y, si puedes, compara con otra red.';
  } finally {
    button.disabled = false;
  }
});
(async()=>{const out=document.querySelector('#notices090');try{const r=await fetch('./data/status-notices.json',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!r.ok)throw Error();const data=await r.json();if(!Array.isArray(data.notices))throw Error();out.replaceChildren();if(!data.notices.length)out.textContent='Sin avisos publicados.';for(const n of data.notices.slice(0,30)){if(typeof n.title!=='string'||typeof n.body!=='string')continue;const h=document.createElement('h3'),p=document.createElement('p');h.textContent=n.title;p.textContent=n.body;out.append(h,p);}if(typeof data.updated==='string'){const p=document.createElement('p');p.textContent='Última actualización: '+data.updated;out.append(p);}}catch{out.textContent='No se pudieron consultar los avisos. Esto no confirma una caída del servicio.';}})();
