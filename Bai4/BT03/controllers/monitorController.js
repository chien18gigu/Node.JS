// Tầng Controller: Điều hướng các route /, /news, /admin, /stats
const express = require('express');
const router = express.Router();
const monitorModel = require('../models/monitorModel');
const { getStatsSnapshot } = require('../middlewares/accessMonitor');

// GET / - Trang chủ hệ thống giám sát
router.get('/', (req, res) => {
  const stats = getStatsSnapshot();
  res.status(200).render('home', {
    pageTitle: 'Trang chủ giám sát truy cập',
    activeNav: 'home',
    stats,
    newsCount: monitorModel.getNews().length
  });
});

// GET /news - Trang bản tin
router.get('/news', (req, res) => {
  const news = monitorModel.getNews();
  res.status(200).render('news', {
    pageTitle: 'Bản tin hệ thống',
    activeNav: 'news',
    news
  });
});

// GET /admin - Trang quản trị có kiểm soát bằng mã truy cập giả lập
router.get('/admin', (req, res) => {
  const providedCode = String(
    req.query.code || req.query.key || req.headers['x-access-key'] || ''
  ).trim();

  if (!providedCode || providedCode !== monitorModel.accessKey) {
    return res.status(403).render('forbidden', {
      pageTitle: '403 - Từ chối truy cập quản trị',
      activeNav: 'admin',
      attemptedCode: providedCode || '(chưa nhập)',
      hintText: 'Truy cập hợp lệ cần mã truy cập giả lập qua tham số ?code=...'
    });
  }

  const stats = getStatsSnapshot();
  return res.status(200).render('admin', {
    pageTitle: 'Trang quản trị hệ thống (200 OK)',
    activeNav: 'admin',
    accessCode: providedCode,
    stats,
    newsCount: monitorModel.getNews().length
  });
});

// GET /stats - Trang thống kê truy cập
router.get('/stats', (req, res) => {
  const stats = getStatsSnapshot();
  res.status(200).render('stats', {
    pageTitle: 'Thống kê lưu lượng truy cập',
    activeNav: 'stats',
    stats
  });
});

module.exports = router;