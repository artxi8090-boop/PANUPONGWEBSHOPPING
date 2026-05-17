/**
 * Profile Page Script
 *
 * ดึงข้อมูลจาก auth.getCurrentUser() มาแสดงผลแบบ Dynamic
 * - แสดง Security Dashboard (Login History, Stats)
 * - มีปุ่ม Logout
 * - สามารถอัปเดตโปรไฟล์และเปลี่ยนรหัสผ่านได้
 */

import { auth } from '../../assets/js/modules/auth.js';
import { UI } from '../../assets/js/modules/ui.js';
import { createBackButton } from '../../assets/js/modules/back-btn.js';
import {
  showLoadingScreen,
  initScrollReveal,
  initScrollToTop,
  addRevealClass
} from '../../assets/js/modules/shopping-identity.js';

document.addEventListener('DOMContentLoaded', () => {
  const loader = showLoadingScreen();

  loadHeader();
  createBackButton('../../index.html');
  renderProfilePage();
  initProfileForms();
  initLogoutButton();
  initLanguageChangeListener();

  setTimeout(() => {
    loader.hide();
    initScrollReveal();
    initScrollToTop();
    addRevealClass('.profile-page, .profile-card, .security-dashboard');
  }, 1200);
});

async function loadHeader() {
  await UI.loadHeader('profile');
}

function renderProfilePage() {
  const user = auth.getCurrentUser();

  const loggedOutSection = UI.safeQuerySelector('#profile-logged-out');
  const loggedInSection = UI.safeQuerySelector('#profile-logged-in');

  if (!user) {
    if (loggedOutSection) loggedOutSection.style.display = 'block';
    if (loggedInSection) loggedInSection.style.display = 'none';
    return;
  }

  if (loggedOutSection) loggedOutSection.style.display = 'none';
  if (loggedInSection) loggedInSection.style.display = 'block';

  // แสดงข้อมูลผู้ใช้จาก auth.getCurrentUser()
  const usernameEl = UI.safeQuerySelector('#profile-username');
  if (usernameEl) usernameEl.textContent = user.username;

  const emailEl = UI.safeQuerySelector('#profile-email-display');
  if (emailEl) emailEl.textContent = user.email;

  const memberSinceEl = UI.safeQuerySelector('#profile-member-since');
  if (memberSinceEl && user.createdAt) {
    const date = new Date(user.createdAt);
    const lang = UI.getLanguage();
    if (lang === 'th') {
      memberSinceEl.textContent = date.toLocaleDateString('th-TH', { year: 'numeric', month: 'long', day: 'numeric' });
    } else if (lang === 'zh') {
      memberSinceEl.textContent = date.toLocaleDateString('zh-CN', { year: 'numeric', month: 'long', day: 'numeric' });
    } else {
      memberSinceEl.textContent = date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
    }
  }

  // แสดงจำนวนครั้งที่เข้าสู่ระบบ
  const loginCountEl = UI.safeQuerySelector('#profile-login-count');
  if (loginCountEl) loginCountEl.textContent = `${user.loginCount || 0} ครั้ง`;

  // Security Dashboard
  renderSecurityDashboard(user);

  // กรอกค่าปัจจุบันในฟอร์ม
  const usernameInput = UI.safeQuerySelector('#username');
  if (usernameInput) usernameInput.value = user.username;

  const emailInput = UI.safeQuerySelector('#email');
  if (emailInput) emailInput.value = user.email;

  translateProfilePage();
}

function renderSecurityDashboard(user) {
  // Stats
  const statLoginCount = UI.safeQuerySelector('#stat-login-count');
  if (statLoginCount) statLoginCount.textContent = user.loginCount || 0;

  const statMemberDays = UI.safeQuerySelector('#stat-member-days');
  if (statMemberDays && user.createdAt) {
    const days = Math.floor((Date.now() - new Date(user.createdAt).getTime()) / (1000 * 60 * 60 * 24));
    statMemberDays.textContent = days;
  }

  // Login History
  const historyList = UI.safeQuerySelector('#login-history-list');
  if (historyList) {
    const history = auth.getLoginHistory();

    if (history.length === 0) {
      historyList.innerHTML = '<p class="no-history">ไม่มีประวัติ</p>';
      return;
    }

    historyList.innerHTML = '';

    history.slice(0, 10).forEach(entry => {
      const item = document.createElement('div');
      item.className = `history-item ${entry.success ? 'success' : 'failed'}`;

      const date = new Date(entry.timestamp);
      const lang = UI.getLanguage();
      let timeStr;
      if (lang === 'th') {
        timeStr = date.toLocaleString('th-TH', { dateStyle: 'short', timeStyle: 'short' });
      } else if (lang === 'zh') {
        timeStr = date.toLocaleString('zh-CN', { dateStyle: 'short', timeStyle: 'short' });
      } else {
        timeStr = date.toLocaleString('en-US', { dateStyle: 'short', timeStyle: 'short' });
      }

      const icon = entry.success ? '&#10003;' : '&#10007;';
      const statusText = entry.success ? 'สำเร็จ' : `ล้มเหลว: ${entry.reason}`;

      item.innerHTML = `
        <span class="history-icon">${icon}</span>
        <div class="history-details">
          <span class="history-status">${statusText}</span>
          <span class="history-time">${timeStr}</span>
        </div>
      `;

      historyList.appendChild(item);
    });
  }
}

