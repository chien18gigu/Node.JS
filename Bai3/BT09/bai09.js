const { MongoClient } = require('mongodb');

const uri = 'mongodb://127.0.0.1:27017';
const dbName = 'qlsinhvien';
const collectionName = 'students_test';

async function xoaDuLieuCoDieuKien() {
    const client = new MongoClient(uri);

    try {
        await client.connect();
        console.log(`Đã kết nối MongoDB -> Database: "${dbName}", Collection: "${collectionName}"`);

        const db = client.db(dbName);
        const studentsTest = db.collection(collectionName);

        // Làm sạch collection test trước khi thêm dữ liệu mẫu để chạy lại nhiều lần không bị trùng
        await studentsTest.deleteMany({});

        // 1. Thêm 5 sinh viên mẫu (masv, hoten, tuoi, diem)
        const danhSachMau = [
            { masv: 'SV01', hoten: 'Nguyễn Minh Khang', tuoi: 20, diem: 8.5 },
            { masv: 'SV02', hoten: 'Lê Thảo Vy', tuoi: 19, diem: 4.2 },
            { masv: 'SV03', hoten: 'Phạm Hoàng Nam', tuoi: 21, diem: 7.0 },
            { masv: 'SV04', hoten: 'Trần Gia Hân', tuoi: 20, diem: 3.5 },
            { masv: 'SV05', hoten: 'Đỗ Quốc Bảo', tuoi: 22, diem: 6.8 }
        ];

        const insertResult = await studentsTest.insertMany(danhSachMau);
        console.log(`\nĐã thêm ${insertResult.insertedCount} sinh viên mẫu vào "${collectionName}".`);

        // 2. Dùng deleteOne() xóa 1 sinh viên theo mã sinh viên (ví dụ: SV03)
        const xoaMot = await studentsTest.deleteOne({ masv: 'SV03' });
        console.log(`\n[deleteOne({ masv: 'SV03' })] Số bản ghi đã xóa: ${xoaMot.deletedCount}`);

        // 3. Dùng deleteMany() xóa các sinh viên có điểm dưới 5 (diem < 5)
        const xoaNhieu = await studentsTest.deleteMany({ diem: { $lt: 5 } });
        console.log(`[deleteMany({ diem: { $lt: 5 } })] Số bản ghi đã xóa: ${xoaNhieu.deletedCount}`);

        // 4. Hiển thị danh sách sinh viên còn lại bằng find()
        const conLai = await studentsTest.find({}).toArray();
        console.log(`\nDanh sách sinh viên còn lại trong "${collectionName}" (${conLai.length} bản ghi):`);
        console.table(conLai.map(({ masv, hoten, tuoi, diem }) => ({ masv, hoten, tuoi, diem })));
    } catch (err) {
        console.error('Lỗi thao tác MongoDB:', err.message);
    } finally {
        await client.close();
        console.log('\nĐã đóng kết nối MongoDB.');
    }
}

xoaDuLieuCoDieuKien();