'use strict';

/* ==========================================================================
   1. DATA
   ========================================================================== */

const CATEGORIES = [
  { id: 'sofa',    name: 'Диваны',            image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80' },
  { id: 'bed',     name: 'Кровати',           image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=800&q=80' },
  { id: 'wardrobe',name: 'Шкафы',             image: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=800&q=80' },
  { id: 'table',   name: 'Столы',             image: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=800&q=80' },
  { id: 'chair',   name: 'Стулья',            image: 'https://images.unsplash.com/photo-1592078615290-033ee584e267?auto=format&fit=crop&w=800&q=80' },
  { id: 'kitchen', name: 'Кухонная мебель',   image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=80' },
  { id: 'office',  name: 'Офисная мебель',    image: 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=800&q=80' },
  { id: 'living',  name: 'Гостиные',          image: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=800&q=80' },
];

const PRODUCTS = [
  { id: 1,  name: 'Диван Luxora',          category: 'sofa',     price: 128900, oldPrice: 161900, rating: 4.8, isNew: false, popularity: 96,
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=900&q=80',
    colors: ['#2B2622', '#8C8478', '#B8903E'],
    description: 'Трёхместный диван на массивном дубовом каркасе. Обивка — бельгийский лён, наполнитель — эластичный пенополиуретан высокой плотности. Съёмные чехлы для лёгкого ухода.' },
  { id: 2,  name: 'Диван Verona Corner',    category: 'sofa',     price: 189900, rating: 4.6, isNew: true, popularity: 74,
    image: 'https://images.unsplash.com/photo-1567016432779-094069958ea5?auto=format&fit=crop&w=900&q=80',
    colors: ['#3A3530', '#C9BCA3'],
    description: 'Угловой модульный диван для просторной гостиной. Независимый пружинный блок обеспечивает точечную поддержку и долговечность формы.' },
  { id: 3,  name: 'Кровать Amber Wood',     category: 'bed',      price: 96900, oldPrice: 118900, rating: 4.9, isNew: false, popularity: 91,
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80',
    colors: ['#7A5A3A', '#2B2622'],
    description: 'Кровать из массива ясеня с мягким изголовьем, обитым рогожкой. Ортопедическое основание в комплекте, рассчитана на матрас 160×200.' },
  { id: 4,  name: 'Кровать Nordic Low',     category: 'bed',      price: 74900, rating: 4.5, isNew: true, popularity: 58,
    image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=900&q=80',
    colors: ['#D8CFC0', '#4A443C'],
    description: 'Низкая кровать в скандинавском стиле. Открытая структура каркаса визуально облегчает интерьер небольшой спальни.' },
  { id: 5,  name: 'Шкаф Milano Wardrobe',   category: 'wardrobe', price: 143900, oldPrice: 172900, rating: 4.7, isNew: false, popularity: 69,
    image: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=900&q=80',
    colors: ['#241F1A', '#8C8478'],
    description: 'Шестистворчатый шкаф с системой soft-close и внутренними органайзерами. Фасады шпонированы натуральным ореховым шпоном.' },
  { id: 6,  name: 'Шкаф-купе Onyx',         category: 'wardrobe', price: 109900, rating: 4.4, isNew: false, popularity: 47,
    image: 'https://images.unsplash.com/photo-1631679706909-1844bbd07221?auto=format&fit=crop&w=900&q=80',
    colors: ['#17140F', '#B8903E'],
    description: 'Компактный шкаф-купе с зеркальными вставками и продуманным наполнением: штанги, полки, ящики с плавным ходом.' },
  { id: 7,  name: 'Обеденный стол Quercus', category: 'table',    price: 84900, oldPrice: 99900, rating: 4.8, isNew: false, popularity: 88,
    image: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=900&q=80',
    colors: ['#5C4630', '#17140F'],
    description: 'Обеденный стол на 6 персон из цельного массива дуба. Столешница обработана натуральным маслом, подчёркивающим текстуру дерева.' },
  { id: 8,  name: 'Журнальный столик Orbit',category: 'table',    price: 32900, rating: 4.6, isNew: true, popularity: 63,
    image: 'https://images.unsplash.com/photo-1499933374294-4584851497cc?auto=format&fit=crop&w=900&q=80',
    colors: ['#B8903E', '#2B2622'],
    description: 'Круглый журнальный столик с латунными ножками и столешницей из мрамора Calacatta. Лёгкий акцент в гостиной.' },
  { id: 9,  name: 'Стул Aria Dining',       category: 'chair',    price: 18900, rating: 4.5, isNew: false, popularity: 55,
    image: 'https://images.unsplash.com/photo-1592078615290-033ee584e267?auto=format&fit=crop&w=900&q=80',
    colors: ['#C9BCA3', '#2B2622', '#7A5A3A'],
    description: 'Обеденный стул с эргономичной спинкой из гнутого шпона и мягким сиденьем. Продаётся комплектом от 2 штук.' },
  { id: 10, name: 'Кресло Velvet Lounge',   category: 'chair',    price: 46900, oldPrice: 58900, rating: 4.9, isNew: false, popularity: 82,
    image: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=900&q=80',
    colors: ['#5E2A2A', '#2B2622', '#B8903E'],
    description: 'Кресло для чтения с бархатной обивкой и латунными подлокотниками. Глубокая посадка и высокая спинка дарят ощущение уюта.' },
  { id: 11, name: 'Кухня Linea Modular',    category: 'kitchen',  price: 312900, rating: 4.7, isNew: true, popularity: 71,
    image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=900&q=80',
    colors: ['#F2EFE9', '#2B2622'],
    description: 'Модульный кухонный гарнитур с матовыми фасадами и столешницей из керамогранита. Встроенная подсветка рабочей зоны.' },
  { id: 12, name: 'Кухонный остров Forma',  category: 'kitchen',  price: 156900, oldPrice: 184900, rating: 4.6, isNew: false, popularity: 60,
    image: 'https://images.unsplash.com/photo-1556909114-44e3e9699e2b?auto=format&fit=crop&w=900&q=80',
    colors: ['#17140F', '#8C8478'],
    description: 'Автономный кухонный остров с зоной хранения и барной стойкой. Удобное решение для кухни-гостиной.' },
  { id: 13, name: 'Стол письменный Studio', category: 'office',   price: 39900, rating: 4.4, isNew: false, popularity: 49,
    image: 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=900&q=80',
    colors: ['#5C4630', '#17140F'],
    description: 'Письменный стол с кабель-каналом и вместительной тумбой на трёх ящиках. Столешница — массив дуба.' },
  { id: 14, name: 'Кресло офисное Meridian',category: 'office',   price: 54900, oldPrice: 64900, rating: 4.7, isNew: true, popularity: 66,
    image: 'https://images.unsplash.com/photo-1580480055273-228ff5388ef8?auto=format&fit=crop&w=900&q=80',
    colors: ['#2B2622', '#7A5A3A'],
    description: 'Эргономичное офисное кресло с регулировкой поясничной поддержки, подлокотников и наклона спинки. Каркас — алюминий.' },
  { id: 15, name: 'Гостиная Set Alden',     category: 'living',   price: 214900, rating: 4.8, isNew: false, popularity: 85,
    image: 'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=900&q=80',
    colors: ['#3A3530', '#B8903E'],
    description: 'Комплект мебели для гостиной: диван, две тумбы и стеллаж в едином стиле. Единая цветовая гамма и фурнитура.' },
  { id: 16, name: 'ТВ-тумба Horizon',       category: 'living',   price: 43900, oldPrice: 52900, rating: 4.5, isNew: false, popularity: 52,
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=900&q=80',
    colors: ['#2B2622', '#C9BCA3'],
    description: 'Подвесная ТВ-тумба с закрытыми и открытыми секциями хранения. Визуально облегчает пространство гостиной.' },
];

PRODUCTS.forEach(p => {
  p.discount = p.oldPrice ? Math.round((1 - p.price / p.oldPrice) * 100) : 0;
});

const BENEFITS = [
  { icon: 'M4 12h16M4 12l4-4M4 12l4 4', title: 'Доставка по городу', text: 'Бесплатная доставка при заказе от 50 000 ₽, бережный подъём и занос в квартиру.' },
  { icon: 'M12 3l7 4v6c0 5-3.5 7.5-7 8-3.5-.5-7-3-7-8V7l7-4Z', title: 'Гарантия качества', text: 'До 10 лет гарантии на каркасные конструкции и механизмы трансформации.' },
  { icon: 'M4 7h16M4 12h10M4 17h6', title: 'Надёжные материалы', text: 'Массив дуба, ясеня и ореха, натуральные ткани и сертифицированная фурнитура.' },
  { icon: 'M3 10h18M6 10V6a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v4M5 10v9a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-9', title: 'Удобная оплата', text: 'Оплата картой онлайн, наличными курьеру или безналичный расчёт для юрлиц.' },
  { icon: 'M12 4v16M4 12h16', title: 'Профессиональная сборка', text: 'Собираем и устанавливаем мебель мастерами сервиса — аккуратно и в срок.' },
  { icon: 'M12 21c4.4-3 7-6.5 7-10a7 7 0 1 0-14 0c0 3.5 2.6 7 7 10Z', title: 'Поддержка клиентов', text: 'Консультируем по выбору и решаем вопросы после покупки — 7 дней в неделю.' },
];

const REVIEWS = [
  { name: 'Екатерина М.', rating: 5, text: 'Заказывали кровать Amber Wood — качество дерева и сборки выше всяких похвал. Привезли точно в срок, собрали за час.' },
  { name: 'Игорь С.',     rating: 5, text: 'Диван Luxora смотрится даже лучше, чем на фото. Обивка приятная, каркас очень крепкий. Рекомендую.' },
  { name: 'Марина Т.',    rating: 4, text: 'Кухня Linea Modular — продуманный проект, дизайнер помог с планировкой. Небольшая задержка с доставкой, но результат того стоил.' },
];

/* ==========================================================================
   2. STATE
   ========================================================================== */

const state = {
  cart: JSON.parse(localStorage.getItem('no_cart') || '[]'),
  favorites: JSON.parse(localStorage.getItem('no_favorites') || '[]'),
  theme: localStorage.getItem('no_theme') || 'light',
  filters: { category: 'all', min: '', max: '', sort: 'default', quick: 'all', search: '' },
  activeProduct: null,
  modalQty: 1,
  modalColor: 0,
};

function saveCart() { localStorage.setItem('no_cart', JSON.stringify(state.cart)); }
function saveFavorites() { localStorage.setItem('no_favorites', JSON.stringify(state.favorites)); }

/* ==========================================================================
   3. UTIL
   ========================================================================== */

const $ = sel => document.querySelector(sel);
const $$ = sel => Array.from(document.querySelectorAll(sel));
const money = n => n.toLocaleString('ru-RU') + ' ₽';
const findProduct = id => PRODUCTS.find(p => p.id === id);
const starString = rating => {
  const full = Math.round(rating);
  return '★★★★★☆☆☆☆☆'.slice(5 - full, 10 - full);
};

/* ==========================================================================
   4. TOASTS
   ========================================================================== */

function toast(message, type = 'success') {
  const stack = $('#toastStack');
  const el = document.createElement('div');
  el.className = 'toast' + (type === 'error' ? ' error' : '');
  el.innerHTML = `<span class="toast-icon">${type === 'error' ? '!' : '✓'}</span><span>${message}</span>`;
  stack.appendChild(el);
  requestAnimationFrame(() => el.classList.add('show'));
  setTimeout(() => {
    el.classList.remove('show');
    setTimeout(() => el.remove(), 400);
  }, 2800);
}

/* ==========================================================================
   5. RENDER: CATEGORIES
   ========================================================================== */

function renderCategories() {
  $('#categoryGrid').innerHTML = CATEGORIES.map(c => `
    <div class="category-card" data-cat="${c.id}">
      <img src="${c.image}" alt="${c.name}" loading="lazy">
      <div class="cc-info"><b>${c.name}</b><span>Смотреть товары</span></div>
    </div>
  `).join('');

  $$('.category-card').forEach(card => {
    card.addEventListener('click', () => {
      state.filters.category = card.dataset.cat;
      $('#filterCategory').value = card.dataset.cat;
      renderCatalog();
      document.querySelector('#catalog').scrollIntoView({ behavior: 'smooth' });
    });
  });

  const select = $('#filterCategory');
  CATEGORIES.forEach(c => {
    const opt = document.createElement('option');
    opt.value = c.id;
    opt.textContent = c.name;
    select.appendChild(opt);
  });
}

/* ==========================================================================
   6. RENDER: PRODUCT CARD
   ========================================================================== */

function productCard(p) {
  const isFav = state.favorites.includes(p.id);
  const catName = CATEGORIES.find(c => c.id === p.category)?.name || p.category;
  return `
  <div class="product-card" data-id="${p.id}">
    <div class="pc-media">
      <div class="pc-badges">
        ${p.discount ? `<span class="pc-badge sale">-${p.discount}%</span>` : ''}
        ${p.isNew ? `<span class="pc-badge new">Новинка</span>` : ''}
      </div>
      <button class="pc-fav ${isFav ? 'active' : ''}" data-action="fav" aria-label="В избранное">
        <svg viewBox="0 0 24 24"><path d="M12 20.5s-8-4.9-8-11A5 5 0 0 1 12 6a5 5 0 0 1 8 3.5c0 6.1-8 11-8 11Z" stroke-linejoin="round"/></svg>
      </button>
      <img src="${p.image}" alt="${p.name}" loading="lazy">
      <div class="pc-quick"><button data-action="detail">Быстрый просмотр</button></div>
    </div>
    <div class="pc-body">
      <span class="pc-cat">${catName}</span>
      <h3 class="pc-name">${p.name}</h3>
      <div class="pc-rating"><span class="stars">${starString(p.rating)}</span><span>${p.rating.toFixed(1)}</span></div>
      <div class="pc-price-row">
        <span class="pc-price">${money(p.price)}</span>
        ${p.oldPrice ? `<span class="pc-old-price">${money(p.oldPrice)}</span>` : ''}
      </div>
      <div class="pc-actions">
        <button class="btn-cart" data-action="cart">В корзину</button>
        <button class="btn-detail" data-action="detail" aria-label="Подробнее">
          <svg viewBox="0 0 24 24" style="width:16px;height:16px"><path d="M5 12h14M13 6l6 6-6 6" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </button>
      </div>
    </div>
  </div>`;
}

function bindProductCardEvents(container) {
  container.querySelectorAll('.product-card').forEach(card => {
    const id = Number(card.dataset.id);
    card.querySelector('[data-action="cart"]').addEventListener('click', e => {
      e.stopPropagation();
      addToCart(id, 1);
    });
    card.querySelector('[data-action="fav"]').addEventListener('click', e => {
      e.stopPropagation();
      toggleFavorite(id);
    });
    card.querySelectorAll('[data-action="detail"]').forEach(btn =>
      btn.addEventListener('click', e => { e.stopPropagation(); openProductModal(id); })
    );
    card.addEventListener('click', () => openProductModal(id));
  });
}

/* ==========================================================================
   7. RENDER: CATALOG (filters + sort + search)
   ========================================================================== */

function getFilteredProducts() {
  let list = [...PRODUCTS];
  const f = state.filters;

  if (f.search) {
    const q = f.search.toLowerCase();
    list = list.filter(p => p.name.toLowerCase().includes(q) || (CATEGORIES.find(c=>c.id===p.category)?.name || '').toLowerCase().includes(q));
  }
  if (f.category !== 'all') list = list.filter(p => p.category === f.category);
  if (f.min !== '') list = list.filter(p => p.price >= Number(f.min));
  if (f.max !== '') list = list.filter(p => p.price <= Number(f.max));

  if (f.quick === 'popular') list = list.filter(p => p.popularity >= 70);
  if (f.quick === 'new') list = list.filter(p => p.isNew);
  if (f.quick === 'sale') list = list.filter(p => p.discount > 0);

  switch (f.sort) {
    case 'price-asc': list.sort((a, b) => a.price - b.price); break;
    case 'price-desc': list.sort((a, b) => b.price - a.price); break;
    case 'rating': list.sort((a, b) => b.rating - a.rating); break;
    case 'new': list.sort((a, b) => (b.isNew - a.isNew) || (b.id - a.id)); break;
  }
  return list;
}

function renderCatalog() {
  const list = getFilteredProducts();
  const grid = $('#productGrid');
  grid.innerHTML = list.map(productCard).join('');
  bindProductCardEvents(grid);
  $('#catalogCount').textContent = `Найдено товаров: ${list.length}`;
  $('#emptyState').hidden = list.length !== 0;
  grid.style.display = list.length ? 'grid' : 'none';
  observeReveal();
}

function renderPromo() {
  const list = PRODUCTS.filter(p => p.discount > 0);
  const grid = $('#promoGrid');
  grid.innerHTML = list.map(productCard).join('');
  bindProductCardEvents(grid);
}

/* ==========================================================================
   8. RENDER: BENEFITS / REVIEWS
   ========================================================================== */

function renderBenefits() {
  $('#benefitsGrid').innerHTML = BENEFITS.map(b => `
    <div class="benefit-card reveal">
      <div class="benefit-icon"><svg viewBox="0 0 24 24"><path d="${b.icon}" stroke-linecap="round" stroke-linejoin="round"/></svg></div>
      <h4>${b.title}</h4>
      <p>${b.text}</p>
    </div>
  `).join('');
}

function renderReviews() {
  $('#reviewsTrack').innerHTML = REVIEWS.map(r => `
    <div class="review-card reveal">
      <div class="review-top">
        <div class="review-avatar">${r.name.charAt(0)}</div>
        <div>
          <div class="review-name">${r.name}</div>
          <div class="review-stars">${starString(r.rating)}</div>
        </div>
      </div>
      <p class="review-text">${r.text}</p>
    </div>
  `).join('');
}

/* ==========================================================================
   9. CART
   ========================================================================== */

function addToCart(id, qty = 1, color = null) {
  const existing = state.cart.find(i => i.id === id && i.color === color);
  if (existing) existing.qty += qty;
  else state.cart.push({ id, qty, color });
  saveCart();
  updateCartUI();
  toast('Товар добавлен в корзину');
}

function removeFromCart(id, color) {
  state.cart = state.cart.filter(i => !(i.id === id && i.color === color));
  saveCart();
  updateCartUI();
  toast('Товар удалён из корзины');
}

function changeQty(id, color, delta) {
  const item = state.cart.find(i => i.id === id && i.color === color);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) { removeFromCart(id, color); return; }
  saveCart();
  updateCartUI();
}

function cartTotal() {
  return state.cart.reduce((sum, i) => sum + (findProduct(i.id)?.price || 0) * i.qty, 0);
}
function cartCount() {
  return state.cart.reduce((sum, i) => sum + i.qty, 0);
}

function updateCartUI() {
  const body = $('#cartBody');
  if (!state.cart.length) {
    body.innerHTML = '<p class="drawer-empty">Ваша корзина пуста</p>';
  } else {
    body.innerHTML = state.cart.map(item => {
      const p = findProduct(item.id);
      if (!p) return '';
      return `
      <div class="cart-item" data-id="${p.id}" data-color="${item.color}">
        <img src="${p.image}" alt="${p.name}">
        <div class="cart-item-info">
          <span class="cart-item-name">${p.name}</span>
          <span class="cart-item-meta">${item.color !== null ? 'Цвет выбран' : ''} · ${money(p.price)}</span>
          <div class="cart-item-bottom">
            <div class="qty-control">
              <button data-act="minus">−</button>
              <span>${item.qty}</span>
              <button data-act="plus">+</button>
            </div>
            <span class="cart-item-price">${money(p.price * item.qty)}</span>
          </div>
          <button class="cart-item-remove" data-act="remove">Удалить</button>
        </div>
      </div>`;
    }).join('');

    body.querySelectorAll('.cart-item').forEach(el => {
      const id = Number(el.dataset.id);
      const color = el.dataset.color === 'null' ? null : Number(el.dataset.color);
      el.querySelector('[data-act="plus"]').addEventListener('click', () => changeQty(id, color, 1));
      el.querySelector('[data-act="minus"]').addEventListener('click', () => changeQty(id, color, -1));
      el.querySelector('[data-act="remove"]').addEventListener('click', () => removeFromCart(id, color));
    });
  }

  $('#cartTotal').textContent = money(cartTotal());
  const badge = $('#cartBadge');
  badge.textContent = cartCount();
  badge.classList.toggle('show', cartCount() > 0);
}

/* ==========================================================================
   10. FAVORITES
   ========================================================================== */

function toggleFavorite(id) {
  const idx = state.favorites.indexOf(id);
  if (idx > -1) {
    state.favorites.splice(idx, 1);
    toast('Удалено из избранного');
  } else {
    state.favorites.push(id);
    toast('Добавлено в избранное');
  }
  saveFavorites();
  updateFavoritesUI();
  renderCatalog();
  renderPromo();
}

function updateFavoritesUI() {
  const body = $('#favBody');
  if (!state.favorites.length) {
    body.innerHTML = '<p class="drawer-empty">Список избранного пуст</p>';
  } else {
    body.innerHTML = state.favorites.map(id => {
      const p = findProduct(id);
      if (!p) return '';
      return `
      <div class="fav-item" data-id="${p.id}">
        <img src="${p.image}" alt="${p.name}">
        <div class="fav-item-info">
          <div class="fav-item-name">${p.name}</div>
          <div class="fav-item-price">${money(p.price)}</div>
        </div>
        <div class="fav-item-actions">
          <button data-act="cart">В корзину</button>
          <button data-act="remove">Удалить</button>
        </div>
      </div>`;
    }).join('');

    body.querySelectorAll('.fav-item').forEach(el => {
      const id = Number(el.dataset.id);
      el.querySelector('[data-act="cart"]').addEventListener('click', () => addToCart(id, 1));
      el.querySelector('[data-act="remove"]').addEventListener('click', () => toggleFavorite(id));
    });
  }

  const badge = $('#favBadge');
  badge.textContent = state.favorites.length;
  badge.classList.toggle('show', state.favorites.length > 0);
}

/* ==========================================================================
   11. PRODUCT MODAL
   ========================================================================== */

function openProductModal(id) {
  const p = findProduct(id);
  if (!p) return;
  state.activeProduct = id;
  state.modalQty = 1;
  state.modalColor = 0;
  renderProductModal();
  $('#productModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function renderProductModal() {
  const p = findProduct(state.activeProduct);
  if (!p) return;
  const catName = CATEGORIES.find(c => c.id === p.category)?.name || p.category;

  $('#productModalContent').innerHTML = `
    <div class="pm-media"><img src="${p.image}" alt="${p.name}"></div>
    <div class="pm-info">
      <span class="pm-cat">${catName}</span>
      <h2 class="pm-name">${p.name}</h2>
      <div class="pm-rating"><span class="stars">${starString(p.rating)}</span><span>${p.rating.toFixed(1)} из 5</span></div>
      <p class="pm-desc">${p.description}</p>
      <div class="pm-price-row">
        <span class="pm-price">${money(p.price)}</span>
        ${p.oldPrice ? `<span class="pm-old-price">${money(p.oldPrice)}</span><span class="pm-discount">-${p.discount}%</span>` : ''}
      </div>
      <div class="pm-block">
        <div class="pm-block-label">Цвет</div>
        <div class="pm-colors">
          ${p.colors.map((c, i) => `<span class="pm-color ${i === state.modalColor ? 'active' : ''}" style="background:${c}" data-color="${i}"></span>`).join('')}
        </div>
      </div>
      <div class="pm-block">
        <div class="pm-block-label">Количество</div>
        <div class="pm-qty">
          <button id="pmQtyMinus">−</button>
          <span id="pmQtyValue">${state.modalQty}</span>
          <button id="pmQtyPlus">+</button>
        </div>
      </div>
      <div class="pm-actions">
        <button class="btn btn-outline" id="pmAddCart">Добавить в корзину</button>
        <button class="btn btn-gold" id="pmBuyNow">Купить сейчас</button>
      </div>
    </div>
  `;

  $$('.pm-color').forEach(el => el.addEventListener('click', () => {
    state.modalColor = Number(el.dataset.color);
    renderProductModal();
  }));
  $('#pmQtyMinus').addEventListener('click', () => { if (state.modalQty > 1) { state.modalQty--; renderProductModal(); } });
  $('#pmQtyPlus').addEventListener('click', () => { state.modalQty++; renderProductModal(); });
  $('#pmAddCart').addEventListener('click', () => {
    addToCart(p.id, state.modalQty, state.modalColor);
    closeProductModal();
  });
  $('#pmBuyNow').addEventListener('click', () => {
    addToCart(p.id, state.modalQty, state.modalColor);
    closeProductModal();
    openCheckout();
  });
}

function closeProductModal() {
  $('#productModal').classList.remove('open');
  document.body.style.overflow = '';
}

/* ==========================================================================
   12. CHECKOUT
   ========================================================================== */

function openCheckout() {
  if (!state.cart.length) {
    toast('Корзина пуста', 'error');
    return;
  }
  renderOrderSummary();
  closeDrawers();
  $('#checkoutModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeCheckout() {
  $('#checkoutModal').classList.remove('open');
  document.body.style.overflow = '';
}

function renderOrderSummary() {
  const items = state.cart.map(i => {
    const p = findProduct(i.id);
    return `<div class="order-summary-row"><span>${p.name} × ${i.qty}</span><span>${money(p.price * i.qty)}</span></div>`;
  }).join('');
  $('#orderSummary').innerHTML = items + `<div class="order-summary-row total"><span>Итого</span><span>${money(cartTotal())}</span></div>`;
}

function validateField(input, validator) {
  const field = input.closest('.field');
  const errorEl = field.querySelector('.field-error');
  const value = input.value.trim();
  let message = '';
  if (!value && input.required) message = 'Обязательное поле';
  else if (value && validator) message = validator(value);

  field.classList.toggle('error', !!message);
  if (errorEl) errorEl.textContent = message;
  return !message;
}

const phoneValidator = v => /^[\d\s()+-]{7,}$/.test(v) ? '' : 'Введите корректный телефон';

function setupCheckoutForm() {
  const form = $('#checkoutForm');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const nameOk = validateField($('#orderName'), v => v.length < 2 ? 'Введите имя' : '');
    const phoneOk = validateField($('#orderPhone'), phoneValidator);
    const cityOk = validateField($('#orderCity'), null);
    const addressOk = validateField($('#orderAddress'), null);

    if (!(nameOk && phoneOk && cityOk && addressOk)) {
      toast('Проверьте правильность заполнения формы', 'error');
      return;
    }

    state.cart = [];
    saveCart();
    updateCartUI();
    closeCheckout();
    form.reset();
    toast('Заказ успешно оформлен!');
    closeDrawers();
  });

  [$('#orderName'), $('#orderPhone'), $('#orderCity'), $('#orderAddress')].forEach(input => {
    input.addEventListener('blur', () => validateField(input, input.id === 'orderPhone' ? phoneValidator : null));
  });
}

function setupFeedbackForm() {
  const form = $('#feedbackForm');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const nameOk = validateField($('#fbName'), v => v.length < 2 ? 'Введите имя' : '');
    const phoneOk = validateField($('#fbPhone'), phoneValidator);
    const msgOk = validateField($('#fbMessage'), v => v.length < 5 ? 'Сообщение слишком короткое' : '');

    if (!(nameOk && phoneOk && msgOk)) {
      toast('Проверьте правильность заполнения формы', 'error');
      return;
    }
    form.reset();
    toast('Сообщение отправлено! Мы скоро свяжемся с вами.');
  });
}

/* ==========================================================================
   13. DRAWERS / MODALS SHARED
   ========================================================================== */

function closeDrawers() {
  $('#cartDrawer').classList.remove('open');
  $('#favDrawer').classList.remove('open');
  $('#overlay').classList.remove('show');
  if (!document.querySelector('.modal.open')) document.body.style.overflow = '';
}

function openDrawer(drawer) {
  closeDrawers();
  drawer.classList.add('open');
  $('#overlay').classList.add('show');
  document.body.style.overflow = 'hidden';
}

/* ==========================================================================
   14. SEARCH
   ========================================================================== */

function setupSearch() {
  const bar = $('#searchBar');
  $('#searchToggle').addEventListener('click', () => {
    bar.classList.toggle('open');
    if (bar.classList.contains('open')) setTimeout(() => $('#searchInput').focus(), 300);
  });
  $('#searchClose').addEventListener('click', () => bar.classList.remove('open'));

  $('#searchInput').addEventListener('input', e => {
    const q = e.target.value.trim().toLowerCase();
    const resultsEl = $('#searchResults');
    if (!q) { resultsEl.innerHTML = ''; return; }
    const matches = PRODUCTS.filter(p => p.name.toLowerCase().includes(q)).slice(0, 6);
    resultsEl.innerHTML = matches.length
      ? matches.map(p => `
        <div class="search-item" data-id="${p.id}">
          <img src="${p.image}" alt="${p.name}">
          <span class="si-name">${p.name}</span>
          <span class="si-price">${money(p.price)}</span>
        </div>`).join('')
      : '<p class="search-empty">Ничего не найдено</p>';

    resultsEl.querySelectorAll('.search-item').forEach(el => {
      el.addEventListener('click', () => {
        openProductModal(Number(el.dataset.id));
        bar.classList.remove('open');
      });
    });
  });
}

/* ==========================================================================
   15. THEME
   ========================================================================== */

function applyTheme() {
  if (state.theme === 'dark') document.documentElement.setAttribute('data-theme', 'dark');
  else document.documentElement.removeAttribute('data-theme');
}
function setupTheme() {
  applyTheme();
  $('#themeToggle').addEventListener('click', () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('no_theme', state.theme);
    applyTheme();
  });
}

/* ==========================================================================
   16. HEADER / NAV / MOBILE MENU / SCROLL EFFECTS
   ========================================================================== */

function setupHeaderScroll() {
  const header = $('#header');
  const toTop = $('#toTopBtn');
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    header.classList.toggle('scrolled', y > 30);
    toTop.classList.toggle('show', y > 500);

    let current = 'home';
    $$('main section[id]').forEach(sec => {
      if (y >= sec.offsetTop - 140) current = sec.id;
    });
    $$('.nav-link').forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === '#' + current);
    });
  });
  toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

