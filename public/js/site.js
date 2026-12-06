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
