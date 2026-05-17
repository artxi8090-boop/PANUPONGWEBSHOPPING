/**
 * About Page Script
 *
 * ระบบให้คะแนนเรียลไทม์ + คำนวณความพึงพอใจอัตโนมัติ
 * ระบบที่อยู่แบบเข้ารหัส AES-GCM
 */

import { UI } from '../../assets/js/modules/ui.js';
import { SecureStorage } from '../../assets/js/modules/secure-storage.js';
import { createBackButton } from '../../assets/js/modules/back-btn.js';
import {
  showLoadingScreen,
  initScrollReveal,
  initScrollToTop,
  addRevealClass
} from '../../assets/js/modules/shopping-identity.js';

const RATINGS_STORAGE_KEY = 'panupong_ratings';

document.addEventListener('DOMContentLoaded', () => {
  const loader = showLoadingScreen();

  loadHeader();
  createBackButton('../index.html');
  initRatingSystem();
  initCategoryRatings();
  initRatingForm();
  loadSavedRatings();
  initAddressSystem();
  initLanguageChangeListener();

  setTimeout(() => {
    loader.hide();
    initScrollReveal();
    initScrollToTop();
    addRevealClass('.about-hero, .creator-section, .services-section, .satisfaction-section, .contact-section');
  }, 1200);
});

async function loadHeader() {
  await UI.loadHeader('about');
}

function initLanguageChangeListener() {
  window.addEventListener('lang:changed', () => {
    translateAboutPage();
  });
}

function translateAboutPage() {
  const footerText = UI.safeQuerySelector('#footer-text');
  if (footerText) {
    footerText.textContent = UI.t('footer.text');
  }
}

/* ============================================
   Rating System
   ============================================ */

/**
 * โหลดข้อมูลคะแนนจาก localStorage
 */
function getRatings() {
  try {
    const stored = localStorage.getItem(RATINGS_STORAGE_KEY);
    return stored ? JSON.parse(stored) : {
      ratings: [],
      categories: {
        design: [],
        speed: [],
        communication: [],
        value: []
      }
    };
  } catch (error) {
    return { ratings: [], categories: { design: [], speed: [], communication: [], value: [] } };
  }
}

/**
 * บันทึกคะแนนลง localStorage
 */
