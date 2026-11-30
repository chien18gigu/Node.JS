const express = require('express');
const router = express.Router();
const greetingModel = require('../models/greetingModel');

router.get('/', (req, res) => {
  const data = greetingModel.getGreeting();
  res.render('index', data);
});

module.exports = router;