function translateProfilePage() {
  const lang = UI.getLanguage();

  const profileTitle = UI.safeQuerySelector('#profile-title');
  if (profileTitle) profileTitle.textContent = UI.t('profile.title');

  const promptTitle = UI.safeQuerySelector('#prompt-title');
  if (promptTitle) promptTitle.textContent = UI.t('profile.loginPrompt');

  const promptText = UI.safeQuerySelector('#prompt-text');
  if (promptText) promptText.textContent = UI.t('error.unauthorized');

  const promptLoginBtn = UI.safeQuerySelector('#prompt-login-btn');
  if (promptLoginBtn) promptLoginBtn.textContent = UI.t('nav.login');

  const infoHeading = UI.safeQuerySelector('#info-heading');
  if (infoHeading) infoHeading.textContent = UI.t('profile.info');

  const historyHeading = UI.safeQuerySelector('#history-heading');
  if (historyHeading) historyHeading.textContent = UI.t('profile.orderHistory');

  const settingsHeading = UI.safeQuerySelector('#settings-heading');
  if (settingsHeading) settingsHeading.textContent = UI.t('profile.settings');

  const nameLabel = UI.safeQuerySelector('#name-label');
  if (nameLabel) nameLabel.textContent = lang === 'th' ? 'ชื่อผู้ใช้:' : lang === 'zh' ? '用户名:' : 'Username:';

  const emailLabel = UI.safeQuerySelector('#email-label');
  if (emailLabel) emailLabel.textContent = lang === 'th' ? 'อีเมล:' : lang === 'zh' ? '邮箱:' : 'Email:';

  const memberLabel = UI.safeQuerySelector('#member-label');
  if (memberLabel) memberLabel.textContent = lang === 'th' ? 'สมาชิกตั้งแต่:' : lang === 'zh' ? '会员始于:' : 'Member Since:';

  const loginCountLabel = UI.safeQuerySelector('#login-count-label');
  if (loginCountLabel) loginCountLabel.textContent = lang === 'th' ? 'เข้าสู่ระบบแล้ว:' : lang === 'zh' ? '登录次数:' : 'Login Count:';

  const noOrders = UI.safeQuerySelector('#no-orders');
  if (noOrders) noOrders.textContent = UI.t('profile.noOrders');

  const usernameLabel = UI.safeQuerySelector('label[for="username"]');
  if (usernameLabel) usernameLabel.textContent = UI.t('profile.username');

  const emailInputLabel = UI.safeQuerySelector('label[for="email"]');
  if (emailInputLabel) emailInputLabel.textContent = UI.t('profile.email');

  const currentPasswordLabel = UI.safeQuerySelector('label[for="current-password"]');
  if (currentPasswordLabel) currentPasswordLabel.textContent = UI.t('profile.currentPassword');

  const newPasswordLabel = UI.safeQuerySelector('label[for="new-password"]');
  if (newPasswordLabel) newPasswordLabel.textContent = UI.t('profile.password');

  const updateBtn = UI.safeQuerySelector('#profile-update-btn');
  if (updateBtn) updateBtn.textContent = UI.t('profile.update');

  const changePasswordHeading = UI.safeQuerySelector('#change-password-heading');
  if (changePasswordHeading) changePasswordHeading.textContent = UI.t('profile.changePassword');

  const passwordChangeBtn = UI.safeQuerySelector('#password-change-btn');
  if (passwordChangeBtn) passwordChangeBtn.textContent = UI.t('profile.changePassword');

  const logoutBtn = UI.safeQuerySelector('#logout-btn');
  if (logoutBtn) logoutBtn.textContent = UI.t('profile.logout');

  const securityHeading = UI.safeQuerySelector('#security-heading');
  if (securityHeading) securityHeading.textContent = lang === 'th' ? 'ความปลอดภัยของบัญชี' : lang === 'zh' ? '账户安全' : 'Account Security';

  const statLoginLabel = UI.safeQuerySelector('#stat-login-label');
  if (statLoginLabel) statLoginLabel.textContent = lang === 'th' ? 'ครั้งเข้าสู่ระบบ' : lang === 'zh' ? '次登录' : 'Login Count';

  const statMemberLabel = UI.safeQuerySelector('#stat-member-label');
  if (statMemberLabel) statMemberLabel.textContent = lang === 'th' ? 'วันสมาชิก' : lang === 'zh' ? '天会员' : 'Days Member';

  const loginHistoryHeading = UI.safeQuerySelector('#login-history-heading');
  if (loginHistoryHeading) loginHistoryHeading.textContent = lang === 'th' ? 'ประวัติการเข้าสู่ระบบล่าสุด' : lang === 'zh' ? '最近登录记录' : 'Recent Login History';

  const footerText = UI.safeQuerySelector('#footer-text');
  if (footerText) footerText.textContent = UI.t('footer.text');
}

