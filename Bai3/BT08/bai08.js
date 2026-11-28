const fs = require('fs');
const path = require('path');

const fsp = fs.promises;

async function quanLyTapTin() {
    const thuMucData = path.join(__dirname, 'data');
    const fileGhiChu = path.join(thuMucData, 'ghichu.txt');
    const fileGhiChuMoi = path.join(thuMucData, 'ghichu_moi.txt');
    const fileTam = path.join(thuMucData, 'tam.txt');

    try {
        // 1. Tạo thư mục data
        await fsp.mkdir(thuMucData, { recursive: true });
        console.log('[OK] Đã tạo thư mục "data".');

        // 2. Tạo và ghi ít nhất 3 dòng vào ghichu.txt
        const noiDung = [
            'Dòng 1: Thực hành quản lý tập tin với module fs trong Node.js.',
            'Dòng 2: Ghi dữ liệu văn bản tiếng Việt có dấu vào tập tin.',
            'Dòng 3: Kiểm tra đổi tên, đọc nội dung và xóa tập tin tạm.'
        ].join('\n');

        await fsp.writeFile(fileGhiChu, noiDung, 'utf8');
        console.log('[OK] Đã tạo và ghi 3 dòng nội dung vào "data/ghichu.txt".');

        // 3. Đổi tên tập tin thành ghichu_moi.txt bằng fs.rename()
        await new Promise((resolve, reject) => {
            fs.rename(fileGhiChu, fileGhiChuMoi, (err) => {
                if (err) reject(err);
                else resolve();
            });
        });
        console.log('[OK] Đã đổi tên "ghichu.txt" thành "ghichu_moi.txt".');

        // 4. Đọc và hiển thị nội dung sau khi đổi tên
        const noiDungDocDuoc = await fsp.readFile(fileGhiChuMoi, 'utf8');
        console.log('[OK] Nội dung của "data/ghichu_moi.txt":');
        console.log('----------------------------------------');
        console.log(noiDungDocDuoc);
        console.log('----------------------------------------');

        // 5. Tạo tập tin tam.txt rồi xóa bằng fs.unlink()
        await fsp.writeFile(fileTam, 'Dữ liệu tạm thời cần xóa.', 'utf8');
        console.log('[OK] Đã tạo tập tin tạm "data/tam.txt".');

        await new Promise((resolve, reject) => {
            fs.unlink(fileTam, (err) => {
                if (err) reject(err);
                else resolve();
            });
        });
        console.log('[OK] Đã xóa tập tin tạm "data/tam.txt".');
    } catch (err) {
        console.error('[LỖI] Thao tác File System thất bại:', err.message);
    }
}

quanLyTapTin();