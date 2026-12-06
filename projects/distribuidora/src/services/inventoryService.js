const productModel = require('../models/productModel')

function createProduct(data) {
  validateProduct(data)
  return productModel.create(normalizeProduct(data))
}

function updateProduct(id, data) {
  const current = productModel.findById(id)

  if (!current) {
    throw createError('No encontramos ese producto', 404)
  }

  const merged = { ...current, ...data }
  validateProduct(merged)

  return productModel.update(id, normalizeProduct(merged))
}

function deleteProduct(id) {
  if (!productModel.findById(id)) {
    throw createError('No encontramos ese producto', 404)
  }

  productModel.remove(id)
}

function importProducts(products) {
  if (!Array.isArray(products) || !products.length) {
    throw createError('No se recibieron productos para importar', 400)
  }

  if (products.length > 500) {
    throw createError('El máximo por importación es de 500 productos', 400)
  }

  const validProducts = products.map((product, index) => {
    try {
      validateProduct(product)
      return normalizeProduct(product)
    } catch (error) {
      throw createError(`Fila ${index + 1}: ${error.message}`, 400)
    }
  })

  return productModel.importMany(validProducts)
}

function validateProduct(data) {
  if (!data.name || !String(data.name).trim()) {
    throw createError('El nombre del producto es obligatorio', 400)
  }

  if (!data.category || !String(data.category).trim()) {
    throw createError('La categoría es obligatoria', 400)
  }

  if (!Number.isFinite(Number(data.price)) || Number(data.price) < 0) {
    throw createError('Ingresá un precio válido', 400)
  }

  if (!Number.isInteger(Number(data.stock)) || Number(data.stock) < 0) {
    throw createError('El stock debe ser un número entero igual o mayor a cero', 400)
  }
}

function normalizeProduct(data) {
  return {
    name: String(data.name).trim(),
    category: String(data.category).trim(),
    sku: String(data.sku || '').trim(),
    unit: String(data.unit || 'unidad').trim(),
    price: Number(data.price),
    stock: Number(data.stock),
    image: String(data.image || '').trim(),
    description: String(data.description || '').trim(),
    featured: data.featured === true || data.featured === 'true'
  }
}

function createError(message, status) {
  const error = new Error(message)
  error.status = status
  return error
}

function getProducts() {
  return productModel.getAll()
}

function getStats() {
  const products = getProducts()
  const stockUnits = products.reduce((total, product) => total + product.stock, 0)
  const inventoryValue = products.reduce((total, product) => total + product.stock * product.price, 0)

  return {
    products: products.length,
    stockUnits,
    inventoryValue,
    lowStock: products.filter(product => product.stock <= 8).length
  }
}

module.exports = {
  createProduct,
  updateProduct,
  deleteProduct,
  importProducts,
  getProducts,
  getStats
}
