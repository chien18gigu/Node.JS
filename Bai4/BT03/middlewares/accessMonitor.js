// Middleware giám sát: Đếm tổng số yêu cầu & ghi nhật ký ra Server Logs
const { formatDateTime } = require('../models/monitorModel');

const statsState = {
  startedAt: formatDateTime(new Date()),
  totalRequests: 0,
  byMethod: {},
  byPath: {},
  byStatus: {
    200: 0,
    403: 0,
    404: 0,
    other: 0
  },
  recentLogs: []
};

function recordStatus(code) {
  if (statsState.byStatus[code] !== undefined) {
    statsState.byStatus[code] += 1;
  } else {
    statsState.byStatus.other += 1;
  }
}

// 1. Middleware đếm số lượng yêu cầu gửi đến máy chủ
function requestCounterMiddleware(req, res, next) {
  statsState.totalRequests += 1;

  const method = req.method.toUpperCase();
  const cleanPath = req.path || req.originalUrl.split('?')[0];

  statsState.byMethod[method] = (statsState.byMethod[method] || 0) + 1;
  statsState.byPath[cleanPath] = (statsState.byPath[cleanPath] || 0) + 1;

  // Gắn số thứ tự request hiện tại vào req để tiện theo dõi
  req.requestNumber = statsState.totalRequests;
  next();
}

// 2. Middleware ghi nhật ký gồm thời gian, phương thức HTTP và đường dẫn truy cập
function requestLoggerMiddleware(req, res, next) {
  const timestamp = formatDateTime(new Date());
  const method = req.method.toUpperCase();
  const fullPath = req.originalUrl;

  // Log ngay khi yêu cầu đến máy chủ
  console.log(`[ACCESS LOG] [${timestamp}] #${req.requestNumber} | ${method} ${fullPath}`);

  // Ghi nhận mã trạng thái HTTP khi phản hồi hoàn tất
  res.on('finish', () => {
    const statusCode = res.statusCode;
    recordStatus(statusCode);

    const logEntry = {
      id: req.requestNumber,
      timestamp,
      method,
      path: fullPath,
      status: statusCode
    };

    statsState.recentLogs.unshift(logEntry);
    if (statsState.recentLogs.length > 25) {
      statsState.recentLogs.pop();
    }

    console.log(`[RESPONSE LOG] [${timestamp}] #${req.requestNumber} | ${method} ${fullPath} -> HTTP ${statusCode}`);
  });

  next();
}

function getStatsSnapshot() {
  return {
    startedAt: statsState.startedAt,
    totalRequests: statsState.totalRequests,
    byMethod: { ...statsState.byMethod },
    byPath: { ...statsState.byPath },
    byStatus: { ...statsState.byStatus },
    recentLogs: [...statsState.recentLogs]
  };
}

module.exports = {
  requestCounterMiddleware,
  requestLoggerMiddleware,
  getStatsSnapshot
};