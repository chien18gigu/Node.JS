// Tầng Model: lưu trữ và cung cấp dữ liệu cá nhân cho Controller
const portfolioModel = {
  getProfile: () => ({
    name: 'A Chiến',
    role: 'Sinh viên Công nghệ Thông tin',
    school: 'Lớp CNTT18B',
    bio: 'Mình là A Chiến, sinh viên đang tìm hiểu và thực hành phát triển ứng dụng web backend với Node.js, Express và mô hình MVC.',
    email: 'achien.cntt18b@example.com',
    github: 'github.com/achien-cntt18b'
  }),

  getSkills: () => [
    { name: 'Node.js & Express.js', level: 'Cơ bản - Khá' },
    { name: 'HTML5, CSS3 & Pug', level: 'Khá' },
    { name: 'JavaScript', level: 'Cơ bản - Khá' },
    { name: 'Mô hình MVC & Git', level: 'Cơ bản' }
  ],

  getHobbies: () => [
    { title: 'Lập trình web & khám phá công nghệ mới', detail: 'Tự làm các bài thực hành nhỏ để hiểu rõ cách hoạt động của server và route.' },
    { title: 'Nghe nhạc khi code', detail: 'Giúp giữ nhịp làm việc tập trung và thoải mái.' },
    { title: 'Chơi thể thao & giải trí', detail: 'Cân bằng thời gian học tập trên máy tính.' }
  ]
};

module.exports = portfolioModel;