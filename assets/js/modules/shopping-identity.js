/**
 * Shopping Identity Module
 *
 * เอกลักเฉพาะตัวสำหรับ Panupong Shopping
 * - Loading Screen แบบ Shopping Cart Animation
 * - Scroll Reveal Animations
 * - Product Card 3D Tilt Effect
 * - Sparkle Cursor Trail
 * - Scroll-to-top Button
 * - Brand Logo Animation
 */

/* ============================================
   Loading Screen
   ============================================ */

export function showLoadingScreen() {
  const existing = document.getElementById('shopping-loader');
  if (existing) existing.remove();

  const loader = document.createElement('div');
  loader.id = 'shopping-loader';
  loader.className = 'shopping-loader';

  loader.innerHTML = `
    <div class="loader-content">
      <div class="loader-cart">
        <svg viewBox="0 0 100 100" class="cart-svg">
          <path class="cart-path" d="M20 30 L25 30 L30 55 L75 55 L80 30 L30 30" fill="none" stroke="url(#cartGradient)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
          <circle class="cart-wheel cart-wheel-left" cx="35" cy="70" r="5" fill="#39ff14"/>
          <circle class="cart-wheel cart-wheel-right" cx="65" cy="70" r="5" fill="#00f0ff"/>
          <defs>
            <linearGradient id="cartGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" style="stop-color:#39ff14"/>
              <stop offset="50%" style="stop-color:#00f0ff"/>
              <stop offset="100%" style="stop-color:#bf00ff"/>
            </linearGradient>
          </defs>
        </svg>
        <div class="loader-items">
          <span class="loader-item item-1"></span>
          <span class="loader-item item-2"></span>
          <span class="loader-item item-3"></span>
        </div>
      </div>
      <div class="loader-text">
        <span class="loader-brand">PANUPONG</span>
        <span class="loader-sub">SHOPPING</span>
      </div>
      <div class="loader-bar">
        <div class="loader-bar-fill"></div>
      </div>
    </div>
  `;

  document.body.appendChild(loader);

  requestAnimationFrame(() => {
    loader.classList.add('show');
  });

  return {
    hide: () => {
      loader.classList.add('hide');
      setTimeout(() => {
        if (loader.parentNode) loader.remove();
      }, 600);
    }
  };
}

/* ============================================
   Scroll Reveal Animations
   ============================================ */

export function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  document.querySelectorAll('.reveal').forEach(el => {
    observer.observe(el);
  });
}

export function addRevealClass(selector) {
  document.querySelectorAll(selector).forEach(el => {
    if (!el.classList.contains('reveal')) {
      el.classList.add('reveal');
    }
  });
}

/* ============================================
   Product Card 3D Tilt Effect
   ============================================ */

