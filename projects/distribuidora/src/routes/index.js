const router = require('express').Router()
const storeController = require('../controllers/storeController')
const inventoryController = require('../controllers/inventoryController')

// Tienda para clientes
router.get('/', storeController.home)
router.get('/catalogo', storeController.catalog)
router.get('/admin', inventoryController.dashboard)

// API del catálogo e inventario
router.get('/api/products', storeController.products)
router.get('/api/dashboard', inventoryController.stats)
router.post('/api/products', inventoryController.createProduct)
router.patch('/api/products/:id', inventoryController.updateProduct)
router.delete('/api/products/:id', inventoryController.deleteProduct)
router.post('/api/inventory/import', inventoryController.importProducts)

module.exports = router
