const FRUIT_ILLUSTRATIONS = {
  grape: `
    <svg viewBox="0 0 220 190" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="gr1" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stop-color="#e1bee7"/>
          <stop offset="50%" stop-color="#8e24aa"/>
          <stop offset="100%" stop-color="#4a0072"/>
        </radialGradient>
      </defs>
      <!-- Vine & grape leaf -->
      <path d="M104 34 C106 18, 120 14, 130 22" stroke="#6d4c41" stroke-width="5" stroke-linecap="round"/>
      <path d="M100 38 C76 18, 52 26, 62 48 C72 62, 92 56, 100 38 Z" fill="#4caf50" stroke="#2e7d32" stroke-width="2.5"/>
      <!-- Grape cluster -->
      <circle cx="82" cy="68" r="18" fill="url(#gr1)"/>
      <circle cx="114" cy="66" r="18" fill="url(#gr1)"/>
      <circle cx="144" cy="72" r="17" fill="url(#gr1)"/>
      <circle cx="96" cy="94" r="18" fill="url(#gr1)"/>
      <circle cx="128" cy="94" r="18" fill="url(#gr1)"/>
      <circle cx="112" cy="122" r="18" fill="url(#gr1)"/>
      <circle cx="114" cy="148" r="15" fill="url(#gr1)"/>
      <!-- Gloss highlights -->
      <circle cx="77" cy="62" r="4" fill="rgba(255,255,255,0.45)"/>
      <circle cx="109" cy="60" r="4" fill="rgba(255,255,255,0.45)"/>
      <circle cx="91" cy="88" r="4" fill="rgba(255,255,255,0.45)"/>
      <circle cx="123" cy="88" r="4" fill="rgba(255,255,255,0.45)"/>
      <circle cx="107" cy="116" r="4" fill="rgba(255,255,255,0.45)"/>
    </svg>
  `,
  apple: `
    <svg viewBox="0 0 220 190" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="apRed" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stop-color="#ff6b6b"/>
          <stop offset="55%" stop-color="#d62828"/>
          <stop offset="100%" stop-color="#7a0c14"/>
        </radialGradient>
      </defs>
      <!-- Stem & leaf -->
      <path d="M92 44 C92 26, 102 18, 110 22" stroke="#5d4037" stroke-width="5" stroke-linecap="round"/>
      <path d="M94 38 C114 16, 140 20, 128 42 C118 54, 102 48, 94 38 Z" fill="#4caf50"/>
      <!-- Whole crisp red apple -->
      <path d="M92 46 C72 34, 42 50, 44 88 C46 124, 72 148, 92 140 C112 148, 138 124, 140 88 C142 50, 112 34, 92 46 Z" fill="url(#apRed)"/>
      <ellipse cx="70" cy="74" rx="8" ry="16" transform="rotate(-18 70 74)" fill="rgba(255,255,255,0.28)"/>
      <!-- Crisp apple slice -->
      <g transform="translate(110, 74) rotate(14)">
        <path d="M10 10 C32 -6, 68 8, 72 48 C54 74, 18 72, 10 10 Z" fill="#d62828"/>
        <path d="M16 14 C34 2, 62 14, 65 46 C50 66, 22 64, 16 14 Z" fill="#fff3d1"/>
        <ellipse cx="38" cy="36" rx="2.5" ry="4.5" fill="#4e342e"/>
      </g>
    </svg>
  `,
  banana: `
    <svg viewBox="0 0 220 190" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="bn1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#fff176"/>
          <stop offset="55%" stop-color="#ffd54f"/>
          <stop offset="100%" stop-color="#e6a700"/>
        </linearGradient>
      </defs>
      <!-- Curved banana 1 -->
      <path d="M40 72 C62 128, 130 144, 174 96 C182 86, 170 70, 154 80 C122 104, 78 96, 62 56 C54 44, 34 54, 40 72 Z" fill="url(#bn1)" stroke="#c79100" stroke-width="2"/>
      <path d="M168 84 L182 72" stroke="#5d4037" stroke-width="6" stroke-linecap="round"/>
      <!-- Curved banana 2 -->
      <path d="M56 44 C78 92, 136 106, 174 64 C180 56, 170 42, 156 50 C130 70, 92 64, 76 32 C70 22, 50 30, 56 44 Z" fill="url(#bn1)" stroke="#c79100" stroke-width="2"/>
      <!-- Banana coin slices -->
      <circle cx="70" cy="144" r="19" fill="#ffe082" stroke="#d49b00" stroke-width="2"/>
      <circle cx="70" cy="144" r="13" fill="#fff9e6"/>
      <circle cx="116" cy="150" r="16" fill="#ffe082" stroke="#d49b00" stroke-width="2"/>
      <circle cx="116" cy="150" r="11" fill="#fff9e6"/>
    </svg>
  `,
  orange: `
    <svg viewBox="0 0 220 190" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="og1" cx="40%" cy="35%" r="65%">
          <stop offset="0%" stop-color="#ffd06a"/>
          <stop offset="65%" stop-color="#ff7e1a"/>
          <stop offset="100%" stop-color="#c94306"/>
        </radialGradient>
        <radialGradient id="og2" cx="45%" cy="40%" r="60%">
          <stop offset="0%" stop-color="#ffab40"/>
          <stop offset="70%" stop-color="#e84b10"/>
          <stop offset="100%" stop-color="#8c1e04"/>
        </radialGradient>
      </defs>
      <path d="M58 55 C30 30, 28 6, 56 18 C75 26, 76 46, 58 55 Z" fill="#46a748"/>
      <path d="M135 45 C155 18, 185 16, 174 44 C166 64, 145 60, 135 45 Z" fill="#3a943c"/>
      <circle cx="72" cy="88" r="46" fill="url(#og1)"/>
      <circle cx="72" cy="88" r="39" fill="#ffe6b0"/>
      <circle cx="72" cy="88" r="34" fill="#ff8e1c"/>
      <g stroke="#ffe6b0" stroke-width="3" stroke-linecap="round">
        <line x1="72" y1="54" x2="72" y2="122"/>
        <line x1="38" y1="88" x2="106" y2="88"/>
        <line x1="48" y1="64" x2="96" y2="112"/>
        <line x1="96" y1="64" x2="48" y2="112"/>
      </g>
      <circle cx="72" cy="88" r="5" fill="#fff3d1"/>
      <circle cx="148" cy="118" r="38" fill="url(#og2)"/>
      <circle cx="148" cy="118" r="32" fill="#ffd9a6"/>
      <circle cx="148" cy="118" r="28" fill="#d82b18"/>
      <g stroke="#ffd9a6" stroke-width="2.5" stroke-linecap="round">
        <line x1="148" y1="90" x2="148" y2="146"/>
        <line x1="120" y1="118" x2="176" y2="118"/>
        <line x1="128" y1="98" x2="168" y2="138"/>
        <line x1="168" y1="98" x2="128" y2="138"/>
      </g>
      <circle cx="148" cy="118" r="4" fill="#ffe9c8"/>
    </svg>
  `,
  sapota: `
    <svg viewBox="0 0 220 190" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="spSkin" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stop-color="#c68b59"/>
          <stop offset="65%" stop-color="#8d5524"/>
          <stop offset="100%" stop-color="#5a3312"/>
        </radialGradient>
        <radialGradient id="spFlesh" cx="50%" cy="50%" r="60%">
          <stop offset="0%" stop-color="#f2c48d"/>
          <stop offset="70%" stop-color="#d69e66"/>
          <stop offset="100%" stop-color="#b07540"/>
        </radialGradient>
      </defs>
      <!-- Sapota leaves -->
      <path d="M98 48 C116 20, 154 22, 144 48 C134 64, 108 60, 98 48 Z" fill="#3d8c40"/>
      <path d="M56 54 C36 32, 40 10, 64 22 C78 32, 72 48, 56 54 Z" fill="#4caf50"/>
      <!-- Whole russet sapota -->
      <ellipse cx="78" cy="96" rx="40" ry="34" transform="rotate(-12 78 96)" fill="url(#spSkin)"/>
      <!-- Halved sapota showing creamy caramel flesh and black seeds -->
      <g transform="translate(142, 114) rotate(16)">
        <ellipse cx="0" cy="0" rx="40" ry="30" fill="#7a461c"/>
        <ellipse cx="0" cy="0" rx="34" ry="24" fill="url(#spFlesh)"/>
        <ellipse cx="-8" cy="-3" rx="7" ry="3.5" transform="rotate(-18)" fill="#221712"/>
        <ellipse cx="9" cy="4" rx="6.5" ry="3.2" transform="rotate(14)" fill="#221712"/>
      </g>
    </svg>
  `
};

