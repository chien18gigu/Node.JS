# Bài 7: Xử lý tham số URL trên Web Server

## 1. Mô tả bài tập
- Tạo Web Server bằng module `http` và đối tượng `URL` lắng nghe tại cổng `3001`.
- Xử lý đường dẫn `/hello?name=...` và `/sum?a=...&b=...`, kiểm tra và báo lỗi khi thiếu tham số hoặc giá trị không hợp lệ.

## 2. Các lệnh thực hiện
```bash
node bai07.js