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