const HERO_SLIDES = [
  {
    id: 'pulpy-grape',
    title: 'Pulpy Grape',
    description:
      'Juicy Concord grapes crushed with real tender fruit pulp and natural nectar.<br />Experience rich velvety sweetness in every pulpy sip.',
    orbit: 'PULPY GRAPE • REAL FRUIT PULP • ANTIOXIDANTS • ',
    gradient: 'linear-gradient(135deg, #240736, #6f1d8e, #330a4a)',
    illustration: 'grape'
  },
  {
    id: 'apple',
    title: 'Fresh Apple',
    description:
      'Orchard-fresh crimson apples cold-pressed into golden nectar with crisp natural sweetness.<br />Experience pure orchard freshness in every energizing sip.',
    orbit: 'CRISP APPLE • ORCHARD FRESH • COLD PRESSED • ',
    gradient: 'linear-gradient(135deg, #3b0810, #a81e2c, #4b0b15)',
    illustration: 'apple'
  },
  {
    id: 'banana',
    title: 'Creamy Banana',
    description:
      'Ripe golden bananas whipped smooth with chilled nectar and a hint of natural honey.<br />Experience silky, wholesome goodness in every creamy sip.',
    orbit: 'RIPE BANANA • CREAMY BLEND • NATURAL ENERGY • ',
    gradient: 'linear-gradient(135deg, #382504, #b58314, #473006)',
    illustration: 'banana'
  },
  {
    id: 'orange',
    title: 'Zesty Orange',
    description:
      'Sun-ripened Valencia oranges squeezed fresh with tangy citrus pulp and cool mint.<br />Experience bright morning sunshine in every refreshing sip.',
    orbit: 'FRESH ORANGE • SUN-RIPENED • VITAMIN C PULP • ',
    gradient: 'linear-gradient(135deg, #481900, #c8520a, #552000)',
    illustration: 'orange'
  },
  {
    id: 'sapota',
    title: 'Sweet Sapota',
    description:
      'Velvety farm-fresh sapota blended into rich caramel-sweet nectar with natural warmth.<br />Experience tropical comfort in every luscious sip.',
    orbit: 'SWEET SAPOTA • CHIKOO NECTAR • VELVETY SMOOTH • ',
    gradient: 'linear-gradient(135deg, #2d180c, #854b24, #3b2010)',
    illustration: 'sapota'
  }
];

