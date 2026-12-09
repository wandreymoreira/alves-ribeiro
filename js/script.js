const toggle = document.querySelector('.header__toggle');
const nav = document.querySelector('.header__nav');

function setOpen(isOpen) {
  nav.classList.toggle('header__nav--open', isOpen);
  toggle.setAttribute('aria-expanded', String(isOpen));
}

// abre e fecha ao clicar no botão
toggle.addEventListener('click', () => {
  setOpen(toggle.getAttribute('aria-expanded') !== 'true');
});

// Esc fecha o menu e devolve o foco ao botão
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
    setOpen(false);
    toggle.focus();
  }
});

// ao passar para a tela grande, volta ao estado fechado
window.matchMedia('(min-width: 900px)').addEventListener('change', (event) => {
  if (event.matches) setOpen(false);
});