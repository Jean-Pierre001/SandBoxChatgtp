const router = require('express').Router()
const home = require('../controllers/homeController')

// Inicio
router.get('/', home.index)

// Estado de la aplicación
router.get('/api/status', home.status)

module.exports = router
