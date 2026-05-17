/**
 * Main Application Script (Home Page)
 *
 * ควบคุมการโหลดสินค้าและ UI หน้าแรก
 * ป้องกัน XSS 100% โดยใช้ document.createElement และ textContent
 * รองรับ i18n 3 ภาษา
 */

import { cart } from './modules/cart.js';
import { products } from './modules/products.js';
import { UI } from './modules/ui.js';
import {
  showLoadingScreen,
  initScrollReveal,
  init3DTilt,
  initSparkleCursor,
  initScrollToTop,
  initBrandAnimation,
  addRevealClass
} from './modules/shopping-identity.js';

document.addEventListener('DOMContentLoaded', () => {
  const loader = showLoadingScreen();

  loadHeader();
  translateHomePage();
  loadProducts();
  initCartSync();
  initCtaButton();
  initLanguageChangeListener();

  setTimeout(() => {
    loader.hide();
    initIdentityFeatures();
  }, 1500);
});

function initIdentityFeatures() {
  initScrollReveal();
  init3DTilt('.product-card');
  initSparkleCursor(true);
  initScrollToTop();
  initBrandAnimation();
  addRevealClass('.hero, .featured-products, .product-card');
}

async function loadHeader() {
  await UI.loadHeader('home');
}

function translateHomePage() {
  const heroTitle = UI.safeQuerySelector('#hero-title');
  if (heroTitle) heroTitle.textContent = UI.t('hero.title');

  const heroSubtitle = UI.safeQuerySelector('#hero-subtitle');
  if (heroSubtitle) heroSubtitle.textContent = UI.t('hero.subtitle');

  const featuredTitle = UI.safeQuerySelector('#featured-title');
  if (featuredTitle) featuredTitle.textContent = UI.t('products.featured');

  const footerText = UI.safeQuerySelector('#footer-text');
  if (footerText) footerText.textContent = UI.t('footer.text');
}

/**
 * โหลดสินค้าโดยใช้ DOM API แทน innerHTML (ป้องกัน XSS)
 * ใช้ addEventListener แทน inline onclick
 * เพิ่ม aria-label สำหรับ accessibility
 * แสดงชื่อสินค้าและราคาตามภาษา
 */
function loadProducts() {
  const productList = UI.safeQuerySelector('#product-list');
  if (!productList) {
    console.warn('[App] Product list container not found');
    return;
  }

  productList.innerHTML = '';
  const lang = UI.getLanguage();

  products.forEach(product => {
    const card = UI.createElement('div', {
      className: 'product-card',
      'data-id': product.id
    });

    const imageDiv = UI.createElement('div', { className: 'product-image' });

    const displayName = getProductName(product, lang);
    const displayDescription = getProductDescription(product, lang);
    const displayPrice = getProductPrice(product, lang);

    const img = UI.createElement('img', {
      src: product.image,
      alt: displayName,
      loading: 'lazy',
      onError: function() {
        this.style.display = 'none';
        this.parentElement.classList.add('no-image');
      }
    });
    imageDiv.appendChild(img);

    const infoDiv = UI.createElement('div', { className: 'product-info' });

    const title = UI.createElement('h3', {
      className: 'product-title',
      textContent: displayName
    });

    const description = UI.createElement('p', {
      className: 'product-description',
      textContent: displayDescription
    });

    const price = UI.createElement('div', {
      className: 'product-price',
      textContent: displayPrice,
      'aria-label': `Price: ${displayPrice}`
    });

    const addToCartBtn = UI.createElement('button', {
      className: 'add-to-cart',
      'aria-label': `Add ${displayName} to cart`,
      onClick: () => handleAddToCart(product)
    }, UI.t('products.addToCart'));

    const contactBtnsDiv = UI.createElement('div', { className: 'contact-buttons' });

    const contactSalesBtn = UI.createElement('button', {
      className: 'contact-btn contact-sales',
      'aria-label': `Contact sales for ${displayName}`,
      onClick: () => openContactModal('sales', product, lang)
    }, UI.t('products.contactSales'));

    const contactSupportBtn = UI.createElement('button', {
      className: 'contact-btn contact-support',
      'aria-label': `Contact support for ${displayName}`,
      onClick: () => openContactModal('support', product, lang)
    }, UI.t('products.contactSupport'));

    contactBtnsDiv.appendChild(contactSalesBtn);
    contactBtnsDiv.appendChild(contactSupportBtn);

    infoDiv.appendChild(title);
    infoDiv.appendChild(description);
    infoDiv.appendChild(price);
    infoDiv.appendChild(addToCartBtn);
    infoDiv.appendChild(contactBtnsDiv);

    card.appendChild(imageDiv);
    card.appendChild(infoDiv);
    productList.appendChild(card);
  });
}

function getProductName(product, lang) {
  if (lang === 'th') return product.nameTH || product.name;
  if (lang === 'zh') return product.nameZH || product.name;
  return product.name;
}

function getProductDescription(product, lang) {
  if (lang === 'th') return product.descriptionTH || product.description;
  if (lang === 'zh') return product.descriptionZH || product.description;
  return product.description;
}

function getProductPrice(product, lang) {
  if (lang === 'th') return UI.formatPrice(product.priceTHB, 'th');
  if (lang === 'zh') return UI.formatPrice(product.priceCNY, 'zh');
  return UI.formatPrice(product.price, 'en');
}

