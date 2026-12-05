const inventoryService = require('../services/inventoryService')

exports.dashboard = (req, res) => {
  res.render('pages/admin', {
    pageTitle: 'Panel de gestión · Almacén',
    products: inventoryService.getProducts(),
    stats: inventoryService.getStats()
  })
}

exports.stats = (req, res) => {
  res.json({ success: true, ...inventoryService.getStats() })
}

exports.createProduct = (req, res, next) => {
  try {
    const product = inventoryService.createProduct(req.body)
    res.status(201).json({ success: true, product })
  } catch (error) {
    next(error)
  }
}

exports.updateProduct = (req, res, next) => {
  try {
    const product = inventoryService.updateProduct(req.params.id, req.body)
    res.json({ success: true, product })
  } catch (error) {
    next(error)
  }
}

exports.deleteProduct = (req, res, next) => {
  try {
    inventoryService.deleteProduct(req.params.id)
    res.json({ success: true })
  } catch (error) {
    next(error)
  }
}

exports.importProducts = (req, res, next) => {
  try {
    const result = inventoryService.importProducts(req.body.products)
    res.json({ success: true, ...result })
  } catch (error) {
    next(error)
  }
}
