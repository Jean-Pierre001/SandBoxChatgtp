const money = value => new Intl.NumberFormat('es-AR', {
  style: 'currency',
  currency: 'ARS',
  maximumFractionDigits: 0
}).format(value)

const cart = new Map()
const cards = [...document.querySelectorAll('.product-card')]
const searchInput = document.querySelector('#product-search')
const filterButtons = [...document.querySelectorAll('.filter-chip')]
const cartDrawer = document.querySelector('#cart-drawer')
let activeCategory = 'Todos'

function filterProducts() {
  const query = searchInput.value.trim().toLowerCase()
  let visible = 0

  cards.forEach(card => {
    const matchesText = card.dataset.name.includes(query) || card.dataset.category.toLowerCase().includes(query)
    const matchesCategory = activeCategory === 'Todos' || card.dataset.category === activeCategory
    const show = matchesText && matchesCategory

    card.classList.toggle('hidden', !show)
    if (show) visible += 1
  })

  document.querySelector('#empty-products').classList.toggle('hidden', visible > 0)
}

function updateCart() {
  const items = [...cart.values()]
  const count = items.reduce((total, item) => total + item.quantity, 0)
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0)

  document.querySelector('#cart-count').textContent = count
  document.querySelector('#cart-total').textContent = money(total)

  const container = document.querySelector('#cart-items')

  if (!items.length) {
    container.innerHTML = '<p class="cart-empty">Todavía no agregaste productos.</p>'
    return
  }

  container.innerHTML = items.map(item => `
    <article class="cart-line">
      <img src="${item.image}" alt="">
      <div><strong>${item.name}</strong><small>${money(item.price)} · ${item.unit}</small><div class="quantity-control"><button data-quantity="${item.id}" data-change="-1">−</button><span>${item.quantity}</span><button data-quantity="${item.id}" data-change="1">+</button></div></div>
      <strong>${money(item.price * item.quantity)}</strong>
    </article>
  `).join('')
}

function openCart() {
  cartDrawer.classList.add('is-open')
  cartDrawer.setAttribute('aria-hidden', 'false')
  document.body.classList.add('drawer-open')
}

function closeCart() {
  cartDrawer.classList.remove('is-open')
  cartDrawer.setAttribute('aria-hidden', 'true')
  document.body.classList.remove('drawer-open')
}

filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    activeCategory = button.dataset.category
    filterButtons.forEach(item => item.classList.toggle('active', item === button))
    filterProducts()
  })
})

searchInput.addEventListener('input', filterProducts)

document.querySelector('#category-filters').addEventListener('click', event => {
  const button = event.target.closest('[data-category]')
  if (!button) return
})

document.querySelector('#product-grid').addEventListener('click', event => {
  const button = event.target.closest('[data-add]')
  if (!button) return

  const card = button.closest('.product-card')
  const id = button.dataset.add
  const product = {
    id,
    name: card.querySelector('h3').textContent,
    price: Number(card.querySelector('.product-price').textContent.replace(/[^0-9,]/g, '').replace(',', '.')),
    unit: card.querySelector('.product-unit').textContent,
    image: card.querySelector('img').src
  }

  const current = cart.get(id)
  cart.set(id, { ...product, quantity: current ? current.quantity + 1 : 1 })
  button.classList.add('added')
  button.textContent = '✓'
  updateCart()
  window.setTimeout(() => {
    button.classList.remove('added')
    button.textContent = '+'
  }, 700)
})

document.querySelector('#cart-items').addEventListener('click', event => {
  const button = event.target.closest('[data-quantity]')
  if (!button) return

  const item = cart.get(button.dataset.quantity)
  if (!item) return

  item.quantity += Number(button.dataset.change)
  if (item.quantity <= 0) cart.delete(item.id)
  else cart.set(item.id, item)

  updateCart()
})

document.querySelector('#cart-toggle').addEventListener('click', openCart)
document.querySelector('#cart-close').addEventListener('click', closeCart)
document.querySelector('#cart-x').addEventListener('click', closeCart)

document.querySelector('#send-order').addEventListener('click', () => {
  if (!cart.size) {
    alert('Agregá al menos un producto para preparar el pedido.')
    return
  }

  const lines = [...cart.values()].map(item => `• ${item.quantity} x ${item.name} — ${money(item.price * item.quantity)}`)
  const total = [...cart.values()].reduce((sum, item) => sum + item.price * item.quantity, 0)
  const message = encodeURIComponent(`Hola, quisiera consultar por este pedido:\n\n${lines.join('\n')}\n\nTotal estimado: ${money(total)}\n\n¿Podrían confirmarme disponibilidad y condiciones?`)
  window.open(`https://wa.me/?text=${message}`, '_blank', 'noopener')
})

document.addEventListener('keydown', event => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault()
    searchInput.focus()
  }

  if (event.key === 'Escape') closeCart()
})
