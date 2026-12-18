const express = require('express');
const path = require('path');
const app = express();
const port = process.env.PORT || 3000;

const gradeController = require('./controllers/gradeController');

// Middleware đọc dữ liệu gửi lên từ biểu mẫu HTML (phương thức POST)
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Phục vụ tập tin tĩnh từ thư mục public
app.use(express.static(path.join(__dirname, 'public')));

// Cấu hình Template Engine Pug
app.set('view engine', 'pug');
app.set('views', path.join(__dirname, 'views'));

// Đăng ký Controller
app.use('/', gradeController);

// Middleware xử lý đường dẫn không tồn tại (HTTP 404)
app.use((req, res) => {
  res.status(404).render('not-found', {
    pageTitle: '404 - Không tìm thấy trang',
    requestedPath: req.originalUrl
  });
});

// Middleware xử lý lỗi tập trung (err, req, res, next)
app.use((err, req, res, next) => {
  console.error(`[ERROR MIDDLEWARE] ${err.stack || err.message}`);
  res.status(err.status || 500).render('error', {
    pageTitle: 'Lỗi xử lý ứng dụng',
    statusCode: err.status || 500,
    errorMessage: err.message || 'Đã xảy ra lỗi không mong muốn trên máy chủ.'
  });
});

app.listen(port, () => {
  console.log(`Server tính điểm học tập đang chạy tại http://localhost:${port}`);
});