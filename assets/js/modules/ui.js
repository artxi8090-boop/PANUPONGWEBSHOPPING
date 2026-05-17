/**
 * UI Module + Localization (i18n) + Welcome Animation
 *
 * ฟีเจอร์:
 * - โหลด header template แบบ dynamic พร้อมคำนวณ path
 * - i18n 3 ภาษา (th/en/zh) บันทึกค่าลง localStorage
 * - formatPrice() แสดงผล ฿ / $ / ¥ ตามภาษา
 * - Welcome Overlay Animation เมื่อเปลี่ยนภาษา
 * - Toast Notification (ใช้สีเขียว accent)
 * - Safe DOM access (ป้องกัน null error)
 */

import { auth } from './auth.js';

const LANG_STORAGE_KEY = 'panupong_lang';

export const UI = {

  SUPPORTED_LANGS: ['th', 'en', 'zh'],

  /* ===== Localization ===== */

  getLanguage() {
    const stored = localStorage.getItem(LANG_STORAGE_KEY);
    if (stored && this.SUPPORTED_LANGS.includes(stored)) {
      return stored;
    }

    const htmlLang = document.documentElement.lang;
    if (htmlLang) {
      const short = htmlLang.substring(0, 2);
      if (this.SUPPORTED_LANGS.includes(short)) return short;
    }

    const browserLang = navigator.language || navigator.userLanguage || '';
    const shortBrowser = browserLang.substring(0, 2);
    if (this.SUPPORTED_LANGS.includes(shortBrowser)) return shortBrowser;

    return 'th';
  },

  setLanguage(lang) {
    if (!this.SUPPORTED_LANGS.includes(lang)) {
      console.warn(`[UI] Unsupported language: ${lang}`);
      return;
    }

    localStorage.setItem(LANG_STORAGE_KEY, lang);
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : lang;
  },

  t(key) {
    const translations = {
      th: {
        'site.name': 'Panupong shopping',
        'nav.home': 'หน้าแรก',
        'nav.products': 'สินค้า',
        'nav.checkout': 'ชำระเงิน',
        'nav.profile': 'โปรไฟล์',
        'nav.about': 'เกี่ยวกับเรา',
        'nav.login': 'เข้าสู่ระบบ',
        'nav.register': 'สมัครสมาชิก',
        'nav.logout': 'ออกจากระบบ',
        'lang.label': 'ภาษา',
        'hero.title': 'ยินดีต้อนรับสู่ Panupong shopping',
        'hero.subtitle': 'ค้นพบสินค้าคุณภาพในราคาสุดพิเศษ',
        'hero.cta': 'เลือกซื้อเลย',
        'products.title': 'สินค้าทั้งหมด',
        'products.featured': 'สินค้าแนะนำ',
        'products.addToCart': 'เพิ่มลงตะกร้า',
        'products.contactSales': 'ติดต่อเซลล์',
        'products.contactSupport': 'ติดต่อซัพพอร์ต',
        'contact.modal.salesTitle': 'ติดต่อเซลล์ประจำสินค้า',
        'contact.modal.supportTitle': 'ติดต่อฝ่ายสนับสนุน',
        'contact.modal.name': 'ชื่อของคุณ',
        'contact.modal.email': 'อีเมล',
        'contact.modal.message': 'ข้อความ',
        'contact.modal.send': 'ส่งข้อความ',
        'contact.modal.success': 'ส่งข้อความสำเร็จ! เจ้าหน้าที่จะติดต่อกลับโดยเร็ว',
        'contact.modal.close': 'ปิด',
        'checkout.title': 'ชำระเงิน',
        'checkout.summary': 'สรุปคำสั่งซื้อ',
        'checkout.empty': 'ตะกร้าของคุณว่างเปล่า',
        'checkout.billing': 'ข้อมูลการเรียกเก็บเงิน',
        'checkout.name': 'ชื่อ-นามสกุล',
        'checkout.email': 'อีเมล',
        'checkout.address': 'ที่อยู่',
        'checkout.city': 'เมือง',
        'checkout.zip': 'รหัสไปรษณีย์',
        'checkout.country': 'ประเทศ',
        'checkout.submit': 'ยืนยันการสั่งซื้อ',
        'checkout.total': 'รวมทั้งหมด',
        'checkout.remove': 'ลบ',
        'profile.title': 'โปรไฟล์ผู้ใช้',
        'profile.info': 'ข้อมูลโปรไฟล์',
        'profile.settings': 'ตั้งค่าบัญชี',
        'profile.username': 'ชื่อผู้ใช้',
        'profile.email': 'อีเมล',
        'profile.password': 'รหัสผ่านใหม่',
        'profile.currentPassword': 'รหัสผ่านเดิม',
        'profile.update': 'อัปเดตโปรไฟล์',
        'profile.changePassword': 'เปลี่ยนรหัสผ่าน',
        'profile.memberSince': 'สมาชิกตั้งแต่',
        'profile.orderHistory': 'ประวัติการสั่งซื้อ',
        'profile.noOrders': 'ยังไม่มีคำสั่งซื้อ',
        'profile.notLoggedIn': 'ยังไม่ได้เข้าสู่ระบบ',
        'profile.loginPrompt': 'กรุณาเข้าสู่ระบบเพื่อดูโปรไฟล์ของคุณ',
        'profile.na': 'ไม่มีข้อมูล',
        'profile.logout': 'ออกจากระบบ',
        'cart.added': 'เพิ่มลงตะกร้าแล้ว',
        'cart.removed': 'ลบออกจากตะกร้าแล้ว',
        'cart.empty': 'ตะกร้าว่างเปล่า กรุณาเพิ่มสินค้าก่อนชำระเงิน',
        'cart.checkoutSuccess': 'สั่งซื้อสำเร็จ! ขอบคุณที่เลือกซื้อกับ Panupong shopping',
        'profile.updated': 'อัปเดตโปรไฟล์สำเร็จ',
        'profile.passwordChanged': 'เปลี่ยนรหัสผ่านสำเร็จ',
        'profile.securityTitle': 'ความปลอดภัยของบัญชี',
        'profile.loginCount': 'ครั้งเข้าสู่ระบบ',
        'profile.memberDays': 'วันสมาชิก',
        'profile.loginHistoryTitle': 'ประวัติการเข้าสู่ระบบล่าสุด',
        'profile.noHistory': 'ไม่มีประวัติ',
        'profile.loginSuccess': 'สำเร็จ',
        'profile.loginFailed': 'ล้มเหลว',
        'login.title': 'เข้าสู่ระบบ',
        'login.subtitle': 'ยินดีต้อนรับกลับมา',
        'login.submit': 'เข้าสู่ระบบ',
        'login.noAccount': 'ยังไม่มีบัญชี?',
        'login.registerLink': 'สมัครสมาชิก',
        'login.rememberMe': 'จดจำการเข้าสู่ระบบ',
        'login.forgotPassword': 'ลืมรหัสผ่าน?',
        'login.securityHint': 'ระบบป้องกัน: บัญชีจะถูกล็อกชั่วคราวหากใส่รหัสผ่านผิด 5 ครั้ง',
        'register.securityHint': 'รหัสผ่านต้องมีอย่างน้อย 8 ตัวอักษร พร้อมตัวพิมพ์ใหญ่ ตัวเลข และอักขระพิเศษ',
        'register.title': 'สมัครสมาชิก',
        'register.subtitle': 'สร้างบัญชีใหม่เพื่อเริ่มต้นใช้งาน',
        'register.submit': 'สมัครสมาชิก',
        'register.hasAccount': 'มีบัญชีอยู่แล้ว?',
        'register.loginLink': 'เข้าสู่ระบบ',
        'register.confirmPassword': 'ยืนยันรหัสผ่าน',
        'validation.name': 'กรุณากรอกชื่อ-นามสกุล',
        'validation.nameShort': 'ชื่อต้องมีอย่างน้อย 2 ตัวอักษร',
        'validation.email': 'กรุณากรอกอีเมล',
        'validation.emailInvalid': 'กรุณากรอกอีเมลให้ถูกต้อง',
        'validation.address': 'กรุณากรอกที่อยู่',
        'validation.addressShort': 'กรุณากรอกที่อยู่ให้ครบถ้วน',
        'validation.city': 'กรุณากรอกเมือง',
        'validation.zip': 'กรุณากรอกรหัสไปรษณีย์',
        'validation.zipInvalid': 'กรุณากรอกรหัสไปรษณีย์ให้ถูกต้อง',
        'validation.country': 'กรุณากรอกประเทศ',
        'validation.username': 'กรุณากรอกชื่อผู้ใช้',
        'validation.usernameShort': 'ชื่อผู้ใช้ต้องมีอย่างน้อย 3 ตัวอักษร',
        'validation.password': 'กรุณากรอกรหัสผ่าน',
        'validation.passwordShort': 'รหัสผ่านต้องมีอย่างน้อย 8 ตัวอักษร',
        'validation.passwordMismatch': 'รหัสผ่านไม่ตรงกัน',
        'validation.passwordWrong': 'รหัสผ่านเดิมไม่ถูกต้อง',
        'validation.required': 'กรุณากรอกข้อมูลให้ครบถ้วน',
        'footer.text': '© 2026 Panupong shopping สงวนลิขสิทธิ์',
        'welcome.title': 'ยินดีต้อนรับสู่',
        'welcome.brand': 'Panupong shopping',
        'error.general': 'เกิดข้อผิดพลาด กรุณาลองใหม่',
        'error.notFound': 'ไม่พบข้อมูล',
        'error.unauthorized': 'กรุณาเข้าสู่ระบบก่อน',
        'error.accountLocked': 'บัญชีถูกล็อกชั่วคราว กรุณาลองใหม่ใน {0} นาที'
      },
      en: {
        'site.name': 'Panupong shopping',
        'nav.home': 'Home',
        'nav.products': 'Products',
        'nav.checkout': 'Checkout',
        'nav.profile': 'Profile',
        'nav.about': 'About Us',
        'nav.login': 'Login',
        'nav.register': 'Register',
        'nav.logout': 'Logout',
        'lang.label': 'Language',
        'hero.title': 'Welcome to Panupong shopping',
        'hero.subtitle': 'Find the best products at amazing prices',
        'hero.cta': 'Shop Now',
        'products.title': 'All Products',
        'products.featured': 'Featured Products',
        'products.addToCart': 'Add to Cart',
        'products.contactSales': 'Contact Sales',
        'products.contactSupport': 'Contact Support',
        'contact.modal.salesTitle': 'Contact Sales Representative',
        'contact.modal.supportTitle': 'Contact Support Team',
        'contact.modal.name': 'Your Name',
        'contact.modal.email': 'Email',
        'contact.modal.message': 'Message',
        'contact.modal.send': 'Send Message',
        'contact.modal.success': 'Message sent successfully! Our team will get back to you soon.',
        'contact.modal.close': 'Close',
        'checkout.title': 'Checkout',
        'checkout.summary': 'Order Summary',
        'checkout.empty': 'Your cart is empty',
        'checkout.billing': 'Billing Information',
        'checkout.name': 'Full Name',
        'checkout.email': 'Email',
        'checkout.address': 'Address',
        'checkout.city': 'City',
        'checkout.zip': 'ZIP Code',
        'checkout.country': 'Country',
        'checkout.submit': 'Complete Purchase',
        'checkout.total': 'Total',
        'checkout.remove': 'Remove',
        'profile.title': 'User Profile',
        'profile.info': 'Profile Information',
        'profile.settings': 'Account Settings',
        'profile.username': 'Username',
        'profile.email': 'Email',
        'profile.password': 'New Password',
        'profile.currentPassword': 'Current Password',
        'profile.update': 'Update Profile',
        'profile.changePassword': 'Change Password',
        'profile.memberSince': 'Member Since',
        'profile.orderHistory': 'Order History',
        'profile.noOrders': 'No orders yet',
        'profile.notLoggedIn': 'Not logged in',
        'profile.loginPrompt': 'Please log in to view your profile',
        'profile.na': 'N/A',
        'profile.logout': 'Logout',
        'cart.added': 'added to cart!',
        'cart.removed': 'removed from cart',
        'cart.empty': 'Your cart is empty. Please add items before checkout.',
        'cart.checkoutSuccess': 'Order placed successfully! Thank you for shopping at Panupong shopping',
        'profile.updated': 'Profile updated successfully!',
        'profile.passwordChanged': 'Password changed successfully!',
        'profile.securityTitle': 'Account Security',
        'profile.loginCount': 'Login Count',
        'profile.memberDays': 'Days Member',
        'profile.loginHistoryTitle': 'Recent Login History',
        'profile.noHistory': 'No history',
        'profile.loginSuccess': 'Success',
        'profile.loginFailed': 'Failed',
        'login.title': 'Login',
        'login.subtitle': 'Welcome back',
        'login.submit': 'Sign In',
        'login.noAccount': "Don't have an account?",
        'login.registerLink': 'Register',
        'login.rememberMe': 'Remember me',
        'login.forgotPassword': 'Forgot password?',
        'login.securityHint': 'Security: Account will be temporarily locked after 5 failed attempts',
        'register.securityHint': 'Password must be at least 8 characters with uppercase, numbers, and special characters',
        'register.title': 'Register',
        'register.subtitle': 'Create a new account to get started',
        'register.submit': 'Sign Up',
        'register.hasAccount': 'Already have an account?',
        'register.loginLink': 'Login',
        'register.confirmPassword': 'Confirm Password',
        'validation.name': 'Please enter your full name.',
        'validation.nameShort': 'Name must be at least 2 characters.',
        'validation.email': 'Please enter your email address.',
        'validation.emailInvalid': 'Please enter a valid email address.',
        'validation.address': 'Please enter your address.',
        'validation.addressShort': 'Please enter a complete address.',
        'validation.city': 'Please enter your city.',
        'validation.zip': 'Please enter your ZIP code.',
        'validation.zipInvalid': 'Please enter a valid ZIP code.',
        'validation.country': 'Please enter your country.',
        'validation.username': 'Please enter a username.',
        'validation.usernameShort': 'Username must be at least 3 characters.',
        'validation.password': 'Please enter a password.',
        'validation.passwordShort': 'Password must be at least 8 characters.',
        'validation.passwordMismatch': 'Passwords do not match.',
        'validation.passwordWrong': 'Current password is incorrect.',
        'validation.required': 'Please fill in all required fields.',
        'footer.text': '© 2026 Panupong shopping. All rights reserved.',
        'welcome.title': 'Welcome to',
        'welcome.brand': 'Panupong shopping',
        'error.general': 'An error occurred. Please try again.',
        'error.notFound': 'Data not found.',
        'error.unauthorized': 'Please log in first.',
        'error.accountLocked': 'Account temporarily locked. Please try again in {0} minutes.'
      },
      zh: {
        'site.name': 'Panupong shopping',
        'nav.home': '首页',
        'nav.products': '商品',
        'nav.checkout': '结账',
        'nav.profile': '个人资料',
        'nav.about': '关于我们',
        'nav.login': '登录',
        'nav.register': '注册',
        'nav.logout': '退出',
        'lang.label': '语言',
        'hero.title': '欢迎来到 Panupong shopping',
        'hero.subtitle': '以最优惠的价格发现最优质的产品',
        'hero.cta': '立即选购',
        'products.title': '全部商品',
        'products.featured': '推荐商品',
        'products.addToCart': '加入购物车',
        'products.contactSales': '联系销售',
        'products.contactSupport': '联系支持',
        'contact.modal.salesTitle': '联系销售代表',
        'contact.modal.supportTitle': '联系支持团队',
        'contact.modal.name': '您的姓名',
        'contact.modal.email': '电子邮箱',
        'contact.modal.message': '留言',
        'contact.modal.send': '发送消息',
        'contact.modal.success': '消息发送成功！我们的团队将尽快回复您。',
        'contact.modal.close': '关闭',
        'checkout.title': '结账',
        'checkout.summary': '订单摘要',
        'checkout.empty': '您的购物车是空的',
        'checkout.billing': '账单信息',
        'checkout.name': '姓名',
        'checkout.email': '电子邮箱',
        'checkout.address': '地址',
        'checkout.city': '城市',
        'checkout.zip': '邮政编码',
        'checkout.country': '国家',
        'checkout.submit': '确认订单',
        'checkout.total': '合计',
        'checkout.remove': '移除',
        'profile.title': '用户资料',
        'profile.info': '资料信息',
        'profile.settings': '账户设置',
        'profile.username': '用户名',
        'profile.email': '电子邮箱',
        'profile.password': '新密码',
        'profile.currentPassword': '当前密码',
        'profile.update': '更新资料',
        'profile.changePassword': '修改密码',
        'profile.memberSince': '会员始于',
        'profile.orderHistory': '订单历史',
        'profile.noOrders': '暂无订单',
        'profile.notLoggedIn': '尚未登录',
        'profile.loginPrompt': '请登录以查看您的个人资料',
        'profile.na': '无',
        'profile.logout': '退出登录',
        'cart.added': '已加入购物车！',
        'cart.removed': '已从购物车移除',
        'cart.empty': '购物车为空，请先添加商品再结账。',
        'cart.checkoutSuccess': '订单提交成功！感谢您在 Panupong shopping 购物',
        'profile.updated': '资料更新成功！',
        'profile.passwordChanged': '密码修改成功！',
        'profile.securityTitle': '账户安全',
        'profile.loginCount': '登录次数',
        'profile.memberDays': '天会员',
        'profile.loginHistoryTitle': '最近登录记录',
        'profile.noHistory': '无记录',
        'profile.loginSuccess': '成功',
        'profile.loginFailed': '失败',
        'login.title': '登录',
        'login.subtitle': '欢迎回来',
        'login.submit': '登录',
        'login.noAccount': '还没有账户？',
        'login.registerLink': '注册',
        'login.rememberMe': '记住我',
        'login.forgotPassword': '忘记密码？',
        'login.securityHint': '安全提示：连续5次密码错误将临时锁定账户',
        'register.securityHint': '密码必须至少8个字符，包含大写字母、数字和特殊字符',
        'register.title': '注册',
        'register.subtitle': '创建新账户开始使用',
        'register.submit': '注册',
        'register.hasAccount': '已有账户？',
        'register.loginLink': '登录',
        'register.confirmPassword': '确认密码',
        'validation.name': '请输入您的姓名。',
        'validation.nameShort': '姓名至少需要2个字符。',
        'validation.email': '请输入您的电子邮箱。',
        'validation.emailInvalid': '请输入有效的电子邮箱地址。',
        'validation.address': '请输入您的地址。',
        'validation.addressShort': '请输入完整的地址。',
        'validation.city': '请输入您的城市。',
        'validation.zip': '请输入您的邮政编码。',
        'validation.zipInvalid': '请输入有效的邮政编码。',
        'validation.country': '请输入您的国家。',
        'validation.username': '请输入用户名。',
        'validation.usernameShort': '用户名至少需要3个字符。',
        'validation.password': '请输入密码。',
        'validation.passwordShort': '密码至少需要8个字符。',
        'validation.passwordMismatch': '密码不一致。',
        'validation.passwordWrong': '当前密码不正确。',
        'validation.required': '请填写所有必填字段。',
        'footer.text': '© 2026 Panupong shopping 版权所有',
        'welcome.title': '欢迎来到',
        'welcome.brand': 'Panupong shopping',
        'error.general': '发生错误，请重试。',
        'error.notFound': '未找到数据。',
        'error.unauthorized': '请先登录。',
        'error.accountLocked': '账户临时锁定，请在 {0} 分钟后重试。'
      }
    };

    const lang = this.getLanguage();
    const dict = translations[lang] || translations['en'];
    return dict[key] || key;
  },

  /* ===== Format Price (3 currencies) ===== */

  formatPrice(amount, lang) {
    const currentLang = lang || this.getLanguage();

    const currencyMap = {
      'th': { currency: 'THB', locale: 'th-TH' },
      'en': { currency: 'USD', locale: 'en-US' },
      'zh': { currency: 'CNY', locale: 'zh-CN' }
    };

    const config = currencyMap[currentLang] || currencyMap['en'];

    return new Intl.NumberFormat(config.locale, {
      style: 'currency',
      currency: config.currency,
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(amount);
  },

  /* ===== Path Resolution ===== */

  getPathPrefix() {
    const pathname = window.location.pathname;
    const pathParts = pathname.split('/').filter(part => part.length > 0);
    const depth = pathParts.length - 1;
    if (depth <= 0) return '';
    return '../'.repeat(depth);
  },

  /* ===== Dynamic Header Loader ===== */

  async loadHeader(currentPage = 'home') {
    const placeholder = document.getElementById('header-placeholder');
    if (!placeholder) {
      console.warn('[UI] header-placeholder not found in DOM');
      return;
    }

    try {
      const prefix = this.getPathPrefix();
      const response = await fetch(`${prefix}components/header.html`);

      if (!response.ok) throw new Error(`Failed to load header: ${response.status}`);

      const html = await response.text();
      placeholder.innerHTML = html;

      this._fixHeaderLinks(prefix);
      this._translateHeader();
      this._initLanguageSwitcher();
      this._updateAuthNav();
      this._highlightActiveNav(currentPage);
      this._syncCartCount();

    } catch (error) {
      console.error('[UI] Error loading header:', error);
      placeholder.innerHTML = this._buildFallbackHeader();
      this._translateHeader();
      this._initLanguageSwitcher();
      this._updateAuthNav();
      this._highlightActiveNav(currentPage);
      this._syncCartCount();
    }
  },

  _translateHeader() {
    const navLinks = document.querySelectorAll('#header-placeholder .nav-links a');
    navLinks.forEach(link => {
      const href = link.getAttribute('href') || '';
      let key = null;

      if (href.includes('products')) key = 'nav.products';
      else if (href.includes('checkout')) key = 'nav.checkout';
      else if (href.includes('profile')) key = 'nav.profile';
      else if (href.includes('about')) key = 'nav.about';
      else if (href.includes('login')) key = 'nav.login';
      else if (href.includes('register')) key = 'nav.register';
      else if (href.endsWith('index.html') || href.endsWith('/')) key = 'nav.home';

      if (key) link.textContent = this.t(key);
    });

    const langLabel = document.querySelector('#header-placeholder .lang-label');
    if (langLabel) langLabel.textContent = this.t('lang.label');

    const logoutLink = document.querySelector('#header-placeholder .auth-logout');
    if (logoutLink) logoutLink.textContent = this.t('nav.logout');
  },

  _initLanguageSwitcher() {
    const langSelect = document.getElementById('language-select');
    if (!langSelect) return;

    langSelect.value = this.getLanguage();
    langSelect.addEventListener('change', (event) => {
      const newLang = event.target.value;
      this.setLanguage(newLang);
      this.triggerWelcomeAnimation(newLang);
    });
  },

  _updateAuthNav() {
    const authNav = document.querySelector('#header-placeholder .auth-nav');
    if (!authNav) return;

    const isLoggedIn = auth.isLoggedIn();

    if (isLoggedIn) {
      authNav.classList.add('logged-in');
      authNav.classList.remove('logged-out');
    } else {
      authNav.classList.add('logged-out');
      authNav.classList.remove('logged-in');
    }
  },

  _buildFallbackHeader() {
    const prefix = this.getPathPrefix();
    const currentLang = this.getLanguage();
    const isLoggedIn = auth.isLoggedIn();

    return `
      <header>
        <nav>
          <div class="logo"><h1><a href="${prefix}index.html">${this.t('site.name')}</a></h1></div>
          <ul class="nav-links">
            <li><a href="${prefix}index.html">${this.t('nav.home')}</a></li>
            <li><a href="${prefix}pages/products/index.html">${this.t('nav.products')}</a></li>
            <li><a href="${prefix}pages/checkout/index.html">${this.t('nav.checkout')}</a></li>
            <li><a href="${prefix}pages/profile/index.html">${this.t('nav.profile')}</a></li>
          </ul>
          <div class="header-right">
            <div class="lang-switcher">
              <label for="language-select" class="lang-label">${this.t('lang.label')}</label>
              <select id="language-select">
                <option value="th" ${currentLang === 'th' ? 'selected' : ''}>TH</option>
                <option value="en" ${currentLang === 'en' ? 'selected' : ''}>EN</option>
                <option value="zh" ${currentLang === 'zh' ? 'selected' : ''}>ZH</option>
              </select>
            </div>
            <div class="auth-nav ${isLoggedIn ? 'logged-in' : 'logged-out'}">
              ${isLoggedIn ? `<a href="#" class="auth-logout">${this.t('nav.logout')}</a>` : `<a href="${prefix}pages/login/index.html">${this.t('nav.login')}</a>`}
            </div>
            <div class="cart-icon">
              <span id="cart-count">0</span>
            </div>
          </div>
        </nav>
      </header>
    `;
  },

  _fixHeaderLinks(prefix) {
    const header = document.querySelector('#header-placeholder header, #header-placeholder nav');
    if (!header) return;

    const links = header.querySelectorAll('a[href]');
    links.forEach(link => {
      const href = link.getAttribute('href');
      if (href && !href.startsWith('http') && !href.startsWith('#') && !href.startsWith(prefix)) {
        link.setAttribute('href', prefix + href.replace(/^(\.\.\/)+/, ''));
      }
    });

    // Handle logout link
    const logoutLink = header.querySelector('.auth-logout');
    if (logoutLink) {
      logoutLink.addEventListener('click', (e) => {
        e.preventDefault();
        auth.logout();
        this.showToast(this.t('nav.logout'), 'info', 2000);
        setTimeout(() => {
          window.location.href = this.getPathPrefix() + 'index.html';
        }, 500);
      });
    }
  },

  _highlightActiveNav(currentPage) {
    const navLinks = document.querySelectorAll('#header-placeholder .nav-links a');
    const pageMap = {
      'home': 'index.html',
      'products': 'products/index.html',
      'checkout': 'checkout/index.html',
      'profile': 'profile/index.html',
      'login': 'login/index.html',
      'register': 'register/index.html',
      'about': 'about/index.html'
    };

    const target = pageMap[currentPage];
    if (!target) return;

    navLinks.forEach(link => {
      if (link.getAttribute('href').includes(target)) {
        link.classList.add('active');
        link.setAttribute('aria-current', 'page');
      }
    });
  },

  _syncCartCount() {
    const updateCount = () => {
      const cartCountEl = document.getElementById('cart-count');
      if (cartCountEl) {
        try {
          const stored = localStorage.getItem('panupong_cart');
          const items = stored ? JSON.parse(stored) : [];
          const total = items.reduce((sum, item) => sum + item.quantity, 0);
          cartCountEl.textContent = total;
        } catch (error) {
          cartCountEl.textContent = '0';
        }
      }
    };

    updateCount();
    window.addEventListener('cart:updated', updateCount);
  },

  /* ===== Welcome Overlay Animation ===== */

  triggerWelcomeAnimation(lang) {
    const welcomeMessages = {
      'th': 'ยินดีต้อนรับสู่ Panupong shopping',
      'en': 'Welcome to Panupong shopping',
      'zh': '欢迎来到 Panupong shopping'
    };

    const message = welcomeMessages[lang] || welcomeMessages['en'];

    const existing = document.getElementById('welcome-overlay');
    if (existing) document.body.removeChild(existing);

    const overlay = document.createElement('div');
    overlay.id = 'welcome-overlay';
    overlay.setAttribute('role', 'alert');
    overlay.setAttribute('aria-live', 'assertive');

    overlay.innerHTML = `
      <div class="welcome-content">
        <div class="welcome-glow"></div>
        <h1 class="welcome-text">${message}</h1>
        <div class="welcome-subtitle">
          <span class="welcome-lang-badge">${lang.toUpperCase()}</span>
        </div>
      </div>
    `;

    document.body.appendChild(overlay);

    requestAnimationFrame(() => {
      overlay.classList.add('show');
    });

    setTimeout(() => {
      overlay.classList.remove('show');
      overlay.classList.add('hide');

      setTimeout(() => {
        if (overlay.parentNode) document.body.removeChild(overlay);
        this._refreshPageContent();
      }, 600);
    }, 2500);
  },

  _refreshPageContent() {
    window.dispatchEvent(new CustomEvent('lang:changed', {
      detail: { lang: this.getLanguage() }
    }));
  },

  /* ===== Toast Notification ===== */

  showToast(message, type = 'info', duration = 3000) {
    let toastContainer = document.getElementById('toast-container');

    if (!toastContainer) {
      toastContainer = document.createElement('div');
      toastContainer.id = 'toast-container';
      toastContainer.setAttribute('role', 'alert');
      toastContainer.setAttribute('aria-live', 'polite');
      document.body.appendChild(toastContainer);
    }

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;

    const iconMap = {
      'success': '&#10003;',
      'error': '&#10007;',
      'warning': '&#9888;',
      'info': '&#9432;'
    };

    toast.innerHTML = `
      <span class="toast-icon">${iconMap[type] || iconMap['info']}</span>
      <span class="toast-message">${this._escapeHtml(message)}</span>
      <button class="toast-close" aria-label="Close">&times;</button>
    `;

    toastContainer.appendChild(toast);

    requestAnimationFrame(() => {
      toast.classList.add('show');
    });

    const closeToast = () => {
      toast.classList.remove('show');
      toast.classList.add('hide');
      setTimeout(() => {
        if (toast.parentNode) toast.parentNode.removeChild(toast);
      }, 300);
    };

    const closeBtn = toast.querySelector('.toast-close');
    if (closeBtn) closeBtn.addEventListener('click', closeToast);

    setTimeout(closeToast, duration);
  },

  /* ===== Safe DOM Access ===== */

  safeQuerySelector(selector, parent = document) {
    try {
      return parent.querySelector(selector);
    } catch (error) {
      console.warn(`[UI] Invalid selector: ${selector}`, error);
      return null;
    }
  },

  safeQuerySelectorAll(selector, parent = document) {
    try {
      return parent.querySelectorAll(selector);
    } catch (error) {
      console.warn(`[UI] Invalid selector: ${selector}`, error);
      return document.createDocumentFragment().childNodes;
    }
  },

  _escapeHtml(text) {
    const div = document.createElement('div');
    div.appendChild(document.createTextNode(text));
    return div.innerHTML;
  },

  /* ===== DOM Element Factory ===== */

  createElement(tag, attributes = {}, children = []) {
    const element = document.createElement(tag);

    Object.entries(attributes).forEach(([key, value]) => {
      if (key === 'className') {
        element.className = value;
      } else if (key === 'textContent') {
        element.textContent = value;
      } else if (key.startsWith('on') && typeof value === 'function') {
        element.addEventListener(key.substring(2).toLowerCase(), value);
      } else if (typeof value === 'boolean') {
        if (value) element.setAttribute(key, '');
      } else if (value !== null && value !== undefined) {
        element.setAttribute(key, value);
      }
    });

    if (typeof children === 'string') {
      element.textContent = children;
    } else if (Array.isArray(children)) {
      children.forEach(child => {
        if (child) {
          if (typeof child === 'string') {
            element.appendChild(document.createTextNode(child));
          } else if (child instanceof Node) {
            element.appendChild(child);
          }
        }
      });
    }

    return element;
  }
};
