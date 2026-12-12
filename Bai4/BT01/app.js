const express = require('express');
const path = require('path');
const app = express();
const port = process.env.PORT || 3000;

// Phục vụ tệp tĩnh (CSS) từ thư mục public
app.use(express.static(path.join(__dirname, 'public')));

// Cấu hình Template Engine Pug
app.set('view engine', 'pug');
app.set('views', path.join(__dirname, 'views'));

// Đăng ký Controller cho các route chính (/, /about, /skills, /hobbies, /contact)
const portfolioController = require('./controllers/portfolioController');
app.use('/', portfolioController);

// Xử lý đường dẫn không tồn tại (HTTP 404)
app.use((req, res) => {
  res.status(404).render('404', { url: req.originalUrl });
});

// Middleware xử lý lỗi chung (Error handling theo Bài 4)
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send('Something broke!');
});

// Khởi động server
app.listen(port, () => {
  console.log(`Server đang chạy tại http://localhost:${port}`);
});