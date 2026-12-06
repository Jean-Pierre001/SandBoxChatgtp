const menuToggle = document.querySelector('.menu-toggle')
const mainNav = document.querySelector('.main-nav')

function setMenu (isOpen) {
  mainNav?.classList.toggle('is-open', isOpen)
  menuToggle?.setAttribute('aria-expanded', String(isOpen))
  menuToggle?.setAttribute('aria-label', isOpen ? 'Cerrar menú' : 'Abrir menú')
}

menuToggle?.addEventListener('click', () => {
  setMenu(!mainNav.classList.contains('is-open'))
})

mainNav?.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => setMenu(false))
})

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && mainNav?.classList.contains('is-open')) {
    setMenu(false)
    menuToggle.focus()
  }
})

document.addEventListener('click', event => {
  if (!event.target.closest('.site-header')) setMenu(false)
})

const copyButton = document.querySelector('#copy-email')
const copyStatus = document.querySelector('#copy-status')

copyButton?.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(copyButton.dataset.email)
    copyStatus.textContent = 'Dirección copiada.'
  } catch {
    copyStatus.textContent = 'No se pudo copiar. Seleccioná la dirección y copiala a mano.'
  }
})

document.querySelector('#year').textContent = new Date().getFullYear()
