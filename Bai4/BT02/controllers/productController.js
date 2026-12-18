// Tầng Controller: Điều hướng các route tra cứu sản phẩm bằng express.Router()
const express = require('express');
const router = express.Router();
const productModel = require('../models/productModel');

// Trang chủ -> chuyển hướng hoặc hiển thị danh sách sản phẩm
router.get('/', (req, res) => {
  res.redirect('/products');
});

// GET /products - Hiển thị danh sách sản phẩm
router.get('/products', (req, res) => {
  const { category = 'all', sort = '' } = req.query;
  const categories = productModel.getCategories();
  const { items } = productModel.queryProducts({ category, sort });

  res.render('products', {
    pageTitle: 'Danh sách sản phẩm',
    activeNav: 'products',
    products: items,
    totalCount: productModel.getAll().length,
    categories,
    selectedCategory: category,
    selectedSort: sort,
    searchName: '',
    maxPrice: '',
    modeTitle: 'Tất cả sản phẩm',
    modeDescription: 'Khám phá danh mục sản phẩm công nghệ và phụ kiện hiện có.',
    notFoundMessage: null,
    formatVND: productModel.formatVND
  });
});

// GET /search?name=... - Tìm kiếm sản phẩm theo tên
router.get('/search', (req, res) => {
  const rawName = req.query.name;
  const searchName = typeof rawName === 'string' ? rawName.trim() : '';
  const categories = productModel.getCategories();

  if (!searchName) {
    return res.status(400).render('not-found', {
      pageTitle: 'Thiếu từ khóa tìm kiếm',
      activeNav: 'search',
      heading: 'Vui lòng nhập tên sản phẩm cần tìm',
      message: 'Đường dẫn /search yêu cầu tham số truy vấn ?name=tên-sản-phẩm.',
      suggestionHref: '/products',
      suggestionText: 'Xem toàn bộ danh sách sản phẩm'
    });
  }

  const matched = productModel.searchByName(searchName);

  if (matched.length === 0) {
    return res.status(404).render('not-found', {
      pageTitle: `Không tìm thấy "${searchName}"`,
      activeNav: 'search',
      heading: 'Không tìm thấy sản phẩm phù hợp',
      message: `Không có sản phẩm nào khớp với từ khóa "${searchName}". Hãy thử từ khóa khác như: chuột, bàn phím, màn hình, tai nghe, sạc...`,
      suggestionHref: '/products',
      suggestionText: 'Quay lại danh sách sản phẩm'
    });
  }

  return res.render('products', {
    pageTitle: `Tìm kiếm: ${searchName}`,
    activeNav: 'search',
    products: matched,
    totalCount: productModel.getAll().length,
    categories,
    selectedCategory: 'all',
    selectedSort: '',
    searchName,
    maxPrice: '',
    modeTitle: `Kết quả tìm kiếm cho "${searchName}"`,
    modeDescription: `Tìm thấy ${matched.length} sản phẩm phù hợp với từ khóa "${searchName}".`,
    notFoundMessage: null,
    formatVND: productModel.formatVND
  });
});

// GET /filter?maxPrice=... - Lọc sản phẩm theo mức giá tối đa
router.get('/filter', (req, res) => {
  const rawMaxPrice = req.query.maxPrice;
  const categories = productModel.getCategories();

  if (rawMaxPrice === undefined || String(rawMaxPrice).trim() === '') {
    return res.status(400).render('not-found', {
      pageTitle: 'Thiếu mức giá lọc',
      activeNav: 'filter',
      heading: 'Vui lòng nhập mức giá tối đa (maxPrice)',
      message: 'Đường dẫn /filter yêu cầu tham số truy vấn ?maxPrice=số-tiền (ví dụ: /filter?maxPrice=2500000).',
      suggestionHref: '/products',
      suggestionText: 'Xem toàn bộ danh sách sản phẩm'
    });
  }

  const { valid, items } = productModel.filterByMaxPrice(rawMaxPrice);

  if (!valid) {
    return res.status(400).render('not-found', {
      pageTitle: 'Mức giá không hợp lệ',
      activeNav: 'filter',
      heading: 'Giá trị maxPrice không hợp lệ',
      message: `"${rawMaxPrice}" không phải là một số không âm hợp lệ. Vui lòng nhập số tiền bằng VNĐ (ví dụ: 2000000).`,
      suggestionHref: '/products',
      suggestionText: 'Quay lại danh sách sản phẩm'
    });
  }

  if (items.length === 0) {
    return res.status(404).render('not-found', {
      pageTitle: `Không có sản phẩm <= ${productModel.formatVND(rawMaxPrice)}`,
      activeNav: 'filter',
      heading: 'Không tìm thấy sản phẩm trong khoảng giá này',
      message: `Không có sản phẩm nào có giá nhỏ hơn hoặc bằng ${productModel.formatVND(rawMaxPrice)}.`,
      suggestionHref: '/products',
      suggestionText: 'Xem tất cả sản phẩm'
    });
  }

  return res.render('products', {
    pageTitle: `Giá tối đa ${productModel.formatVND(rawMaxPrice)}`,
    activeNav: 'filter',
    products: items,
    totalCount: productModel.getAll().length,
    categories,
    selectedCategory: 'all',
    selectedSort: 'price_asc',
    searchName: '',
    maxPrice: Number(rawMaxPrice),
    modeTitle: `Sản phẩm có giá tối đa ${productModel.formatVND(rawMaxPrice)}`,
    modeDescription: `Có ${items.length} sản phẩm có mức giá từ ${productModel.formatVND(rawMaxPrice)} trở xuống.`,
    notFoundMessage: null,
    formatVND: productModel.formatVND
  });
});

// GET /products/:id - Xem chi tiết sản phẩm theo mã
router.get('/products/:id', (req, res) => {
  const { id } = req.params;
  const product = productModel.getById(id);

  if (!product) {
    return res.status(404).render('not-found', {
      pageTitle: `Không tìm thấy sản phẩm ${id}`,
      activeNav: 'products',
      heading: `Không tìm thấy sản phẩm với mã "${id}"`,
      message: 'Mã sản phẩm bạn truy cập không tồn tại trong hệ thống. Vui lòng kiểm tra lại mã sản phẩm (ví dụ: SP01 đến SP12).',
      suggestionHref: '/products',
      suggestionText: 'Quay về danh sách sản phẩm'
    });
  }

  const relatedProducts = productModel
    .getAll()
    .filter((item) => item.category === product.category && item.id !== product.id)
    .slice(0, 3);

  return res.render('detail', {
    pageTitle: `${product.name} (${product.id})`,
    activeNav: 'products',
    product,
    relatedProducts,
    formatVND: productModel.formatVND
  });
});

module.exports = router;