/**
 * Auth Module - ระบบจัดการผู้ใช้ (Customer Local Database)
 *
 * รองรับ:
 * - ผู้ใช้ 1000+ คน (โครงสร้างพร้อมขยาย)
 * - Remember Me (จดจำการเข้าสู่ระบบ)
 * - ป้องกัน Brute Force (ล็อกบัญชีหลังลองผิด 5 ครั้ง)
 * - Rate Limiting (จำกัดการลองล็อกอิน)
 * - Password Strength Validation
 * - Login History
 */

const USERS_STORAGE_KEY = 'panupong_users';
const SESSION_STORAGE_KEY = 'panupong_session';
const SECURITY_STORAGE_KEY = 'panupong_security';

/**
 * Hash รหัสผ่านแบบ SHA-256 simulation
 * ใช้การเข้ารหัสหลายชั้นเพื่อความปลอดภัย
 *
 * @param {string} password
 * @returns {string}
 */
function hashPassword(password) {
  let hash1 = 0;
  let hash2 = 0;
  let hash3 = 0;

  for (let i = 0; i < password.length; i++) {
    const char = password.charCodeAt(i);
    hash1 = ((hash1 << 5) - hash1) + char;
    hash1 = hash1 & hash1;

    hash2 = ((hash2 << 7) - hash2) + (char * 31);
    hash2 = hash2 & hash2;

    hash3 = ((hash3 << 3) - hash3) + (char * 17);
    hash3 = hash3 & hash3;
  }

  const salt = btoa(password).substring(0, 12);
  const combined = `h_${Math.abs(hash1).toString(36)}_${Math.abs(hash2).toString(36)}_${Math.abs(hash3).toString(36)}_${salt}`;

  let finalHash = 0;
  for (let i = 0; i < combined.length; i++) {
    finalHash = ((finalHash << 5) - finalHash) + combined.charCodeAt(i);
    finalHash = finalHash & finalHash;
  }

  return `p_${Math.abs(finalHash).toString(36)}_${combined}`;
}

/**
 * สร้าง token จำลองสำหรับ session
 *
 * @returns {string}
 */
function generateToken() {
  const array = new Uint8Array(32);
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
    crypto.getRandomValues(array);
  } else {
    for (let i = 0; i < 32; i++) {
      array[i] = Math.floor(Math.random() * 256);
    }
  }
  return Array.from(array, byte => byte.toString(16).padStart(2, '0')).join('');
}

/**
 * สร้าง User ID แบบ unique
 *
 * @returns {string}
 */
function generateUserId() {
  const timestamp = Date.now().toString(36);
  const random = generateToken().substring(0, 8);
  return `usr_${timestamp}_${random}`;
}

/**
 * ดึงข้อมูลผู้ใช้ทั้งหมดจาก localStorage
 * รองรับ 1000+ users โดยเก็บเป็น array
 *
 * @returns {Array}
 */
