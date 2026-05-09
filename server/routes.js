/**
 * 学习动态监控 - API 路由
 */
const express = require('express');
const router = express.Router();
const store = require('./store');

// ====== 小组相关 ======

// 获取所有小组（支持 classId 筛选）
router.get('/api/groups', (req, res) => {
  const { classId } = req.query;
  res.json(store.getGroups(classId));
});

// 获取小组排名（支持 classId 筛选）
router.get('/api/groups/ranking', (req, res) => {
  const { classId } = req.query;
  res.json(store.getGroupRanking(classId));
});

// ====== 个人排名 ======

router.get('/api/students/ranking', (req, res) => {
  res.json(store.getPersonalRanking());
});

// ====== 学习记录 ======

// 获取记录（支持筛选）
router.get('/api/records', (req, res) => {
  const { groupId, status, week, studentId } = req.query;
  res.json(store.getRecords({ groupId, status, week: week ? Number(week) : undefined, studentId }));
});

// 提交学习记录
router.post('/api/records', (req, res) => {
  const { studentId, content, score, week } = req.body;
  if (!studentId || !content || score === undefined) {
    return res.status(400).json({ error: '缺少必填字段' });
  }
  const record = store.submitRecord({ studentId, content, score, week });
  if (!record) return res.status(404).json({ error: '学生不存在' });
  res.json(record);
});

// 审核记录
router.put('/api/records/:id/review', (req, res) => {
  const { status, reviewNote } = req.body;
  if (!['approved', 'rejected'].includes(status)) {
    return res.status(400).json({ error: '无效的审核状态' });
  }
  const record = store.reviewRecord(req.params.id, { status, reviewNote });
  if (!record) return res.status(404).json({ error: '记录不存在' });
  res.json(record);
});

// ====== 数据可视化 ======

// 获取趋势数据
router.get('/api/trends', (req, res) => {
  res.json(store.getTrends());
});

// 获取成绩分布
router.get('/api/score-distribution', (req, res) => {
  res.json(store.getScoreDistribution());
});

// 获取统计概览（支持 classId 筛选）
router.get('/api/stats/overview', (req, res) => {
  const { classId } = req.query;
  res.json(store.getStatsOverview(classId));
});

// ====== 用户 ======

// 获取当前用户
router.get('/api/user/current', (req, res) => {
  res.json(store.getCurrentUser());
});

// 切换用户
router.post('/api/user/switch', (req, res) => {
  const { userId, role } = req.body;
  const user = store.setCurrentUser(userId, role);
  res.json(user);
});

// ====== 注册/登录 ======

// 注册
router.post('/api/auth/register', (req, res) => {
  const { username, password, role, name, groupId } = req.body;
  if (!username || !password) {
    return res.status(400).json({ error: '用户名和密码不能为空' });
  }
  if (username.length < 3) {
    return res.status(400).json({ error: '用户名至少3个字符' });
  }
  if (password.length < 6) {
    return res.status(400).json({ error: '密码至少6个字符' });
  }
  const result = store.register({ username, password, role, name, groupId });
  if (result.error) {
    return res.status(400).json({ error: result.error });
  }
  res.json(result);
});

// 登录
router.post('/api/auth/login', (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ error: '用户名和密码不能为空' });
  }
  const result = store.login({ username, password });
  if (result.error) {
    return res.status(401).json({ error: result.error });
  }
  res.json(result);
});

// 获取可加入的小组（注册用）
router.get('/api/auth/available-groups', (req, res) => {
  res.json(store.getAvailableGroups());
});

// 修改密码
router.put('/api/auth/change-password', (req, res) => {
  const { userId, oldPassword, newPassword } = req.body;
  if (!userId || !oldPassword || !newPassword) {
    return res.status(400).json({ error: '参数不完整' });
  }
  const result = store.changePassword(userId, { oldPassword, newPassword });
  if (result.error) {
    return res.status(400).json({ error: result.error });
  }
  res.json(result);
});

// ====== 数据管理 ======

// 重置数据
router.post('/api/data/reset', (req, res) => {
  res.json(store.resetData());
});

// ====== 小组管理 ======

// 添加小组
router.post('/api/groups', (req, res) => {
  const { name, classId } = req.body;
  if (!name) return res.status(400).json({ error: '小组名称不能为空' });
  const group = store.addGroup({ name, classId });
  res.json(group);
});

// 修改小组
router.put('/api/groups/:id', (req, res) => {
  const result = store.updateGroup(req.params.id, req.body);
  if (!result) return res.status(404).json({ error: '小组不存在' });
  res.json(result);
});

// 删除小组
router.delete('/api/groups/:id', (req, res) => {
  const result = store.deleteGroup(req.params.id);
  res.json(result);
});

// ====== 学生管理 ======

// 添加学生到小组
router.post('/api/groups/:groupId/students', (req, res) => {
  const { name, score, role } = req.body;
  if (!name) return res.status(400).json({ error: '学生姓名不能为空' });
  const student = store.addStudent(req.params.groupId, { name, score, role });
  if (!student) return res.status(404).json({ error: '小组不存在' });
  res.json(student);
});

// 修改学生信息
router.put('/api/students/:id', (req, res) => {
  const result = store.updateStudent(req.params.id, req.body);
  if (!result) return res.status(404).json({ error: '学生不存在' });
  res.json(result);
});

// 删除学生
router.delete('/api/students/:id', (req, res) => {
  const result = store.removeStudent(req.params.id);
  if (!result) return res.status(404).json({ error: '学生不存在' });
  res.json(result);
});

// 批量导入学生
router.post('/api/groups/:groupId/students/import', (req, res) => {
  const { students } = req.body;
  if (!Array.isArray(students) || students.length === 0) {
    return res.status(400).json({ error: '请提供学生数据数组' });
  }
  const result = store.importStudents(req.params.groupId, students);
  if (!result) return res.status(404).json({ error: '小组不存在' });
  res.json(result);
});

// ====== 班级管理 ======

// 获取所有班级
router.get('/api/classes', (req, res) => {
  res.json(store.getClasses());
});

// 添加班级
router.post('/api/classes', (req, res) => {
  const { name } = req.body;
  if (!name) return res.status(400).json({ error: '班级名称不能为空' });
  const cls = store.addClass({ name });
  res.json(cls);
});

// 修改班级
router.put('/api/classes/:id', (req, res) => {
  const result = store.updateClass(req.params.id, req.body);
  if (!result) return res.status(404).json({ error: '班级不存在' });
  res.json(result);
});

// 删除班级
router.delete('/api/classes/:id', (req, res) => {
  const result = store.deleteClass(req.params.id);
  if (!result) return res.status(404).json({ error: '班级不存在' });
  res.json(result);
});

module.exports = router;
