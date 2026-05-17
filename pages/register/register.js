/**
 * Register Page Script
 *
 * ฟอร์มสมัครสมาชิกพร้อม:
 * - Password Strength Indicator (แสดงระดับความแข็งแรงของรหัสผ่าน)
 * - Client-side Validation
 * - บันทึกเข้าสู่โมดูล Auth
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

  loadHeader();
  createBackButton('../../index.html');
  translateRegisterPage();
  initRegisterForm();
  initPasswordStrengthChecker();
  initLanguageChangeListener();

  setTimeout(() => {
    loader.hide();
    initScrollToTop();
  }, 1200);
});

async function loadHeader() {
  await UI.loadHeader('register');
}

function translateRegisterPage() {
  const title = UI.safeQuerySelector('#register-title');
  if (title) title.textContent = UI.t('register.title');

  const subtitle = UI.safeQuerySelector('#register-subtitle');
  if (subtitle) subtitle.textContent = UI.t('register.subtitle');

  const submitBtn = UI.safeQuerySelector('#register-submit');
  if (submitBtn) submitBtn.textContent = UI.t('register.submit');

  const hasAccount = UI.safeQuerySelector('#register-has-account');
  if (hasAccount) {
    hasAccount.innerHTML = `${UI.t('register.hasAccount')} <a href="../login/index.html">${UI.t('register.loginLink')}</a>`;
  }

  const footerText = UI.safeQuerySelector('#footer-text');
  if (footerText) footerText.textContent = UI.t('footer.text');

  const securityHint = UI.safeQuerySelector('#security-hint');
  if (securityHint) securityHint.textContent = UI.t('register.securityHint');

  const usernameLabel = UI.safeQuerySelector('label[for="username"]');
  if (usernameLabel) usernameLabel.textContent = UI.t('profile.username');

  const emailLabel = UI.safeQuerySelector('label[for="email"]');
  if (emailLabel) emailLabel.textContent = UI.t('checkout.email');

  const passwordLabel = UI.safeQuerySelector('label[for="password"]');
  if (passwordLabel) passwordLabel.textContent = UI.t('profile.password');

  const confirmPasswordLabel = UI.safeQuerySelector('label[for="confirm-password"]');
  if (confirmPasswordLabel) confirmPasswordLabel.textContent = UI.t('register.confirmPassword');
}

function initRegisterForm() {
  const form = UI.safeQuerySelector('#register-form');
  if (!form) return;

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    clearErrors();

    const username = form.querySelector('#username');
    const email = form.querySelector('#email');
    const password = form.querySelector('#password');
    const confirmPassword = form.querySelector('#confirm-password');

    const errors = validateRegisterForm(username, email, password, confirmPassword);

    if (Object.keys(errors).length > 0) {
      displayErrors(errors);
      const firstErrorField = form.querySelector(`#${Object.keys(errors)[0]}`);
      if (firstErrorField) firstErrorField.focus();
      return;
    }

    const result = auth.register(
      username.value.trim(),
      email.value.trim(),
      password.value
    );

    if (result.success) {
      UI.showToast(`${UI.t('register.submit')} ${UI.t('profile.updated')}`, 'success', 3000);
      setTimeout(() => {
        window.location.href = '../login/index.html';
      }, 1500);
    } else {
      UI.showToast(result.message, 'error', 4000);
      if (result.passwordIssues && result.passwordIssues.length > 0) {
        updatePasswordStrength(0);
      }
    }
  });

  bindRealTimeValidation(form);
}

/**
 * ตรวจสอบและแสดง Password Strength แบบ real-time
 */
function initPasswordStrengthChecker() {
  const passwordInput = UI.safeQuerySelector('#password');
  if (!passwordInput) return;

  passwordInput.addEventListener('input', () => {
    const result = auth.checkPasswordStrength(passwordInput.value);
    updatePasswordStrength(result.score, result.issues);
  });
}

function updatePasswordStrength(score, issues = []) {
  const fill = UI.safeQuerySelector('#strength-fill');
  const text = UI.safeQuerySelector('#strength-text');

  if (!fill || !text) return;

  const levels = [
    { width: '0%', color: 'transparent', label: '' },
    { width: '20%', color: '#dc3545', label: 'อ่อนมาก' },
    { width: '40%', color: '#fd7e14', label: 'อ่อน' },
    { width: '60%', color: '#ffc107', label: 'ปานกลาง' },
    { width: '80%', color: '#28a745', label: 'แข็งแรง' },
    { width: '100%', color: '#20c997', label: 'แข็งแรงมาก' }
  ];

  const level = levels[score] || levels[0];

  fill.style.width = level.width;
  fill.style.backgroundColor = level.color;
  text.textContent = level.label;
  text.style.color = level.color;
}

function validateRegisterForm(username, email, password, confirmPassword) {
  const errors = {};

  if (!username.value.trim()) {
    errors.username = UI.t('validation.username');
  } else if (username.value.trim().length < 3) {
    errors.username = UI.t('validation.usernameShort');
  }

  if (!email.value.trim()) {
    errors.email = UI.t('validation.email');
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
    errors.email = UI.t('validation.emailInvalid');
  }

  if (!password.value) {
    errors.password = UI.t('validation.password');
  } else {
    const passwordCheck = auth.checkPasswordStrength(password.value);
    if (!passwordCheck.isValid) {
      errors.password = passwordCheck.issues[0];
    }
  }

  if (!confirmPassword.value) {
    errors['confirm-password'] = UI.t('validation.password');
  } else if (password.value !== confirmPassword.value) {
    errors['confirm-password'] = UI.t('validation.passwordMismatch');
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
    translateRegisterPage();
  });
}