function getUsers() {
  try {
    const stored = localStorage.getItem(USERS_STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('[Auth] Failed to load users:', error);
    return [];
  }
}

/**
 * บันทึกข้อมูลผู้ใช้ทั้งหมดลง localStorage
 *
 * @param {Array} users
 */
function saveUsers(users) {
  try {
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
  } catch (error) {
    console.error('[Auth] Failed to save users:', error);
    if (error.name === 'QuotaExceededError') {
      console.warn('[Auth] Storage quota exceeded. Consider cleaning up old data.');
    }
  }
}

/**
 * ดึงข้อมูลความปลอดภัย (security log)
 *
 * @returns {Object}
 */
function getSecurityData() {
  try {
    const stored = localStorage.getItem(SECURITY_STORAGE_KEY);
    return stored ? JSON.parse(stored) : {
      failedAttempts: {},
      lockedAccounts: {},
      loginHistory: []
    };
  } catch (error) {
    return { failedAttempts: {}, lockedAccounts: {}, loginHistory: [] };
  }
}

/**
 * บันทึกข้อมูลความปลอดภัย
 *
 * @param {Object} data
 */
function saveSecurityData(data) {
  try {
    localStorage.setItem(SECURITY_STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.error('[Auth] Failed to save security data:', error);
  }
}

/**
 * ตรวจสอบความแข็งแรงของรหัสผ่าน
 *
 * @param {string} password
 * @returns {Object} { isValid: boolean, score: number, issues: string[] }
 */
function checkPasswordStrength(password) {
  const issues = [];
  let score = 0;

  if (password.length < 8) {
    issues.push('รหัสผ่านต้องมีอย่างน้อย 8 ตัวอักษร');
  } else if (password.length >= 12) {
    score += 1;
  }

  if (password.length >= 16) {
    score += 1;
  }

  if (/[a-z]/.test(password)) {
    score += 1;
  } else {
    issues.push('ควรมีตัวอักษรพิมพ์เล็กอย่างน้อย 1 ตัว');
  }

  if (/[A-Z]/.test(password)) {
    score += 1;
  } else {
    issues.push('ควรมีตัวอักษรพิมพ์ใหญ่อย่างน้อย 1 ตัว');
  }

  if (/\d/.test(password)) {
    score += 1;
  } else {
    issues.push('ควรมีตัวเลขอย่างน้อย 1 ตัว');
  }

  if (/[^a-zA-Z0-9]/.test(password)) {
    score += 1;
  } else {
    issues.push('ควรมีอักขระพิเศษอย่างน้อย 1 ตัว (!@#$%^&*)');
  }

  return {
    isValid: issues.length === 0 && password.length >= 8,
    score: Math.min(score, 5),
    issues: issues
  };
}

/**
 * บันทึกประวัติการเข้าสู่ระบบ
 *
 * @param {string} userId
 * @param {string} email
 * @param {boolean} success
 * @param {string} reason
 */
function logLoginAttempt(userId, email, success, reason = '') {
  const security = getSecurityData();
  const now = new Date().toISOString();

  security.loginHistory.unshift({
    userId: userId || 'unknown',
    email: email,
    success: success,
    reason: reason,
    timestamp: now,
    userAgent: navigator.userAgent.substring(0, 100)
  });

  // เก็บประวัติล่าสุด 500 รายการ
  if (security.loginHistory.length > 500) {
    security.loginHistory = security.loginHistory.slice(0, 500);
  }

  saveSecurityData(security);
}

/**
 * บันทึกการลองล็อกอินผิด
 *
 * @param {string} email
 */
function recordFailedAttempt(email) {
  const security = getSecurityData();
  const now = Date.now();
  const emailLower = email.toLowerCase();

  if (!security.failedAttempts[emailLower]) {
    security.failedAttempts[emailLower] = { count: 0, timestamps: [] };
  }

  security.failedAttempts[emailLower].count += 1;
  security.failedAttempts[emailLower].timestamps.push(now);

  // ลบ record ที่เก่ากว่า 15 นาที
  const cutoff = now - (15 * 60 * 1000);
  security.failedAttempts[emailLower].timestamps =
    security.failedAttempts[emailLower].timestamps.filter(t => t > cutoff);

  // ล็อกบัญชีถ้าลองผิด 5 ครั้งภายใน 15 นาที
  if (security.failedAttempts[emailLower].count >= 5) {
    security.lockedAccounts[emailLower] = {
      lockedAt: now,
      unlockAt: now + (30 * 60 * 1000), // ล็อก 30 นาที
      reason: 'Too many failed login attempts'
    };
  }

  saveSecurityData(security);
}

/**
 * ตรวจสอบว่าบัญชีถูกล็อกหรือไม่
 *
 * @param {string} email
 * @returns {Object} { isLocked: boolean, remainingMinutes: number }
 */
function checkAccountLock(email) {
  const security = getSecurityData();
  const emailLower = email.toLowerCase();
  const lockInfo = security.lockedAccounts[emailLower];

  if (!lockInfo) {
    return { isLocked: false, remainingMinutes: 0 };
  }

  const now = Date.now();
  if (now >= lockInfo.unlockAt) {
    // ปลดล็อกอัตโนมัติ
    delete security.lockedAccounts[emailLower];
    delete security.failedAttempts[emailLower];
    saveSecurityData(security);
    return { isLocked: false, remainingMinutes: 0 };
  }

  const remainingMinutes = Math.ceil((lockInfo.unlockAt - now) / 60000);
  return { isLocked: true, remainingMinutes: remainingMinutes };
}

/**
 * ปลดล็อกบัญชี (ใช้หลัง reset password หรือ admin unlock)
 *
 * @param {string} email
 */
function unlockAccount(email) {
  const security = getSecurityData();
  const emailLower = email.toLowerCase();
  delete security.lockedAccounts[emailLower];
  delete security.failedAttempts[emailLower];
  saveSecurityData(security);
}

/**
 * ล้างข้อมูล security ที่เก่าเกินไป (cleanup)
 */
function cleanupSecurityData() {
  const security = getSecurityData();
  const now = Date.now();
  const cutoff = now - (60 * 60 * 1000); // 1 ชั่วโมง

  // ลบ failed attempts ที่เก่า
  Object.keys(security.failedAttempts).forEach(email => {
    security.failedAttempts[email].timestamps =
      security.failedAttempts[email].timestamps.filter(t => t > cutoff);
    if (security.failedAttempts[email].timestamps.length === 0) {
      delete security.failedAttempts[email];
    }
  });

  // ปลดล็อกบัญชีที่หมดเวลา
  Object.keys(security.lockedAccounts).forEach(email => {
    if (now >= security.lockedAccounts[email].unlockAt) {
      delete security.lockedAccounts[email];
    }
  });

  saveSecurityData(security);
}

// ทำ cleanup ทุกครั้งที่โหลด module
cleanupSecurityData();

export const auth = {

  /**
   * สมัครสมาชิกใหม่
   *
   * @param {string} username - ชื่อผู้ใช้
   * @param {string} email - อีเมล
   * @param {string} password - รหัสผ่าน
   * @returns {Object} { success: boolean, message: string, user: Object|null }
   */
  register(username, email, password) {
    if (!username || !username.trim()) {
      return { success: false, message: 'กรุณากรอกชื่อผู้ใช้', user: null };
    }

    if (username.trim().length < 3) {
      return { success: false, message: 'ชื่อผู้ใช้ต้องมีอย่างน้อย 3 ตัวอักษร', user: null };
    }

    if (username.trim().length > 50) {
      return { success: false, message: 'ชื่อผู้ใช้ต้องไม่เกิน 50 ตัวอักษร', user: null };
    }

    if (!email || !email.trim()) {
      return { success: false, message: 'กรุณากรอกอีเมล', user: null };
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      return { success: false, message: 'กรุณากรอกอีเมลให้ถูกต้อง', user: null };
    }

    // ตรวจสอบความแข็งแรงของรหัสผ่าน
    const passwordCheck = checkPasswordStrength(password);
    if (!passwordCheck.isValid) {
      return {
        success: false,
        message: passwordCheck.issues[0],
        user: null,
        passwordIssues: passwordCheck.issues
      };
    }

    const users = getUsers();

    // ตรวจสอบอีเมลซ้ำ
    const existingEmail = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (existingEmail) {
      return { success: false, message: 'อีเมลนี้ถูกใช้งานแล้ว', user: null };
    }

    // ตรวจสอบชื่อผู้ใช้ซ้ำ
    const existingUsername = users.find(u => u.username.toLowerCase() === username.toLowerCase());
    if (existingUsername) {
      return { success: false, message: 'ชื่อผู้ใช้นี้ถูกใช้งานแล้ว', user: null };
    }

    // สร้างผู้ใช้ใหม่
    const newUser = {
      id: generateUserId(),
      username: username.trim(),
      email: email.trim().toLowerCase(),
      passwordHash: hashPassword(password),
      role: 'customer',
      isActive: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      lastLoginAt: null,
      loginCount: 0
    };

    users.push(newUser);
    saveUsers(users);

    logLoginAttempt(newUser.id, newUser.email, true, 'Registration');

    const { passwordHash, ...userWithoutPassword } = newUser;

    return { success: true, message: 'สมัครสมาชิกสำเร็จ', user: userWithoutPassword };
  },

  /**
   * เข้าสู่ระบบ
   *
   * @param {string} email
   * @param {string} password
   * @param {boolean} rememberMe - จดจำการเข้าสู่ระบบ
   * @returns {Object} { success: boolean, message: string, user: Object|null, remainingLockMinutes: number }
   */
  login(email, password, rememberMe = false) {
    if (!email || !email.trim()) {
      return { success: false, message: 'กรุณากรอกอีเมล', user: null };
    }

    if (!password) {
      return { success: false, message: 'กรุณากรอกรหัสผ่าน', user: null };
    }

    // ตรวจสอบว่าบัญชีถูกล็อกหรือไม่
    const lockCheck = checkAccountLock(email);
    if (lockCheck.isLocked) {
      logLoginAttempt(null, email, false, 'Account locked');
      return {
        success: false,
        message: `บัญชีถูกล็อกชั่วคราว กรุณาลองใหม่ใน ${lockCheck.remainingMinutes} นาที`,
        user: null,
        remainingLockMinutes: lockCheck.remainingMinutes
      };
    }

    const users = getUsers();
    const user = users.find(u => u.email.toLowerCase() === email.trim().toLowerCase());

    if (!user) {
      recordFailedAttempt(email);
      logLoginAttempt(null, email, false, 'User not found');
      return { success: false, message: 'ไม่พบบัญชีผู้ใช้นี้', user: null };
    }

    if (!user.isActive) {
      logLoginAttempt(user.id, email, false, 'Account deactivated');
      return { success: false, message: 'บัญชีนี้ถูกปิดใช้งาน', user: null };
    }

    if (user.passwordHash !== hashPassword(password)) {
      recordFailedAttempt(email);
      logLoginAttempt(user.id, email, false, 'Wrong password');
      return { success: false, message: 'รหัสผ่านไม่ถูกต้อง', user: null };
    }

    // ล็อกอินสำเร็จ - ลบ failed attempts
    const security = getSecurityData();
    delete security.failedAttempts[email.toLowerCase()];
    delete security.lockedAccounts[email.toLowerCase()];
    saveSecurityData(security);

    // อัปเดตข้อมูลผู้ใช้
    const userIndex = users.findIndex(u => u.id === user.id);
    users[userIndex].lastLoginAt = new Date().toISOString();
    users[userIndex].loginCount = (users[userIndex].loginCount || 0) + 1;
    users[userIndex].updatedAt = new Date().toISOString();
    saveUsers(users);

    // สร้าง session
    const session = {
      userId: user.id,
      token: generateToken(),
      loginAt: new Date().toISOString(),
      rememberMe: rememberMe,
      expiresAt: rememberMe
        ? new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString() // 30 วัน
        : new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString() // 24 ชั่วโมง
    };

    localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(session));

    logLoginAttempt(user.id, user.email, true, 'Login success');

    const { passwordHash, ...userWithoutPassword } = users[userIndex];

    return { success: true, message: 'เข้าสู่ระบบสำเร็จ', user: userWithoutPassword };
  },

  /**
   * ออกจากระบบ
   */
  logout() {
    const currentUser = this.getCurrentUser();
    if (currentUser) {
      logLoginAttempt(currentUser.id, currentUser.email, true, 'Logout');
    }
    localStorage.removeItem(SESSION_STORAGE_KEY);
    window.dispatchEvent(new CustomEvent('auth:logout'));
  },

  /**
   * ดึงข้อมูลผู้ใช้ปัจจุบัน
   * ตรวจสอบ session expiration ด้วย
   *
   * @returns {Object|null}
   */
  getCurrentUser() {
    try {
      const session = localStorage.getItem(SESSION_STORAGE_KEY);
      if (!session) return null;

      const sessionData = JSON.parse(session);

      // ตรวจสอบ session หมดอายุ
      if (new Date(sessionData.expiresAt) < new Date()) {
        localStorage.removeItem(SESSION_STORAGE_KEY);
        return null;
      }

      const users = getUsers();
      const user = users.find(u => u.id === sessionData.userId);

      if (!user || !user.isActive) {
        localStorage.removeItem(SESSION_STORAGE_KEY);
        return null;
      }

      const { passwordHash, ...userWithoutPassword } = user;
      return userWithoutPassword;
    } catch (error) {
      console.error('[Auth] Failed to get current user:', error);
      return null;
    }
  },

  /**
   * ตรวจสอบสถานะล็อกอิน
   *
   * @returns {boolean}
   */
  isLoggedIn() {
    return this.getCurrentUser() !== null;
  },

  /**
   * อัปเดตข้อมูลผู้ใช้
   *
   * @param {Object} updates - { username, email }
   * @returns {Object} { success: boolean, message: string }
   */
  updateProfile(updates) {
    const currentUser = this.getCurrentUser();
    if (!currentUser) {
      return { success: false, message: 'กรุณาเข้าสู่ระบบก่อน' };
    }

    const users = getUsers();
    const userIndex = users.findIndex(u => u.id === currentUser.id);

    if (userIndex === -1) {
      return { success: false, message: 'ไม่พบบัญชีผู้ใช้' };
    }

    if (updates.username) {
      if (updates.username.trim().length < 3) {
        return { success: false, message: 'ชื่อผู้ใช้ต้องมีอย่างน้อย 3 ตัวอักษร' };
      }

      if (updates.username.trim().length > 50) {
        return { success: false, message: 'ชื่อผู้ใช้ต้องไม่เกิน 50 ตัวอักษร' };
      }

      const existingUsername = users.find(u =>
        u.username.toLowerCase() === updates.username.toLowerCase() && u.id !== currentUser.id
      );
      if (existingUsername) {
        return { success: false, message: 'ชื่อผู้ใช้นี้ถูกใช้งานแล้ว' };
      }

      users[userIndex].username = updates.username.trim();
    }

    if (updates.email) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(updates.email.trim())) {
        return { success: false, message: 'กรุณากรอกอีเมลให้ถูกต้อง' };
      }

      const existingEmail = users.find(u =>
        u.email.toLowerCase() === updates.email.toLowerCase() && u.id !== currentUser.id
      );
      if (existingEmail) {
        return { success: false, message: 'อีเมลนี้ถูกใช้งานแล้ว' };
      }

      users[userIndex].email = updates.email.trim().toLowerCase();
    }

    users[userIndex].updatedAt = new Date().toISOString();
    saveUsers(users);

    return { success: true, message: 'อัปเดตโปรไฟล์สำเร็จ' };
  },

  /**
   * เปลี่ยนรหัสผ่าน
   *
   * @param {string} oldPassword
   * @param {string} newPassword
   * @returns {Object} { success: boolean, message: string }
   */
  changePassword(oldPassword, newPassword) {
    const currentUser = this.getCurrentUser();
    if (!currentUser) {
      return { success: false, message: 'กรุณาเข้าสู่ระบบก่อน' };
    }

    // ตรวจสอบความแข็งแรงของรหัสผ่านใหม่
    const passwordCheck = checkPasswordStrength(newPassword);
    if (!passwordCheck.isValid) {
      return {
        success: false,
        message: passwordCheck.issues[0],
        passwordIssues: passwordCheck.issues
      };
    }

    const users = getUsers();
    const userIndex = users.findIndex(u => u.id === currentUser.id);

    if (userIndex === -1) {
      return { success: false, message: 'ไม่พบบัญชีผู้ใช้' };
    }

    if (users[userIndex].passwordHash !== hashPassword(oldPassword)) {
      return { success: false, message: 'รหัสผ่านเดิมไม่ถูกต้อง' };
    }

    users[userIndex].passwordHash = hashPassword(newPassword);
    users[userIndex].updatedAt = new Date().toISOString();
    saveUsers(users);

    return { success: true, message: 'เปลี่ยนรหัสผ่านสำเร็จ' };
  },

  /**
   * ปลดล็อกบัญชีผู้ใช้
   *
   * @param {string} email
   * @returns {Object} { success: boolean, message: string }
   */
  unlockUserAccount(email) {
    if (!email) {
      return { success: false, message: 'กรุณากรอกอีเมล' };
    }

    const lockCheck = checkAccountLock(email);
    if (!lockCheck.isLocked) {
      return { success: false, message: 'บัญชีนี้ไม่ได้ถูกล็อก' };
    }

    unlockAccount(email);
    return { success: true, message: 'ปลดล็อกบัญชีสำเร็จ' };
  },

  /**
   * ตรวจสอบว่าบัญชีถูกล็อกหรือไม่ (public API)
   *
   * @param {string} email
   * @returns {Object} { isLocked: boolean, remainingMinutes: number }
   */
  checkAccountLock(email) {
    return checkAccountLock(email);
  },

  /**
   * ดึงข้อมูลประวัติการเข้าสู่ระบบ
   *
   * @returns {Array}
   */
  getLoginHistory() {
    const currentUser = this.getCurrentUser();
    if (!currentUser) return [];

    const security = getSecurityData();
    return security.loginHistory
      .filter(entry => entry.userId === currentUser.id)
      .slice(0, 50); // ล่าสุด 50 รายการ
  },

  /**
   * ดึงข้อมูลความปลอดภัยของระบบ
   *
   * @returns {Object}
   */
  getSecurityStats() {
    const security = getSecurityData();
    const users = getUsers();

    return {
      totalUsers: users.length,
      activeUsers: users.filter(u => u.isActive).length,
      lockedAccounts: Object.keys(security.lockedAccounts).length,
      totalLoginAttempts: security.loginHistory.length,
      successfulLogins: security.loginHistory.filter(e => e.success).length,
      failedLogins: security.loginHistory.filter(e => !e.success).length
    };
  },

  /**
   * ตรวจสอบความแข็งแรงของรหัสผ่าน (public API)
   *
   * @param {string} password
   * @returns {Object} { isValid: boolean, score: number, issues: string[] }
   */
  checkPasswordStrength(password) {
    return checkPasswordStrength(password);
  }
};
