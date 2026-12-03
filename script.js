const MENU_ITEMS = [
  { id: 1, cat: 'mangal', title: 'Шашлык из свиной шейки', weight: '250 г', price: 540, desc: 'Сочная свиная шейка на березовых углях с маринованным красным луком, зеленью и фирменным соусом.', ingredients: 'Свиная шейка, лук красный, кинза, гранат, соус сацебели.' },
  { id: 2, cat: 'mangal', title: 'Люля-кебаб из баранины', weight: '220 г', price: 490, desc: 'Рубленая молодая баранина со специями на мангале до румяной корочки, подаётся на тонком лаваше.', ingredients: 'Баранина, курдюк, лук, зира, кориандр, армянский лаваш.' },
  { id: 3, cat: 'mangal', title: 'Овощи на мангале с дымком', weight: '300 г', price: 360, desc: 'Баклажаны, сладкий перец, томаты и шампиньоны на открытом огне с чесночным маслом.', ingredients: 'Баклажан, перец болгарский, томаты, шампиньоны, чеснок, базилик.' },
  { id: 4, cat: 'salads', title: 'Салат «Лаванда» с баклажаном', weight: '240 г', price: 450, desc: 'Тёплые ломтики хрустящего баклажана, спелые розовые томаты, творожный сыр и соус свит-чили.', ingredients: 'Баклажаны, томаты, сыр креметте, кинза, соус свит-чили, кунжут.' },
  { id: 5, cat: 'salads', title: 'Цезарь с цыплёнком на гриле', weight: '230 г', price: 420, desc: 'Хрустящий романо, филе цыплёнка с мангала, черри, пармезан и классический соус.', ingredients: 'Салат романо, куриное филе, пармезан, черри, гренки, соус цезарь.' },
  { id: 6, cat: 'desserts', title: 'Лавандовый чизкейк Нью-Йорк', weight: '150 г', price: 340, desc: 'Нежный сливочный чизкейк на песочной основе с ароматом горной лаванды и черничным конфи.', ingredients: 'Творожный сыр, сливки 33%, печенье, цветки лаванды, черника.' },
  { id: 7, cat: 'desserts', title: 'Медовик домашний', weight: '160 г', price: 310, desc: 'Тонкие ароматные медовые коржи, пропитанные нежным заварным сметанным кремом.', ingredients: 'Цветочный мёд, сметана 25%, масло сливочное, мука, грецкий орех.' },
  { id: 8, cat: 'drinks', title: 'Фирменный Лавандовый Раф', weight: '300 мл', price: 290, desc: 'Бархатистый кофе на основе эспрессо, сливок и натурального лавандового сиропа.', ingredients: 'Эспрессо 100% арабика, сливки 10%, сироп лаванды, ванильный сахар.' },
  { id: 9, cat: 'drinks', title: 'Лимонад Лаванда — Ежевика', weight: '400 мл', price: 270, desc: 'Освежающий домашний лимонад со спелой ежевикой, соком лимона и ноткой лаванды.', ingredients: 'Пюре ежевики, экстракт лаванды, сок лимона, газированная вода, мята.' }
];

