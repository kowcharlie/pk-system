/**
 * 学习动态监控 - 数据存储层
 * 使用 JSON 文件持久化数据
 */
const fs = require('fs');
const path = require('path');

const DATA_FILE = path.join(__dirname, 'data.json');

// 默认初始数据
const DEFAULT_DATA = {
  // 用户账户（注册/登录系统）
  accounts: [
    { id: 'teacher', username: 'teacher', password: '123456', role: 'teacher', name: '王老师' },
    { id: 's1', username: 'zhangxm', password: '123456', role: 'student', name: '张小明', groupId: 'g1' },
    { id: 's2', username: 'lixh', password: '123456', role: 'student', name: '李小红', groupId: 'g1' },
    { id: 's3', username: 'wangxh', password: '123456', role: 'student', name: '王小华', groupId: 'g1' },
    { id: 's6', username: 'zhaoxg', password: '123456', role: 'student', name: '赵小刚', groupId: 'g2' }
  ],
  classes: [
    { id: 'c1', name: '高一(1)班' },
    { id: 'c2', name: '高一(2)班' }
  ],
  groups: [
    {
      id: 'g1',
      name: '第一小组',
      classId: 'c1',
      members: [
        { id: 's1', name: '张小明', score: 92, role: '组长' },
        { id: 's2', name: '李小红', score: 88, role: '组员' },
        { id: 's3', name: '王小华', score: 85, role: '组员' },
        { id: 's4', name: '刘小东', score: 80, role: '组员' },
        { id: 's5', name: '陈小美', score: 83, role: '组员' }
      ]
    },
    {
      id: 'g2',
      name: '第二小组',
      classId: 'c1',
      members: [
        { id: 's6', name: '赵小刚', score: 86, role: '组长' },
        { id: 's7', name: '孙小丽', score: 84, role: '组员' },
        { id: 's8', name: '周小军', score: 79, role: '组员' },
        { id: 's9', name: '吴小燕', score: 81, role: '组员' },
        { id: 's10', name: '郑小强', score: 82, role: '组员' }
      ]
    },
    {
      id: 'g3',
      name: '第三小组',
      classId: 'c1',
      members: [
        { id: 's11', name: '马小云', score: 82, role: '组长' },
        { id: 's12', name: '朱小明', score: 78, role: '组员' },
        { id: 's13', name: '胡小红', score: 80, role: '组员' },
        { id: 's14', name: '林小华', score: 77, role: '组员' },
        { id: 's15', name: '何小东', score: 82, role: '组员' }
      ]
    },
    {
      id: 'g4',
      name: '第四小组',
      classId: 'c2',
      members: [
        { id: 's16', name: '黄小美', score: 78, role: '组长' },
        { id: 's17', name: '邓小军', score: 74, role: '组员' },
        { id: 's18', name: '罗小丽', score: 76, role: '组员' },
        { id: 's19', name: '宋小强', score: 75, role: '组员' },
        { id: 's20', name: '谢小云', score: 78, role: '组员' }
      ]
    },
    {
      id: 'g5',
      name: '第五小组',
      classId: 'c2',
      members: [
        { id: 's21', name: '韩小磊', score: 76, role: '组长' },
        { id: 's22', name: '唐小芳', score: 72, role: '组员' },
        { id: 's23', name: '冯小杰', score: 74, role: '组员' },
        { id: 's24', name: '曹小静', score: 70, role: '组员' },
        { id: 's25', name: '许小辉', score: 73, role: '组员' }
      ]
    }
  ],
  records: [
    {
      id: 'r1',
      studentId: 's1',
      studentName: '张小明',
      groupId: 'g1',
      week: 12,
      content: '本周完成了数学第三章的学习，重点掌握了二次函数的性质和应用。通过练习题巩固了相关知识点，遇到的主要问题是参数变化对函数图像的影响。',
      score: 92,
      status: 'pending',
      createdAt: '2026-05-05T10:30:00'
    },
    {
      id: 'r2',
      studentId: 's2',
      studentName: '李小红',
      groupId: 'g1',
      week: 12,
      content: '英语阅读理解能力有所提升，本周重点练习了长难句分析。词汇量增加了50个新单词，语法方面重点复习了虚拟语气。',
      score: 88,
      status: 'pending',
      createdAt: '2026-05-05T14:20:00'
    },
    {
      id: 'r3',
      studentId: 's6',
      studentName: '赵小刚',
      groupId: 'g2',
      week: 12,
      content: '物理力学部分学习进展良好，牛顿定律的应用掌握得比较扎实。实验操作能力有所提升，完成了三个实验报告。',
      score: 86,
      status: 'approved',
      reviewNote: '继续保持，实验报告写得很详细',
      createdAt: '2026-05-04T09:15:00'
    },
    {
      id: 'r4',
      studentId: 's11',
      studentName: '马小云',
      groupId: 'g3',
      week: 12,
      content: '化学有机化学部分开始学习，烷烃命名规则已掌握。通过做习题发现反应方程式书写还有待加强。',
      score: 82,
      status: 'approved',
      reviewNote: '反应方程式需要多练习',
      createdAt: '2026-05-04T16:40:00'
    },
    {
      id: 'r5',
      studentId: 's16',
      studentName: '黄小美',
      groupId: 'g4',
      week: 11,
      content: '历史中国古代史部分学习完成，重点掌握了唐宋元明清的政治制度变迁。做了两套模拟题，正确率在80%左右。',
      score: 78,
      status: 'approved',
      reviewNote: '选择题正确率还可以提高',
      createdAt: '2026-04-28T11:00:00'
    },
    {
      id: 'r6',
      studentId: 's3',
      studentName: '王小华',
      groupId: 'g1',
      week: 11,
      content: '语文古诗词鉴赏能力有提升，本周重点学习了杜甫和苏轼的作品。作文练习了议论文写作，主题是科技与人文。',
      score: 85,
      status: 'approved',
      createdAt: '2026-04-27T15:30:00'
    },
    {
      id: 'r7',
      studentId: 's1',
      studentName: '张小明',
      groupId: 'g1',
      week: 11,
      content: '数学概率统计章节学习完毕，排列组合问题掌握较好。大题中条件概率的题目还需要多加练习。',
      score: 90,
      status: 'approved',
      createdAt: '2026-04-27T10:00:00'
    },
    {
      id: 'r8',
      studentId: 's6',
      studentName: '赵小刚',
      groupId: 'g2',
      week: 11,
      content: '物理电磁学部分完成了基础概念学习，库仑定律和高斯定理理解到位。计算题还需要更多练习。',
      score: 84,
      status: 'approved',
      createdAt: '2026-04-26T14:00:00'
    },
    {
      id: 'r9',
      studentId: 's21',
      studentName: '韩小磊',
      groupId: 'g5',
      week: 12,
      content: '生物遗传学部分学习进展顺利，孟德尔定律掌握扎实。基因自由组合定律的应用还需要加强。',
      score: 76,
      status: 'pending',
      createdAt: '2026-05-05T11:20:00'
    },
    {
      id: 'r10',
      studentId: 's22',
      studentName: '唐小芳',
      groupId: 'g5',
      week: 11,
      content: '地理人文地理部分学习完成，重点掌握了城市化和工业化对地理环境的影响。区域分析方法有所提升。',
      score: 72,
      status: 'approved',
      reviewNote: '区域分析可以更深入一些',
      createdAt: '2026-04-28T09:30:00'
    }
  ],
  // 各周趋势数据
  weeklyTrends: {
    g1: { 8: 78.5, 9: 80.2, 10: 82.1, 11: 83.8, 12: 85.6 },
    g2: { 8: 75.2, 9: 77.8, 10: 79.5, 11: 81.1, 12: 82.3 },
    g3: { 8: 72.8, 9: 74.5, 10: 76.2, 11: 78.1, 12: 79.8 },
    g4: { 8: 70.5, 9: 72.1, 10: 73.8, 11: 75.2, 12: 76.2 },
    g5: { 8: 68.3, 9: 70.0, 10: 71.5, 11: 72.8, 12: 73.0 }
  },
  // 当前周数
  currentWeek: 12,
  // 当前登录用户（模拟）
  currentUser: {
    id: 's1',
    name: '张小明',
    role: 'student',
    groupId: 'g1'
  }
};