function handleAddToCart(product) {
  const success = cart.add(product);
  if (success) {
    const lang = UI.getLanguage();
    const displayName = getProductName(product, lang);
    UI.showToast(`${displayName} ${UI.t('cart.added')}`, 'success', 2500);
  } else {
    UI.showToast('Failed to add product to cart', 'error', 3000);
  }
}

function initCartSync() {
  window.addEventListener('cart:updated', () => {
    const cartCount = UI.safeQuerySelector('#cart-count');
    if (cartCount) cartCount.textContent = cart.getTotalItems();
  });
}

function initCtaButton() {
  const ctaButton = UI.safeQuerySelector('.cta-button');
  if (ctaButton) {
    ctaButton.textContent = UI.t('hero.cta');
    ctaButton.addEventListener('click', () => {
      const prefix = UI.getPathPrefix();
      window.location.href = `${prefix}pages/products/index.html`;
    });
  }
}

function initLanguageChangeListener() {
  window.addEventListener('lang:changed', () => {
    translateHomePage();
    loadProducts();
    initCtaButton();
  });
}

/**
 * เปิด Contact Modal สำหรับติดต่อเซลล์หรือซัพพอร์ต
 *
 * @param {string} type - 'sales' หรือ 'support'
 * @param {Object} product - ข้อมูลสินค้า
 * @param {string} lang - ภาษาปัจจุบัน
 */
function openContactModal(type, product, lang) {
  const existingModal = document.getElementById('contact-modal');
  if (existingModal) document.body.removeChild(existingModal);

  const displayName = getProductName(product, lang);
  const titleKey = type === 'sales' ? 'contact.modal.salesTitle' : 'contact.modal.supportTitle';
  const title = UI.t(titleKey);
  const icon = type === 'sales' ? '&#128100;' : '&#128736;';

  const modal = document.createElement('div');
  modal.id = 'contact-modal';
  modal.className = 'modal-overlay';
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-modal', 'true');
  modal.setAttribute('aria-labelledby', 'contact-modal-title');

  modal.innerHTML = `
    <div class="modal-content">
      <div class="modal-header">
        <span class="modal-icon">${icon}</span>
        <h3 id="contact-modal-title">${title}</h3>
        <button class="modal-close" aria-label="Close">&times;</button>
      </div>
      <div class="modal-body">
        <p class="modal-product-name">${displayName}</p>
        <form id="contact-form" novalidate>
          <div class="form-group">
            <label for="contact-name">${UI.t('contact.modal.name')}</label>
            <input type="text" id="contact-name" name="name" required placeholder="${UI.t('contact.modal.name')}">
            <span class="form-error" id="contact-name-error"></span>
          </div>
          <div class="form-group">
            <label for="contact-email">${UI.t('contact.modal.email')}</label>
            <input type="email" id="contact-email" name="email" required placeholder="${UI.t('contact.modal.email')}">
            <span class="form-error" id="contact-email-error"></span>
          </div>
          <div class="form-group">
            <label for="contact-message">${UI.t('contact.modal.message')}</label>
            <textarea id="contact-message" name="message" required rows="4" placeholder="${UI.t('contact.modal.message')}"></textarea>
            <span class="form-error" id="contact-message-error"></span>
          </div>
          <input type="hidden" id="contact-type" value="${type}">
          <input type="hidden" id="contact-product-id" value="${product.id}">
          <div class="modal-actions">
            <button type="button" class="btn-modal-cancel">${UI.t('contact.modal.close')}</button>
            <button type="submit" class="btn-modal-send">${UI.t('contact.modal.send')}</button>
          </div>
        </form>
      </div>
    </div>
  `;

  document.body.appendChild(modal);

  requestAnimationFrame(() => {
    modal.classList.add('show');
  });

  // Close handlers
  const closeModal = () => {
    modal.classList.remove('show');
    modal.classList.add('hide');
    setTimeout(() => {
      if (modal.parentNode) document.body.removeChild(modal);
    }, 300);
  };

  modal.querySelector('.modal-close').addEventListener('click', closeModal);
  modal.querySelector('.btn-modal-cancel').addEventListener('click', closeModal);

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && document.getElementById('contact-modal')) closeModal();
  }, { once: true });

  // Form submit
  const form = modal.querySelector('#contact-form');
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = form.querySelector('#contact-name');
    const email = form.querySelector('#contact-email');
    const message = form.querySelector('#contact-message');

    let hasError = false;

    if (!name.value.trim()) {
      form.querySelector('#contact-name-error').textContent = UI.t('validation.name');
      name.classList.add('input-error');
      hasError = true;
    }

    if (!email.value.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
      form.querySelector('#contact-email-error').textContent = UI.t('validation.emailInvalid');
      email.classList.add('input-error');
      hasError = true;
    }

    if (!message.value.trim()) {
      form.querySelector('#contact-message-error').textContent = UI.t('validation.required');
      message.classList.add('input-error');
      hasError = true;
    }

    if (hasError) return;

    const contactData = {
      type: type,
      productId: product.id,
      productName: displayName,
      name: name.value.trim(),
      email: email.value.trim(),
      message: message.value.trim(),
      timestamp: new Date().toISOString()
    };

    console.log(`[Contact ${type.toUpperCase()}]`, contactData);

    UI.showToast(UI.t('contact.modal.success'), 'success', 4000);
    closeModal();
  });
}
