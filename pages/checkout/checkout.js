/**
 * Checkout Page Script
 *
 * ระบบที่อยู่จัดส่ง + โค้ดส่วนลด + สรุปคำสั่งซื้อ
 * รองรับ i18n 3 ภาษา
 */

import { cart } from '../../assets/js/modules/cart.js';
import { applyDiscountCode } from '../../assets/js/modules/products.js';
import { SecureStorage } from '../../assets/js/modules/secure-storage.js';
import { UI } from '../../assets/js/modules/ui.js';
import { createBackButton } from '../../assets/js/modules/back-btn.js';
import {
  showLoadingScreen,
  initScrollReveal,
  initScrollToTop,
  addRevealClass
} from '../../assets/js/modules/shopping-identity.js';

const SHIPPING_FEE = 50;
const ADDRESS_STORAGE_KEY = 'panupong_shipping_address';

let appliedDiscount = null;
let savedAddress = null;

document.addEventListener('DOMContentLoaded', () => {
  const loader = showLoadingScreen();

  loadHeader();
  createBackButton('products/index.html');
  renderCartItems();
  initShippingAddress();
  initDiscountCode();
  initCheckoutSubmit();
  initLanguageChangeListener();

  setTimeout(() => {
    loader.hide();
    initScrollReveal();
    initScrollToTop();
    addRevealClass('.checkout-page, .checkout-section');
  }, 1200);
});

async function loadHeader() {
  await UI.loadHeader('checkout');
}

/* ============================================
   Shipping Address
   ============================================ */

async function initShippingAddress() {
  const display = UI.safeQuerySelector('#saved-address-display');
  const form = UI.safeQuerySelector('#shipping-form');
  const changeBtn = UI.safeQuerySelector('#change-address-btn');
  const saveBtn = UI.safeQuerySelector('#save-address-btn');

  savedAddress = await loadAddress();

  if (savedAddress) {
    showSavedAddress(savedAddress);
  } else {
    showAddressForm();
  }

  if (changeBtn) {
    changeBtn.addEventListener('click', () => {
      showAddressForm();
    });
  }

  if (saveBtn) {
    saveBtn.addEventListener('click', () => {
      saveAddress();
    });
  }
}

async function loadAddress() {
  return await SecureStorage.load();
}

function showSavedAddress(address) {
  const display = UI.safeQuerySelector('#saved-address-display');
  const form = UI.safeQuerySelector('#shipping-form');

  if (display) display.classList.remove('hidden');
  if (form) form.classList.add('hidden');

  const nameEl = UI.safeQuerySelector('#addr-name');
  const detailEl = UI.safeQuerySelector('#addr-detail');
  const phoneEl = UI.safeQuerySelector('#addr-phone');

  if (nameEl) nameEl.textContent = address.name || '';
  if (phoneEl) phoneEl.textContent = address.phone || '';

  if (detailEl) {
    const parts = [];
    if (address.address) parts.push(address.address);
    if (address.subdistrict) parts.push(`ต.${address.subdistrict}`);
    if (address.district) parts.push(`อ.${address.district}`);
    if (address.province) parts.push(`จ.${address.province}`);
    if (address.zip) parts.push(address.zip);
    detailEl.textContent = parts.join(' ');
  }
}

function showAddressForm() {
  const display = UI.safeQuerySelector('#saved-address-display');
  const form = UI.safeQuerySelector('#shipping-form');

  if (display) display.classList.add('hidden');
  if (form) form.classList.remove('hidden');

  if (savedAddress) {
    fillAddressForm(savedAddress);
  }
}

function fillAddressForm(address) {
  const fields = ['ship-name', 'ship-phone', 'ship-address', 'ship-subdistrict', 'ship-district', 'ship-province', 'ship-zip', 'ship-note'];
  const mapping = {
    'ship-name': 'name',
    'ship-phone': 'phone',
    'ship-address': 'address',
    'ship-subdistrict': 'subdistrict',
    'ship-district': 'district',
    'ship-province': 'province',
    'ship-zip': 'zip',
    'ship-note': 'note'
  };

  fields.forEach(fieldId => {
    const el = UI.safeQuerySelector(`#${fieldId}`);
    if (el && address[mapping[fieldId]]) {
      el.value = address[mapping[fieldId]];
    }
  });
}