const CAT_MINI_SVG = {
  mangal: '<svg viewBox="0 0 36 36" width="24" height="24" fill="none"><path d="M16.5 31C23.5 29.5 29.5 21.5 28.5 11.5C27.8 5.5 22.2 4.5 19.2 9.5C16.5 14 15.8 22.5 16.5 31Z" fill="#DF381B"/><path d="M16.5 31C22.2 27.5 25.5 18.5 23 9.2C21.3 3.5 15.6 4.2 14.2 10C12.8 15.8 14.2 24 16.5 31Z" fill="#E8621A"/><path d="M16.5 31C20.5 26 21.2 17 17.5 8.5C15 3 9.5 4.8 9.2 11C8.8 17.5 12.2 25.5 16.5 31Z" fill="#F08319"/></svg>',
  salads: '<svg viewBox="0 0 36 36" width="24" height="24" fill="none"><path d="M16.5 31C23.5 29.5 29.5 21.5 28.5 11.5C27.8 5.5 22.2 4.5 19.2 9.5C16.5 14 15.8 22.5 16.5 31Z" fill="#E65A5A"/><path d="M16.5 31C22.2 27.5 25.5 18.5 23 9.2C21.3 3.5 15.6 4.2 14.2 10C12.8 15.8 14.2 24 16.5 31Z" fill="#469D5C"/><path d="M16.5 31C20.5 26 21.2 17 17.5 8.5C15 3 9.5 4.8 9.2 11C8.8 17.5 12.2 25.5 16.5 31Z" fill="#7AC98B"/></svg>',
  desserts: '<svg viewBox="0 0 36 36" width="24" height="24" fill="none"><path d="M16.5 31C23.5 29.5 29.5 21.5 28.5 11.5C27.8 5.5 22.2 4.5 19.2 9.5C16.5 14 15.8 22.5 16.5 31Z" fill="#E86A8C"/><path d="M16.5 31C22.2 27.5 25.5 18.5 23 9.2C21.3 3.5 15.6 4.2 14.2 10C12.8 15.8 14.2 24 16.5 31Z" fill="#A67BE0"/><path d="M16.5 31C20.5 26 21.2 17 17.5 8.5C15 3 9.5 4.8 9.2 11C8.8 17.5 12.2 25.5 16.5 31Z" fill="#F2BE8C"/></svg>',
  drinks: '<svg viewBox="0 0 36 36" width="24" height="24" fill="none"><path d="M16.5 31C23.5 29.5 29.5 21.5 28.5 11.5C27.8 5.5 22.2 4.5 19.2 9.5C16.5 14 15.8 22.5 16.5 31Z" fill="#6E4735"/><path d="M16.5 31C22.2 27.5 25.5 18.5 23 9.2C21.3 3.5 15.6 4.2 14.2 10C12.8 15.8 14.2 24 16.5 31Z" fill="#9A74C9"/><path d="M16.5 31C20.5 26 21.2 17 17.5 8.5C15 3 9.5 4.8 9.2 11C8.8 17.5 12.2 25.5 16.5 31Z" fill="#E3C39E"/></svg>'
};

const menuBurgerBtn = document.getElementById('menuBurgerBtn');
const navDropdown = document.getElementById('navDropdown');
let isMenuOpen = false;
let isSearchOpen = false;

function openNavMenu() {
  if (isMenuOpen) return;
  if (isSearchOpen) closeSearch();
  isMenuOpen = true;
  menuBurgerBtn.classList.add('is-open');
  navDropdown.classList.add('is-open');
  navDropdown.animate([
    { opacity: 0, transform: 'translateY(-14px) scale(0.96)' },
    { opacity: 1, transform: 'translateY(0px) scale(1)' }
  ], { duration: 400, easing: 'cubic-bezier(0.16, 1, 0.3, 1)', fill: 'forwards' });
}

function closeNavMenu() {
  if (!isMenuOpen) return;
  isMenuOpen = false;
  menuBurgerBtn.classList.remove('is-open');
  const anim = navDropdown.animate([
    { opacity: 1, transform: 'translateY(0px) scale(1)' },
    { opacity: 0, transform: 'translateY(-12px) scale(0.96)' }
  ], { duration: 220, easing: 'ease-in', fill: 'forwards' });
  anim.onfinish = () => {
    navDropdown.classList.remove('is-open');
    anim.cancel();
  };
}

menuBurgerBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  isMenuOpen ? closeNavMenu() : openNavMenu();
});
const searchPill = document.getElementById('searchPill');
const searchToggleBtn = document.getElementById('searchToggleBtn');
const searchInput = document.getElementById('searchInput');
const clearTextBtn = document.getElementById('clearTextBtn');
const searchDropdown = document.getElementById('searchDropdown');
const recentSection = document.getElementById('recentSection');
const recentChips = document.getElementById('recentChips');
const resultsSection = document.getElementById('resultsSection');
const searchResultsList = document.getElementById('searchResultsList');
const resultsLabel = document.getElementById('resultsLabel');

const STORAGE_KEY = 'lavanda_recent_searches';
const DEFAULT_RECENT = ['Шашлык', 'Лавандовый раф', 'Чизкейк', 'Баклажан'];

function getRecentSearches() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) && saved.length ? saved : DEFAULT_RECENT;
  } catch (err) {
    return DEFAULT_RECENT;
  }
}

function saveRecentSearch(query) {
  const clean = query.trim();
  if (clean.length < 2) return;
  let list = getRecentSearches().filter(item => item.toLowerCase() !== clean.toLowerCase());
  list.unshift(clean);
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(list.slice(0, 6))); } catch (err) {}
  renderRecentChips();
}

function renderRecentChips() {
  recentChips.innerHTML = getRecentSearches()
    .map(term => `<button type="button" class="search-chip" data-term="${term}">${term}</button>`)
    .join('');
}

