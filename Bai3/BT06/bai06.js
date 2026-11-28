// Nạp module xulyDiem.js
const xulyDiem = require('./xulyDiem');

// Tạo dữ liệu 4 sinh viên
const danhSachSinhVien = [
    { hoTen: "Nguyễn Minh Khang", mon1: 8.5, mon2: 9.0, mon3: 8.0 },
    { hoTen: "Lê Thảo Vy", mon1: 7.0, mon2: 6.5, mon3: 7.5 },
    { hoTen: "Phạm Hoàng Nam", mon1: 5.5, mon2: 5.0, mon3: 5.5 },
    { hoTen: "Trần Gia Hân", mon1: 4.5, mon2: 4.0, mon3: 4.5 }
];

// Duyệt danh sách, tính toán và hiển thị kết quả ra Terminal
console.log("=== KẾT QUẢ HỌC TẬP SINH VIÊN ===");
danhSachSinhVien.forEach((sv, index) => {
    const dtb = xulyDiem.tinhDiemTrungBinh(sv.mon1, sv.mon2, sv.mon3);
    const xepLoai = xulyDiem.xepLoaiHocTap(dtb);

    console.log(`${index + 1}. Họ tên: ${sv.hoTen} | Điểm TB: ${dtb} | Xếp loại: ${xepLoai}`);
});