function setupMobileMenu() {
  const burger = $('#burgerBtn');
  const menu = $('#mobileMenu');
  burger.addEventListener('click', () => {
    burger.classList.toggle('active');
    menu.classList.toggle('open');
    $('#overlay').classList.toggle('show');
    document.body.style.overflow = menu.classList.contains('open') ? 'hidden' : '';
  });
  menu.querySelectorAll('.nav-link').forEach(link => link.addEventListener('click', closeMobileMenu));
}
function closeMobileMenu() {
  $('#burgerBtn').classList.remove('active');
  $('#mobileMenu').classList.remove('open');
  $('#overlay').classList.remove('show');
  document.body.style.overflow = '';
}

/* ==========================================================================
   17. SCROLL REVEAL
   ========================================================================== */

let revealObserver;
function observeReveal() {
  if (!revealObserver) {
    revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
  }
  $$('.reveal:not(.in-view)').forEach(el => revealObserver.observe(el));
}

/* ==========================================================================
   18. FILTER TOOLBAR EVENTS
   ========================================================================== */

function setupToolbar() {
  $('#filterCategory').addEventListener('change', e => { state.filters.category = e.target.value; renderCatalog(); });
  $('#minPrice').addEventListener('input', e => { state.filters.min = e.target.value; renderCatalog(); });
  $('#maxPrice').addEventListener('input', e => { state.filters.max = e.target.value; renderCatalog(); });
  $('#sortBy').addEventListener('change', e => { state.filters.sort = e.target.value; renderCatalog(); });

  $$('.chip').forEach(chip => {
    chip.addEventListener('click', () => {
      $$('.chip').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      state.filters.quick = chip.dataset.quick;
      renderCatalog();
    });
  });
}

