// Tầng Model: Lưu trữ dữ liệu bản tin, mã truy cập giả lập và hàm hỗ trợ
const ACCESS_KEY = process.env.ADMIN_ACCESS_KEY || 'chien2026';

const newsList = [
  {
    id: 'NEWS-01',
    title: 'Kích hoạt hệ thống giám sát truy cập thời gian thực',
    category: 'Hệ thống',
    publishedAt: '18/12/2026',
    summary: 'Mỗi yêu cầu HTTP gửi tới máy chủ đều được ghi nhận thời gian, phương thức và đường dẫn để phục vụ theo dõi Server Logs.'
  },
  {
    id: 'NEWS-02',
    title: 'Cấu hình kiểm soát truy cập khu vực /admin bằng mã xác thực',
    category: 'Bảo mật',
    publishedAt: '18/12/2026',
    summary: 'Yêu cầu truy cập /admin thiếu hoặc sai mã truy cập sẽ bị chặn với mã trạng thái HTTP 403 Forbidden.'
  },
  {
    id: 'NEWS-03',
    title: 'Theo dõi tổng số lượt yêu cầu và trạng thái phản hồi tại /stats',
    category: 'Thống kê',
    publishedAt: '18/12/2026',
    summary: 'Cập nhật liên tục tổng số request, số lượng theo phương thức HTTP, đường dẫn và mã trạng thái 200 / 403 / 404.'
  },
  {
    id: 'NEWS-04',
    title: 'Triển khai ứng dụng Express lên Free Host và quan sát Log',
    category: 'Vận hành',
    publishedAt: '18/12/2026',
    summary: 'Kiểm tra luồng chạy thực tế trên môi trường cloud miễn phí và đối chiếu nhật ký truy cập trên bảng Server Logs.'
  }
];

function formatDateTime(date = new Date()) {
  return date.toLocaleString('vi-VN', {
    timeZone: 'Asia/Ho_Chi_Minh',
    hour12: false
  });
}

const monitorModel = {
  accessKey: ACCESS_KEY,
  getNews: () => newsList,
  formatDateTime
};

module.exports = monitorModel;