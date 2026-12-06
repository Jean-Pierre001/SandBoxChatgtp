const path = require('path')
const express = require('express')
const session = require('express-session')
const routes = require('./routes')

const app = express()
const publicDir = path.join(__dirname, '..', 'public')

app.set('view engine', 'ejs')
app.set('views', path.join(publicDir, 'views'))

app.use(express.urlencoded({ extended: false }))
app.use(express.json({ limit: '2mb' }))

app.use(session({
  secret: process.env.SESSION_SECRET || 'solo-desarrollo-cambiar-este-secreto',
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production'
  }
}))

app.use('/css', express.static(path.join(publicDir, 'css')))
app.use('/js', express.static(path.join(publicDir, 'js')))
app.use('/images', express.static(path.join(publicDir, 'images')))

// Todas las rutas HTTP se declaran en src/routes/index.js
app.use(routes)

app.use((req, res) => {
  res.status(404).render('pages/not-found', { pageTitle: 'Página no encontrada' })
})

app.use((err, req, res, next) => {
  console.error(err)

  if (req.path.startsWith('/api/')) {
    return res.status(err.status || 500).json({
      success: false,
      message: err.status ? err.message : 'Ocurrió un error interno'
    })
  }

  res.status(err.status || 500).send('Ocurrió un error interno')
})

const port = process.env.PORT || 3000

app.listen(port, () => {
  console.log(`Distribuidora demo disponible en http://localhost:${port}`)
})
