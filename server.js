const http = require('node:http')
const fs = require('node:fs')
const path = require('node:path')

const publicDir = path.join(__dirname, 'public')
const mimeTypes = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp'
}

const server = http.createServer((req, res) => {
  const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname)
  const requestedPath = pathname === '/' ? 'index.html' : pathname.replace(/^\\/+/, '')
  const filePath = path.resolve(publicDir, requestedPath)

  if (filePath !== publicDir && !filePath.startsWith(publicDir + path.sep)) {
    res.writeHead(403)
    return res.end('Acceso denegado')
  }

  fs.readFile(filePath, (error, content) => {
    if (error) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' })
      return res.end('Página no encontrada')
    }

    res.writeHead(200, {
      'Content-Type': mimeTypes[path.extname(filePath)] || 'application/octet-stream',
      'X-Content-Type-Options': 'nosniff'
    })
    res.end(content)
  })
})

const port = process.env.PORT || 3000
server.listen(port, () => {
  console.log(`Grupo Korven disponible en http://localhost:${port}`)
})
