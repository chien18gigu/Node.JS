# Bài 01: Xây dựng website giới thiệu cá nhân — A Chiến

Dự án website giới thiệu cá nhân xây dựng bằng **Node.js**, **Express.js**, **Pug** template engine và kiến trúc **MVC (Model - View - Controller)** theo nội dung **Bài 4: Xây dựng web với nền tảng Express (Express Framework)**.

## 1. Cấu trúc thư mục dự án (MVC)

```text
chieu-portfolio/
├── controllers/
│   └── portfolioController.js   # Điều hướng các route bằng express.Router()
├── models/
│   └── portfolioModel.js        # Lưu trữ và cung cấp dữ liệu cá nhân
├── public/
│   └── styles.css               # Tệp CSS tĩnh (phục vụ qua express.static)
├── views/
│   ├── index.pug                # Trang chủ (/)
│   ├── about.pug                # Giới thiệu (/about)
│   ├── skills.pug               # Kỹ năng (/skills)
│   ├── hobbies.pug              # Sở thích (/hobbies)
│   ├── contact.pug              # Liên hệ (/contact)
│   └── 404.pug                  # Trang báo lỗi HTTP 404
├── app.js                       # Cấu hình Express, middleware, template engine, xử lý lỗi
├── package.json
└── README.md