/* ==========================================================================
   19. GLOBAL EVENTS (modals close, esc, smooth scroll)
   ========================================================================== */

function setupGlobalEvents() {
  $('#cartToggle').addEventListener('click', () => openDrawer($('#cartDrawer')));
  $('#cartClose').addEventListener('click', closeDrawers);
  $('#favToggle').addEventListener('click', () => openDrawer($('#favDrawer')));
  $('#favClose').addEventListener('click', closeDrawers);
  $('#overlay').addEventListener('click', () => { closeDrawers(); closeMobileMenu(); });
  $('#checkoutBtn').addEventListener('click', openCheckout);

  $('#productModalClose').addEventListener('click', closeProductModal);
  $('#productModal').addEventListener('click', e => { if (e.target === e.currentTarget) closeProductModal(); });

  $('#checkoutModalClose').addEventListener('click', closeCheckout);
  $('#checkoutModal').addEventListener('click', e => { if (e.target === e.currentTarget) closeCheckout(); });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      closeProductModal();
      closeCheckout();
      closeDrawers();
      closeMobileMenu();
      $('#searchBar').classList.remove('open');
    }
  });

  $$('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const targetId = link.getAttribute('href');
      if (targetId.length > 1 && document.querySelector(targetId)) {
        e.preventDefault();
        document.querySelector(targetId).scrollIntoView({ behavior: 'smooth' });
        closeMobileMenu();
      }
    });
  });
}

/* ==========================================================================
   20. INIT
   ========================================================================== */

function init() {
  $('#year').textContent = new Date().getFullYear();

  setupTheme();
  renderCategories();
  renderCatalog();
  renderPromo();
  renderBenefits();
  renderReviews();
  updateCartUI();
  updateFavoritesUI();
  setupToolbar();
  setupSearch();
  setupHeaderScroll();
  setupMobileMenu();
  setupGlobalEvents();
  setupCheckoutForm();
  setupFeedbackForm();
  observeReveal();

  requestAnimationFrame(() => {
    $$('.hero .reveal').forEach(el => el.classList.add('in-view'));
  });

  window.addEventListener('load', () => {
    setTimeout(() => $('#preloader').classList.add('hide'), 400);
  });
  setTimeout(() => $('#preloader').classList.add('hide'), 2200);
}

document.addEventListener('DOMContentLoaded', init);