function saveRatings(data) {
  try {
    localStorage.setItem(RATINGS_STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.error('[Rating] Failed to save ratings:', error);
  }
}

/**
 * คำนวณค่าเฉลี่ยจากอาร์เรย์
 */
function calculateAverage(arr) {
  if (arr.length === 0) return 0;
  return arr.reduce((sum, val) => sum + val, 0) / arr.length;
}

/**
 * แปลงคะแนนเป็นเปอร์เซ็นต์ (1-5 -> 0-100%)
 */
function scoreToPercentage(score) {
  return Math.round((score / 5) * 100);
}

/**
 * อัปเดต UI ทั้งหมดแบบเรียลไทม์
 */
function updateRatingUI() {
  const data = getRatings();

  // Overall rating
  const avgRating = calculateAverage(data.ratings);
  const avgPercentage = scoreToPercentage(avgRating);

  // Update rating number
  const ratingNumberEl = UI.safeQuerySelector('#avg-rating');
  if (ratingNumberEl) {
    ratingNumberEl.textContent = avgRating.toFixed(1);
  }

  // Update rating count
  const ratingCountEl = UI.safeQuerySelector('#rating-count');
  if (ratingCountEl) {
    ratingCountEl.textContent = `${data.ratings.length} คะแนน`;
  }

  // Update stars display
  updateStarsDisplay(avgRating);

  // Update rating bars
  updateRatingBars(data.ratings);

  // Update satisfaction meter
  updateSatisfactionMeter(avgPercentage);

  // Update category bars
  updateCategoryBars(data.categories);
}

/**
 * อัปเดตดาวแสดงผล
 */
function updateStarsDisplay(rating) {
  const container = UI.safeQuerySelector('#rating-stars-display');
  if (!container) return;

  container.innerHTML = '';
  for (let i = 1; i <= 5; i++) {
    const star = document.createElement('span');
    if (i <= Math.round(rating)) {
      star.className = 'star-filled';
      star.textContent = '\u2605';
    } else {
      star.className = 'star-empty';
      star.textContent = '\u2606';
    }
    container.appendChild(star);
  }
}

/**
 * อัปเดตแถบคะแนน 1-5 ดาว
 */
function updateRatingBars(ratings) {
  const counts = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  ratings.forEach(r => { counts[r] = (counts[r] || 0) + 1; });
  const total = ratings.length;

  for (let i = 1; i <= 5; i++) {
    const barEl = UI.safeQuerySelector(`#bar-${i}`);
    const countEl = UI.safeQuerySelector(`#count-${i}`);

    if (barEl) {
      const percentage = total > 0 ? (counts[i] / total) * 100 : 0;
      barEl.style.width = `${percentage}%`;
    }

    if (countEl) {
      countEl.textContent = counts[i];
    }
  }
}

/**
 * อัปเดตความพึงพอใจโดยรวม
 */
function updateSatisfactionMeter(percentage) {
  const percentageEl = UI.safeQuerySelector('#satisfaction-percentage');
  const fillEl = UI.safeQuerySelector('#satisfaction-fill');
  const statusEl = UI.safeQuerySelector('#satisfaction-status');

  if (percentageEl) percentageEl.textContent = `${percentage}%`;
  if (fillEl) fillEl.style.width = `${percentage}%`;

  if (statusEl) {
    if (percentage === 0) {
      statusEl.textContent = 'รอการประเมิน';
    } else if (percentage >= 80) {
      statusEl.textContent = '\u2728 ดีเยี่ยม - ลูกค้าพึงพอใจมาก';
      statusEl.style.color = 'var(--neon-green)';
    } else if (percentage >= 60) {
      statusEl.textContent = '\u2705 ดี - ลูกค้าพึงพอใจ';
      statusEl.style.color = 'var(--neon-cyan)';
    } else if (percentage >= 40) {
      statusEl.textContent = '\u26A0\uFE0F ปานกลาง - ต้องปรับปรุง';
      statusEl.style.color = 'var(--neon-purple)';
    } else {
      statusEl.textContent = '\u274C ต้องปรับปรุงเร่งด่วน';
      statusEl.style.color = '#ff4444';
    }
  }
}

/**
 * อัปเดตแถบหมวดหมู่
 */
function updateCategoryBars(categories) {
  const categoryMap = {
    design: { bar: '#cat-design', value: '#cat-design-value' },
    speed: { bar: '#cat-speed', value: '#cat-speed-value' },
    communication: { bar: '#cat-communication', value: '#cat-communication-value' },
    value: { bar: '#cat-value', value: '#cat-value-value' }
  };

  Object.entries(categoryMap).forEach(([key, selectors]) => {
    const scores = categories[key] || [];
    const avg = calculateAverage(scores);
    const percentage = scoreToPercentage(avg);

    const barEl = UI.safeQuerySelector(selectors.bar);
    const valueEl = UI.safeQuerySelector(selectors.value);

    if (barEl) barEl.style.width = `${percentage}%`;
    if (valueEl) valueEl.textContent = `${percentage}%`;
  });
}

/* ============================================
   Category Rating (Mini Stars)
   ============================================ */

function initCategoryRatings() {
  const categoryContainers = document.querySelectorAll('.mini-stars');

  categoryContainers.forEach(container => {
    const stars = container.querySelectorAll('span');
    const category = container.dataset.category;

    stars.forEach(star => {
      star.addEventListener('click', () => {
        const value = parseInt(star.dataset.value);

        // Update visual
        stars.forEach((s, index) => {
          if (index < value) {
            s.classList.add('active');
          } else {
            s.classList.remove('active');
          }
        });

        // Store temporarily
        container.dataset.selected = value;
      });

      star.addEventListener('mouseenter', () => {
        const value = parseInt(star.dataset.value);
        stars.forEach((s, index) => {
          if (index < value) {
            s.style.color = 'var(--neon-cyan)';
          } else {
            s.style.color = 'var(--dark-border)';
          }
        });
      });

      star.addEventListener('mouseleave', () => {
        const selected = parseInt(container.dataset.selected || 0);
        stars.forEach((s, index) => {
          if (index < selected) {
            s.style.color = 'var(--neon-cyan)';
          } else {
            s.style.color = 'var(--dark-border)';
          }
        });
      });
    });
  });
}

/* ============================================
   Rating Form Submit
   ============================================ */

function initRatingForm() {
  const form = UI.safeQuerySelector('#rating-form');
  if (!form) return;

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    // Get main rating
    const selectedRating = form.querySelector('input[name="rating"]:checked');
    if (!selectedRating) {
      UI.showToast('กรุณาเลือกคะแนน', 'warning', 2000);
      return;
    }

    const rating = parseInt(selectedRating.value);

    // Get category ratings
    const categories = { design: [], speed: [], communication: [], value: [] };
    const categoryContainers = form.querySelectorAll('.mini-stars');

    categoryContainers.forEach(container => {
      const category = container.dataset.category;
      const selected = parseInt(container.dataset.selected || 0);

      if (selected > 0) {
        categories[category].push(selected);
      }
    });

    // Get comment
    const comment = form.querySelector('#rating-comment')?.value || '';

    // Save to localStorage
    const data = getRatings();
    data.ratings.push(rating);

    Object.keys(categories).forEach(key => {
      if (categories[key].length > 0) {
        data.categories[key].push(...categories[key]);
      }
    });

    // Also add comment if provided
    if (comment) {
      data.comments = data.comments || [];
      data.comments.push({
        rating: rating,
        comment: comment,
        timestamp: new Date().toISOString()
      });
    }

    saveRatings(data);

    // Update UI
    updateRatingUI();

    // Reset form
    form.reset();
    categoryContainers.forEach(container => {
      delete container.dataset.selected;
      container.querySelectorAll('span').forEach(s => s.classList.remove('active'));
    });

    UI.showToast('ขอบคุณสำหรับคะแนนของคุณ!', 'success', 3000);
  });
}

