const express = require('express');
const path = require('path');
const app = express();
const port = process.env.PORT || 3000;

// Middleware ghi log yêu cầu đơn giản theo Bài 4
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl}`);
  next();
});

// Phục vụ tập tin tĩnh từ thư mục public
app.use(express.static(path.join(__dirname, 'public')));

// Cấu hình Template Engine Pug
app.set('view engine', 'pug');
app.set('views', path.join(__dirname, 'views'));

// Đăng ký Controller tra cứu sản phẩm
const productController = require('./controllers/productController');
app.use('/', productController);

// Xử lý đường dẫn không tồn tại (HTTP 404)
app.use((req, res) => {
  res.status(404).render('not-found', {
    pageTitle: '404 - Không tìm thấy trang',
    activeNav: '',
    heading: '404 — Trang không tồn tại',
    message: `Đường dẫn "${req.originalUrl}" không tồn tại trên hệ thống.`,
    suggestionHref: '/products',
    suggestionText: 'Về trang danh sách sản phẩm'
  });
});

// Middleware xử lý lỗi tập trung (err, req, res, next) theo Bài 4
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).render('error', {
    pageTitle: '500 - Lỗi máy chủ',
    message: 'Đã xảy ra lỗi không mong muốn trong quá trình xử lý yêu cầu.'
  });
});

app.listen(port, () => {
  console.log(`Server đang chạy tại http://localhost:${port}`);
});