function openSearch() {
  if (isSearchOpen) return;
  if (isMenuOpen) closeNavMenu();
  isSearchOpen = true;
  const fullWidth = searchPill.parentElement.offsetWidth;
  searchPill.classList.add('is-open');
  searchDropdown.classList.add('is-open');
  renderRecentChips();

  searchPill.animate([
    { width: '50px' },
    { width: `${fullWidth + 6}px`, offset: 0.78 },
    { width: `${fullWidth}px` }
  ], { duration: 620, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'forwards' });

  searchDropdown.animate([
    { opacity: 0, transform: 'translateY(-14px)' },
    { opacity: 1, transform: 'translateY(0px)' }
  ], { duration: 420, easing: 'cubic-bezier(0.16, 1, 0.3, 1)', fill: 'forwards' });

  searchInput.animate([
    { opacity: 0, transform: 'translateX(-8px)' },
    { opacity: 1, transform: 'translateX(0px)' }
  ], { duration: 300, delay: 140, easing: 'ease-out', fill: 'forwards' });

  setTimeout(() => searchInput.focus(), 180);
}

function closeSearch() {
  if (!isSearchOpen) return;
  isSearchOpen = false;
  searchInput.blur();
  const currentWidth = searchPill.offsetWidth;
  searchPill.classList.remove('is-open');

  searchInput.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 150, easing: 'ease-out', fill: 'forwards' });

  const dropAnim = searchDropdown.animate([
    { opacity: 1, transform: 'translateY(0px)' },
    { opacity: 0, transform: 'translateY(-12px)' }
  ], { duration: 220, easing: 'ease-in', fill: 'forwards' });

  const pillAnim = searchPill.animate([
    { width: `${currentWidth}px` },
    { width: '50px' }
  ], { duration: 340, easing: 'cubic-bezier(0.25, 0.8, 0.25, 1)', fill: 'forwards' });

  dropAnim.onfinish = () => { searchDropdown.classList.remove('is-open'); dropAnim.cancel(); };
  pillAnim.onfinish = () => { pillAnim.cancel(); };
}

searchPill.addEventListener('click', () => { if (!isSearchOpen) openSearch(); });
searchToggleBtn.addEventListener('click', (e) => { e.stopPropagation(); isSearchOpen ? closeSearch() : openSearch(); });

clearTextBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  searchInput.value = '';
  clearTextBtn.classList.remove('visible');
  handleSearchFilter('');
  searchInput.focus();
});

recentChips.addEventListener('click', (e) => {
  const chip = e.target.closest('.search-chip');
  if (!chip) return;
  searchInput.value = chip.dataset.term;
  clearTextBtn.classList.add('visible');
  handleSearchFilter(chip.dataset.term);
});

function handleSearchFilter(rawQuery) {
  const q = rawQuery.trim().toLowerCase();
  if (!q) {
    recentSection.style.display = 'block';
    resultsSection.style.display = 'none';
    return;
  }
  recentSection.style.display = 'none';
  resultsSection.style.display = 'block';

  const matches = MENU_ITEMS.filter(i =>
    i.title.toLowerCase().includes(q) ||
    i.desc.toLowerCase().includes(q) ||
    i.ingredients.toLowerCase().includes(q)
  );
  resultsLabel.textContent = matches.length ? `Найдено блюд: ${matches.length}` : 'Ничего не найдено';

  searchResultsList.innerHTML = matches.length
    ? matches.map(item => `
        <div class="search-result-card" data-dish-id="${item.id}">
          <div class="search-result-thumb">${CAT_MINI_SVG[item.cat]}</div>
          <div class="search-result-info">
            <div class="search-result-title">${item.title}</div>
            <div class="search-result-meta">${item.weight} • Состав</div>
          </div>
          <div class="search-result-price">${item.price} ₽</div>
        </div>
      `).join('')
    : `<div style="text-align:center;padding:12px;color:#7C6E91;font-size:13px;">По запросу «${rawQuery}» ничего не найдено</div>`;
}

searchInput.addEventListener('input', (e) => {
  clearTextBtn.classList.toggle('visible', e.target.value.length > 0);
  handleSearchFilter(e.target.value);
});

searchInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && searchInput.value.trim()) saveRecentSearch(searchInput.value);
  else if (e.key === 'Escape') { closeSearch(); closeNavMenu(); }
});

searchResultsList.addEventListener('click', (e) => {
  const card = e.target.closest('.search-result-card');
  if (!card) return;
  saveRecentSearch(searchInput.value);
  closeSearch();
  openDishModal(Number(card.dataset.dishId));
});

document.addEventListener('click', (e) => {
  if (isSearchOpen && !e.target.closest('.search-header')) closeSearch();
  if (isMenuOpen && !e.target.closest('.search-header')) closeNavMenu();
});
const scrollAreaEl = document.getElementById('scrollArea');