// 读取数据
function loadData() {
  try {
    if (fs.existsSync(DATA_FILE)) {
      const raw = fs.readFileSync(DATA_FILE, 'utf-8');
      return JSON.parse(raw);
    }
  } catch (e) {
    console.error('读取数据文件失败:', e.message);
  }
  // 初始化数据文件
  saveData(DEFAULT_DATA);
  return JSON.parse(JSON.stringify(DEFAULT_DATA));
}

// 保存数据
function saveData(data) {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf-8');
    return true;
  } catch (e) {
    console.error('保存数据文件失败:', e.message);
    return false;
  }
}

// ======== 业务逻辑 ========

// 获取所有小组（含统计数据），支持 classId 过滤
function getGroups(classId) {
  const data = loadData();
  let groups = data.groups;
  if (classId) groups = groups.filter(g => g.classId === classId);
  return groups.map(g => {
    const scores = g.members.map(m => m.score);
    const avgScore = scores.length ? +(scores.reduce((a, b) => a + b, 0) / scores.length).toFixed(1) : 0;
    const totalScore = scores.reduce((a, b) => a + b, 0);
    const completionRate = Math.min(100, Math.round(avgScore));
    return {
      id: g.id,
      name: g.name,
      classId: g.classId || '',
      memberCount: g.members.length,
      members: g.members,
      avgScore,
      totalScore,
      completionRate
    };
  });
}

