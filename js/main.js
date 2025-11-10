// JS: interactivity for hamburger, submenu accessibility, modal, toasts, and form validation
document.addEventListener('DOMContentLoaded', () => {
  const navToggle = document.getElementById('nav-toggle');
  const mainNav = document.getElementById('main-nav');
  navToggle.addEventListener('click', () => {
    const open = mainNav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(open));
  });

  // Submenu toggle for keyboard/touch
  document.querySelectorAll('.sub-toggle').forEach(btn=>{
    btn.addEventListener('click', (e)=>{
      const parent = btn.parentElement;
      parent.classList.toggle('open-sub');
    });
  });

  // Modal
  const modal = document.getElementById('modal');
  const openModal = document.getElementById('open-modal');
  const closeModal = document.getElementById('modal-close');
  openModal.addEventListener('click', ()=>{ modal.setAttribute('aria-hidden','false'); });
  closeModal.addEventListener('click', ()=>{ modal.setAttribute('aria-hidden','true'); });

  // Toasts
  const toastsContainer = document.getElementById('toasts');
  function showToast(text, timeout=3500){
    const t = document.createElement('div');
    t.className = 'toast';
    t.textContent = text;
    toastsContainer.appendChild(t);
    setTimeout(()=>{ t.remove(); }, timeout);
  }

  // Form validation with visual states
  function validateField(field){
    const row = field.closest('.form-row');
    const errorEl = row.querySelector('.field-error');
    if(!field.checkValidity()){
      row.classList.remove('success'); row.classList.add('error');
      errorEl.textContent = field.validationMessage || 'Inválido';
      return false;
    } else {
      row.classList.remove('error'); row.classList.add('success');
      errorEl.textContent = '';
      return true;
    }
  }

  // Main form
  const contactForm = document.getElementById('contact-form');
  contactForm.addEventListener('submit', (e)=>{
    e.preventDefault();
    const valid = Array.from(contactForm.querySelectorAll('[required]')).map(validateField).every(Boolean);
    if(valid){
      showToast('Formulário enviado com sucesso!');
      contactForm.reset();
      contactForm.querySelectorAll('.form-row').forEach(r=>r.classList.remove('success'));
    } else {
      showToast('Verifique os campos obrigatórios.');
    }
  });
  contactForm.addEventListener('input', (e)=> validateField(e.target));

  // Modal form
  const modalForm = document.getElementById('modal-form');
  modalForm.addEventListener('submit', (e)=>{
    e.preventDefault();
    showToast('Mensagem rápida enviada!');
    modal.setAttribute('aria-hidden','true');
    modalForm.reset();
  });

  // small accessibility: close modal with Esc
  document.addEventListener('keydown', (e)=>{
    if(e.key === 'Escape') modal.setAttribute('aria-hidden','true');
  });
});