function updateScrollVisibility() {
  const isDesktopFrame = window.innerWidth >= 500;
  const containerRect = isDesktopFrame
    ? scrollAreaEl.getBoundingClientRect()
    : { top: 0, bottom: window.innerHeight, height: window.innerHeight };

  const topZone = 95;
  const bottomZone = 110;

  document.querySelectorAll('.reveal-item').forEach(el => {
    const rect = el.getBoundingClientRect();

    if (rect.bottom <= containerRect.top + 8 || rect.top >= containerRect.bottom - 8) {
      el.style.opacity = '0';
      el.style.transform = rect.bottom <= containerRect.top + 8
        ? 'translateY(-22px) scale(0.97)'
        : 'translateY(32px) scale(0.97)';
      return;
    }

    const distFromTop = rect.bottom - containerRect.top;
    const distFromBottom = containerRect.bottom - rect.top;
    const topRatio = Math.min(1, Math.max(0, distFromTop / topZone));
    const bottomRatio = Math.min(1, Math.max(0, distFromBottom / bottomZone));
    const ratio = Math.min(topRatio, bottomRatio);

    el.style.opacity = ratio.toFixed(2);

    if (topRatio < 1) {
      el.style.transform = `translateY(${(-20 * (1 - topRatio)).toFixed(1)}px) scale(${(0.97 + 0.03 * topRatio).toFixed(3)})`;
    } else if (bottomRatio < 1) {
      el.style.transform = `translateY(${(28 * (1 - bottomRatio)).toFixed(1)}px) scale(${(0.97 + 0.03 * bottomRatio).toFixed(3)})`;
    } else {
      el.style.transform = '';
    }
  });
}

function observeRevealElements() {
  requestAnimationFrame(updateScrollVisibility);
}

window.addEventListener('scroll', updateScrollVisibility, { passive: true });
if (scrollAreaEl) scrollAreaEl.addEventListener('scroll', updateScrollVisibility, { passive: true });
window.addEventListener('resize', updateScrollVisibility);

const menuGrid = document.getElementById('menuGrid');
const menuTabs = document.getElementById('menuTabs');
let activeCategory = 'all';
const cart = new Map();

function renderMenu(category = 'all') {
  activeCategory = category;
  document.querySelectorAll('.menu-tab').forEach(tab => tab.classList.toggle('active', tab.dataset.cat === category));
  const filtered = category === 'all' ? MENU_ITEMS : MENU_ITEMS.filter(item => item.cat === category);

  menuGrid.innerHTML = filtered.map(item => {
    const qty = cart.get(item.id) || 0;
    return `
      <article class="dish-card reveal-item">
        <div class="dish-photo" onclick="openDishModal(${item.id})">
          <span class="dish-weight-badge">${item.weight}</span>
        </div>
        <div class="dish-body">
          <h3 class="dish-title" onclick="openDishModal(${item.id})">${item.title}</h3>
          <p class="dish-desc">${item.desc}</p>
          <div class="dish-footer">
            <span class="dish-price">${item.price} ₽</span>
            <button type="button" class="add-btn ${qty > 0 ? 'added' : ''}" onclick="addToCart(${item.id})">
              ${qty > 0 ? `В корзине (${qty})` : '+ В заказ'}
            </button>
          </div>
        </div>
      </article>
    `;
  }).join('');

  observeRevealElements();
}

menuTabs.addEventListener('click', (e) => {
  const btn = e.target.closest('.menu-tab');
  if (btn) renderMenu(btn.dataset.cat);
});

