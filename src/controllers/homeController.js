const homeService = require('../services/homeService')

exports.index = (req, res) => {
  const data = homeService.getHomeData()
  res.render('home', data)
}

exports.status = (req, res) => {
  res.json(homeService.getStatus())
}
