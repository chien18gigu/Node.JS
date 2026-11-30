const express = require('express');
const path = require('path');
const greetingController = require('./controllers/greetingController');

const app = express();
const port = 3000;

// Middleware ghi log request
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

// Phục vụ file tĩnh từ thư mục public
app.use(express.static(path.join(__dirname, 'public')));

// Cấu hình template engine Pug
app.set('view engine', 'pug');
app.set('views', path.join(__dirname, 'views'));

// Route chính
app.use('/', greetingController);

// Xử lý 404
app.use((req, res) => {
  res.status(404).send('Không tìm thấy trang');
});

// Middleware xử lý lỗi tập trung
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).send(err.message || 'Lỗi máy chủ');
});

app.listen(port, () => {
  console.log(`Server đang chạy tại http://localhost:${port}`);
});