async function saveAddress() {
  const form = UI.safeQuerySelector('#shipping-form');
  if (!form) return;

  const address = {
    name: form.querySelector('#ship-name')?.value?.trim() || '',
    phone: form.querySelector('#ship-phone')?.value?.trim() || '',
    address: form.querySelector('#ship-address')?.value?.trim() || '',
    subdistrict: form.querySelector('#ship-subdistrict')?.value?.trim() || '',
    district: form.querySelector('#ship-district')?.value?.trim() || '',
    province: form.querySelector('#ship-province')?.value?.trim() || '',
    zip: form.querySelector('#ship-zip')?.value?.trim() || '',
    note: form.querySelector('#ship-note')?.value?.trim() || ''
  };

  if (!address.name || !address.phone || !address.province || !address.zip) {
    UI.showToast('กรุณากรอกข้อมูลให้ครบถ้วน', 'warning', 2000);
    return;
  }

  const success = await SecureStorage.save(address);

  if (success) {
    savedAddress = address;
    showSavedAddress(address);
    UI.showToast('บันทึกที่อยู่เรียบร้อย (เข้ารหัสแล้ว)', 'success', 2000);
  } else {
    UI.showToast('เกิดข้อผิดพลาดในการบันทึก', 'error', 2000);
  }
}

/* ============================================
   Discount Code System
   ============================================ */

function initDiscountCode() {
  const applyBtn = UI.safeQuerySelector('#apply-discount-btn');
  const codeInput = UI.safeQuerySelector('#discount-code-input');
  const removeBtn = UI.safeQuerySelector('#remove-discount-btn');
  const hintCodes = document.querySelectorAll('.hint-code');

  if (applyBtn) {
    applyBtn.addEventListener('click', () => {
      applyCode();
    });
  }

  if (codeInput) {
    codeInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        applyCode();
      }
    });
  }

  if (removeBtn) {
    removeBtn.addEventListener('click', () => {
      removeDiscount();
    });
  }

  if (hintCodes) {
    hintCodes.forEach(btn => {
      btn.addEventListener('click', () => {
        const code = btn.dataset.code;
        if (codeInput) {
          codeInput.value = code;
          applyCode();
        }
      });
    });
  }
}

function applyCode() {
  const codeInput = UI.safeQuerySelector('#discount-code-input');
  const messageEl = UI.safeQuerySelector('#discount-message');
  const appliedEl = UI.safeQuerySelector('#applied-discount');

  if (!codeInput || !codeInput.value.trim()) {
    showMessage(messageEl, 'กรุณากรอกโค้ดส่วนลด', 'error');
    return;
  }

  const subtotal = getSubtotal();
  const result = applyDiscountCode(codeInput.value, subtotal);

  if (result.valid) {
    appliedDiscount = result;
    showMessage(messageEl, result.message, 'success');
    showAppliedDiscount(result);
    updateOrderTotals();

    if (codeInput) codeInput.value = '';
  } else {
    showMessage(messageEl, result.message, 'error');
  }
}

function showMessage(el, message, type) {
  if (!el) return;

  el.textContent = message;
  el.className = `discount-message ${type}`;
  el.classList.remove('hidden');

  setTimeout(() => {
    el.classList.add('hidden');
  }, 4000);
}

function showAppliedDiscount(discount) {
  const appliedEl = UI.safeQuerySelector('#applied-discount');
  const badgeEl = UI.safeQuerySelector('#applied-discount-badge');

  if (appliedEl) appliedEl.classList.remove('hidden');
  if (badgeEl) badgeEl.textContent = `${discount.label} (-฿${discount.discountAmount.toLocaleString()})`;
}

function removeDiscount() {
  appliedDiscount = null;

  const appliedEl = UI.safeQuerySelector('#applied-discount');
  const messageEl = UI.safeQuerySelector('#discount-message');

  if (appliedEl) appliedEl.classList.add('hidden');
  if (messageEl) messageEl.classList.add('hidden');

  updateOrderTotals();
}

/* ============================================
   Cart & Order Totals
   ============================================ */

function renderCartItems() {
  const cartItemsContainer = UI.safeQuerySelector('#cart-items');
  if (!cartItemsContainer) return;

  const items = cart.getItems();
  const lang = UI.getLanguage();

  if (items.length === 0) {
    cartItemsContainer.innerHTML = '<p class="cart-empty">&#128722; ตะกร้าว่างเปล่า</p>';
    updateOrderTotals();
    return;
  }

  cartItemsContainer.innerHTML = '';

  items.forEach(item => {
    const displayName = getDisplayName(item, lang);
    const itemPrice = getItemPrice(item, lang);
    const itemTotal = itemPrice * item.quantity;

    let priceHTML = '';
    if (item.discount > 0) {
      const originalTotal = item.priceTHB * item.quantity;
      priceHTML = `
        <span class="cart-item-original-price">฿${originalTotal.toLocaleString()}</span>
        <span class="cart-item-price">฿${itemTotal.toLocaleString()}</span>
      `;
    } else {
      priceHTML = `<span class="cart-item-price">฿${itemTotal.toLocaleString()}</span>`;
    }

    const itemEl = document.createElement('div');
    itemEl.className = 'cart-item';
    itemEl.innerHTML = `
      <div class="cart-item-image">
        <img src="${item.image}" alt="${displayName}" loading="lazy">
      </div>
      <div class="cart-item-info">
        <div class="cart-item-name">${displayName}</div>
        <div class="cart-item-qty">x${item.quantity}</div>
      </div>
      <div>${priceHTML}</div>
    `;

    cartItemsContainer.appendChild(itemEl);
  });

  updateOrderTotals();
}

