const storeService = require('../services/storeService')

exports.home = (req, res) => {
  res.redirect('/catalogo')
}

exports.catalog = (req, res) => {
  res.render('pages/catalog', {
    pageTitle: 'Almacén · Distribuidora',
    categories: storeService.getCategories(),
    products: storeService.getProducts()
  })
}

exports.products = (req, res) => {
  res.json({
    success: true,
    products: storeService.getProducts()
  })
}