document.querySelectorAll('.cat-card').forEach(card => {
  card.addEventListener('click', () => {
    renderMenu(card.dataset.target);
    document.getElementById('menuSection').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

const floatingCart = document.getElementById('floatingCart');
const cartCountText = document.getElementById('cartCountText');
const cartTotalText = document.getElementById('cartTotalText');
const navCartBadge = document.getElementById('navCartBadge');
const navCartBtn = document.getElementById('navCartBtn');
const modalBackdrop = document.getElementById('modalBackdrop');
const modalContent = document.getElementById('modalContent');
const toastEl = document.getElementById('toast');

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  clearTimeout(toastEl._timer);
  toastEl._timer = setTimeout(() => toastEl.classList.remove('show'), 2600);
}

function updateCartUI() {
  let count = 0;
  let total = 0;
  cart.forEach((qty, id) => {
    const d = MENU_ITEMS.find(x => x.id === id);
    if (d) { count += qty; total += d.price * qty; }
  });
  cartCountText.textContent = `${count} ${count === 1 ? 'позиция' : count < 5 ? 'позиции' : 'позиций'}`;
  cartTotalText.textContent = `${total} ₽ →`;
  navCartBadge.textContent = count;
  floatingCart.classList.toggle('visible', count > 0);
  renderMenu(activeCategory);
}

window.addToCart = function(id) {
  cart.set(id, (cart.get(id) || 0) + 1);
  updateCartUI();
  const d = MENU_ITEMS.find(x => x.id === id);
  if (d) showToast(`Добавлено: ${d.title}`);
};

window.changeQty = function(id, delta) {
  const next = (cart.get(id) || 0) + delta;
  next <= 0 ? cart.delete(id) : cart.set(id, next);
  updateCartUI();
  openCartModal();
};

window.openDishModal = function(id) {
  const d = MENU_ITEMS.find(x => x.id === id);
  if (!d) return;
  modalContent.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
      <span style="background:#EADCF8;color:#6E5299;font-weight:800;font-size:12px;padding:4px 12px;border-radius:999px;">Вес: ${d.weight}</span>
      <button type="button" onclick="closeModal()" style="border:none;background:#EADCF8;color:#4E396E;width:32px;height:32px;border-radius:50%;font-weight:800;cursor:pointer;">✕</button>
    </div>
    <div style="height:120px;border-radius:22px;background:linear-gradient(135deg,#EFE3FC,#FBF0DF);border:2px solid #E3D0F7;margin-bottom:14px;"></div>
    <h3 style="font-family:var(--font-display);font-size:19px;color:#4E396E;margin-bottom:6px;">${d.title}</h3>
    <p style="font-size:14px;line-height:1.45;margin-bottom:10px;">${d.desc}</p>
    <div style="background:#FFF;border:1.5px solid #EADCF8;border-radius:16px;padding:10px;font-size:12.5px;color:#7C6E91;margin-bottom:16px;"><strong>Состав:</strong> ${d.ingredients}</div>
    <button type="button" class="jelly-submit-btn" onclick="addToCart(${d.id});closeModal();">Добавить в заказ • ${d.price} ₽</button>
  `;
  modalBackdrop.classList.add('open');
};

function openCartModal() {
  if (cart.size === 0) {
    closeModal();
    showToast('Корзина пока пуста — выберите блюда ниже');
    return;
  }
  let rows = '';
  let total = 0;
  cart.forEach((qty, id) => {
    const d = MENU_ITEMS.find(x => x.id === id);
    if (!d) return;
    total += d.price * qty;
    rows += `
      <div style="display:flex;align-items:center;justify-content:space-between;background:#FFF;border:1.5px solid #EADCF8;border-radius:16px;padding:10px 12px;margin-bottom:8px;">
        <div><div style="font-weight:600;font-size:13.5px;color:#4E396E;">${d.title}</div><div style="font-size:12px;color:#7C6E91;">${d.price * qty} ₽</div></div>
        <div style="display:flex;align-items:center;gap:8px;">
          <button type="button" onclick="changeQty(${d.id},-1)" style="width:28px;height:28px;border-radius:50%;border:none;background:#EADCF8;font-weight:700;cursor:pointer;">−</button>
          <span style="font-weight:700;">${qty}</span>
          <button type="button" onclick="changeQty(${d.id},1)" style="width:28px;height:28px;border-radius:50%;border:none;background:#EADCF8;font-weight:700;cursor:pointer;">+</button>
        </div>
      </div>`;
  });
  modalContent.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
      <h3 style="font-family:var(--font-display);font-size:19px;color:#4E396E;">Ваш предзаказ</h3>
      <button type="button" onclick="closeModal()" style="border:none;background:#EADCF8;color:#4E396E;width:32px;height:32px;border-radius:50%;font-weight:800;cursor:pointer;">✕</button>
    </div>
    <div style="max-height:42dvh;overflow-y:auto;margin-bottom:14px;">${rows}</div>
    <button type="button" class="jelly-submit-btn" onclick="submitPreorder()">Оформить предзаказ • ${total} ₽</button>
  `;
  modalBackdrop.classList.add('open');
}

navCartBtn.addEventListener('click', () => { closeNavMenu(); openCartModal(); });
window.submitPreorder = function() { cart.clear(); updateCartUI(); closeModal(); showToast('Предзаказ оформлен! Ждём вас в «Лаванде»'); };
window.closeModal = function() { modalBackdrop.classList.remove('open'); };
floatingCart.addEventListener('click', openCartModal);
modalBackdrop.addEventListener('click', (e) => { if (e.target === modalBackdrop) closeModal(); });

renderMenu('all');
observeRevealElements();