function updateOrderTotals() {
  const subtotal = getSubtotal();
  const shipping = SHIPPING_FEE;

  let discountAmount = 0;
  let freeShipping = false;

  if (appliedDiscount) {
    discountAmount = appliedDiscount.discountAmount;
    freeShipping = appliedDiscount.freeShipping || false;
  }

  const finalShipping = freeShipping ? 0 : shipping;
  const total = subtotal - discountAmount + finalShipping;

  const subtotalEl = UI.safeQuerySelector('#subtotal-value');
  const discountRow = UI.safeQuerySelector('#discount-total-row');
  const discountValueEl = UI.safeQuerySelector('#discount-total-value');
  const shippingRow = UI.safeQuerySelector('#shipping-total-row');
  const shippingValueEl = UI.safeQuerySelector('#shipping-value');
  const totalEl = UI.safeQuerySelector('#total-value');

  if (subtotalEl) subtotalEl.textContent = `฿${subtotal.toLocaleString()}`;

  if (discountRow) {
    if (discountAmount > 0) {
      discountRow.classList.remove('hidden');
      if (discountValueEl) discountValueEl.textContent = `-฿${discountAmount.toLocaleString()}`;
    } else {
      discountRow.classList.add('hidden');
    }
  }

  if (shippingRow) {
    if (shippingValueEl) {
      shippingValueEl.textContent = freeShipping ? 'ฟรี' : `฿${finalShipping.toLocaleString()}`;
      if (freeShipping) {
        shippingValueEl.style.color = 'var(--neon-green)';
      } else {
        shippingValueEl.style.color = '';
      }
    }
  }

  if (totalEl) totalEl.textContent = `฿${Math.max(0, total).toLocaleString()}`;
}

function getSubtotal() {
  const items = cart.getItems();
  const lang = UI.getLanguage();

  return items.reduce((sum, item) => {
    const price = getItemPrice(item, lang);
    return sum + (price * item.quantity);
  }, 0);
}

function getDisplayName(item, lang) {
  if (lang === 'th') return item.nameTH || item.name;
  if (lang === 'zh') return item.nameZH || item.name;
  return item.name;
}

function getItemPrice(item, lang) {
  if (item.discount > 0) {
    const discounted = Math.round(item.priceTHB - (item.priceTHB * item.discount) / 100);
    return discounted;
  }
  return item.priceTHB || item.price;
}

/* ============================================
   Checkout Submit
   ============================================ */

function initCheckoutSubmit() {
  const submitBtn = UI.safeQuerySelector('#checkout-submit');
  if (!submitBtn) return;

  submitBtn.addEventListener('click', () => {
    handleCheckout();
  });
}

function handleCheckout() {
  const items = cart.getItems();

  if (items.length === 0) {
    UI.showToast('ตะกร้าว่างเปล่า กรุณาเพิ่มสินค้า', 'warning', 2000);
    return;
  }

  if (!savedAddress) {
    const form = UI.safeQuerySelector('#shipping-form');
    if (form && !form.classList.contains('hidden')) {
      UI.showToast('กรุณากรอกที่อยู่จัดส่ง', 'warning', 2000);
      return;
    }
  }

  const orderData = {
    items: items,
    subtotal: getSubtotal(),
    discount: appliedDiscount ? {
      code: appliedDiscount.code,
      amount: appliedDiscount.discountAmount,
      freeShipping: appliedDiscount.freeShipping
    } : null,
    shipping: appliedDiscount?.freeShipping ? 0 : SHIPPING_FEE,
    total: getSubtotal() - (appliedDiscount?.discountAmount || 0) + (appliedDiscount?.freeShipping ? 0 : SHIPPING_FEE),
    address: savedAddress,
    timestamp: new Date().toISOString()
  };

  console.log('[Checkout] Order submitted:', orderData);

  UI.showToast('สั่งซื้อสำเร็จ! ขอบคุณที่ใช้บริการ', 'success', 3000);

  cart.clear();
  appliedDiscount = null;

  setTimeout(() => {
    const prefix = UI.getPathPrefix();
    window.location.href = `${prefix}index.html`;
  }, 2000);
}

/* ============================================
   Language Change
   ============================================ */

function initLanguageChangeListener() {
  window.addEventListener('lang:changed', () => {
    renderCartItems();
  });
}
