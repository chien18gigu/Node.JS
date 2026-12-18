const express = require('express');
const path = require('path');
const app = express();
const port = process.env.PORT || 3001;

const {
  requestCounterMiddleware,
  requestLoggerMiddleware
} = require('./middlewares/accessMonitor');
const monitorController = require('./controllers/monitorController');

// Cấu hình Template Engine Pug và thư mục tĩnh
app.set('view engine', 'pug');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));

// Gắn Middleware đếm request và ghi nhật ký truy cập
app.use(requestCounterMiddleware);
app.use(requestLoggerMiddleware);

// Đăng ký các route chính
app.use('/', monitorController);

// Xử lý đường dẫn không tồn tại (HTTP 404)
app.use((req, res) => {
  res.status(404).render('not-found', {
    pageTitle: '404 - Không tìm thấy đường dẫn',
    activeNav: '',
    requestedPath: req.originalUrl
  });
});

// Middleware xử lý lỗi hệ thống (HTTP 500)
app.use((err, req, res, next) => {
  console.error(`[ERROR LOG] ${err.stack}`);
  res.status(500).send('500 - Lỗi máy chủ nội bộ');
});

app.listen(port, () => {
  console.log(`[SERVER START] Ứng dụng giám sát truy cập đang chạy tại cổng ${port}`);
});