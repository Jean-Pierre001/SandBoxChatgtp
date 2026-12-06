const productModel = require('../models/productModel')

function getProducts() {
  return productModel.getAll()
}

function getCategories() {
  return productModel.getCategories()
}

module.exports = { getProducts, getCategories }