// 获取小组排名
function getGroupRanking(classId) {
  const groups = getGroups(classId);
  return groups.sort((a, b) => b.avgScore - a.avgScore).map((g, i) => ({
    ...g,
    rank: i + 1
  }));
}

// 获取个人排名
function getPersonalRanking() {
  const data = loadData();
  const allStudents = [];
  data.groups.forEach(g => {
    g.members.forEach(m => {
      allStudents.push({
        ...m,
        groupId: g.id,
        groupName: g.name
      });
    });
  });
  return allStudents.sort((a, b) => b.score - a.score).map((s, i) => ({
    ...s,
    rank: i + 1
  }));
}

// 获取学习记录
function getRecords(filters = {}) {
  const data = loadData();
  let records = data.records;
  if (filters.groupId) records = records.filter(r => r.groupId === filters.groupId);
  if (filters.status) records = records.filter(r => r.status === filters.status);
  if (filters.week) records = records.filter(r => r.week === Number(filters.week));
  if (filters.studentId) records = records.filter(r => r.studentId === filters.studentId);
  return records.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

// 提交学习记录
function submitRecord({ studentId, content, score, week }) {
  const data = loadData();
  const student = findStudent(data, studentId);
  if (!student) return null;

  const record = {
    id: 'r' + Date.now(),
    studentId,
    studentName: student.name,
    groupId: student.groupId,
    week: week || data.currentWeek,
    content,
    score: Number(score),
    status: 'pending',
    createdAt: new Date().toISOString()
  };
  data.records.push(record);
  saveData(data);
  return record;
}

// 审核记录
function reviewRecord(recordId, { status, reviewNote }) {
  const data = loadData();
  const record = data.records.find(r => r.id === recordId);
  if (!record) return null;
  record.status = status; // 'approved' or 'rejected'
  if (reviewNote) record.reviewNote = reviewNote;

  // 如果审核通过，更新学生分数
  if (status === 'approved') {
    const group = data.groups.find(g => g.id === record.groupId);
    if (group) {
      const member = group.members.find(m => m.id === record.studentId);
      if (member) {
        member.score = record.score;
      }
    }
  }

  saveData(data);
  return record;
}

// 获取趋势数据
function getTrends() {
  const data = loadData();
  return data.weeklyTrends;
}

// 获取统计数据概览
function getStatsOverview(classId) {
  const data = loadData();
  const groups = getGroups(classId);
  const allGroups = classId ? data.groups.filter(g => g.classId === classId) : data.groups;
  const totalStudents = allGroups.reduce((sum, g) => sum + g.members.length, 0);
  const classAvg = groups.length
    ? +(groups.reduce((sum, g) => sum + g.avgScore, 0) / groups.length).toFixed(1)
    : 0;
  const overallCompletion = groups.length
    ? Math.round(groups.reduce((sum, g) => sum + g.completionRate, 0) / groups.length)
    : 0;
  const pendingCount = data.records.filter(r => r.status === 'pending').length;

  return {
    totalGroups: groups.length,
    totalStudents,
    currentWeek: data.currentWeek,
    classAvgScore: classAvg,
    overallCompletionRate: overallCompletion,
    pendingRecords: pendingCount
  };
}

// 切换当前用户
function setCurrentUser(userId, role) {
  const data = loadData();
  if (role === 'teacher') {
    data.currentUser = { id: 'teacher', name: '王老师', role: 'teacher' };
  } else {
    const student = findStudent(data, userId);
    if (student) {
      data.currentUser = { id: student.id, name: student.name, role: 'student', groupId: student.groupId };
    }
  }
  saveData(data);
  return data.currentUser;
}

// 获取当前用户
function getCurrentUser() {
  const data = loadData();
  return data.currentUser || DEFAULT_DATA.currentUser;
}

// 辅助：查找学生
function findStudent(data, studentId) {
  for (const g of data.groups) {
    const m = g.members.find(m => m.id === studentId);
    if (m) return { ...m, groupId: g.id, groupName: g.name };
  }
  return null;
}

// 获取成绩分布
function getScoreDistribution() {
  const data = loadData();
  const dist = { '90-100': 0, '80-89': 0, '70-79': 0, '60-69': 0, '<60': 0 };
  data.groups.forEach(g => {
    g.members.forEach(m => {
      if (m.score >= 90) dist['90-100']++;
      else if (m.score >= 80) dist['80-89']++;
      else if (m.score >= 70) dist['70-79']++;
      else if (m.score >= 60) dist['60-69']++;
      else dist['<60']++;
    });
  });
  return dist;
}

// 重置数据
function resetData() {
  saveData(JSON.parse(JSON.stringify(DEFAULT_DATA)));
  return { success: true };
}

// ======== 小组管理 ========

// 添加小组
function addGroup({ name, classId }) {
  const data = loadData();
  const id = 'g' + Date.now();
  const group = { id, name, classId: classId || '', members: [] };
  data.groups.push(group);
  // 初始化趋势数据
  data.weeklyTrends[id] = {};
  saveData(data);
  return { id, name, classId: classId || '', memberCount: 0, members: [], avgScore: 0, totalScore: 0, completionRate: 0 };
}

// 修改小组名称
function updateGroup(groupId, { name }) {
  const data = loadData();
  const group = data.groups.find(g => g.id === groupId);
  if (!group) return null;
  if (name) group.name = name;
  saveData(data);
  return { success: true };
}

// 删除小组
function deleteGroup(groupId) {
  const data = loadData();
  data.groups = data.groups.filter(g => g.id !== groupId);
  // 删除相关记录和趋势
  data.records = data.records.filter(r => r.groupId !== groupId);
  delete data.weeklyTrends[groupId];
  saveData(data);
  return { success: true };
}

// ======== 学生管理 ========

// 添加学生到小组
function addStudent(groupId, { name, score, role }) {
  const data = loadData();
  const group = data.groups.find(g => g.id === groupId);
  if (!group) return null;
  const id = 's' + Date.now();
  const student = { id, name, score: Number(score) || 0, role: role || '组员' };
  group.members.push(student);
  saveData(data);
  return { ...student, groupId, groupName: group.name };
}

// 修改学生信息
function updateStudent(studentId, { name, score, role }) {
  const data = loadData();
  for (const g of data.groups) {
    const m = g.members.find(m => m.id === studentId);
    if (m) {
      if (name) m.name = name;
      if (score !== undefined) m.score = Number(score);
      if (role) m.role = role;
      saveData(data);
      return { ...m, groupId: g.id, groupName: g.name };
    }
  }
  return null;
}

// 删除学生
function removeStudent(studentId) {
  const data = loadData();
  for (const g of data.groups) {
    const idx = g.members.findIndex(m => m.id === studentId);
    if (idx !== -1) {
      g.members.splice(idx, 1);
      // 删除相关记录
      data.records = data.records.filter(r => r.studentId !== studentId);
      saveData(data);
      return { success: true };
    }
  }
  return null;
}

// 批量导入学生到小组
function importStudents(groupId, students) {
  const data = loadData();
  const group = data.groups.find(g => g.id === groupId);
  if (!group) return null;
  const results = [];
  for (const s of students) {
    const id = 's' + Date.now() + Math.random().toString(36).substr(2, 4);
    const student = {
      id,
      name: s.name || '未命名',
      score: Number(s.score) || 0,
      role: s.role || '组员'
    };
    group.members.push(student);
    results.push(student);
  }
  saveData(data);
  return { count: results.length, students: results };
}

// ======== 班级管理 ========

// 获取所有班级
function getClasses() {
  const data = loadData();
  return (data.classes || []).map(c => {
    const classGroups = data.groups.filter(g => g.classId === c.id);
    const totalStudents = classGroups.reduce((sum, g) => sum + g.members.length, 0);
    return {
      id: c.id,
      name: c.name,
      groupCount: classGroups.length,
      studentCount: totalStudents
    };
  });
}

// 添加班级
function addClass({ name }) {
  const data = loadData();
  if (!data.classes) data.classes = [];
  const id = 'c' + Date.now();
  data.classes.push({ id, name });
  saveData(data);
  return { id, name, groupCount: 0, studentCount: 0 };
}

// 修改班级名称
function updateClass(classId, { name }) {
  const data = loadData();
  if (!data.classes) return null;
  const cls = data.classes.find(c => c.id === classId);
  if (!cls) return null;
  if (name) cls.name = name;
  saveData(data);
  return { success: true };
}

// 删除班级
function deleteClass(classId) {
  const data = loadData();
  if (!data.classes) return null;
  data.classes = data.classes.filter(c => c.id !== classId);
  // 删除该班级下所有小组及关联数据
  const groupIds = data.groups.filter(g => g.classId === classId).map(g => g.id);
  data.groups = data.groups.filter(g => g.classId !== classId);
  data.records = data.records.filter(r => !groupIds.includes(r.groupId));
  groupIds.forEach(gid => delete data.weeklyTrends[gid]);
  saveData(data);
  return { success: true };
}

// ======== 用户注册/登录 ========

// 注册
function register({ username, password, role, name, groupId }) {
  const data = loadData();
  if (!data.accounts) data.accounts = [];
  // 检查用户名是否已存在
  if (data.accounts.find(a => a.username === username)) {
    return { error: '用户名已存在' };
  }
  const id = role === 'teacher' ? 't' + Date.now() : 's' + Date.now();
  const account = {
    id,
    username,
    password,
    role: role || 'student',
    name: name || username,
    groupId: groupId || ''
  };
  data.accounts.push(account);
  // 如果是学生且指定了小组，自动加入小组
  if (role === 'student' && groupId) {
    const group = data.groups.find(g => g.id === groupId);
    if (group && !group.members.find(m => m.id === id)) {
      group.members.push({ id, name: account.name, score: 0, role: '组员' });
    }
  }
  // 设置为当前用户
  data.currentUser = { id: account.id, name: account.name, role: account.role, groupId: account.groupId || '' };
  saveData(data);
  // 返回用户信息（不返回密码）
  const { password: _, ...userInfo } = account;
  return { success: true, user: userInfo };
}

// 登录
function login({ username, password }) {
  const data = loadData();
  if (!data.accounts) data.accounts = [];
  const account = data.accounts.find(a => a.username === username && a.password === password);
  if (!account) {
    return { error: '用户名或密码错误' };
  }
  // 设置为当前用户
  data.currentUser = { id: account.id, name: account.name, role: account.role, groupId: account.groupId || '' };
  saveData(data);
  const { password: _, ...userInfo } = account;
  return { success: true, user: userInfo };
}

// 获取可加入的小组列表（学生注册时选择）
function getAvailableGroups() {
  const data = loadData();
  return (data.groups || []).map(g => ({
    id: g.id,
    name: g.name,
    classId: g.classId || '',
    memberCount: g.members.length
  }));
}

// 修改密码
function changePassword(userId, { oldPassword, newPassword }) {
  const data = loadData();
  if (!data.accounts) return { error: '用户不存在' };
  const account = data.accounts.find(a => a.id === userId);
  if (!account) return { error: '用户不存在' };
  if (account.password !== oldPassword) return { error: '原密码错误' };
  account.password = newPassword;
  saveData(data);
  return { success: true };
}

module.exports = {
  loadData,
  saveData,
  getGroups,
  getGroupRanking,
  getPersonalRanking,
  getRecords,
  submitRecord,
  reviewRecord,
  getTrends,
  getStatsOverview,
  setCurrentUser,
  getCurrentUser,
  getScoreDistribution,
  resetData,
  addGroup,
  updateGroup,
  deleteGroup,
  addStudent,
  updateStudent,
  removeStudent,
  importStudents,
  getClasses,
  addClass,
  updateClass,
  deleteClass,
  register,
  login,
  getAvailableGroups,
  changePassword
};
