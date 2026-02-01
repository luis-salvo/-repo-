document.addEventListener('DOMContentLoaded',()=>{
  // Countdown
  const countdownEl = document.getElementById('countdown');
  const target = new Date('2026-06-12T17:00:00');
  function updateCountdown(){
    const now = new Date();
    const diff = target - now;
    if(!countdownEl) return;
    if(diff <= 0){
      countdownEl.textContent = '¡Estamos en vivo!'
      clearInterval(timer);
      return;
    }
    const days = Math.floor(diff / (1000*60*60*24));
    const hours = Math.floor((diff / (1000*60*60)) % 24);
    const minutes = Math.floor((diff / (1000*60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);
    countdownEl.textContent = `${days}d ${String(hours).padStart(2,'0')}h ${String(minutes).padStart(2,'0')}m ${String(seconds).padStart(2,'0')}s`;
  }
  updateCountdown();
  const timer = setInterval(updateCountdown,1000);

  // RSVP form: save locally and submit to Netlify (if available)
  const form = document.getElementById('rsvp-form');
  const result = document.getElementById('rsvp-result');
  if(!form) return;
  form.addEventListener('submit', async (e)=>{
    e.preventDefault();
    const formData = new FormData(form);
    // store locally
    const data = Object.fromEntries(formData.entries());
    data.guests = Number(data.guests || 0);
    const key = 'rsvp-submissions';
    const stored = JSON.parse(localStorage.getItem(key) || '[]');
    stored.push({...data, submittedAt: new Date().toISOString()});
    localStorage.setItem(key, JSON.stringify(stored));

    // try to send to Netlify (POST to /)
    try{
      await fetch('/', { method: 'POST', body: formData });
      result.textContent = 'Gracias — tu respuesta ha sido enviada.';
    }catch(err){
      console.warn('Netlify submit failed, stored locally', err);
      result.textContent = 'Respuesta guardada localmente (sin conexión).';
    }

    // additionally try to notify via serverless function (SendGrid)
    try{
      const json = Object.fromEntries(formData.entries());
      await fetch('/.netlify/functions/notify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(json)
      });
    }catch(e){
      // non-fatal
      console.debug('notify function failed', e);
    }

    form.reset();
    setTimeout(()=>{ result.textContent = ''; }, 5000);
  });
});