// Tầng Model: Kiểm tra dữ liệu đầu vào, tính điểm trung bình (20%, 30%, 50%) và xếp loại học tập

function parseScore(value) {
  if (value === undefined || value === null || String(value).trim() === '') {
    return NaN;
  }
  const normalized = String(value).trim().replace(',', '.');
  return Number(normalized);
}

function validateInput({ fullName, regularScore, midtermScore, finalScore }) {
  const errors = [];
  const cleanName = String(fullName || '').trim();

  if (!cleanName) {
    errors.push('Vui lòng nhập họ tên sinh viên.');
  } else if (cleanName.length < 2) {
    errors.push('Họ tên sinh viên phải có ít nhất 2 ký tự.');
  }

  const tx = parseScore(regularScore);
  const gk = parseScore(midtermScore);
  const ck = parseScore(finalScore);

  const scoreFields = [
    { label: 'Điểm thường xuyên', val: tx },
    { label: 'Điểm giữa kỳ', val: gk },
    { label: 'Điểm cuối kỳ', val: ck }
  ];

  for (const item of scoreFields) {
    if (Number.isNaN(item.val)) {
      errors.push(`${item.label} phải là một giá trị số hợp lệ.`);
    } else if (item.val < 0 || item.val > 10) {
      errors.push(`${item.label} phải nằm trong khoảng từ 0 đến 10.`);
    }
  }

  return {
    valid: errors.length === 0,
    errors,
    data: {
      fullName: cleanName,
      regularScore: tx,
      midtermScore: gk,
      finalScore: ck
    }
  };
}

// Trọng số: Điểm thường xuyên 20%, Điểm giữa kỳ 30%, Điểm cuối kỳ 50%
function calculateAverage(regularScore, midtermScore, finalScore) {
  const raw = regularScore * 0.2 + midtermScore * 0.3 + finalScore * 0.5;
  return Number(raw.toFixed(2));
}

function getClassification(average) {
  if (average >= 8.5) {
    return { rank: 'Giỏi', badgeClass: 'rank-excellent', note: 'Kết quả học tập xuất sắc / Giỏi.' };
  }
  if (average >= 7.0) {
    return { rank: 'Khá', badgeClass: 'rank-good', note: 'Kết quả học tập khá tốt.' };
  }
  if (average >= 5.0) {
    return { rank: 'Trung bình', badgeClass: 'rank-average', note: 'Đạt yêu cầu học phần mức trung bình.' };
  }
  return { rank: 'Yếu / Kém', badgeClass: 'rank-weak', note: 'Cần ôn tập và cải thiện thêm điểm các thành phần.' };
}

const gradeModel = {
  validateInput,
  calculateAverage,
  getClassification
};

module.exports = gradeModel;