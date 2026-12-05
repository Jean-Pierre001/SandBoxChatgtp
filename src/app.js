const path = require('path')
const express = require('express')
const session = require('express-session')
const routes = require('./routes')

const app = express()
const publicDir = path.join(__dirname, '..', 'public')

app.set('view engine', 'ejs')
app.set('views', path.join(publicDir, 'views'))

app.use(express.urlencoded({ extended: false }))
app.use(express.json())

app.use(session({
  secret: process.env.SESSION_SECRET || 'clave-desarrollo-cambiar',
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

// Todas las rutas de la aplicación se montan desde un único router
app.use(routes)

// Respuesta para rutas inexistentes
app.use((req, res) => {
  res.status(404).send('Página no encontrada')
})

// Manejo centralizado de errores
app.use((err, req, res, next) => {
  console.error(err)
  res.status(500).send('Error interno del servidor')
})

const port = process.env.PORT || 3000

app.listen(port, () => {
  console.log(`Servidor iniciado en http://localhost:${port}`)
})