function initProfileForms() {
  const profileForm = UI.safeQuerySelector('#profile-form');
  if (profileForm) {
    profileForm.addEventListener('submit', (event) => {
      event.preventDefault();
      clearFormErrors(profileForm);

      const username = profileForm.querySelector('#username');
      const email = profileForm.querySelector('#email');

      const errors = validateProfileForm(username, email);
      if (Object.keys(errors).length > 0) {
        displayFormErrors(profileForm, errors);
        return;
      }

      const result = auth.updateProfile({
        username: username.value.trim(),
        email: email.value.trim()
      });

      if (result.success) {
        UI.showToast(UI.t('profile.updated'), 'success', 3000);
        renderProfilePage();
      } else {
        UI.showToast(result.message, 'error', 4000);
      }
    });
  }

  const passwordForm = UI.safeQuerySelector('#password-form');
  if (passwordForm) {
    passwordForm.addEventListener('submit', (event) => {
      event.preventDefault();
      clearFormErrors(passwordForm);

      const currentPassword = passwordForm.querySelector('#current-password');
      const newPassword = passwordForm.querySelector('#new-password');

      const errors = validatePasswordForm(currentPassword, newPassword);
      if (Object.keys(errors).length > 0) {
        displayFormErrors(passwordForm, errors);
        return;
      }

      const result = auth.changePassword(currentPassword.value, newPassword.value);

      if (result.success) {
        UI.showToast(UI.t('profile.passwordChanged'), 'success', 3000);
        passwordForm.reset();
      } else {
        UI.showToast(result.message, 'error', 4000);
      }
    });
  }
}

function validateProfileForm(username, email) {
  const errors = {};

  if (username && username.value.trim()) {
    if (username.value.trim().length < 3) {
      errors.username = UI.t('validation.usernameShort');
    }
  }

  if (email && email.value.trim()) {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
      errors.email = UI.t('validation.emailInvalid');
    }
  }

  return errors;
}

function validatePasswordForm(currentPassword, newPassword) {
  const errors = {};

  if (!currentPassword.value) {
    errors['current-password'] = UI.t('validation.password');
  }

  if (!newPassword.value) {
    errors['new-password'] = UI.t('validation.password');
  } else if (newPassword.value.length < 8) {
    errors['new-password'] = UI.t('validation.passwordShort');
  }

  return errors;
}

function displayFormErrors(form, errors) {
  Object.entries(errors).forEach(([fieldId, message]) => {
    const errorEl = UI.safeQuerySelector(`#${fieldId}-error`);
    if (errorEl) errorEl.textContent = message;

    const inputEl = UI.safeQuerySelector(`#${fieldId}`);
    if (inputEl) inputEl.classList.add('input-error');
  });
}

function clearFormErrors(form) {
  const errorEls = form.querySelectorAll('.form-error');
  errorEls.forEach(el => { el.textContent = ''; });

  const inputEls = form.querySelectorAll('.input-error');
  inputEls.forEach(el => { el.classList.remove('input-error'); });
}

function initLogoutButton() {
  const logoutBtn = UI.safeQuerySelector('#logout-btn');
  if (!logoutBtn) return;

  logoutBtn.addEventListener('click', () => {
    auth.logout();
    UI.showToast(UI.t('nav.logout'), 'info', 2000);
    setTimeout(() => {
      window.location.href = '../../index.html';
    }, 1000);
  });
}

function initLanguageChangeListener() {
  window.addEventListener('lang:changed', () => {
    renderProfilePage();
  });
}
