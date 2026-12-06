const formatMoney = value => new Intl.NumberFormat('es-AR', {
  style: 'currency',
  currency: 'ARS',
  maximumFractionDigits: 0
}).format(value)

const modal = document.querySelector('#product-modal')
const pasteModal = document.querySelector('#paste-modal')
const form = document.querySelector('#product-form')
const toast = document.querySelector('#toast')
let toastTimer

function showToast(message, isError = false) {
  toast.textContent = message
  toast.classList.toggle('toast-error', isError)
  toast.classList.add('toast-visible')
  window.clearTimeout(toastTimer)
  toastTimer = window.setTimeout(() => toast.classList.remove('toast-visible'), 2800)
}

function openModal(product = null) {
  form.reset()
  document.querySelector('#product-id').value = product?.id || ''
  document.querySelector('#modal-title').textContent = product ? 'Editar producto' : 'Nuevo producto'

  if (product) {
    document.querySelector('#product-name').value = product.name
    document.querySelector('#product-category').value = product.category
    document.querySelector('#product-sku').value = product.sku || ''
    document.querySelector('#product-price').value = product.price
    document.querySelector('#product-stock').value = product.stock
    document.querySelector('#product-unit').value = product.unit || ''
    document.querySelector('#product-image').value = product.image || ''
    document.querySelector('#product-description').value = product.description || ''
    document.querySelector('#product-featured').checked = product.featured
  }

  modal.classList.remove('hidden')
  document.querySelector('#product-name').focus()
}

function closeModal(element) {
  element.classList.add('hidden')
}

async function request(url, options = {}) {
  const response = await fetch(url, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {})
    }
  })

  const result = await response.json()
  if (!response.ok || !result.success) throw new Error(result.message || 'No se pudo completar la operación')
  return result
}

async function refreshInventory() {
  const result = await request('/api/products')
  const products = result.products
  const body = document.querySelector('#inventory-rows')

  body.innerHTML = products.map(product => `
    <tr data-id="${product.id}" data-search="${escapeHtml(`${product.name} ${product.sku} ${product.category}`.toLowerCase())}">
      <td><div class="table-product"><img src="${escapeHtml(product.image || 'https://placehold.co/80x80/f2f3ef/657064?text=+')}" alt=""><span><strong>${escapeHtml(product.name)}</strong><small>${escapeHtml(product.unit || 'Unidad')}</small></span></div></td>
      <td>${escapeHtml(product.category)}</td><td class="sku-cell">${escapeHtml(product.sku || '—')}</td>
      <td>${formatMoney(product.price)}</td><td><strong>${product.stock}</strong></td>
      <td><span class="stock-status ${product.stock <= 8 ? 'status-low' : 'status-ok'}">${product.stock <= 8 ? 'Stock bajo' : 'Disponible'}</span></td>
      <td><button class="row-action" data-edit="${product.id}" type="button" aria-label="Editar">···</button></td>
    </tr>
  `).join('')

  document.querySelector('#inventory-count').textContent = `${products.length} productos`

  const stats = await request('/api/dashboard')
  document.querySelector('#stat-products').textContent = stats.products
  document.querySelector('#stat-stock').textContent = stats.stockUnits.toLocaleString('es-AR')
  document.querySelector('#stat-value').textContent = formatMoney(stats.inventoryValue)
  document.querySelector('#stat-low').textContent = stats.lowStock

  applyInventorySearch()
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  })[character])
}

function applyInventorySearch() {
  const query = document.querySelector('#inventory-search').value.trim().toLowerCase()

  document.querySelectorAll('#inventory-rows tr').forEach(row => {
    row.classList.toggle('hidden', !row.dataset.search.includes(query))
  })
}

function parseCsvLine(line, delimiter) {
  const values = []
  let value = ''
  let quoted = false

  for (let index = 0; index < line.length; index += 1) {
    const character = line[index]

    if (character === '"' && line[index + 1] === '"' && quoted) {
      value += '"'
      index += 1
    } else if (character === '"') {
      quoted = !quoted
    } else if (character === delimiter && !quoted) {
      values.push(value.trim())
      value = ''
    } else {
      value += character
    }
  }

  values.push(value.trim())
  return values
}

