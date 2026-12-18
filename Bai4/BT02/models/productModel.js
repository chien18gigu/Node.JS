// Tầng Model: Lưu trữ mảng sản phẩm (>= 10 sản phẩm) và các phương thức tra cứu/lọc
const products = [
  {
    id: 'SP01',
    name: 'Bàn phím cơ Keychron K2 Pro',
    price: 2150000,
    category: 'Phụ kiện máy tính',
    brand: 'Keychron',
    stock: 18,
    description: 'Bàn phím cơ không dây layout 75%, hỗ trợ QMK/VIA, switch gõ êm và phản hồi nhanh.'
  },
  {
    id: 'SP02',
    name: 'Chuột không dây Logitech MX Master 3S',
    price: 2490000,
    category: 'Phụ kiện máy tính',
    brand: 'Logitech',
    stock: 25,
    description: 'Cảm biến 8000 DPI hoạt động tốt trên kính, con lăn từ tính MagSpeed siêu mượt.'
  },
  {
    id: 'SP03',
    name: 'Màn hình LG UltraGear 27 inch IPS 144Hz',
    price: 5890000,
    category: 'Màn hình',
    brand: 'LG',
    stock: 9,
    description: 'Độ phân giải Full HD, tấm nền IPS màu sắc trung thực, tần số quét 144Hz mượt mà.'
  },
  {
    id: 'SP04',
    name: 'Tai nghe Sony WH-1000XM5',
    price: 6990000,
    category: 'Âm thanh',
    brand: 'Sony',
    stock: 12,
    description: 'Chống ồn chủ động hàng đầu, thời lượng pin lên đến 30 giờ, đàm thoại rõ nét.'
  },
  {
    id: 'SP05',
    name: 'Ổ cứng di động SSD Samsung T7 1TB',
    price: 2650000,
    category: 'Lưu trữ',
    brand: 'Samsung',
    stock: 20,
    description: 'Tốc độ đọc lên tới 1050 MB/s, vỏ kim loại nhỏ gọn, truyền dữ liệu nhanh chóng.'
  },
  {
    id: 'SP06',
    name: 'Webcam Logitech C920s Pro HD',
    price: 1790000,
    category: 'Phụ kiện máy tính',
    brand: 'Logitech',
    stock: 15,
    description: 'Quay video Full HD 1080p 30fps, tự động lấy nét và nắp che bảo mật riêng tư.'
  },
  {
    id: 'SP07',
    name: 'Loa để bàn Edifier R1280DB',
    price: 3150000,
    category: 'Âm thanh',
    brand: 'Edifier',
    stock: 11,
    description: 'Hệ thống loa bookshelf 2.0 công suất 42W, có Bluetooth, Optical và điều khiển từ xa.'
  },
  {
    id: 'SP08',
    name: 'Giá đỡ Laptop nhôm gấp gọn',
    price: 320000,
    category: 'Phụ kiện bàn làm việc',
    brand: 'HyperWork',
    stock: 40,
    description: 'Hợp kim nhôm tản nhiệt tốt, điều chỉnh nhiều góc độ công thái học, gấp gọn mang theo.'
  },
  {
    id: 'SP09',
    name: 'Cáp sạc nhanh USB-C 100W Anker',
    price: 290000,
    category: 'Phụ kiện sạc & cáp',
    brand: 'Anker',
    stock: 55,
    description: 'Hỗ trợ sạc nhanh Power Delivery 100W cho laptop và điện thoại, dây bện bền bỉ.'
  },
  {
    id: 'SP10',
    name: 'Sạc dự phòng Baseus 20000mAh 65W',
    price: 980000,
    category: 'Phụ kiện sạc & cáp',
    brand: 'Baseus',
    stock: 22,
    description: 'Dung lượng lớn 20000mAh, sạc nhanh 65W, màn hình LED hiển thị phần trăm pin trực quan.'
  },
  {
    id: 'SP11',
    name: 'Màn hình Dell UltraSharp U2424H 24 inch',
    price: 4750000,
    category: 'Màn hình',
    brand: 'Dell',
    stock: 14,
    description: 'Viền siêu mỏng, độ phủ màu cao, chân đế xoay dọc/ngang linh hoạt cho lập trình và văn phòng.'
  },
  {
    id: 'SP12',
    name: 'Thẻ nhớ microSD SanDisk Extreme 128GB',
    price: 450000,
    category: 'Lưu trữ',
    brand: 'SanDisk',
    stock: 35,
    description: 'Chuẩn UHS-I V30, tốc độ đọc tới 190 MB/s, phù hợp camera hành trình, máy ảnh và điện thoại.'
  }
];

function formatVND(amount) {
  return Number(amount).toLocaleString('vi-VN') + ' ₫';
}

const productModel = {
  getAll: () => products,

  getCategories: () => [...new Set(products.map((item) => item.category))],

  getById: (id) => {
    if (!id) return null;
    const normalizedId = String(id).trim().toLowerCase();
    return products.find((item) => item.id.toLowerCase() === normalizedId) || null;
  },

  searchByName: (nameQuery) => {
    const keyword = String(nameQuery || '').trim().toLowerCase();
    if (!keyword) return [];
    return products.filter(
      (item) =>
        item.name.toLowerCase().includes(keyword) ||
        item.id.toLowerCase().includes(keyword) ||
        item.category.toLowerCase().includes(keyword)
    );
  },

  filterByMaxPrice: (maxPrice) => {
    const parsedMax = Number(maxPrice);
    if (Number.isNaN(parsedMax) || parsedMax < 0) {
      return { valid: false, items: [] };
    }
    const items = products.filter((item) => item.price <= parsedMax);
    return { valid: true, items };
  },

  // Hàm hỗ trợ mở rộng: lọc kết hợp tên, danh mục, giá tối đa và sắp xếp
  queryProducts: ({ name = '', category = '', maxPrice = '', sort = '' } = {}) => {
    let result = [...products];
    const keyword = String(name).trim().toLowerCase();
    const cat = String(category).trim();
    const hasMaxPrice = maxPrice !== '' && maxPrice !== undefined && maxPrice !== null;
    const parsedMax = hasMaxPrice ? Number(maxPrice) : null;

    if (hasMaxPrice && (Number.isNaN(parsedMax) || parsedMax < 0)) {
      return { valid: false, items: [] };
    }

    if (keyword) {
      result = result.filter(
        (item) =>
          item.name.toLowerCase().includes(keyword) ||
          item.id.toLowerCase().includes(keyword)
      );
    }

    if (cat && cat !== 'all') {
      result = result.filter((item) => item.category.toLowerCase() === cat.toLowerCase());
    }

    if (hasMaxPrice) {
      result = result.filter((item) => item.price <= parsedMax);
    }

    if (sort === 'price_asc') {
      result.sort((a, b) => a.price - b.price);
    } else if (sort === 'price_desc') {
      result.sort((a, b) => b.price - a.price);
    } else if (sort === 'name_asc') {
      result.sort((a, b) => a.name.localeCompare(b.name, 'vi'));
    }

    return { valid: true, items: result };
  },

  formatVND
};

module.exports = productModel;