const MENU_ITEMS = [
  {
    id: 'pulpy-grape',
    name: 'Pulpy Grape',
    price: 140,
    tag: 'Real Fruit Pulp',
    description:
      'Rich purple Concord grapes crushed fresh with juicy pulp pearls and natural antioxidants.'
  },
  {
    id: 'apple',
    name: 'Fresh Apple',
    price: 130,
    tag: 'Cold-Pressed',
    description:
      'Crisp orchard-picked crimson apples pressed chilled into naturally sweet golden juice.'
  },
  {
    id: 'banana',
    name: 'Creamy Banana',
    price: 120,
    tag: 'Energy Blend',
    description:
      'Sweet ripe golden bananas blended creamy smooth for wholesome, energizing refreshment.'
  },
  {
    id: 'orange',
    name: 'Zesty Orange',
    price: 135,
    tag: 'Vitamin C Rich',
    description:
      'Freshly squeezed Valencia oranges bursting with bright citrus aroma and tender pulp.'
  },
  {
    id: 'sapota',
    name: 'Sweet Sapota',
    price: 150,
    tag: 'Farm-Fresh Chikoo',
    description:
      'Velvety sun-ripened sapota blended into a naturally caramel-sweet, luscious tropical treat.'
  }
];

let currentSlide = 0;
const cart = new Map();

// DOM references
const loaderEl = document.getElementById('loader');
const loaderBarEl = document.getElementById('loaderBar');
const loaderPercentEl = document.getElementById('loaderPercent');
const loaderSparklesEl = document.getElementById('loaderSparkles');

