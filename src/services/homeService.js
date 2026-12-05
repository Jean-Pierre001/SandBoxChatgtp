const homeModel = require('../models/homeModel')

function getHomeData() {
  return {
    pageTitle: 'SandBoxChatgtp',
    project: homeModel.getProjectInfo()
  }
}

function getStatus() {
  return {
    success: true,
    ...homeModel.getProjectInfo(),
    timestamp: new Date().toISOString()
  }
}

module.exports = { getHomeData, getStatus }