export function init3DTilt(selector = '.product-card') {
  document.querySelectorAll(selector).forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -8;
      const rotateY = ((x - centerX) / centerX) * 8;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
      card.style.transition = 'transform 0.1s ease';

      const glowX = (x / rect.width) * 100;
      const glowY = (y / rect.height) * 100;
      card.style.background = `radial-gradient(circle at ${glowX}% ${glowY}%, rgba(57, 255, 20, 0.08), transparent 60%), var(--color-white)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
      card.style.transition = 'transform 0.5s ease, background 0.5s ease';
      card.style.background = '';
    });
  });
}

/* ============================================
   Sparkle Cursor Trail
   ============================================ */

export function initSparkleCursor(enabled = true) {
  if (!enabled || window.innerWidth < 768) return;

  let lastTime = 0;
  const throttleMs = 50;

  document.addEventListener('mousemove', (e) => {
    const now = Date.now();
    if (now - lastTime < throttleMs) return;
    lastTime = now;

    createSparkle(e.clientX, e.clientY);
  });
}

function createSparkle(x, y) {
  const sparkle = document.createElement('div');
  sparkle.className = 'cursor-sparkle';
  sparkle.style.left = `${x}px`;
  sparkle.style.top = `${y}px`;

  const colors = ['#39ff14', '#00f0ff', '#bf00ff', '#ff6b00', '#ff4444'];
  const color = colors[Math.floor(Math.random() * colors.length)];
  const size = Math.random() * 6 + 2;

  sparkle.style.width = `${size}px`;
  sparkle.style.height = `${size}px`;
  sparkle.style.background = color;
  sparkle.style.boxShadow = `0 0 ${size * 2}px ${color}`;

  document.body.appendChild(sparkle);

  requestAnimationFrame(() => {
    sparkle.classList.add('animate');
  });

  setTimeout(() => {
    if (sparkle.parentNode) sparkle.remove();
  }, 800);
}

/* ============================================
   Scroll-to-top Button
   ============================================ */

export function initScrollToTop() {
  const existing = document.getElementById('scroll-top-btn');
  if (existing) existing.remove();

  const btn = document.createElement('button');
  btn.id = 'scroll-top-btn';
  btn.className = 'scroll-top-btn';
  btn.setAttribute('aria-label', 'เลื่อนขึ้นบน');

  btn.innerHTML = `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
      <path d="M18 15l-6-6-6 6"/>
    </svg>
    <div class="scroll-top-glow"></div>
  `;

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  document.body.appendChild(btn);

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      btn.classList.add('show');
    } else {
      btn.classList.remove('show');
    }
  }, { passive: true });
}

/* ============================================
   Brand Logo Animation
   ============================================ */

export function initBrandAnimation() {
  const header = document.querySelector('header');
  if (!header) return;

  const logo = header.querySelector('.logo') || header.querySelector('h1');
  if (!logo) return;

  logo.classList.add('brand-logo');

  logo.addEventListener('mouseenter', () => {
    logo.classList.add('brand-hover');
  });

  logo.addEventListener('mouseleave', () => {
    logo.classList.remove('brand-hover');
  });
}

/* ============================================
   Shopping Cart Bounce Animation
   ============================================ */

export function animateCartBounce() {
  const cartIcon = document.querySelector('#cart-icon, .cart-icon, [data-cart]');
  if (!cartIcon) return;

  cartIcon.classList.add('cart-bounce');

  setTimeout(() => {
    cartIcon.classList.remove('cart-bounce');
  }, 600);
}

/* ============================================
   Add to Cart Flying Animation
   ============================================ */

export function flyToCart(productElement, cartElement) {
  if (!productElement || !cartElement) return;

  const productRect = productElement.getBoundingClientRect();
  const cartRect = cartElement.getBoundingClientRect();

  const flyItem = document.createElement('div');
  flyItem.className = 'fly-to-cart-item';
  flyItem.style.left = `${productRect.left + productRect.width / 2}px`;
  flyItem.style.top = `${productRect.top + productRect.height / 2}px`;
  flyItem.innerHTML = '&#128722;';

  document.body.appendChild(flyItem);

  requestAnimationFrame(() => {
    flyItem.style.transition = 'all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
    flyItem.style.left = `${cartRect.left + cartRect.width / 2}px`;
    flyItem.style.top = `${cartRect.top + cartRect.height / 2}px`;
    flyItem.style.transform = 'scale(0.3)';
    flyItem.style.opacity = '0.5';
  });

  setTimeout(() => {
    if (flyItem.parentNode) flyItem.remove();
    animateCartBounce();
  }, 800);
}

/* ============================================
   Price Tag Flip Animation
   ============================================ */

export function animatePriceFlip(element, oldPrice, newPrice) {
  if (!element) return;

  element.classList.add('price-flip');

  setTimeout(() => {
    element.textContent = newPrice;
    element.classList.remove('price-flip');
  }, 300);
}

/* ============================================
   Notification Badge Pulse
   ============================================ */

export function pulseBadge(selector = '.badge, .cart-count') {
  document.querySelectorAll(selector).forEach(badge => {
    badge.classList.add('badge-pulse');
    setTimeout(() => {
      badge.classList.remove('badge-pulse');
    }, 1000);
  });
}
