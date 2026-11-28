# Bài 10: Liên kết hai Collection trong MongoDB

## 1. Mô tả bài tập
- Tạo collection `departments` gồm ít nhất 2 khoa (`makhoa`, `tenkhoa`) và collection `students_join` gồm ít nhất 4 sinh viên (`masv`, `hoten`, `makhoa`).
- Sử dụng `aggregate()` kết hợp `$lookup` để liên kết sinh viên với khoa theo `makhoa`.
- Hiển thị danh sách sinh viên kèm đầy đủ mã khoa và tên khoa.

## 2. Các lệnh thực hiện
```bash
npm install mongodb
node bai10.js