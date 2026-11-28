const http = require('http');
const { URL } = require('url');

const PORT = 3001;

const server = http.createServer((req, res) => {
    // Thiết lập header trả về UTF-8 để hiển thị tiếng Việt chính xác
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');

    // Phân tích URL dựa trên host của request
    const parsedUrl = new URL(req.url, `http://${req.headers.host || 'localhost:' + PORT}`);
    const pathname = parsedUrl.pathname;
    const searchParams = parsedUrl.searchParams;

    // Route 1: /hello?name=...
    if (pathname === '/hello') {
        const name = searchParams.get('name');

        if (!name || name.trim() === '') {
            res.statusCode = 400;
            res.end('Lỗi: Thiếu hoặc rỗng tham số "name". Ví dụ: /hello?name=Lan');
            return;
        }

        res.statusCode = 200;
        res.end(`Xin chào ${name.trim()}`);
        return;
    }

    // Route 2: /sum?a=...&b=...
    if (pathname === '/sum') {
        const rawA = searchParams.get('a');
        const rawB = searchParams.get('b');

        if (rawA === null || rawB === null || rawA.trim() === '' || rawB.trim() === '') {
            res.statusCode = 400;
            res.end('Lỗi: Thiếu tham số "a" hoặc "b". Ví dụ: /sum?a=15&b=25');
            return;
        }

        const a = Number(rawA);
        const b = Number(rawB);

        if (Number.isNaN(a) || Number.isNaN(b) || !Number.isFinite(a) || !Number.isFinite(b)) {
            res.statusCode = 400;
            res.end('Lỗi: Giá trị của "a" hoặc "b" không phải là số hợp lệ.');
            return;
        }

        res.statusCode = 200;
        res.end(`Tổng = ${a + b}`);
        return;
    }

    // Các đường dẫn khác không tồn tại
    res.statusCode = 404;
    res.end('Không tìm thấy đường dẫn. Hỗ trợ: /hello?name=... và /sum?a=...&b=...');
});

server.listen(PORT, () => {
    console.log(`Web Server đang chạy tại http://localhost:${PORT}`);
});