/**
 * โหลดคะแนนที่บันทึกไว้และอัปเดต UI
 */
function loadSavedRatings() {
  updateRatingUI();
}

/**
 * เริ่มต้นระบบให้คะแนน
 */
function initRatingSystem() {
  // Star rating hover effect
  const starLabels = document.querySelectorAll('.star-rating label');

  starLabels.forEach(label => {
    label.addEventListener('mouseenter', () => {
      const value = parseInt(label.getAttribute('for').split('-')[1]);
      starLabels.forEach(l => {
        const lValue = parseInt(l.getAttribute('for').split('-')[1]);
        if (lValue <= value) {
          l.style.color = 'var(--neon-green)';
          l.style.textShadow = '0 0 15px rgba(57, 255, 20, 0.5)';
          l.style.transform = 'scale(1.1)';
        } else {
          l.style.color = 'var(--dark-border)';
          l.style.textShadow = 'none';
          l.style.transform = 'scale(1)';
        }
      });
    });
  });

  const starRating = UI.safeQuerySelector('.star-rating');
  if (starRating) {
    starRating.addEventListener('mouseleave', () => {
      const checked = starRating.querySelector('input:checked');
      const checkedValue = checked ? parseInt(checked.value) : 0;

      starLabels.forEach(l => {
        const lValue = parseInt(l.getAttribute('for').split('-')[1]);
        if (lValue <= checkedValue) {
          l.style.color = 'var(--neon-green)';
          l.style.textShadow = '0 0 15px rgba(57, 255, 20, 0.5)';
          l.style.transform = 'scale(1.1)';
        } else {
          l.style.color = 'var(--dark-border)';
          l.style.textShadow = 'none';
          l.style.transform = 'scale(1)';
        }
      });
    });
  }
}

/* ============================================
   Address System (Encrypted)
   ============================================ */

