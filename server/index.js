/**
 * 学习动态监控 - 服务器入口
 */
const express = require('express');
const cors = require('cors');
const path = require('path');
const routes = require('./routes');

const app = express();
const PORT = process.env.PORT || 3000;

// 中间件
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 静态文件服务 - 托管前端页面
app.use(express.static(path.join(__dirname, '..', 'public')));

// API 路由
app.use(routes);

// SPA 路由回退 - 所有非 API 请求返回 index.html
app.get('*', (req, res) => {
  if (!req.path.startsWith('/api/')) {
    res.sendFile(path.join(__dirname, '..', 'public', 'index.html'));
  }
});

// 启动服务 - 绑定 0.0.0.0 允许局域网内设备访问
app.listen(PORT, '0.0.0.0', () => {
  console.log(`\n🚀 学习动态监控已启动`);
  console.log(`📡 本地地址: http://localhost:${PORT}`);
  console.log(`📡 局域网地址: http://0.0.0.0:${PORT} (同一 WiFi 下的手机可访问)`);
  console.log(`📋 API 文档: http://localhost:${PORT}/api/stats/overview\n`);
});

module.exports = app;
