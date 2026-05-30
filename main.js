  // ---------- Modal contacto ----------
  (function(){
    const modal = document.getElementById('contactModal');
    const openers = document.querySelectorAll('[data-open-modal]');
    const closers = document.querySelectorAll('[data-close-modal]');

    function open(plan){
      modal.classList.add('open');
      document.body.style.overflow='hidden';
      // Si el botón especifica un plan, prerrellena el mensaje
      const msg = document.getElementById('cf-message');
      if(plan){
        msg.value = `Hola, me interesa el plan "${plan}". ¿Podéis darme más información?`;
      }
      setTimeout(()=>{ document.getElementById('cf-name').focus(); }, 200);
    }
    function close(){
      modal.classList.remove('open');
      document.body.style.overflow='';
    }

    openers.forEach(b => b.addEventListener('click', () => open(b.dataset.plan)));
    closers.forEach(b => b.addEventListener('click', close));
    modal.addEventListener('click', e => { if(e.target === modal) close(); });
    document.addEventListener('keydown', e => { if(e.key === 'Escape') close(); });

    // ---------- Envío del formulario vía FormSubmit ----------
    // Los datos se envían a conamoryarte@hotmail.com sin necesidad de servidor.
    // IMPORTANTE: la primera vez que se envíe el formulario, FormSubmit mandará
    // un email de confirmación a conamoryarte@hotmail.com. Hay que ABRIRLO y
    // hacer click en el botón de activación. A partir de ahí, todos los
    // formularios llegan directamente a la bandeja de entrada.
    const form     = document.getElementById('contactForm');
    const submitBt = document.getElementById('cf-submit');
    const feedback = document.getElementById('cf-feedback');

    form.addEventListener('submit', async function(e){
      e.preventDefault();
      feedback.className = 'form-feedback';
      feedback.textContent = '';

      const data = new FormData(form);
      const name    = (data.get('Nombre')||'').trim();
      const email   = (data.get('Email')||'').trim();
      const message = (data.get('Mensaje')||'').trim();

      if(!name || !email || !message){
        feedback.className = 'form-feedback error';
        feedback.textContent = 'Por favor, completa nombre, email y mensaje.';
        return;
      }

      submitBt.disabled = true;
      submitBt.textContent = 'Enviando...';

      try{
        const res = await fetch(form.action, {
          method:'POST',
          headers:{ 'Accept':'application/json' },
          body:data
        });
        if(res.ok){
          feedback.className = 'form-feedback success';
          feedback.textContent = '¡Mensaje enviado! Te responderemos en menos de 24h.';
          form.reset();
          setTimeout(()=>{ close(); feedback.textContent=''; feedback.className='form-feedback'; }, 2500);
        } else {
          throw new Error('Error en el envío');
        }
      } catch(err){
        feedback.className = 'form-feedback error';
        feedback.innerHTML = 'No se pudo enviar. Escríbenos directamente a <a href="mailto:conamoryarte@hotmail.com" style="color:inherit;text-decoration:underline">conamoryarte@hotmail.com</a>';
      } finally {
        submitBt.disabled = false;
        submitBt.textContent = 'Enviar mensaje';
      }
    });
  })();
