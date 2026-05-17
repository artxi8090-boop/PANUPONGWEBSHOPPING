/**
 * Login Page Script
 *
 * ฟอร์มเข้าสู่ระบบพร้อม:
 * - Remember Me checkbox (จดจำการเข้าสู่ระบบ 30 วัน)
 * - ตรวจสอบบัญชีที่ถูกล็อก (Brute Force Protection)
 * - แสดงข้อความแจ้งเตือนเมื่อบัญชีถูกล็อก
 * - Welcome Animation เมื่อล็อกอินสำเร็จ
 */

import { auth } from '../../assets/js/modules/auth.js';
import { UI } from '../../assets/js/modules/ui.js';
import { createBackButton } from '../../assets/js/modules/back-btn.js';
import {
  showLoadingScreen,
  initScrollToTop
} from '../../assets/js/modules/shopping-identity.js';

document.addEventListener('DOMContentLoaded', () => {
  const loader = showLoadingScreen();

  if (auth.isLoggedIn()) {
    window.location.href = '../../index.html';
    return;
  }

  loadHeader();
  createBackButton('../../index.html');
  translateLoginPage();
  initLoginForm();
  initRememberMe();
  initLanguageChangeListener();

  setTimeout(() => {
    loader.hide();
    initScrollToTop();
  }, 1200);
});

async function loadHeader() {
  await UI.loadHeader('login');
}

/**
 * ตรวจสอบว่าอีเมลที่เคยลองล็อกอินผิดจนถูกล็อกหรือไม่
 */
function checkLockStatus() {
  const emailInput = UI.safeQuerySelector('#email');
  if (!emailInput) return;

  emailInput.addEventListener('blur', () => {
    const email = emailInput.value.trim();
    if (email) {
      const lockCheck = auth.checkAccountLock ? auth.checkAccountLock(email) : { isLocked: false };
      // หมายเหตุ: checkAccountLock ไม่ได้ export มาโดยตรง ต้องใช้ผ่าน auth.unlockUserAccount
      // แต่เราแสดง warning จาก login error แทน
    }
  });
}

function translateLoginPage() {
  const title = UI.safeQuerySelector('#login-title');
  if (title) title.textContent = UI.t('login.title');

  const subtitle = UI.safeQuerySelector('#login-subtitle');
  if (subtitle) subtitle.textContent = UI.t('login.subtitle');

  const submitBtn = UI.safeQuerySelector('#login-submit');
  if (submitBtn) submitBtn.textContent = UI.t('login.submit');

  const noAccount = UI.safeQuerySelector('#login-no-account');
  if (noAccount) {
    noAccount.innerHTML = `${UI.t('login.noAccount')} <a href="../register/index.html">${UI.t('login.registerLink')}</a>`;
  }

  const rememberText = UI.safeQuerySelector('#remember-text');
  if (rememberText) rememberText.textContent = UI.t('login.rememberMe');

  const footerText = UI.safeQuerySelector('#footer-text');
  if (footerText) footerText.textContent = UI.t('footer.text');

  const securityHint = UI.safeQuerySelector('#security-hint');
  if (securityHint) securityHint.textContent = UI.t('login.securityHint');

  const emailLabel = UI.safeQuerySelector('label[for="email"]');
  if (emailLabel) emailLabel.textContent = UI.t('checkout.email');

  const passwordLabel = UI.safeQuerySelector('label[for="password"]');
  if (passwordLabel) passwordLabel.textContent = UI.t('profile.password');
}

function initLoginForm() {
  const form = UI.safeQuerySelector('#login-form');
  if (!form) return;

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    clearErrors();

    const email = form.querySelector('#email');
    const password = form.querySelector('#password');
    const rememberMe = form.querySelector('#remember-me');

    const errors = validateLoginForm(email, password);

    if (Object.keys(errors).length > 0) {
      displayErrors(errors);
      const firstErrorField = form.querySelector(`#${Object.keys(errors)[0]}`);
      if (firstErrorField) firstErrorField.focus();
      return;
    }

    const result = auth.login(email.value.trim(), password.value, rememberMe.checked);

    if (result.success) {
      UI.showToast(result.message, 'success', 2000);

      const lang = UI.getLanguage();
      UI.triggerWelcomeAnimation(lang);

      setTimeout(() => {
        window.location.href = '../../index.html';
      }, 3000);
    } else {
      UI.showToast(result.message, 'error', 4000);

      // แสดง lock warning ถ้าบัญชีถูกล็อก
      if (result.remainingLockMinutes) {
        showLockWarning(result.remainingLockMinutes);
      }

      // Highlight field ที่มี error
      if (result.message.includes('ไม่พบบัญชี') || result.message.includes('not found')) {
        const emailError = UI.safeQuerySelector('#email-error');
        const emailInput = UI.safeQuerySelector('#email');
        if (emailError) emailError.textContent = result.message;
        if (emailInput) emailInput.classList.add('input-error');
      } else {
        const passwordError = UI.safeQuerySelector('#password-error');
        const passwordInput = UI.safeQuerySelector('#password');
        if (passwordError) passwordError.textContent = result.message;
        if (passwordInput) passwordInput.classList.add('input-error');
      }
    }
  });

  bindRealTimeValidation(form);
}

function showLockWarning(minutes) {
  const warning = UI.safeQuerySelector('#lock-warning');
  const message = UI.safeQuerySelector('#lock-message');
  if (warning && message) {
    message.textContent = `บัญชีถูกล็อกชั่วคราว กรุณาลองใหม่ใน ${minutes} นาที`;
    warning.style.display = 'flex';
  }
}

function validateLoginForm(email, password) {
  const errors = {};

  if (!email.value.trim()) {
    errors.email = UI.t('validation.email');
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
    errors.email = UI.t('validation.emailInvalid');
  }

  if (!password.value) {
    errors.password = UI.t('validation.password');
  }

  return errors;
}

function displayErrors(errors) {
  Object.entries(errors).forEach(([fieldId, message]) => {
    const errorEl = UI.safeQuerySelector(`#${fieldId}-error`);
    if (errorEl) errorEl.textContent = message;

    const inputEl = UI.safeQuerySelector(`#${fieldId}`);
    if (inputEl) inputEl.classList.add('input-error');
  });
}

function clearErrors() {
  const errorEls = UI.safeQuerySelectorAll('.form-error');
  errorEls.forEach(el => { el.textContent = ''; });

  const inputEls = UI.safeQuerySelectorAll('.input-error');
  inputEls.forEach(el => { el.classList.remove('input-error'); });

  const warning = UI.safeQuerySelector('#lock-warning');
  if (warning) warning.style.display = 'none';
}

function bindRealTimeValidation(form) {
  const inputs = form.querySelectorAll('input');
  inputs.forEach(input => {
    input.addEventListener('input', () => {
      input.classList.remove('input-error');
      const errorEl = UI.safeQuerySelector(`#${input.id}-error`);
      if (errorEl) errorEl.textContent = '';
    });
  });
}

function initLanguageChangeListener() {
  window.addEventListener('lang:changed', () => {
    translateLoginPage();
  });
}
