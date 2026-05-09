/**
 * 学习动态监控 - 前端 API SDK
 * 统一封装所有后端 API 调用
 */
const PKApi = {
  // 基础请求方法
  async request(url, options = {}) {
    try {
      const resp = await fetch(url, {
        headers: { 'Content-Type': 'application/json' },
        ...options
      });
      if (!resp.ok) {
        const err = await resp.json().catch(() => ({ error: resp.statusText }));
        throw new Error(err.error || '请求失败');
      }
      return await resp.json();
    } catch (e) {
      console.error(`API Error [${url}]:`, e.message);
      throw e;
    }
  },

  // ====== 注册/登录 ======
  login(username, password) {
    return this.request('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ username, password })
    });
  },
  register(data) {
    return this.request('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify(data)
    });
  },
  getAvailableGroups() {
    return this.request('/api/auth/available-groups');
  },
  changePassword(userId, oldPassword, newPassword) {
    return this.request('/api/auth/change-password', {
      method: 'PUT',
      body: JSON.stringify({ userId, oldPassword, newPassword })
    });
  },

  // ====== 用户 ======
  getCurrentUser() {
    return this.request('/api/user/current');
  },
  switchUser(userId, role) {
    return this.request('/api/user/switch', {
      method: 'POST',
      body: JSON.stringify({ userId, role })
    });
  },

  // ====== 小组 ======
  getGroups(classId) {
    const qs = classId ? '?classId=' + encodeURIComponent(classId) : '';
    return this.request('/api/groups' + qs);
  },
  getGroupRanking(classId) {
    const qs = classId ? '?classId=' + encodeURIComponent(classId) : '';
    return this.request('/api/groups/ranking' + qs);
  },

  // ====== 学生排名 ======
  getPersonalRanking() {
    return this.request('/api/students/ranking');
  },

  // ====== 学习记录 ======
  getRecords(filters = {}) {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([k, v]) => { if (v) params.set(k, v); });
    const qs = params.toString();
    return this.request('/api/records' + (qs ? '?' + qs : ''));
  },
  submitRecord(data) {
    return this.request('/api/records', {
      method: 'POST',
      body: JSON.stringify(data)
    });
  },
  reviewRecord(id, status, reviewNote) {
    return this.request(`/api/records/${id}/review`, {
      method: 'PUT',
      body: JSON.stringify({ status, reviewNote })
    });
  },

  // ====== 数据可视化 ======
  getTrends() {
    return this.request('/api/trends');
  },
  getScoreDistribution() {
    return this.request('/api/score-distribution');
  },

  // ====== 统计 ======
  getStatsOverview(classId) {
    const qs = classId ? '?classId=' + encodeURIComponent(classId) : '';
    return this.request('/api/stats/overview' + qs);
  },

  // ====== 小组管理 ======
  addGroup(name, classId) {
    return this.request('/api/groups', {
      method: 'POST',
      body: JSON.stringify({ name, classId })
    });
  },
  updateGroup(groupId, data) {
    return this.request(`/api/groups/${groupId}`, {
      method: 'PUT',
      body: JSON.stringify(data)
    });
  },
  deleteGroup(groupId) {
    return this.request(`/api/groups/${groupId}`, { method: 'DELETE' });
  },

  // ====== 学生管理 ======
  addStudent(groupId, data) {
    return this.request(`/api/groups/${groupId}/students`, {
      method: 'POST',
      body: JSON.stringify(data)
    });
  },
  updateStudent(studentId, data) {
    return this.request(`/api/students/${studentId}`, {
      method: 'PUT',
      body: JSON.stringify(data)
    });
  },
  removeStudent(studentId) {
    return this.request(`/api/students/${studentId}`, { method: 'DELETE' });
  },
  importStudents(groupId, students) {
    return this.request(`/api/groups/${groupId}/students/import`, {
      method: 'POST',
      body: JSON.stringify({ students })
    });
  },

  // ====== 班级管理 ======
  getClasses() {
    return this.request('/api/classes');
  },
  addClass(name) {
    return this.request('/api/classes', {
      method: 'POST',
      body: JSON.stringify({ name })
    });
  },
  updateClass(classId, data) {
    return this.request(`/api/classes/${classId}`, {
      method: 'PUT',
      body: JSON.stringify(data)
    });
  },
  deleteClass(classId) {
    return this.request(`/api/classes/${classId}`, { method: 'DELETE' });
  },

  // ====== 数据管理 ======
  resetData() {
    return this.request('/api/data/reset', { method: 'POST' });
  }
};

// 导出
if (typeof module !== 'undefined') module.exports = PKApi;