function parseRows(text) {
  const lines = text.split(/\r?\n/).map(line => line.trim()).filter(Boolean)
  if (!lines.length) return []

  const delimiter = lines[0].includes(';') ? ';' : lines[0].includes('\t') ? '\t' : ','
  const first = parseCsvLine(lines[0], delimiter).map(value => value.toLowerCase())
  const hasHeader = first.some(value => ['nombre', 'producto', 'name'].includes(value))
  const dataLines = hasHeader ? lines.slice(1) : lines

  return dataLines.map(line => {
    const [name, category, price, stock, sku, unit, image] = parseCsvLine(line, delimiter)

    return {
      name,
      category,
      price: Number(String(price || '').replace(/\./g, '').replace(',', '.')),
      stock: Number(stock),
      sku,
      unit,
      image
    }
  })
}

form.addEventListener('submit', async event => {
  event.preventDefault()

  const id = document.querySelector('#product-id').value
  const payload = {
    name: document.querySelector('#product-name').value,
    category: document.querySelector('#product-category').value,
    sku: document.querySelector('#product-sku').value,
    price: Number(document.querySelector('#product-price').value),
    stock: Number(document.querySelector('#product-stock').value),
    unit: document.querySelector('#product-unit').value,
    image: document.querySelector('#product-image').value,
    description: document.querySelector('#product-description').value,
    featured: document.querySelector('#product-featured').checked
  }

  try {
    await request(id ? `/api/products/${id}` : '/api/products', {
      method: id ? 'PATCH' : 'POST',
      body: JSON.stringify(payload)
    })

    closeModal(modal)
    await refreshInventory()
    showToast(id ? 'Producto actualizado' : 'Producto agregado al catálogo')
  } catch (error) {
    showToast(error.message, true)
  }
})

document.querySelector('#inventory-rows').addEventListener('click', async event => {
  const button = event.target.closest('[data-edit]')
  if (!button) return

  try {
    const result = await request('/api/products')
    const product = result.products.find(item => item.id === button.dataset.edit)
    if (product) openModal(product)
  } catch (error) {
    showToast(error.message, true)
  }
})

document.querySelector('#inventory-search').addEventListener('input', applyInventorySearch)
document.querySelector('#new-product-open').addEventListener('click', () => openModal())
document.querySelector('#manual-add').addEventListener('click', () => openModal())

document.querySelectorAll('[data-close-modal]').forEach(button => {
  button.addEventListener('click', () => {
    closeModal(modal)
    closeModal(pasteModal)
  })
})

;[modal, pasteModal].forEach(element => {
  element.addEventListener('click', event => {
    if (event.target === element) closeModal(element)
  })
})

document.querySelector('#csv-file').addEventListener('change', async event => {
  const file = event.target.files[0]
  if (!file) return

  try {
    const products = parseRows(await file.text())
    if (!products.length) throw new Error('El archivo no contiene filas para importar')

    const result = await request('/api/inventory/import', {
      method: 'POST',
      body: JSON.stringify({ products })
    })

    await refreshInventory()
    showToast(`Se importaron ${result.imported} productos correctamente`)
  } catch (error) {
    showToast(error.message, true)
  }

  event.target.value = ''
})

document.querySelector('#paste-open').addEventListener('click', () => pasteModal.classList.remove('hidden'))

document.querySelector('#paste-import').addEventListener('click', async () => {
  try {
    const products = parseRows(document.querySelector('#paste-data').value)
    if (!products.length) throw new Error('Pegá al menos una fila de productos')

    const result = await request('/api/inventory/import', {
      method: 'POST',
      body: JSON.stringify({ products })
    })

    closeModal(pasteModal)
    document.querySelector('#paste-data').value = ''
    await refreshInventory()
    showToast(`Se importaron ${result.imported} productos correctamente`)
  } catch (error) {
    showToast(error.message, true)
  }
})
