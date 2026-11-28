const { MongoClient } = require('mongodb');

const uri = 'mongodb://127.0.0.1:27017';
const dbName = 'qlsinhvien';

async function lienKetCollection() {
    const client = new MongoClient(uri);

    try {
        await client.connect();
        console.log(`Đã kết nối MongoDB -> Database: "${dbName}"`);

        const db = client.db(dbName);
        const departmentsCol = db.collection('departments');
        const studentsJoinCol = db.collection('students_join');

        // Làm sạch dữ liệu cũ trước khi chèn mẫu để chạy lại nhiều lần không bị trùng
        await departmentsCol.deleteMany({});
        await studentsJoinCol.deleteMany({});

        // 1. Tạo collection departments gồm ít nhất 2 khoa (makhoa, tenkhoa)
        const danhSachKhoa = [
            { makhoa: 'CNTT', tenkhoa: 'Công nghệ Thông tin' },
            { makhoa: 'QTKD', tenkhoa: 'Quản trị Kinh doanh' }
        ];
        await departmentsCol.insertMany(danhSachKhoa);
        console.log(`Đã thêm ${danhSachKhoa.length} khoa vào collection "departments".`);

        // 2. Tạo collection students_join gồm ít nhất 4 sinh viên (masv, hoten, makhoa)
        const danhSachSinhVien = [
            { masv: 'SV101', hoten: 'Nguyễn Minh Khang', makhoa: 'CNTT' },
            { masv: 'SV102', hoten: 'Lê Thảo Vy', makhoa: 'QTKD' },
            { masv: 'SV103', hoten: 'Phạm Hoàng Nam', makhoa: 'CNTT' },
            { masv: 'SV104', hoten: 'Trần Gia Hân', makhoa: 'QTKD' }
        ];
        await studentsJoinCol.insertMany(danhSachSinhVien);
        console.log(`Đã thêm ${danhSachSinhVien.length} sinh viên vào collection "students_join".`);

        // 3. Dùng aggregate() kết hợp $lookup để liên kết qua makhoa
        const ketQua = await studentsJoinCol.aggregate([
            {
                $lookup: {
                    from: 'departments',
                    localField: 'makhoa',
                    foreignField: 'makhoa',
                    as: 'thongTinKhoa'
                }
            },
            {
                $unwind: {
                    path: '$thongTinKhoa',
                    preserveNullAndEmptyArrays: true
                }
            },
            {
                $project: {
                    _id: 0,
                    masv: 1,
                    hoten: 1,
                    makhoa: 1,
                    tenkhoa: { $ifNull: ['$thongTinKhoa.tenkhoa', 'Chưa xác định'] }
                }
            }
        ]).toArray();

        // 4. Hiển thị danh sách sinh viên kèm mã khoa và tên khoa
        console.log('\n=== DANH SÁCH SINH VIÊN KÈM KHOA ===');
        console.table(ketQua);
    } catch (err) {
        console.error('Lỗi thao tác MongoDB:', err.message);
    } finally {
        await client.close();
        console.log('Đã đóng kết nối MongoDB.');
    }
}

lienKetCollection();