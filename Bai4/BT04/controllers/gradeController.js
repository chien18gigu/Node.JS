// Tầng Controller: Điều phối biểu mẫu nhập điểm và xử lý POST tính điểm
const express = require('express');
const router = express.Router();
const gradeModel = require('../models/gradeModel');

function renderForm(res, { formValues = {}, errors = [], result = null, statusCode = 200 }) {
  return res.status(statusCode).render('index', {
    pageTitle: 'Ứng dụng tính điểm học tập',
    formValues: {
      fullName: formValues.fullName || '',
      regularScore: formValues.regularScore ?? '',
      midtermScore: formValues.midtermScore ?? '',
      finalScore: formValues.finalScore ?? ''
    },
    errors,
    result
  });
}

// GET / - Hiển thị biểu mẫu nhập điểm
router.get('/', (req, res) => {
  renderForm(res, {});
});

// POST / và POST /calculate - Tiếp nhận dữ liệu, kiểm tra, tính điểm và xếp loại
function handleCalculatePost(req, res, next) {
  try {
    const { fullName, regularScore, midtermScore, finalScore } = req.body || {};

    const validation = gradeModel.validateInput({
      fullName,
      regularScore,
      midtermScore,
      finalScore
    });

    if (!validation.valid) {
      return renderForm(res, {
        formValues: { fullName, regularScore, midtermScore, finalScore },
        errors: validation.errors,
        result: null,
        statusCode: 400
      });
    }

    const { data } = validation;
    const average = gradeModel.calculateAverage(
      data.regularScore,
      data.midtermScore,
      data.finalScore
    );
    const classification = gradeModel.getClassification(average);

    return renderForm(res, {
      formValues: {
        fullName: data.fullName,
        regularScore: data.regularScore,
        midtermScore: data.midtermScore,
        finalScore: data.finalScore
      },
      errors: [],
      result: {
        fullName: data.fullName,
        regularScore: data.regularScore,
        midtermScore: data.midtermScore,
        finalScore: data.finalScore,
        average,
        classification
      },
      statusCode: 200
    });
  } catch (err) {
    // Chuyển lỗi hệ thống sang Middleware xử lý lỗi 4 tham số (err, req, res, next)
    return next(err);
  }
}

router.post('/', handleCalculatePost);
router.post('/calculate', handleCalculatePost);

// Route hỗ trợ kiểm thử nhanh Middleware xử lý lỗi (err, req, res, next)
router.get('/trigger-error', (req, res, next) => {
  next(new Error('Lỗi mô phỏng hệ thống để kiểm tra Error Handling Middleware.'));
});

module.exports = router;