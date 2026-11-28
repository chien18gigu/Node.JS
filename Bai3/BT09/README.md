# Bài 9: Xóa dữ liệu có điều kiện trong MongoDB

## 1. Mô tả bài tập
- Kết nối database `qlsinhvien` và sử dụng collection riêng `students_test`.
- Thêm 5 sinh viên mẫu gồm `masv`, `hoten`, `tuoi`, `diem`.
- Sử dụng `deleteOne()` xóa sinh viên theo mã sinh viên và `deleteMany()` xóa sinh viên có điểm dưới 5.
- In ra số bản ghi đã xóa và danh sách còn lại bằng `find()`.

## 2. Các lệnh thực hiện
```bash
npm install mongodb
node bai09.js