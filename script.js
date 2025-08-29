// script.js
document.addEventListener('DOMContentLoaded', function(){
  // Atualiza o ano em todos os espaços
  document.querySelectorAll('[id^="year"]').forEach(el => el.textContent = new Date().getFullYear());

  // menu mobile
  const toggle = document.getElementById('nav-toggle');
  const nav = document.getElementById('main-nav');
  if(toggle && nav){
    toggle.addEventListener('click', () => {
      nav.classList.toggle('open');
    });
  }

  // Validação form
  const form = document.getElementById('contact-form');
  if(form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const message = form.message.value.trim();
      if(!name || !email || !message){
        alert('Preencha todos os campos antes de enviar.');
        return;
      }
      // mensagem sucesso
      alert('Obrigado! Formulário pronto.');
      form.reset();
    });
  }
});