const juicePageEl = document.getElementById('juicePage');
const heroContentEl = document.getElementById('heroContent');
const heroTitleEl = document.getElementById('heroTitle');
const heroDescriptionEl = document.getElementById('heroDescription');
const heroAnimationStageEl = document.getElementById('heroAnimationStage');
const orbitTextPathEl = document.getElementById('orbitTextPath');
const ingredientLeftEl = document.getElementById('ingredientLeft');
const ingredientRightEl = document.getElementById('ingredientRight');
const slideCounterEl = document.getElementById('slideCounter');
const slideDotsEl = document.getElementById('slideDots');

const prevSlideBtn = document.getElementById('prevSlideBtn');
const nextSlideBtn = document.getElementById('nextSlideBtn');
const mobileExploreBtn = document.getElementById('mobileExploreBtn');

const navLinksEl = document.getElementById('navLinks');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');

const menuCardsEl = document.getElementById('menuCards');
const aboutGalleryEl = document.getElementById('aboutGallery');
const cartBadgeEl = document.getElementById('cartBadge');
const openOrderBtn = document.getElementById('openOrderBtn');
const openLoginBtn = document.getElementById('openLoginBtn');
const mobileLoginBtn = document.getElementById('mobileLoginBtn');

const orderModalEl = document.getElementById('orderModal');
const loginModalEl = document.getElementById('loginModal');
const orderItemsEl = document.getElementById('orderItems');
const orderTotalEl = document.getElementById('orderTotal');
const orderFormEl = document.getElementById('orderForm');
const orderFeedbackEl = document.getElementById('orderFeedback');
const loginFormEl = document.getElementById('loginForm');
const loginFeedbackEl = document.getElementById('loginFeedback');

/* =========================================================
   PRELOADER
   ========================================================= */
function initPreloader() {
  const sparkleCoords = [
    { top: '22%', left: '28%', delay: '0s' },
    { top: '34%', left: '72%', delay: '0.4s' },
    { top: '68%', left: '24%', delay: '0.8s' },
    { top: '74%', left: '76%', delay: '1.2s' },
    { top: '18%', left: '56%', delay: '1.6s' },
    { top: '58%', left: '84%', delay: '2.0s' }
  ];

  sparkleCoords.forEach((coord) => {
    const dot = document.createElement('span');
    dot.className = 'sparkle';
    dot.style.top = coord.top;
    dot.style.left = coord.left;
    dot.style.animationDelay = coord.delay;
    loaderSparklesEl.appendChild(dot);
  });

  let progress = 0;
  const interval = setInterval(() => {
    progress = Math.min(100, progress + Math.floor(Math.random() * 18) + 12);
    loaderBarEl.style.width = `${progress}%`;
    loaderPercentEl.textContent = `${progress}%`;

    if (progress >= 100) {
      clearInterval(interval);
      setTimeout(() => {
        loaderEl.classList.add('leaving');
        loaderEl.setAttribute('aria-hidden', 'true');
      }, 220);
    }
  }, 85);
}

/* =========================================================
   HERO CAROUSEL
   ========================================================= */
function renderDots() {
  slideDotsEl.innerHTML = '';
  HERO_SLIDES.forEach((slide, idx) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = `slide-dot${idx === currentSlide ? ' active' : ''}`;
    dot.setAttribute('aria-label', `Show ${slide.title}`);
    dot.setAttribute('aria-selected', idx === currentSlide ? 'true' : 'false');
    dot.addEventListener('click', () => goToSlide(idx));
    slideDotsEl.appendChild(dot);
  });
}

function replayAnimation(el, animName) {
  el.style.animation = 'none';
  void el.offsetWidth;
  el.style.animation = `${animName} 0.8s ease`;
}

function applySlide(index) {
  const slide = HERO_SLIDES[index];
  juicePageEl.style.setProperty('--bg-hero', slide.gradient);

  heroTitleEl.textContent = slide.title;
  heroDescriptionEl.innerHTML = slide.description;
  heroAnimationStageEl.innerHTML = createAnimatedJuiceSvg(slide.id, 'hero-anim');
  orbitTextPathEl.textContent = `${slide.orbit}${slide.orbit}`;

  const svgMarkup = FRUIT_ILLUSTRATIONS[slide.illustration];
  ingredientLeftEl.innerHTML = svgMarkup;
  ingredientRightEl.innerHTML = svgMarkup;

  const formattedIndex = String(index + 1).padStart(2, '0');
  const formattedTotal = String(HERO_SLIDES.length).padStart(2, '0');
  slideCounterEl.textContent = `${formattedIndex} — ${formattedTotal} / JUICE COLLECTION`;

  replayAnimation(heroContentEl, 'textAppear');
  replayAnimation(heroAnimationStageEl, 'photoAppear');

  renderDots();
}

