// Tầng Controller: dùng express.Router() để điều hướng các route và truyền dữ liệu sang View
const express = require('express');
const router = express.Router();
const portfolioModel = require('../models/portfolioModel');

// Route / - Trang chủ
router.get('/', (req, res) => {
  const profile = portfolioModel.getProfile();
  res.render('index', { pageTitle: 'Trang chủ', activeRoute: '/', profile });
});

// Route /about - Giới thiệu
router.get('/about', (req, res) => {
  const profile = portfolioModel.getProfile();
  res.render('about', { pageTitle: 'Giới thiệu', activeRoute: '/about', profile });
});

// Route /skills - Kỹ năng
router.get('/skills', (req, res) => {
  const profile = portfolioModel.getProfile();
  const skills = portfolioModel.getSkills();
  res.render('skills', { pageTitle: 'Kỹ năng', activeRoute: '/skills', profile, skills });
});

// Route /hobbies - Sở thích
router.get('/hobbies', (req, res) => {
  const profile = portfolioModel.getProfile();
  const hobbies = portfolioModel.getHobbies();
  res.render('hobbies', { pageTitle: 'Sở thích', activeRoute: '/hobbies', profile, hobbies });
});

// Route /contact - Liên hệ
router.get('/contact', (req, res) => {
  const profile = portfolioModel.getProfile();
  res.render('contact', { pageTitle: 'Liên hệ', activeRoute: '/contact', profile });
});

module.exports = router;