function initAddressSystem() {
  const editBtn = UI.safeQuerySelector('#edit-address-btn');
  const cancelBtn = UI.safeQuerySelector('#cancel-address-btn');
  const addressForm = UI.safeQuerySelector('#address-form');
  const saveBtn = UI.safeQuerySelector('#save-address-btn');

  // Load saved address
  loadAddress();

  // Edit button
  if (editBtn) {
    editBtn.addEventListener('click', () => {
      showAddressForm();
    });
  }

  // Cancel button
  if (cancelBtn) {
    cancelBtn.addEventListener('click', () => {
      hideAddressForm();
    });
  }

  // Save button
  if (addressForm) {
    addressForm.addEventListener('submit', async (event) => {
      event.preventDefault();
      await saveAddress();
    });
  }
}

function showAddressForm() {
  const display = UI.safeQuerySelector('#address-display');
  const form = UI.safeQuerySelector('#address-form');
  const editBtn = UI.safeQuerySelector('#edit-address-btn');

  if (display) display.classList.add('hidden');
  if (form) form.classList.remove('hidden');
  if (editBtn) editBtn.style.display = 'none';
}

function hideAddressForm() {
  const display = UI.safeQuerySelector('#address-display');
  const form = UI.safeQuerySelector('#address-form');
  const editBtn = UI.safeQuerySelector('#edit-address-btn');

  if (display) display.classList.remove('hidden');
  if (form) form.classList.add('hidden');
  if (editBtn) editBtn.style.display = 'block';
}

async function loadAddress() {
  const address = await SecureStorage.load();
  const display = UI.safeQuerySelector('#address-display');

  if (!address || !display) {
    if (display) {
      display.innerHTML = '<p class="address-placeholder">ยังไม่ได้เพิ่มที่อยู่</p>';
    }
    return;
  }

  renderAddressDisplay(address);
}

function renderAddressDisplay(address) {
  const display = UI.safeQuerySelector('#address-display');
  if (!display) return;

  const lines = [];

  if (address.house) lines.push(address.house);
  if (address.village) lines.push(address.village);
  if (address.road) lines.push(`ถ. ${address.road}`);

  const locationParts = [];
  if (address.subdistrict) locationParts.push(`ต. ${address.subdistrict}`);
  if (address.district) locationParts.push(`อ. ${address.district}`);
  if (address.province) locationParts.push(`จ. ${address.province}`);
  if (address.postal) locationParts.push(address.postal);

  if (locationParts.length > 0) {
    lines.push(locationParts.join(' '));
  }

  if (address.note) {
    lines.push(`<span class="address-note">${address.note}</span>`);
  }

  display.innerHTML = lines.map(line => `<p class="address-line">${line}</p>`).join('');
}

async function saveAddress() {
  const form = UI.safeQuerySelector('#address-form');
  if (!form) return;

  const address = {
    house: form.querySelector('#addr-house')?.value?.trim() || '',
    village: form.querySelector('#addr-village')?.value?.trim() || '',
    road: form.querySelector('#addr-road')?.value?.trim() || '',
    subdistrict: form.querySelector('#addr-subdistrict')?.value?.trim() || '',
    district: form.querySelector('#addr-district')?.value?.trim() || '',
    province: form.querySelector('#addr-province')?.value?.trim() || '',
    postal: form.querySelector('#addr-postal')?.value?.trim() || '',
    country: form.querySelector('#addr-country')?.value?.trim() || 'Thailand',
    note: form.querySelector('#addr-note')?.value?.trim() || '',
    updatedAt: new Date().toISOString()
  };

  // Validate required fields
  if (!address.province && !address.district) {
    UI.showToast('กรุณากรอกข้อมูลอย่างน้อยจังหวัดหรืออำเภอ', 'warning', 2000);
    return;
  }

  const success = await SecureStorage.save(address);

  if (success) {
    renderAddressDisplay(address);
    hideAddressForm();
    UI.showToast('บันทึกที่อยู่เรียบร้อย (เข้ารหัสแล้ว)', 'success', 2000);
  } else {
    UI.showToast('เกิดข้อผิดพลาดในการบันทึก', 'error', 2000);
  }
}