function goToSlide(index) {
  currentSlide = (index + HERO_SLIDES.length) % HERO_SLIDES.length;
  applySlide(currentSlide);
}

function initCarouselControls() {
  prevSlideBtn.addEventListener('click', () => goToSlide(currentSlide - 1));
  nextSlideBtn.addEventListener('click', () => goToSlide(currentSlide + 1));

  document.addEventListener('keydown', (e) => {
    if (orderModalEl.classList.contains('open') || loginModalEl.classList.contains('open')) {
      if (e.key === 'Escape') closeAllModals();
      return;
    }
    if (e.key === 'ArrowLeft') goToSlide(currentSlide - 1);
    if (e.key === 'ArrowRight') goToSlide(currentSlide + 1);
  });

  let touchStartX = 0;
  const heroEl = document.getElementById('home');
  heroEl.addEventListener(
    'touchstart',
    (e) => {
      touchStartX = e.changedTouches[0].screenX;
    },
    { passive: true }
  );
  heroEl.addEventListener(
    'touchend',
    (e) => {
      const diff = e.changedTouches[0].screenX - touchStartX;
      if (Math.abs(diff) > 45) {
        goToSlide(diff > 0 ? currentSlide - 1 : currentSlide + 1);
      }
    },
    { passive: true }
  );

  if (mobileExploreBtn) {
    mobileExploreBtn.addEventListener('click', () => {
      document.getElementById('menu').scrollIntoView({ behavior: 'smooth' });
    });
  }
}

/* =========================================================
   MENU GRID, ABOUT SHOWCASE & CART
   ========================================================= */
function updateCartBadge() {
  let count = 0;
  cart.forEach((qty) => {
    count += qty;
  });
  cartBadgeEl.textContent = String(count);
  cartBadgeEl.hidden = count === 0;
}

function addToCart(itemId) {
  cart.set(itemId, (cart.get(itemId) || 0) + 1);
  updateCartBadge();
  renderOrderItems();
}

function changeCartQty(itemId, delta) {
  const next = (cart.get(itemId) || 0) + delta;
  if (next <= 0) {
    cart.delete(itemId);
  } else {
    cart.set(itemId, next);
  }
  updateCartBadge();
  renderOrderItems();
}

function renderMenu() {
  menuCardsEl.innerHTML = '';
  MENU_ITEMS.forEach((item) => {
    const card = document.createElement('article');
    card.className = 'menu-card';
    card.innerHTML = `
      <div class="menu-card-img-wrap">
        ${createAnimatedJuiceSvg(item.id, 'card-anim')}
      </div>
      <div class="menu-card-header">
        <h3>${item.name}</h3>
        <span class="menu-card-price">₹${item.price}</span>
      </div>
      <p>${item.description}</p>
      <div class="menu-card-footer">
        <span class="menu-card-tag">${item.tag}</span>
        <button type="button" class="menu-add-btn" data-add-id="${item.id}">+ Add to Order</button>
      </div>
    `;
    menuCardsEl.appendChild(card);
  });

  menuCardsEl.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-add-id]');
    if (!btn) return;
    const id = btn.getAttribute('data-add-id');
    addToCart(id);
    const prevText = btn.textContent;
    btn.textContent = 'Added ✓';
    setTimeout(() => {
      btn.textContent = prevText;
    }, 850);
  });
}

function renderAboutGallery() {
  if (!aboutGalleryEl) return;
  const featuredIds = ['pulpy-grape', 'apple', 'orange', 'sapota'];
  aboutGalleryEl.innerHTML = featuredIds
    .map((id) => createAnimatedJuiceSvg(id, 'about-anim'))
    .join('');
}

