let products = [
  {
    id: 'PR-1001',
    name: 'Aceite de girasol',
    category: 'Almacén',
    sku: 'ALM-001',
    unit: 'botella 900 ml',
    price: 2450,
    stock: 42,
    image: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=640&auto=format&fit=crop&q=85',
    description: 'Aceite vegetal para uso diario.',
    featured: true
  },
  {
    id: 'PR-1002',
    name: 'Yerba mate tradicional',
    category: 'Almacén',
    sku: 'ALM-002',
    unit: 'paquete 1 kg',
    price: 3900,
    stock: 8,
    image: 'https://images.unsplash.com/photo-1597318181409-cf64d0b5d8a2?w=640&auto=format&fit=crop&q=85',
    description: 'Yerba mate de molienda tradicional.',
    featured: true
  },
  {
    id: 'PR-1003',
    name: 'Detergente concentrado',
    category: 'Limpieza',
    sku: 'LIM-001',
    unit: 'botella 750 ml',
    price: 1850,
    stock: 26,
    image: 'https://images.unsplash.com/photo-1585421514738-01798e348b17?w=640&auto=format&fit=crop&q=85',
    description: 'Detergente para vajilla.',
    featured: true
  },
  {
    id: 'PR-1004',
    name: 'Jabón líquido',
    category: 'Higiene',
    sku: 'HIG-001',
    unit: 'repuesto 800 ml',
    price: 2200,
    stock: 5,
    image: 'https://images.unsplash.com/photo-1600857544200-b2f666a9a2ec?w=640&auto=format&fit=crop&q=85',
    description: 'Jabón líquido para manos.',
    featured: false
  },
  {
    id: 'PR-1005',
    name: 'Galletitas clásicas',
    category: 'Almacén',
    sku: 'ALM-003',
    unit: 'pack x 3',
    price: 1750,
    stock: 64,
    image: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=640&auto=format&fit=crop&q=85',
    description: 'Galletitas dulces para compartir.',
    featured: false
  },
  {
    id: 'PR-1006',
    name: 'Lavandina concentrada',
    category: 'Limpieza',
    sku: 'LIM-002',
    unit: 'botella 1 L',
    price: 1350,
    stock: 31,
    image: 'https://images.unsplash.com/photo-1563453392212-326f5e854473?w=640&auto=format&fit=crop&q=85',
    description: 'Producto de limpieza para el hogar.',
    featured: false
  },
  {
    id: 'PR-1007',
    name: 'Shampoo neutro',
    category: 'Higiene',
    sku: 'HIG-002',
    unit: 'botella 400 ml',
    price: 2800,
    stock: 19,
    image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=640&auto=format&fit=crop&q=85',
    description: 'Shampoo de uso frecuente.',
    featured: false
  },
  {
    id: 'PR-1008',
    name: 'Gaseosa cola',
    category: 'Bebidas',
    sku: 'BEB-001',
    unit: 'botella 2.25 L',
    price: 3100,
    stock: 3,
    image: 'https://images.unsplash.com/photo-1629203851122-3726ecdf080e?w=640&auto=format&fit=crop&q=85',
    description: 'Bebida cola familiar.',
    featured: true
  }
]

function getAll() {
  return products.map(product => ({ ...product }))
}

function getCategories() {
  return [...new Set(products.map(product => product.category))].sort()
}

function findById(id) {
  const product = products.find(item => item.id === id)
  return product ? { ...product } : null
}

function create(data) {
  const product = {
    id: `PR-${Date.now().toString().slice(-8)}`,
    ...data
  }

  products.unshift(product)
  return { ...product }
}

function update(id, data) {
  const index = products.findIndex(item => item.id === id)

  if (index === -1) return null

  products[index] = { ...products[index], ...data }
  return { ...products[index] }
}

function remove(id) {
  products = products.filter(item => item.id !== id)
}

function importMany(items) {
  const imported = items.map((item, index) => ({
    id: `PR-${Date.now().toString().slice(-6)}-${index + 1}`,
    ...item
  }))

  products = [...imported, ...products]
  return { imported: imported.length }
}

module.exports = { getAll, getCategories, findById, create, update, remove, importMany }
