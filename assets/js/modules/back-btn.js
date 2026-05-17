/**
 * Back Button Component
 *
 * ปุ่มย้อนกลับแบบเท่ๆ สำหรับเว็บช็อปปิ้ง
 * - Neon glow effect + shopping cart icon
 * - Floating button with smooth animation
 * - Auto-detect page history
 */

export function createBackButton(targetPage = null) {
  const existing = document.getElementById('neon-back-btn');
  if (existing) existing.remove();

  const btn = document.createElement('div');
  btn.id = 'neon-back-btn';
  btn.className = 'neon-back-btn';
  btn.setAttribute('role', 'button');
  btn.setAttribute('tabindex', '0');
  btn.setAttribute('aria-label', 'ย้อนกลับ');

  btn.innerHTML = `
    <div class="back-btn-glow"></div>
    <div class="back-btn-content">
      <svg class="back-btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M19 12H5M12 19l-7-7 7-7"/>
      </svg>
      <span class="back-btn-text">ย้อนกลับ</span>
    </div>
    <div class="back-btn-particles">
      <span class="particle"></span>
      <span class="particle"></span>
      <span class="particle"></span>
    </div>
  `;

  btn.addEventListener('click', () => {
    if (targetPage) {
      const prefix = getPathPrefix();
      window.location.href = `${prefix}${targetPage}`;
    } else if (window.history.length > 1) {
      window.history.back();
    } else {
      window.location.href = `${getPathPrefix()}index.html`;
    }
  });

  btn.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      btn.click();
    }
  });

  document.body.appendChild(btn);

  requestAnimationFrame(() => {
    btn.classList.add('show');
  });
}

function getPathPrefix() {
  const path = window.location.pathname;
  const pagesMatch = path.match(/\/pages\/[^/]+\//);
  if (pagesMatch) {
    return path.substring(0, path.indexOf(pagesMatch[0]) + pagesMatch[0].length);
  }
  return './';
}