function renderOrderItems() {
  if (cart.size === 0) {
    orderItemsEl.innerHTML = `
      <div class="order-empty">
        Your basket is empty. Add your favourite fresh juice from the menu!
      </div>
    `;
    orderTotalEl.textContent = '₹0';
    return;
  }

  let total = 0;
  orderItemsEl.innerHTML = '';
  cart.forEach((qty, id) => {
    const item = MENU_ITEMS.find((m) => m.id === id);
    if (!item) return;
    total += item.price * qty;

    const row = document.createElement('div');
    row.className = 'order-item';
    row.innerHTML = `
      <div class="order-item-info">
        <strong>${item.name}</strong>
        <span>₹${item.price * qty}</span>
      </div>
      <div class="order-qty-controls">
        <button type="button" class="qty-btn" data-qty-id="${item.id}" data-delta="-1" aria-label="Decrease quantity">-</button>
        <span>${qty}</span>
        <button type="button" class="qty-btn" data-qty-id="${item.id}" data-delta="1" aria-label="Increase quantity">+</button>
      </div>
    `;
    orderItemsEl.appendChild(row);
  });

  orderTotalEl.textContent = `₹${total}`;
}

/* =========================================================
   MOBILE MENU & MODALS
   ========================================================= */
function initNavbar() {
  mobileMenuBtn.addEventListener('click', () => {
    const isOpen = navLinksEl.classList.toggle('open');
    mobileMenuBtn.textContent = isOpen ? '✕' : '☰';
    mobileMenuBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });

  navLinksEl.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinksEl.querySelectorAll('a').forEach((a) => a.classList.remove('active'));
      link.classList.add('active');
      navLinksEl.classList.remove('open');
      mobileMenuBtn.textContent = '☰';
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
    });
  });
}

function openModal(modal) {
  closeAllModals();
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
}

function closeAllModals() {
  [orderModalEl, loginModalEl].forEach((m) => {
    m.classList.remove('open');
    m.setAttribute('aria-hidden', 'true');
  });
}

function initModals() {
  openOrderBtn.addEventListener('click', () => {
    if (cart.size === 0) {
      addToCart(HERO_SLIDES[currentSlide].id);
    } else {
      renderOrderItems();
    }
    orderFeedbackEl.hidden = true;
    openModal(orderModalEl);
  });

  openLoginBtn.addEventListener('click', () => {
    loginFeedbackEl.hidden = true;
    openModal(loginModalEl);
  });

  if (mobileLoginBtn) {
    mobileLoginBtn.addEventListener('click', () => {
      navLinksEl.classList.remove('open');
      mobileMenuBtn.textContent = '☰';
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
      loginFeedbackEl.hidden = true;
      openModal(loginModalEl);
    });
  }

  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', closeAllModals);
  });

  [orderModalEl, loginModalEl].forEach((backdrop) => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeAllModals();
    });
  });

  orderItemsEl.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-qty-id]');
    if (!btn) return;
    const id = btn.getAttribute('data-qty-id');
    const delta = Number(btn.getAttribute('data-delta'));
    changeCartQty(id, delta);
  });

  orderFormEl.addEventListener('submit', (e) => {
    e.preventDefault();
    if (cart.size === 0) {
      orderFeedbackEl.textContent = 'Please add at least one juice before placing an order.';
      orderFeedbackEl.style.color = '#d94a27';
      orderFeedbackEl.hidden = false;
      return;
    }
    const name = document.getElementById('customerName').value.trim();
    orderFeedbackEl.textContent = `Thank you, ${name}! Your fresh juice order is being prepared.`;
    orderFeedbackEl.style.color = '#216e39';
    orderFeedbackEl.hidden = false;
    cart.clear();
    updateCartBadge();
    renderOrderItems();
    orderFormEl.reset();
  });

  loginFormEl.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value.trim();
    loginFeedbackEl.textContent = `Signed in as ${email}. Welcome back to Juice Palace!`;
    loginFeedbackEl.hidden = false;
    loginFormEl.reset();
  });
}

/* =========================================================
   INIT
   ========================================================= */
document.addEventListener('DOMContentLoaded', () => {
  initPreloader();
  applySlide(currentSlide);
  initCarouselControls();
  renderMenu();
  renderAboutGallery();
  renderOrderItems();
  initNavbar();
  initModals();
});
