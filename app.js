/* Mama Noura KSA — V3 Cinema Motion-Graphics Director, Activated Loyalty & Zero-Bug Storefront */
function safeRead(k, fb) { try { const r = localStorage.getItem(k); return r ? JSON.parse(r) : fb; } catch (e) { return fb; } }
function safeWrite(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }

const THEME_KEY = 'mn_ksa_theme_v1';
const savedRegion = safeRead(MN_STORAGE_KEYS.region, null);
const initialRegionId = savedRegion || 'riyadh';
const initialBranch = MN_BRANCHES.find((b) => b.regionId === initialRegionId) || MN_BRANCHES[0];

const state = {
  theme: document.documentElement.classList.contains('dark') ? 'dark' : 'light',
  regionChosen: Boolean(savedRegion),
  activeRegionId: initialRegionId,
  activeBranchId: initialBranch.id,
  activeCategory: 'all',
  quickMenuCategory: 'all',
  quickMenuQuery: '',
  searchQuery: '',
  fulfillment: 'pickup',
  paymentMethod: 'mada',
  deliveryCoords: null,
  cartTab: 'current',
  cart: [],
  user: safeRead(MN_STORAGE_KEYS.user, null),
  pendingAuth: null,
  orders: safeRead(MN_STORAGE_KEYS.orders, []),
  activeOrderId: null,
  customizer: null,
  pendingCheckoutAfterAuth: false,
  redeemPoints: 0,
  appliedOfferId: null,
};

let syncChannel = null;
try {
  syncChannel = new BroadcastChannel('mama_noura_ksa_orders');
  syncChannel.onmessage = (ev) => {
    if (ev.data && (ev.data.type === 'ORDERS_UPDATED' || ev.data.type === 'OFFERS_UPDATED')) {
      state.orders = safeRead(MN_STORAGE_KEYS.orders, state.orders);
      renderAll();
    }
  };
} catch (e) {}

window.addEventListener('storage', (ev) => {
  if (ev.key === MN_STORAGE_KEYS.orders || (window.MamaLoyalty && ev.key === MamaLoyalty.LOYALTY_KEY) || (window.MamaOffers && Object.values(MamaOffers.KEYS).includes(ev.key))) {
    state.orders = safeRead(MN_STORAGE_KEYS.orders, []);
    renderAll();
  }
});

function persistOrders() {
  safeWrite(MN_STORAGE_KEYS.orders, state.orders);
  if (syncChannel) { try { syncChannel.postMessage({ type: 'ORDERS_UPDATED' }); } catch (e) {} }
}

// ENSURE WELCOME BONUS (100 PTS) ON FIRST ACTIVATION
function ensureWelcomePoints(user) {
  if (!user || !window.MamaLoyalty) return;
  const sum = MamaLoyalty.getCustomerSummary(user.phone);
  const hasWelcome = sum.history.some((tx) => tx.type === 'welcome_bonus');
  if (!hasWelcome) {
    MamaLoyalty.recordTransaction({
      phone: user.phone,
      customerName: user.name,
      delta: 100,
      type: 'welcome_bonus',
      orderId: `WLC-${user.phone.slice(-4)}`,
      reason: 'هدية تفعيل حساب نقاط ماما نورة (+100 نقطة)',
    });
  }
}
if (state.user) ensureWelcomePoints(state.user);

// THEME TOGGLE (LIGHT / DARK)
function toggleTheme() {
  state.theme = state.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.classList.toggle('dark', state.theme === 'dark');
  safeWrite(THEME_KEY, state.theme);
  showToast(state.theme === 'dark' ? 'تم تفعيل الوضع الداكن' : 'تم تفعيل الوضع الفاتح');
}

// SCROLL-SCRUBBED CINEMA MOTION-GRAPHICS FILM DIRECTOR (60FPS RAF)
function initMotionFilmDirector() {
  const sec = document.getElementById('motionFilmSection');
  if (!sec) return;
  const scenes = [
    document.getElementById('filmScene0'),
    document.getElementById('filmScene1'),
    document.getElementById('filmScene2'),
  ];
  const badge = document.getElementById('filmChapterBadge');
  const label = document.getElementById('filmChapterLabel');
  const fill = document.getElementById('filmProgressFill');
  const s1L = document.getElementById('filmS1Left');
  const s1R = document.getElementById('filmS1Right');
  const s1B = document.getElementById('filmS1Badge');
  const s2M = document.getElementById('filmS2Main');
  const s2S = document.getElementById('filmS2Sub');
  const j1 = document.getElementById('filmJ1');
  const j2 = document.getElementById('filmJ2');
  const j3 = document.getElementById('filmJ3');
  const j4 = document.getElementById('filmJ4');
  const names = ['مشهد الشاورما', 'مشهد المشاوي على الفحم', 'مشهد العصائر الطازجة'];

  let ticking = false;
  function updateFilm() {
    ticking = false;
    const rect = sec.getBoundingClientRect();
    const maxScroll = Math.max(1, sec.offsetHeight - window.innerHeight);
    const p = Math.min(1, Math.max(0, -rect.top / maxScroll));

    if (fill) fill.style.width = `${Math.max(8, Math.round(p * 100))}%`;
    const activeIdx = p < 0.34 ? 0 : p < 0.68 ? 1 : 2;
    if (badge) badge.textContent = `0${activeIdx + 1} / 03`;
    if (label) label.textContent = names[activeIdx];
    scenes.forEach((el, i) => { if (el) el.classList.toggle('is-active', i === activeIdx); });

    // Local 0..1 progress per scene for silky choreographed motion
    const p0 = Math.min(1, Math.max(0, p / 0.34));
    if (s1L) s1L.style.transform = `translate3d(${(1 - p0) * -42}px, ${(1 - p0) * 18}px, 0) rotate(${-6 + p0 * 8}deg) scale(${0.92 + p0 * 0.1})`;
    if (s1R) s1R.style.transform = `translate3d(${(1 - p0) * 42}px, ${(1 - p0) * -18}px, 0) rotate(${6 - p0 * 8}deg) scale(${0.92 + p0 * 0.1})`;
    if (s1B) s1B.style.transform = `translate3d(0, ${(0.5 - p0) * 28}px, 0) scale(${0.94 + Math.sin(p0 * Math.PI) * 0.1})`;

    const p1 = Math.min(1, Math.max(0, (p - 0.34) / 0.34));
    if (s2M) s2M.style.transform = `scale(${0.86 + p1 * 0.2}) rotate(${(p1 - 0.5) * 6}deg)`;
    if (s2S) s2S.style.transform = `translate3d(${(1 - p1) * 34}px, ${(1 - p1) * 26}px, 0) rotate(${-8 + p1 * 12}deg)`;

    const p2 = Math.min(1, Math.max(0, (p - 0.68) / 0.32));
    const spread = 56 + p2 * 64;
    if (j1) j1.style.transform = `translate3d(${-spread}px, ${14 - p2 * 24}px, 0) rotate(${-14 - p2 * 6}deg) scale(0.92)`;
    if (j2) j2.style.transform = `translate3d(${spread}px, ${14 - p2 * 24}px, 0) rotate(${14 + p2 * 6}deg) scale(0.92)`;
    if (j3) j3.style.transform = `translate3d(${-spread * 0.52}px, ${-28 - p2 * 18}px, 0) rotate(${-7}deg) scale(0.95)`;
    if (j4) j4.style.transform = `translate3d(0, ${(1 - p2) * 16}px, 0) scale(${0.95 + p2 * 0.1})`;
  }

  window.addEventListener('scroll', () => {
    if (!ticking) { ticking = true; requestAnimationFrame(updateFilm); }
  }, { passive: true });
  updateFilm();
}

function jumpToFilmScene(idx) {
  const sec = document.getElementById('motionFilmSection');
  if (!sec) return;
  const maxScroll = Math.max(1, sec.offsetHeight - window.innerHeight);
  const targets = [0.06, 0.48, 0.86];
  const topY = sec.getBoundingClientRect().top + window.scrollY + maxScroll * (targets[idx] || 0);
  window.scrollTo({ top: topY, behavior: 'smooth' });
}

// FLYING DISH-TO-CART PARTICLE ANIMATION
function flyDishToCart(imgUrl, sourceEl) {
  if (!imgUrl || !sourceEl || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const target = (window.innerWidth >= 1024 ? document.getElementById('openCartBtn') : document.getElementById('mobileCartBtn'));
  if (!target) return;
  const sr = sourceEl.getBoundingClientRect();
  const tr = target.getBoundingClientRect();
  const p = document.createElement('img');
  p.src = imgUrl;
  p.className = 'mn-fly-particle';
  p.style.left = `${sr.left + sr.width / 2 - 27}px`;
  p.style.top = `${sr.top + sr.height / 2 - 27}px`;
  document.body.appendChild(p);
  requestAnimationFrame(() => {
    const dx = (tr.left + tr.width / 2) - (sr.left + sr.width / 2);
    const dy = (tr.top + tr.height / 2) - (sr.top + sr.height / 2);
    p.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(0.28) rotate(22deg)`;
    p.style.opacity = '0.2';
  });
  setTimeout(() => p.remove(), 650);
}

// SCROLL-DRIVEN STAGGERED REVEAL OBSERVER
let revealObs = null;
function initRevealObserver() {
  if (!('IntersectionObserver' in window)) {
    document.querySelectorAll('.reveal-item').forEach((el) => el.classList.add('is-visible'));
    return;
  }
  if (!revealObs) {
    revealObs = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add('is-visible');
          revealObs.unobserve(en.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });
  }
  document.querySelectorAll('.reveal-item:not(.is-visible)').forEach((el, idx) => {
    el.style.transitionDelay = `${Math.min(idx % 6, 5) * 55}ms`;
    revealObs.observe(el);
  });
}

function initHeroParallax() {
  const stage = document.getElementById('heroMotionStage');
  if (!stage || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  stage.addEventListener('mousemove', (e) => {
    const rect = stage.getBoundingClientRect();
    const dx = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
    const dy = ((e.clientY - rect.top) / rect.height - 0.5) * 10;
    stage.style.transform = `perspective(1100px) rotateY(${dx * 0.45}deg) rotateX(${-dy * 0.45}deg)`;
    stage.style.transition = 'transform 0.18s ease-out';
  });
  stage.addEventListener('mouseleave', () => {
    stage.style.transform = 'perspective(1100px) rotateY(0deg) rotateX(0deg)';
    stage.style.transition = 'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)';
  });
}

function triggerCartPop() {
  ['openCartBtn', 'mobileCartBtn'].forEach((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.remove('mn-cart-pop');
    void el.offsetWidth;
    el.classList.add('mn-cart-pop');
  });
}

function startAdaptiveSplash() {
  const splash = document.getElementById('splashScreen');
  const mask = document.getElementById('splashLiquidMask');
  const wave = document.getElementById('splashWaveSvg');
  const bar = document.getElementById('splashProgressBar');
  const pctEl = document.getElementById('splashPercent');
  const statusEl = document.getElementById('splashStatusText');
  const speedEl = document.getElementById('splashSpeedBadge');
  if (!splash) return;

  const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  const eff = conn && conn.effectiveType ? conn.effectiveType : '4g';
  const dl = conn && typeof conn.downlink === 'number' ? conn.downlink : 10;
  let speedFactor = 1.0, speedLabel = 'اتصال سريع';
  if (eff === '2g' || eff === 'slow-2g' || dl < 1.5) { speedFactor = 0.55; speedLabel = 'اتصال بطيء'; }
  else if (eff === '3g' || dl < 4) { speedFactor = 0.8; speedLabel = 'اتصال متوسط'; }
  if (speedEl) speedEl.textContent = speedLabel;

  let progress = 0, finished = false;
  let pageLoaded = document.readyState === 'complete' || document.readyState === 'interactive';
  window.addEventListener('load', () => { pageLoaded = true; });
  setTimeout(() => { pageLoaded = true; }, 700);

  function finishSplash() {
    if (finished) return;
    finished = true;
    clearInterval(timer);
    if (mask) mask.style.clipPath = 'inset(0% 0 0 0)';
    if (bar) bar.style.width = '100%';
    if (pctEl) pctEl.textContent = '100%';
    splash.classList.add('splash-done');
    setTimeout(() => {
      splash.classList.add('hidden');
      if (!state.regionChosen) openRegionGate();
    }, 360);
  }

  const timer = setInterval(() => {
    const cap = pageLoaded ? 100 : 90;
    progress = Math.min(cap, progress + (pageLoaded ? 11 : 5) * speedFactor + Math.random() * 2.5);
    const r = Math.round(progress);
    if (mask) mask.style.clipPath = `inset(${100 - r}% 0 0 0)`;
    if (wave) wave.style.top = `${Math.max(0, 100 - r - 6)}%`;
    if (bar) bar.style.width = `${r}%`;
    if (pctEl) pctEl.textContent = `${r}%`;
    if (statusEl) {
      if (r < 40) statusEl.textContent = 'جاري تجهيز المنيو الطازج...';
      else if (r < 80) statusEl.textContent = 'جاري تحميل الفروع والعصائر...';
      else statusEl.textContent = 'أهلاً بك في ماما نورة';
    }
    if (r >= 100) setTimeout(finishSplash, 100);
  }, 34);

  setTimeout(finishSplash, 2100);
}

let toastTimer = null;
function showToast(msg) {
  const b = document.getElementById('toastBanner');
  document.getElementById('toastMessage').textContent = msg;
  b.classList.remove('hidden'); b.classList.add('inline-flex');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { b.classList.add('hidden'); b.classList.remove('inline-flex'); }, 2500);
}

function openRegionGate() {
  document.getElementById('regionGateGrid').innerHTML = MN_REGIONS.map((reg) => {
    const active = reg.id === state.activeRegionId;
    return `<button type="button" data-select-region="${reg.id}" class="p-4 rounded-2xl border text-start cursor-pointer transition-all flex items-center justify-between gap-3 ${active ? 'bg-mnBlue text-white border-mnBlue shadow-md' : 'mn-surface-2 hover:border-mnBlue'}">
      <div><p class="text-sm sm:text-base font-black">${reg.name}</p><p class="text-xs mt-0.5 ${active ? 'text-sky-100' : 'mn-muted'}">${reg.subtitle}</p></div>
      <i data-lucide="chevron-left" class="w-5 h-5 shrink-0"></i>
    </button>`;
  }).join('');
  document.getElementById('regionGateModal').classList.remove('hidden');
  if (window.lucide) window.lucide.createIcons();
}

function selectRegion(regionId) {
  state.activeRegionId = regionId;
  state.regionChosen = true;
  safeWrite(MN_STORAGE_KEYS.region, regionId);
  const firstBranch = MN_BRANCHES.find((b) => b.regionId === regionId) || MN_BRANCHES[0];
  state.activeBranchId = firstBranch.id;
  document.getElementById('regionGateModal').classList.add('hidden');
  const reg = MN_REGIONS.find((r) => r.id === regionId);
  if (reg) showToast(`تم تحديد ${reg.name}`);
  renderAll();
}

// FAST QUICK-MENU OVERLAY
function openQuickMenu() {
  renderQuickMenu();
  document.getElementById('quickMenuModal').classList.remove('hidden');
  if (window.lucide) window.lucide.createIcons();
}
function renderQuickMenu() {
  const catsEl = document.getElementById('quickMenuCats');
  const listEl = document.getElementById('quickMenuList');
  if (!catsEl || !listEl) return;
  catsEl.innerHTML = MN_CATEGORIES.map((c) => `
    <button type="button" data-qm-cat="${c.id}" class="px-3.5 py-2 rounded-xl text-xs font-extrabold whitespace-nowrap shrink-0 cursor-pointer transition-all ${state.quickMenuCategory === c.id ? 'bg-mnBlue text-white shadow-sm' : 'mn-surface border mn-muted'}">${c.label}</button>`).join('');
  const q = state.quickMenuQuery.trim().toLowerCase();
  const items = MN_MENU_ITEMS.filter((it) => (state.quickMenuCategory === 'all' || it.category === state.quickMenuCategory) && (!q || `${it.name} ${it.en} ${it.desc}`.toLowerCase().includes(q)));
  if (!items.length) {
    listEl.innerHTML = `<div class="sm:col-span-2 py-10 text-center text-xs mn-muted font-bold">لا توجد أصناف مطابقة</div>`;
    return;
  }
  listEl.innerHTML = items.map((item) => {
    const inCart = getItemCountInCart(item.id);
    return `<div class="mn-surface rounded-2xl border p-3 flex items-center gap-3 hover:border-mnBlue transition-all">
      <img src="${item.img}" alt="${item.name}" loading="lazy" class="w-[76px] h-[60px] rounded-xl object-cover shrink-0 border border-slate-200 dark:border-slate-700" />
      <div class="flex-1 min-w-0">
        <h4 class="text-xs sm:text-sm font-black truncate">${item.name}</h4>
        <div class="flex items-center gap-2 mt-0.5">
          <span class="text-sm font-black text-mnBlue dark:text-mnSky">${item.price} ر.س</span>
          <span class="text-[10px] font-bold text-mnAmber">${item.cal} سعرة</span>
        </div>
      </div>
      <div class="flex items-center gap-1.5 shrink-0">
        <button type="button" data-customize="${item.id}" class="px-2.5 py-2 rounded-xl mn-surface-2 border text-[11px] font-extrabold cursor-pointer whitespace-nowrap">تخصيص</button>
        <button type="button" data-quick-add="${item.id}" aria-label="إضافة سريعة" class="w-9 h-9 rounded-xl bg-mnBlue hover:bg-mnDark text-white font-black text-sm flex items-center justify-center cursor-pointer shadow-sm">${inCart ? inCart : '+'}</button>
      </div>
    </div>`;
  }).join('');
}

function quickAddItem(itemId, triggerEl) {
  const item = MN_MENU_ITEMS.find((m) => m.id === itemId);
  if (!item) return;
  const prof = MN_CUSTOM_PROFILES[item.profile] || MN_CUSTOM_PROFILES.dish;
  const g1 = prof.group1[0];
  const key = `${item.id}|${g1.id}||`;
  const ex = state.cart.find((l) => l.key === key);
  if (ex) ex.qty += 1;
  else state.cart.push({ key, itemId: item.id, name: item.name, img: item.img, unitPrice: item.price + (g1.extra || 0), qty: 1, optionLabel: g1.label, extraLabels: [], note: '' });
  if (triggerEl) flyDishToCart(item.img, triggerEl);
  triggerCartPop();
  showToast(`تمت إضافة "${item.name}" للسلة`);
  renderAll();
  if (!document.getElementById('quickMenuModal').classList.contains('hidden')) renderQuickMenu();
}

// GOOGLE MAPS STREET / SATELLITE MINI-MAP
let deliveryMap = null, deliveryMarker = null, googleStreetLayer = null, googleHybridLayer = null;
function switchMapLayer(mode) {
  if (!deliveryMap || !googleStreetLayer || !googleHybridLayer) return;
  const sBtn = document.getElementById('mapLayerStreetBtn'), satBtn = document.getElementById('mapLayerSatBtn');
  if (mode === 'sat') {
    if (deliveryMap.hasLayer(googleStreetLayer)) deliveryMap.removeLayer(googleStreetLayer);
    if (!deliveryMap.hasLayer(googleHybridLayer)) googleHybridLayer.addTo(deliveryMap);
    if (satBtn && sBtn) { satBtn.className = 'px-2 py-1 rounded-md bg-mnBlue text-white cursor-pointer'; sBtn.className = 'px-2 py-1 rounded-md mn-muted cursor-pointer'; }
  } else {
    if (deliveryMap.hasLayer(googleHybridLayer)) deliveryMap.removeLayer(googleHybridLayer);
    if (!deliveryMap.hasLayer(googleStreetLayer)) googleStreetLayer.addTo(deliveryMap);
    if (satBtn && sBtn) { sBtn.className = 'px-2 py-1 rounded-md bg-mnBlue text-white cursor-pointer'; satBtn.className = 'px-2 py-1 rounded-md mn-muted cursor-pointer'; }
  }
}
function setDeliveryCoords(lat, lng) {
  state.deliveryCoords = { lat: Number(lat.toFixed(5)), lng: Number(lng.toFixed(5)) };
  document.getElementById('mapCoordsReadout').textContent = `الموقع المحدد: ${state.deliveryCoords.lat}, ${state.deliveryCoords.lng}`;
}
function initOrMoveMiniMap(lat, lng) {
  document.getElementById('deliveryMiniMapWrap').classList.remove('hidden');
  if (!deliveryMap && window.L) {
    deliveryMap = L.map('deliveryMiniMap', { zoomControl: true }).setView([lat, lng], 15);
    googleStreetLayer = L.tileLayer('https://mt{s}.google.com/vt/lyrs=m&x={x}&y={y}&z={z}&hl=ar', { subdomains: ['0', '1', '2', '3'], attribution: 'Google Maps', maxZoom: 20 });
    googleHybridLayer = L.tileLayer('https://mt{s}.google.com/vt/lyrs=y&x={x}&y={y}&z={z}&hl=ar', { subdomains: ['0', '1', '2', '3'], attribution: 'Google Maps', maxZoom: 20 });
    googleStreetLayer.addTo(deliveryMap);
    deliveryMarker = L.marker([lat, lng], { draggable: true }).addTo(deliveryMap);
    deliveryMarker.on('dragend', () => { const p = deliveryMarker.getLatLng(); setDeliveryCoords(p.lat, p.lng); });
    deliveryMap.on('click', (e) => { deliveryMarker.setLatLng(e.latlng); setDeliveryCoords(e.latlng.lat, e.latlng.lng); });
  } else if (deliveryMap && deliveryMarker) {
    deliveryMap.setView([lat, lng], 16); deliveryMarker.setLatLng([lat, lng]);
  }
  setDeliveryCoords(lat, lng);
  setTimeout(() => { if (deliveryMap) deliveryMap.invalidateSize(); }, 180);
}
function handleAutoLocate() {
  const reg = MN_REGIONS.find((r) => r.id === state.activeRegionId) || MN_REGIONS[0];
  if (navigator.geolocation) {
    showToast('جاري تحديد موقعك...');
    navigator.geolocation.getCurrentPosition(
      (pos) => { initOrMoveMiniMap(pos.coords.latitude, pos.coords.longitude); showToast('تم تحديد موقعك على الخريطة'); },
      () => { initOrMoveMiniMap(reg.center[0], reg.center[1]); showToast('اختر موقعك بالضغط على الخريطة'); },
      { timeout: 6000 }
    );
  } else initOrMoveMiniMap(reg.center[0], reg.center[1]);
}

// SMART CATEGORY-AWARE CUSTOMIZER
function openCustomizer(itemId) {
  const item = MN_MENU_ITEMS.find((m) => m.id === itemId);
  if (!item) return;
  const prof = MN_CUSTOM_PROFILES[item.profile] || MN_CUSTOM_PROFILES.dish;
  state.customizer = { item, prof, g1: prof.group1[0].id, extras: [], qty: 1 };
  document.getElementById('custThumb').src = item.img;
  document.getElementById('custThumb').alt = item.name;
  document.getElementById('custTitle').textContent = item.name;
  document.getElementById('custDesc').textContent = `${item.desc} (${item.cal} سعرة)`;
  document.getElementById('custNoteInput').value = '';
  renderCustomizerOptions();
  document.getElementById('customizerModal').classList.remove('hidden');
  if (window.lucide) window.lucide.createIcons();
}
function computeCustUnitPrice() {
  const c = state.customizer; if (!c) return 0;
  const g1Extra = c.prof.group1.find((x) => x.id === c.g1)?.extra || 0;
  const exExtra = c.extras.reduce((s, id) => s + (c.prof.extras.find((e) => e.id === id)?.extra || 0), 0);
  return c.item.price + g1Extra + exExtra;
}
function renderCustomizerOptions() {
  const c = state.customizer; if (!c) return;
  document.getElementById('custGroup1Title').textContent = c.prof.group1Title;
  document.getElementById('custGroup1Options').innerHTML = c.prof.group1.map((opt) => `
    <button type="button" data-cust-g1="${opt.id}" class="p-3 rounded-xl border text-start cursor-pointer transition-all ${c.g1 === opt.id ? 'bg-mnBlue text-white border-mnBlue font-black' : 'mn-surface-2 font-bold'}">
      <span class="block text-xs">${opt.label}</span>
      <span class="block text-[11px] mt-0.5 ${c.g1 === opt.id ? 'text-sky-100' : 'text-mnBlue dark:text-mnSky'}">${opt.extra > 0 ? `+${opt.extra} ر.س` : 'مشمول'}</span>
    </button>`).join('');
  document.getElementById('custExtrasTitle').textContent = c.prof.extrasTitle;
  document.getElementById('custExtraOptions').innerHTML = c.prof.extras.map((opt) => {
    const active = c.extras.includes(opt.id);
    return `<button type="button" data-cust-extra="${opt.id}" class="p-2.5 rounded-xl border text-start cursor-pointer flex items-center justify-between gap-2 ${active ? 'bg-mnBlue/15 border-mnBlue text-mnBlue dark:text-mnSky font-black' : 'mn-surface-2 mn-muted font-semibold'}">
      <span class="text-xs">${opt.label}</span>
      <span class="text-[11px] shrink-0">${opt.extra > 0 ? `+${opt.extra}` : 'مجاناً'}</span>
    </button>`;
  }).join('');
  document.getElementById('custQtyVal').textContent = c.qty;
  document.getElementById('custFinalPrice').textContent = `${computeCustUnitPrice() * c.qty} ر.س`;
}
function commitCustomItemToCart() {
  const c = state.customizer; if (!c) return;
  const unitPrice = computeCustUnitPrice();
  const g1Label = c.prof.group1.find((x) => x.id === c.g1)?.label || '';
  const extraLabels = c.extras.map((id) => c.prof.extras.find((e) => e.id === id)?.label).filter(Boolean);
  const note = document.getElementById('custNoteInput').value.trim();
  const key = `${c.item.id}|${c.g1}|${c.extras.slice().sort().join(',')}|${note}`;
  const existing = state.cart.find((l) => l.key === key);
  if (existing) existing.qty += c.qty;
  else state.cart.push({ key, itemId: c.item.id, name: c.item.name, img: c.item.img, unitPrice, qty: c.qty, optionLabel: g1Label, extraLabels, note });
  document.getElementById('customizerModal').classList.add('hidden');
  state.customizer = null;
  triggerCartPop();
  showToast(`تمت إضافة "${c.item.name}" للسلة`);
  renderAll();
  if (!document.getElementById('quickMenuModal').classList.contains('hidden')) renderQuickMenu();
}

function getCartStats() {
  let count = 0, total = 0;
  state.cart.forEach((l) => { count += l.qty; total += l.unitPrice * l.qty; });
  return { count, total };
}
function getItemCountInCart(itemId) { return state.cart.filter((l) => l.itemId === itemId).reduce((s, l) => s + l.qty, 0); }
function updateCartLineQty(key, delta) {
  const idx = state.cart.findIndex((l) => l.key === key); if (idx === -1) return;
  state.cart[idx].qty += delta;
  if (state.cart[idx].qty <= 0) state.cart.splice(idx, 1);
  renderAll();
}

function openCart() { document.getElementById('cartOverlay').classList.remove('hidden'); }
function closeCart() { document.getElementById('cartOverlay').classList.add('hidden'); }

function placeDirectOrder() {
  if (state.cart.length === 0) { showToast('أضف صنفاً واحداً على الأقل أولاً'); return; }
  if (!state.user) { state.pendingCheckoutAfterAuth = true; closeCart(); openAuthModal(); showToast('سجّل دخولك أولاً لإتمام الطلب واستلام النقاط'); return; }
  const branch = MN_BRANCHES.find((b) => b.id === state.activeBranchId) || MN_BRANCHES[0];
  const reg = MN_REGIONS.find((r) => r.id === branch.regionId) || MN_REGIONS[0];
  const addressText = document.getElementById('deliveryAddressInput').value.trim();
  if (state.fulfillment === 'delivery' && !addressText && !state.deliveryCoords) { showToast('حدّد موقعك على الخريطة أو اكتب العنوان'); return; }

  const { total: subtotal } = getCartStats();
  const isPickupCod = state.fulfillment === 'pickup' && state.paymentMethod === 'cod';
  let redeemPts = 0, pointsDiscountSar = 0;
  if (!isPickupCod && window.MamaLoyalty && state.redeemPoints >= 100) {
    const sum = MamaLoyalty.getCustomerSummary(state.user.phone);
    const maxAllowed = Math.floor(Math.min(sum.balance, Math.floor(subtotal) * 100) / 100) * 100;
    redeemPts = Math.min(state.redeemPoints, maxAllowed);
    pointsDiscountSar = Math.floor(redeemPts / 100);
  }
  let offerDiscountSar = 0;
  if (window.MamaOffers && state.appliedOfferId) {
    const ao = MamaOffers.getActiveOffers().find((o) => o.id === state.appliedOfferId);
    if (ao) offerDiscountSar = MamaOffers.calcOfferDiscount(ao, subtotal);
  }
  const total = Math.max(0, subtotal - offerDiscountSar - pointsDiscountSar);
  const expectedPoints = window.MamaLoyalty ? MamaLoyalty.calculateOrderPoints(total).total : 0;
  const payLabel = MN_PAYMENT_METHODS.find((p) => p.id === state.paymentMethod)?.label || 'مدى';
  const notes = document.getElementById('cartNotesInput').value.trim();
  const now = new Date(), isoDate = now.toISOString().slice(0, 10);
  const orderNum = `MN-${Math.floor(1000 + Math.random() * 9000)}`;

  if (redeemPts > 0 && window.MamaLoyalty) {
    const rtx = MamaLoyalty.recordTransaction({
      phone: state.user.phone, customerName: state.user.name, delta: -redeemPts, type: 'redeem',
      orderId: orderNum, reason: `استبدال نقاط في طلب #${orderNum} (-${pointsDiscountSar} ر.س)`,
    });
    if (!rtx.ok) { showToast(rtx.error || 'تعذر استبدال النقاط'); return; }
  }
  state.redeemPoints = 0;

  // INSTANTLY AWARD POINTS FOR ONLINE-PAID ORDERS (Activated Loyalty!)
  let pointsAwarded = false, pointsAwardedAmount = 0;
  if (!isPickupCod && expectedPoints > 0 && window.MamaLoyalty) {
    const etx = MamaLoyalty.recordTransaction({
      phone: state.user.phone, customerName: state.user.name, delta: expectedPoints,
      type: state.fulfillment === 'delivery' ? 'earn_delivery' : 'earn_pickup',
      orderId: orderNum, reason: `نقاط طلب #${orderNum} (${total} ر.س)`,
    });
    if (etx.ok) { pointsAwarded = true; pointsAwardedAmount = expectedPoints; }
  }

  const newOrder = {
    id: orderNum, isoDate, year: now.getFullYear(), month: now.getMonth() + 1,
    createdAt: now.toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' }),
    regionId: reg.id, regionName: reg.name, branchId: branch.id, branchName: branch.name,
    customerName: state.user.name, customerPhone: state.user.phone, customerEmail: state.user.email || '',
    memberCode: window.MamaLoyalty ? MamaLoyalty.makeMemberCode(state.user.phone) : '',
    fulfillment: state.fulfillment,
    address: state.fulfillment === 'delivery' ? (addressText || 'موقع محدد على الخريطة') : 'استلام من الفرع',
    coords: state.fulfillment === 'delivery' ? state.deliveryCoords : null,
    payment: payLabel, notes, items: state.cart.map((l) => ({ ...l })),
    subtotal, pointsRedeemed: redeemPts, pointsDiscountSar, expectedPoints,
    pointsAwarded, pointsAwardedAmount, total, status: 'new',
  };
  state.orders.unshift(newOrder);
  state.activeOrderId = newOrder.id;
  state.cart = [];
  state.appliedOfferId = null;
  persistOrders();
  closeCart();
  renderAll();
  openTrackerModal(newOrder.id);
  showToast(pointsAwarded ? `تم الطلب #${newOrder.id} وأُضيفت +${pointsAwardedAmount} نقطة لرصيدك!` : `تم إرسال الطلب #${newOrder.id} بنجاح`);
}

function openAuthModal() {
  const modal = document.getElementById('authModal');
  const prof = document.getElementById('authProfileState'), s1 = document.getElementById('authStep1Form'), s2 = document.getElementById('authStep2Form');
  if (state.user) {
    document.getElementById('authModalTitle').textContent = 'حسابك في ماما نورة';
    document.getElementById('authModalSub').textContent = 'بياناتك محفوظة للطلب السريع ونقاطك.';
    document.getElementById('profileAvatarInitial').textContent = state.user.name.charAt(0);
    document.getElementById('profileNameText').textContent = state.user.name;
    document.getElementById('profilePhoneText').textContent = state.user.phone;
    document.getElementById('profileEmailText').textContent = state.user.email || '';
    prof.classList.remove('hidden'); s1.classList.add('hidden'); s2.classList.add('hidden');
  } else {
    document.getElementById('authModalTitle').textContent = 'تسجيل الدخول';
    document.getElementById('authModalSub').textContent = 'سجّل الآن واحصل على 100 نقطة ترحيبية فوراً.';
    prof.classList.add('hidden'); s1.classList.remove('hidden'); s2.classList.add('hidden');
    document.getElementById('authStep1Error').classList.add('hidden');
  }
  modal.classList.remove('hidden');
}

async function sendResendOtp(name, phone, email) {
  const code = String(Math.floor(1000 + Math.random() * 9000));
  const webhookUrl = safeRead(MN_STORAGE_KEYS.resendWebhook, '');
  let deliveredExternally = false;
  if (webhookUrl && webhookUrl.startsWith('https://')) {
    try {
      const res = await fetch(webhookUrl, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ to: email, name, phone, code, brand: 'Mama Noura' }) });
      if (res.ok) deliveredExternally = true;
    } catch (e) {}
  }
  state.pendingAuth = { name, phone, email, code, deliveredExternally };
  document.getElementById('otpTargetEmail').textContent = email;
  document.getElementById('otpDeliveryNote').textContent = deliveredExternally ? 'تفقد صندوق الوارد لإدخال الرمز.' : 'أدخل الرمز المكون من 4 أرقام.';
  document.getElementById('otpInput').value = '';
  document.getElementById('otpError').classList.add('hidden');
  document.getElementById('authStep1Form').classList.add('hidden');
  document.getElementById('authStep2Form').classList.remove('hidden');
  document.getElementById('otpInput').focus();
}

function openTrackerModal(orderId) {
  const order = state.orders.find((o) => o.id === (orderId || state.activeOrderId));
  if (!order) return;
  state.activeOrderId = order.id;
  renderTrackerContent(order);
  document.getElementById('trackerModal').classList.remove('hidden');
  if (window.lucide) window.lucide.createIcons();
}

function renderTrackerContent(order) {
  const st = MN_ORDER_STATUSES.find((s) => s.id === order.status) || MN_ORDER_STATUSES[0];
  document.getElementById('trackerOrderTitle').textContent = `طلب رقم #${order.id}`;
  const steps = MN_ORDER_STATUSES.filter((s) => s.step > 0);
  document.getElementById('trackerModalBody').innerHTML = `
    <div class="rounded-2xl mn-surface-2 border p-4 flex flex-wrap items-center justify-between gap-2">
      <div><p class="text-xs mn-muted">${order.regionName} • ${order.isoDate}</p><p class="text-sm font-black">${order.branchName}</p></div>
      <span class="px-3 py-1 rounded-full border text-xs font-extrabold ${st.color}">${st.label}</span>
    </div>
    ${order.pointsAwarded ? `<div class="rounded-2xl bg-emerald-500/12 border border-emerald-500/30 p-3 text-center text-xs font-black text-emerald-600 dark:text-emerald-400">تمت إضافة +${order.pointsAwardedAmount} نقطة إلى رصيدك بنجاح</div>` : ''}
    ${order.status === 'cancelled' ? `<div class="rounded-2xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 p-4 text-center text-sm font-bold text-rose-600 dark:text-rose-300">تم إلغاء الطلب ونقله إلى سجل الطلبات.</div>` : `
      <div class="space-y-2">
        ${steps.map((s) => {
          const done = st.step >= s.step, cur = st.step === s.step;
          return `<div class="flex items-center gap-3 p-3 rounded-2xl border ${cur ? 'bg-mnBlue/10 border-mnBlue' : done ? 'bg-emerald-500/10 border-emerald-500/30' : 'mn-surface-2 opacity-55'}">
            <span class="w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${done ? 'bg-mnBlue text-white' : 'bg-slate-200 dark:bg-slate-700 mn-muted'}"><i data-lucide="${done ? 'check' : 'clock'}" class="w-4 h-4"></i></span>
            <p class="text-sm font-extrabold">${s.label}</p>
          </div>`;
        }).join('')}
      </div>`}
    <div class="rounded-2xl mn-surface-2 border p-4 space-y-2 text-xs">
      ${order.items.map((it) => `<div class="flex justify-between font-bold border-b border-slate-200/60 dark:border-slate-700/60 pb-1.5"><span>${it.qty} × ${it.name} (${it.optionLabel || ''})</span><span class="text-mnBlue dark:text-mnSky">${it.unitPrice * it.qty} ر.س</span></div>`).join('')}
      <div class="flex justify-between pt-1 text-sm font-black"><span>الإجمالي (${order.payment})</span><span class="text-mnBlue dark:text-mnSky">${order.total} ر.س</span></div>
    </div>`;
}

// VIP CARD & FULL-SCREEN QR
function openVipModal() { renderVipModal(); document.getElementById('vipModal').classList.remove('hidden'); if (window.lucide) window.lucide.createIcons(); }
function renderVipModal() {
  const body = document.getElementById('vipModalBody'); if (!body || !window.MamaLoyalty) return;
  if (!state.user) {
    body.innerHTML = `<div class="rounded-2xl mn-surface-2 border p-6 text-center space-y-4"><span class="w-14 h-14 mx-auto rounded-2xl bg-mnBlue/15 text-mnBlue dark:text-mnSky flex items-center justify-center"><i data-lucide="award" class="w-7 h-7"></i></span><div><h4 class="text-lg font-black">بطاقة العميل المميز</h4><p class="text-xs mn-muted mt-1">سجّل دخولك واستلم 100 نقطة ترحيبية فوراً مع رمز QR خاص بك (1 نقطة لكل ريال — كل 100 نقطة = 1 ريال).</p></div><button id="vipPromptLoginBtn" type="button" class="w-full py-3 rounded-xl bg-mnBlue text-white font-black text-sm cursor-pointer">تسجيل الدخول وتفعيل النقاط</button></div>`;
    document.getElementById('vipPromptLoginBtn').onclick = () => { document.getElementById('vipModal').classList.add('hidden'); openAuthModal(); };
    return;
  }
  const sum = MamaLoyalty.getCustomerSummary(state.user.phone);
  const barcodeSvg = MamaLoyalty.renderBarcodeSvg(sum.memberCode);
  const pct = sum.tier.nextAt ? Math.min(100, Math.round((sum.lifetimeEarned / sum.tier.nextAt) * 100)) : 100;
  body.innerHTML = `
    <div class="rounded-3xl mn-pattern text-white p-5 space-y-4 shadow-lg">
      <div class="flex items-start justify-between gap-2">
        <div><span class="inline-flex px-2.5 py-0.5 rounded-full bg-white/20 text-white text-[11px] font-extrabold">${sum.tier.name}</span><h4 class="text-lg font-black mt-1.5">${state.user.name}</h4><p dir="ltr" class="text-xs text-sky-100 text-end">${state.user.phone}</p></div>
        <div class="text-end"><span class="block text-[11px] text-sky-100">رصيدك</span><span class="text-3xl font-black tabular-nums">${sum.balance}</span><span class="block text-xs font-extrabold text-sky-100">نقطة (= ${sum.sarValue} ر.س)</span></div>
      </div>
      ${sum.tier.nextAt ? `<div class="space-y-1"><div class="flex justify-between text-[11px] text-sky-100"><span>التقدم للمستوى التالي</span><span>${sum.lifetimeEarned} / ${sum.tier.nextAt}</span></div><div class="h-1.5 rounded-full bg-white/25 overflow-hidden"><div class="h-full rounded-full bg-white" style="width:${pct}%"></div></div></div>` : ''}
      <div class="rounded-2xl bg-white p-3.5 text-center space-y-2.5 text-slate-900">
        <div class="flex flex-col sm:flex-row items-center justify-center gap-3">
          <div id="vipQrBox" class="w-28 h-28 flex items-center justify-center rounded-xl border border-slate-200 p-1 bg-white shrink-0"></div>
          <div class="flex-1 w-full space-y-2">${barcodeSvg}<div class="flex items-center justify-between px-1"><span class="text-[11px] font-bold text-slate-600">اعرضه للكاشير</span><button id="copyMemberCodeBtn" type="button" dir="ltr" class="text-xs font-black bg-slate-100 px-2.5 py-1 rounded-lg cursor-pointer">${sum.memberCode}</button></div></div>
        </div>
      </div>
    </div>
    <div class="rounded-2xl mn-surface-2 border p-4 space-y-1.5 text-xs mn-muted">
      <h5 class="font-black mn-ink">قواعد النقاط</h5>
      <ul class="list-disc ps-4 space-y-1">
        <li><strong class="mn-ink">1 نقطة لكل 1 ريال</strong> من قيمة طلبك (100 نقطة = 1 ريال خصم).</li>
        <li>نقاطك موحّدة وتستخدمها في جميع فروع ماما نورة العشرة بالرياض والشرقية.</li>
        <li>الطلبات المدفوعة إلكترونياً تُضاف نقاطها فوراً، والاستلام النقدي عبر مسح رمز QR عند الكاشير.</li>
      </ul>
    </div>
    <div class="space-y-2">
      <h5 class="text-sm font-black">سجل النقاط (${sum.history.length})</h5>
      ${sum.history.length === 0 ? `<div class="rounded-2xl mn-surface-2 border p-5 text-center text-xs mn-muted">لا توجد حركات نقاط بعد.</div>` : sum.history.slice(0, 20).map((tx) => `<div class="rounded-xl mn-surface-2 border p-3 flex items-center justify-between text-xs"><div><p class="font-bold">${tx.reason}</p><p class="text-[11px] mn-muted">${tx.isoDate} • ${tx.timeStr}</p></div><span class="font-black tabular-nums ${tx.delta > 0 ? 'text-emerald-500' : 'text-rose-500'}">${tx.delta > 0 ? '+' + tx.delta : tx.delta} نقطة</span></div>`).join('')}
    </div>`;
  const qrBox = document.getElementById('vipQrBox');
  if (qrBox && window.QRCode) { qrBox.innerHTML = ''; try { new QRCode(qrBox, { text: sum.memberCode, width: 96, height: 96, colorDark: '#0F172A', colorLight: '#FFFFFF', correctLevel: QRCode.CorrectLevel.M }); } catch (e) {} }
  const cBtn = document.getElementById('copyMemberCodeBtn');
  if (cBtn) cBtn.onclick = () => { if (navigator.clipboard) navigator.clipboard.writeText(sum.memberCode); showToast('تم نسخ رقم العضوية'); };
}

function openQrFullscreen() { renderQrFullscreen(); document.getElementById('qrFullscreenModal').classList.remove('hidden'); if (window.lucide) window.lucide.createIcons(); }
function renderQrFullscreen() {
  const body = document.getElementById('qrFullscreenBody'); if (!body || !window.MamaLoyalty) return;
  if (!state.user) {
    body.innerHTML = `<div class="rounded-3xl bg-white text-slate-900 p-7 text-center space-y-4 shadow-2xl"><span class="w-16 h-16 mx-auto rounded-2xl bg-mnLight text-mnBlue flex items-center justify-center"><i data-lucide="qr-code" class="w-8 h-8"></i></span><h3 class="text-xl font-black">رمز QR الخاص بك</h3><p class="text-xs text-slate-500">سجّل دخولك لعرض رمز QR واستلام 100 نقطة ترحيبية فوراً.</p><button id="qrPromptLoginBtn" type="button" class="w-full py-3.5 rounded-xl bg-mnBlue text-white font-black text-sm cursor-pointer">تسجيل الدخول</button></div>`;
    document.getElementById('qrPromptLoginBtn').onclick = () => { document.getElementById('qrFullscreenModal').classList.add('hidden'); openAuthModal(); };
    return;
  }
  const sum = MamaLoyalty.getCustomerSummary(state.user.phone);
  body.innerHTML = `<div class="rounded-3xl bg-white text-slate-900 p-6 text-center space-y-5 shadow-2xl">
    <div class="space-y-1"><img src="assets/logo-blue.webp" alt="ماما نورة" class="h-10 mx-auto object-contain" /><h3 class="text-lg font-black pt-1">${state.user.name}</h3><p class="text-xs font-extrabold text-mnBlue tabular-nums">${sum.balance} نقطة (= ${sum.sarValue} ر.س)</p></div>
    <div class="rounded-3xl bg-slate-50 border-2 border-mnBlue/20 p-5 inline-flex flex-col items-center gap-3 mx-auto"><div id="qrFullCanvas" class="w-56 h-56 flex items-center justify-center bg-white p-2 rounded-2xl"></div><button id="qrFullCopyBtn" type="button" dir="ltr" class="px-4 py-1.5 rounded-xl bg-mnBlue text-white text-sm font-black tracking-widest cursor-pointer">${sum.memberCode}</button></div>
    <p class="text-xs font-bold text-slate-500">وجّه الشاشة للكاشير لمسح رمز QR</p>
  </div>`;
  const box = document.getElementById('qrFullCanvas');
  if (box && window.QRCode) { box.innerHTML = ''; try { new QRCode(box, { text: sum.memberCode, width: 208, height: 208, colorDark: '#0F172A', colorLight: '#FFFFFF', correctLevel: QRCode.CorrectLevel.H }); } catch (e) {} }
  const cBtn = document.getElementById('qrFullCopyBtn');
  if (cBtn) cBtn.onclick = () => { if (navigator.clipboard) navigator.clipboard.writeText(sum.memberCode); showToast('تم نسخ رقم العضوية'); };
}


// EXECUTIVE OFFERS, ANNOUNCEMENTS & AUTO-SUGGEST RENDERER
function applyOfferAction(offerId, triggerEl) {
  if (!window.MamaOffers) return;
  const offer = MamaOffers.getActiveOffers().find((o) => o.id === offerId);
  if (!offer) { showToast('هذا العرض غير متاح حالياً'); return; }
  if (offer.type === 'bundle') {
    const key = `offer|${offer.id}`;
    const ex = state.cart.find((l) => l.key === key);
    if (ex) ex.qty += 1;
    else state.cart.push({ key, itemId: offer.id, name: offer.title, img: offer.img, unitPrice: Number(offer.price) || 0, qty: 1, optionLabel: offer.badge || 'عرض خاص', extraLabels: [], note: '' });
    MamaOffers.incrementOfferUsage(offer.id);
    if (triggerEl) flyDishToCart(offer.img, triggerEl);
    triggerCartPop();
    showToast(`تمت إضافة "${offer.title}" للسلة!`);
    renderAll();
  } else {
    state.appliedOfferId = offer.id;
    MamaOffers.incrementOfferUsage(offer.id);
    showToast(`تم تفعيل عرض "${offer.title}" في السلة!`);
    renderAll();
    openCart();
  }
}

function renderAnnouncementsAndOffers() {
  if (!window.MamaOffers) return;
  // 1. Top Live Announcement Bar
  const annBar = document.getElementById('liveAnnouncementBar');
  const activeAnn = MamaOffers.getAnnouncements().find((a) => a.active);
  if (annBar) {
    if (activeAnn) {
      const bg = activeAnn.theme === 'amber' ? 'bg-amber-600' : activeAnn.theme === 'emerald' ? 'bg-emerald-600' : 'bg-mnBlue';
      annBar.className = `${bg} text-white text-center text-xs sm:text-sm font-black px-4 py-2.5`;
      annBar.textContent = activeAnn.text;
    } else {
      annBar.className = 'hidden';
    }
  }

  // 2. Offers Section & Auto-Suggested Best Offer
  const sec = document.getElementById('offersSection');
  const grid = document.getElementById('offersGrid');
  const autoBox = document.getElementById('autoOfferBanner');
  const badge = document.getElementById('offersActiveBadge');
  const topOffers = MamaOffers.getTopOffers();
  if (!sec || !grid) return;
  if (!topOffers.length) { sec.classList.add('hidden'); return; }
  sec.classList.remove('hidden');
  if (badge) badge.textContent = `${topOffers.length} عروض مفعّلة`;

  const best = MamaOffers.getBestAutoOffer(getCartStats().total);
  if (autoBox) {
    if (best) {
      autoBox.classList.remove('hidden');
      const o = best.offer;
      autoBox.innerHTML = `
        <div class="flex items-center gap-3.5">
          <img src="${o.img}" alt="${o.title}" class="w-16 h-14 rounded-2xl object-cover shrink-0 border border-slate-200 dark:border-slate-700" />
          <div>
            <span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-mnBlue text-white text-[10px] font-black">مقترح لك تلقائياً • الأفضل الآن</span>
            <h3 class="text-sm sm:text-base font-black mt-1">${o.title}</h3>
            <p class="text-xs mn-muted line-clamp-1">${o.desc}</p>
          </div>
        </div>
        <button type="button" data-apply-offer="${o.id}" class="px-5 py-2.5 rounded-2xl bg-mnBlue hover:bg-mnDark text-white text-xs font-black whitespace-nowrap shrink-0 cursor-pointer shadow-md">تطبيق العرض الآن</button>`;
    } else {
      autoBox.classList.add('hidden');
    }
  }

  grid.innerHTML = topOffers.map((o) => {
    const priceBlock = o.type === 'bundle'
      ? `<div class="flex items-baseline gap-2"><span class="text-xl font-black text-mnBlue dark:text-mnSky">${o.price} <span class="text-xs">ر.س</span></span>${o.oldPrice ? `<span class="text-xs line-through mn-muted">${o.oldPrice} ر.س</span>` : ''}</div>`
      : `<span class="text-lg font-black text-emerald-600 dark:text-emerald-400">${o.type === 'percent' ? `خصم ${o.discountValue}%` : `خصم ${o.discountValue} ر.س`}</span>`;
    return `<article class="mn-card reveal-item rounded-3xl overflow-hidden flex flex-col justify-between">
      <div class="relative h-44 bg-slate-100 dark:bg-slate-800 overflow-hidden">
        <img src="${o.img}" alt="${o.title}" loading="lazy" class="w-full h-full object-cover" />
        <span class="absolute top-3 start-3 px-3 py-1 rounded-full bg-mnBlue/95 text-white text-[10px] font-black shadow-md">${o.badge || 'عرض خاص'}</span>
        <span class="absolute bottom-2.5 end-2.5 px-2.5 py-1 rounded-xl bg-slate-950/70 backdrop-blur-sm text-white text-[10px] font-bold">استُخدم ${o.usageCount || 0} مرة</span>
      </div>
      <div class="p-4 flex-1 flex flex-col justify-between gap-3">
        <div class="space-y-1">
          <h3 class="text-sm sm:text-base font-black">${o.title}</h3>
          <p class="text-xs mn-muted line-clamp-2">${o.desc}</p>
          ${o.code ? `<span dir="ltr" class="inline-block px-2 py-0.5 rounded-lg mn-surface-2 border text-[10px] font-black text-mnBlue dark:text-mnSky">كود: ${o.code}</span>` : ''}
        </div>
        <div class="flex items-center justify-between pt-2.5 border-t border-slate-200/60 dark:border-slate-700/60">
          ${priceBlock}
          <button type="button" data-apply-offer="${o.id}" class="px-4 py-2 rounded-xl bg-mnBlue hover:bg-mnDark text-white text-xs font-black cursor-pointer whitespace-nowrap">${o.type === 'bundle' ? 'أضف الباقة +' : 'تفعيل الخصم'}</button>
        </div>
      </div>
    </article>`;
  }).join('');
}

// RENDER UI
function renderFeatured() {
  document.getElementById('featuredGrid').innerHTML = MN_MENU_ITEMS.filter((i) => i.featured).map((item) => {
    const inCart = getItemCountInCart(item.id);
    return `<div class="mn-card reveal-item rounded-3xl overflow-hidden flex flex-col justify-between">
      <div class="relative h-44 bg-slate-100 dark:bg-slate-800 overflow-hidden">
        <img src="${item.img}" alt="${item.name}" loading="lazy" class="w-full h-full object-cover" />
        <span class="absolute top-3 start-3 px-3 py-1 rounded-full bg-mnBlue/95 text-white text-[10px] font-black shadow-md">${item.badge}</span>
      </div>
      <div class="p-4 flex-1 flex flex-col justify-between gap-3">
        <div><h3 class="text-sm sm:text-base font-black">${item.name}</h3><p class="text-xs mn-muted mt-1 line-clamp-2">${item.desc}</p></div>
        <div class="flex items-center justify-between pt-2.5 border-t border-slate-200/60 dark:border-slate-700/60">
          <span class="text-lg font-black text-mnBlue dark:text-mnSky">${item.price} <span class="text-xs font-bold mn-muted">ر.س</span></span>
          <div class="flex items-center gap-1.5">
            <button type="button" data-quick-add="${item.id}" aria-label="إضافة سريعة" class="w-9 h-9 rounded-xl bg-mnBlue/12 hover:bg-mnBlue text-mnBlue dark:text-mnSky hover:text-white font-black text-sm flex items-center justify-center cursor-pointer transition-colors">+</button>
            <button type="button" data-customize="${item.id}" class="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-mnBlue hover:bg-mnDark text-white text-xs font-black cursor-pointer transition-colors whitespace-nowrap"><span>${inCart ? `في السلة (${inCart})` : 'تخصيص'}</span></button>
          </div>
        </div>
      </div>
    </div>`;
  }).join('');
}

function renderCategoryFilters() {
  document.getElementById('categoryFilters').innerHTML = MN_CATEGORIES.map((c) => `
    <button type="button" data-cat="${c.id}" class="px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-extrabold whitespace-nowrap shrink-0 cursor-pointer transition-all ${state.activeCategory === c.id ? 'bg-mnBlue text-white shadow-md shadow-mnBlue/25' : 'mn-surface border mn-muted hover:border-mnBlue'}">${c.label}</button>`).join('');
}

function renderMenu() {
  const grid = document.getElementById('menuGrid'), empty = document.getElementById('emptyMenuState');
  const q = state.searchQuery.trim().toLowerCase();
  const items = MN_MENU_ITEMS.filter((it) => (state.activeCategory === 'all' || it.category === state.activeCategory) && (!q || `${it.name} ${it.en} ${it.desc}`.toLowerCase().includes(q)));
  if (items.length === 0) { grid.innerHTML = ''; empty.classList.remove('hidden'); return; }
  empty.classList.add('hidden');
  grid.innerHTML = items.map((item) => {
    const inCart = getItemCountInCart(item.id);
    return `<article class="mn-card reveal-item rounded-3xl overflow-hidden flex flex-col justify-between">
      <div class="relative h-44 bg-slate-100 dark:bg-slate-800 overflow-hidden">
        <img src="${item.img}" alt="${item.name}" loading="lazy" class="w-full h-full object-cover" />
        <span class="absolute bottom-2.5 start-2.5 px-2.5 py-1 rounded-xl bg-slate-950/70 backdrop-blur-sm text-white text-[10px] font-extrabold inline-flex items-center gap-1"><i data-lucide="flame" class="w-3 h-3 text-amber-400"></i>${item.cal} سعرة</span>
      </div>
      <div class="p-4 flex-1 flex flex-col justify-between gap-3">
        <div class="space-y-1">
          <h3 class="text-sm sm:text-base font-black leading-snug">${item.name}</h3>
          <p class="text-xs mn-muted line-clamp-2">${item.desc}</p>
        </div>
        <div class="flex items-center justify-between pt-2.5 border-t border-slate-200/60 dark:border-slate-700/60">
          <span class="text-lg font-black text-mnBlue dark:text-mnSky">${item.price} <span class="text-xs font-bold mn-muted">ر.س</span></span>
          <div class="flex items-center gap-1.5">
            <button type="button" data-quick-add="${item.id}" aria-label="إضافة سريعة" class="w-9 h-9 rounded-xl mn-surface-2 border hover:border-mnBlue text-mnBlue dark:text-mnSky font-black flex items-center justify-center cursor-pointer">+</button>
            <button type="button" data-customize="${item.id}" class="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl bg-mnBlue hover:bg-mnDark text-white text-xs font-black cursor-pointer transition-colors whitespace-nowrap"><span>${inCart ? `أضف (${inCart})` : 'تخصيص'}</span></button>
          </div>
        </div>
      </div>
    </article>`;
  }).join('');
}

function renderRegionsAndBranches() {
  const reg = MN_REGIONS.find((r) => r.id === state.activeRegionId) || MN_REGIONS[0];
  const shortReg = reg.shortName || (reg.id === 'eastern' ? 'الشرقية' : 'الرياض');
  document.getElementById('navRegionLabel').textContent = shortReg;
  const hmr = document.getElementById('heroMobileRegionName'); if (hmr) hmr.textContent = shortReg;
  document.getElementById('heroRegionStatus').textContent = `${reg.name} • الطلب المباشر مفتوح`;
  document.getElementById('branchRegionTabs').innerHTML = MN_REGIONS.map((r) => `<button type="button" data-select-region="${r.id}" class="px-4 py-2 rounded-xl text-xs sm:text-sm font-black whitespace-nowrap cursor-pointer ${r.id === state.activeRegionId ? 'bg-mnBlue text-white shadow-sm' : 'mn-surface border mn-muted'}">${r.name}</button>`).join('');
  const regionBranches = MN_BRANCHES.filter((b) => b.regionId === state.activeRegionId);
  let branch = regionBranches.find((b) => b.id === state.activeBranchId) || regionBranches[0];
  state.activeBranchId = branch.id;
  document.getElementById('branchTabs').innerHTML = regionBranches.map((b) => `<button type="button" data-branch="${b.id}" class="px-3.5 py-2 rounded-xl text-xs font-extrabold whitespace-nowrap shrink-0 cursor-pointer ${b.id === branch.id ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900' : 'mn-surface border mn-muted'}">${b.name}</button>`).join('');
  document.getElementById('branchDetailCard').innerHTML = `<div class="grid md:grid-cols-12 gap-6 items-center">
    <div class="md:col-span-7 space-y-3">
      <div class="flex flex-wrap items-center gap-2"><h3 class="text-xl font-black">${branch.name}</h3><span class="px-2.5 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-600 dark:text-amber-400 text-xs font-extrabold">★ ${branch.rating} (${branch.reviewsCount})</span></div>
      <div class="space-y-1.5 text-sm mn-muted">
        <p class="flex items-center gap-2"><i data-lucide="map-pin" class="w-4 h-4 text-mnBlue dark:text-mnSky shrink-0"></i>${branch.address}</p>
        <p class="flex items-center gap-2"><i data-lucide="clock" class="w-4 h-4 text-mnBlue dark:text-mnSky shrink-0"></i>${branch.hours}</p>
        <p class="flex items-center gap-2"><i data-lucide="phone" class="w-4 h-4 text-emerald-500 shrink-0"></i><span dir="ltr" class="font-black mn-ink">${branch.phoneDisplay}</span></p>
      </div>
      <div class="flex flex-wrap gap-1.5">${branch.services.map((s) => `<span class="px-2.5 py-1 rounded-lg bg-mnBlue/10 text-mnBlue dark:text-mnSky text-xs font-bold">${s}</span>`).join('')}</div>
    </div>
    <div class="md:col-span-5 flex flex-col gap-2.5">
      <a href="tel:${branch.phoneHref}" class="inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-mnBlue hover:bg-mnDark text-white font-black text-sm"><i data-lucide="phone-call" class="w-4 h-4"></i>اتصال مباشر بالفرع</a>
      <a href="${branch.mapsUrl}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center justify-center gap-2 py-3 rounded-xl mn-surface-2 border font-extrabold text-sm hover:border-mnBlue"><i data-lucide="navigation" class="w-4 h-4 text-mnBlue dark:text-mnSky"></i>الاتجاهات عبر خرائط قوقل</a>
    </div>
  </div>`;
  document.getElementById('cartBranchSelect').innerHTML = regionBranches.map((b) => `<option value="${b.id}" ${b.id === state.activeBranchId ? 'selected' : ''}>${b.name}</option>`).join('');
}

function renderCartAndHistory() {
  const { count, total } = getCartStats();
  document.getElementById('navCartCount').textContent = count;
  document.getElementById('mobileCartLabel').textContent = count ? `السلة (${count})` : 'السلة (0)';

  const myOrders = state.user ? state.orders.filter((o) => o.customerPhone === state.user.phone) : state.orders;
  document.getElementById('historyCountBadge').textContent = myOrders.length;

  const curBtn = document.getElementById('tabCurrentCartBtn'), hisBtn = document.getElementById('tabOrderHistoryBtn');
  const curPanel = document.getElementById('cartCurrentTabPanel'), hisPanel = document.getElementById('cartHistoryTabPanel');
  if (state.cartTab === 'current') {
    curBtn.className = 'py-2 rounded-xl text-xs font-black cursor-pointer bg-mnBlue text-white';
    hisBtn.className = 'py-2 rounded-xl text-xs font-bold cursor-pointer mn-muted';
    curPanel.classList.remove('hidden'); hisPanel.classList.add('hidden');
  } else {
    hisBtn.className = 'py-2 rounded-xl text-xs font-black cursor-pointer bg-mnBlue text-white';
    curBtn.className = 'py-2 rounded-xl text-xs font-bold cursor-pointer mn-muted';
    hisPanel.classList.remove('hidden'); curPanel.classList.add('hidden');
  }

  document.querySelectorAll('.fulfill-btn').forEach((btn) => {
    const t = btn.getAttribute('data-fulfill'), active = state.fulfillment === t;
    btn.textContent = t === 'pickup' ? 'استلام من الفرع' : 'توصيل لموقعك';
    btn.className = `fulfill-btn py-2.5 rounded-xl text-xs font-black cursor-pointer border ${active ? 'bg-mnBlue text-white border-mnBlue' : 'mn-surface mn-muted'}`;
  });
  document.getElementById('deliveryAddressWrap').classList.toggle('hidden', state.fulfillment !== 'delivery');
  document.getElementById('paymentMethodsGrid').innerHTML = MN_PAYMENT_METHODS.map((pm) => `
    <button type="button" data-payment="${pm.id}" class="py-2 px-1 rounded-xl border text-[11px] font-extrabold cursor-pointer ${state.paymentMethod === pm.id ? 'bg-mnBlue text-white border-mnBlue' : 'mn-surface mn-muted'}">${pm.label}</button>`).join('');

  let pointsDiscountSar = 0;
  const isPickupCod = state.fulfillment === 'pickup' && state.paymentMethod === 'cod';
  document.getElementById('cartPickupCodNote').classList.toggle('hidden', !(state.user && isPickupCod));
  if (window.MamaLoyalty && state.user && !isPickupCod) {
    const sum = MamaLoyalty.getCustomerSummary(state.user.phone);
    const maxPts = Math.floor(Math.min(sum.balance, Math.floor(total) * 100) / 100) * 100;
    if (state.redeemPoints > maxPts) state.redeemPoints = maxPts;
    pointsDiscountSar = Math.floor(state.redeemPoints / 100);
    const row = document.getElementById('cartRedeemRow');
    if (sum.balance >= 100 && total > 0) {
      row.classList.remove('hidden');
      document.getElementById('cartAvailPts').textContent = `${sum.balance} نقطة`;
      document.getElementById('cartAvailSar').textContent = sum.sarValue;
      document.getElementById('cartRedeemPtsVal').textContent = state.redeemPoints;
      document.getElementById('cartRedeemSar').textContent = pointsDiscountSar;
    } else { row.classList.add('hidden'); state.redeemPoints = 0; }
  } else {
    state.redeemPoints = 0;
    document.getElementById('cartRedeemRow').classList.add('hidden');
  }
  // Executive Offer Discount + Auto-Suggest inside Cart
  let offerDiscountSar = 0;
  const appRow = document.getElementById('cartAppliedOfferRow');
  const autoCartBox = document.getElementById('cartAutoOfferBox');
  if (window.MamaOffers) {
    let appliedOffer = state.appliedOfferId ? MamaOffers.getActiveOffers().find((o) => o.id === state.appliedOfferId) : null;
    if (appliedOffer && (appliedOffer.type === 'percent' || appliedOffer.type === 'fixed')) {
      offerDiscountSar = MamaOffers.calcOfferDiscount(appliedOffer, total);
      if (appRow) {
        appRow.classList.remove('hidden');
        document.getElementById('cartAppliedOfferLabel').textContent = offerDiscountSar > 0
          ? `تم تطبيق "${appliedOffer.title}" (-${offerDiscountSar} ر.س)`
          : `العرض "${appliedOffer.title}" يتطلب حد أدنى ${appliedOffer.minOrder} ر.س`;
      }
      if (autoCartBox) autoCartBox.classList.add('hidden');
    } else {
      if (appRow) appRow.classList.add('hidden');
      const best = MamaOffers.getBestAutoOffer(total);
      if (autoCartBox && best && total > 0) {
        autoCartBox.classList.remove('hidden');
        autoCartBox.innerHTML = `<div class="flex items-center justify-between gap-2 text-xs"><span class="font-black text-mnBlue dark:text-mnSky">أفضل عرض مقترح لسلتك: ${best.offer.title}</span><button type="button" data-apply-offer="${best.offer.id}" class="px-3 py-1.5 rounded-xl bg-mnBlue text-white text-[11px] font-black whitespace-nowrap shrink-0 cursor-pointer">تطبيق</button></div>`;
      } else if (autoCartBox) autoCartBox.classList.add('hidden');
    }
  }
  const finalTotal = Math.max(0, total - offerDiscountSar - pointsDiscountSar);
  const earnPts = window.MamaLoyalty ? MamaLoyalty.calculateOrderPoints(finalTotal).total : 0;
  document.getElementById('cartEarnPreview').textContent = `+${earnPts} نقطة`;
  document.getElementById('cartTotalPrice').textContent = `${finalTotal} ر.س`;

  const container = document.getElementById('cartItemsContainer');
  if (state.cart.length === 0) {
    container.innerHTML = `<div class="py-10 text-center space-y-2"><p class="text-sm font-black">سلتك فاضية حالياً</p><p class="text-xs mn-muted">اختر وجبتك من منيو ماما نورة.</p></div>`;
  } else {
    container.innerHTML = state.cart.map((l) => `<div class="rounded-2xl mn-surface-2 border p-3 flex items-start gap-3">
      <img src="${l.img}" alt="${l.name}" class="w-16 h-12 rounded-xl object-cover border border-slate-200 dark:border-slate-700 shrink-0" />
      <div class="flex-1 min-w-0 space-y-1">
        <div class="flex justify-between gap-2"><h4 class="text-xs font-black truncate">${l.name}</h4><span class="text-xs font-black text-mnBlue dark:text-mnSky shrink-0">${l.unitPrice * l.qty} ر.س</span></div>
        <p class="text-[11px] mn-muted">${l.optionLabel}${l.extraLabels.length ? ' • ' + l.extraLabels.join('، ') : ''}</p>
        <div class="flex justify-end"><div class="inline-flex items-center gap-1 mn-surface border rounded-lg p-0.5">
          <button type="button" data-cart-action="add" data-key="${encodeURIComponent(l.key)}" class="w-6 h-6 rounded bg-mnBlue text-white flex items-center justify-center cursor-pointer"><i data-lucide="plus" class="w-3 h-3"></i></button>
          <span class="min-w-[20px] text-center text-xs font-black">${l.qty}</span>
          <button type="button" data-cart-action="sub" data-key="${encodeURIComponent(l.key)}" class="w-6 h-6 rounded mn-surface-2 flex items-center justify-center cursor-pointer"><i data-lucide="minus" class="w-3 h-3"></i></button>
        </div></div>
      </div>
    </div>`).join('');
  }

  hisPanel.innerHTML = myOrders.length === 0
    ? `<div class="py-14 text-center text-xs mn-muted">لا توجد طلبات سابقة بعد.</div>`
    : myOrders.map((o) => {
        const st = MN_ORDER_STATUSES.find((s) => s.id === o.status) || MN_ORDER_STATUSES[0];
        return `<div class="rounded-2xl mn-surface-2 border p-4 space-y-2">
          <div class="flex items-center justify-between"><span class="text-sm font-black">#${o.id} <span class="text-[11px] font-normal mn-muted">${o.isoDate}</span></span><span class="px-2.5 py-0.5 rounded-full border text-[10px] font-extrabold ${st.color}">${st.short}</span></div>
          <p class="text-xs font-bold text-mnBlue dark:text-mnSky">${o.branchName} • ${o.payment}</p>
          <div class="flex items-center justify-between pt-2 border-t border-slate-200/60 dark:border-slate-700/60"><span class="text-sm font-black">${o.total} ر.س</span><button type="button" data-open-order="${o.id}" class="text-xs font-black text-mnBlue dark:text-mnSky cursor-pointer">عرض التفاصيل</button></div>
        </div>`;
      }).join('');
}

function renderAuthAndLiveBanner() {
  document.getElementById('navUserLabel').textContent = state.user ? state.user.name.split(' ')[0] : 'دخول';
  if (window.MamaLoyalty) {
    const sum = state.user ? MamaLoyalty.getCustomerSummary(state.user.phone) : null;
    const ptsText = sum ? `${sum.balance} نقطة` : 'نقاطي';
    document.getElementById('navVipPoints').textContent = ptsText;
    const mv = document.getElementById('mobileVipLabel'); if (mv) mv.textContent = ptsText;

    // Update Homepage Activated Loyalty Showcase
    const sb = document.getElementById('showcasePtsBalance');
    const ss = document.getElementById('showcaseSarVal');
    const st = document.getElementById('showcaseTierBadge');
    const sh = document.getElementById('showcaseHintText');
    if (sb && ss && st && sh) {
      if (sum) {
        sb.textContent = sum.balance;
        ss.textContent = sum.sarValue;
        st.textContent = sum.tier.name;
        sh.textContent = `رقم عضويتك ${sum.memberCode} — استخدم نقاطك فوراً في السلة أو عند الكاشير.`;
      } else {
        sb.textContent = '100';
        ss.textContent = '1';
        st.textContent = 'هدية ترحيبية';
        sh.textContent = 'سجّل دخولك الآن واستلم 100 نقطة ترحيبية فوراً في محفظتك.';
      }
    }

    if (!document.getElementById('vipModal').classList.contains('hidden')) renderVipModal();
    if (!document.getElementById('qrFullscreenModal').classList.contains('hidden')) renderQrFullscreen();
  }
  const myOrders = state.user ? state.orders.filter((o) => o.customerPhone === state.user.phone) : state.orders;
  const liveOrd = myOrders.find((o) => ['new', 'preparing', 'ready'].includes(o.status));
  const banner = document.getElementById('liveOrderBanner');
  if (liveOrd) {
    state.activeOrderId = liveOrd.id;
    const st = MN_ORDER_STATUSES.find((s) => s.id === liveOrd.status) || MN_ORDER_STATUSES[0];
    banner.classList.remove('hidden');
    document.getElementById('liveBannerOrderId').textContent = `طلب #${liveOrd.id}`;
    document.getElementById('liveBannerStatus').textContent = st.label;
  } else banner.classList.add('hidden');
  if (!document.getElementById('trackerModal').classList.contains('hidden') && state.activeOrderId) {
    const cur = state.orders.find((o) => o.id === state.activeOrderId);
    if (cur) renderTrackerContent(cur);
  }
}

function renderAll() {
  renderAnnouncementsAndOffers();
  renderRegionsAndBranches();
  renderFeatured();
  renderCategoryFilters();
  renderMenu();
  renderCartAndHistory();
  renderAuthAndLiveBanner();
  if (window.lucide) window.lucide.createIcons();
  initRevealObserver();
}

// TOP-LEVEL EVENT DELEGATION (ZERO-BUG GUARANTEED)
document.addEventListener('click', (e) => {
  if (e.target.closest('#themeToggleBtn')) { toggleTheme(); return; }
  if (e.target.closest('#openQuickMenuBtn') || e.target.closest('#heroQuickMenuBtn') || e.target.closest('#featuredQuickMenuBtn') || e.target.closest('#mobileQuickMenuBtn')) { openQuickMenu(); return; }
  if (e.target.closest('#closeQuickMenuBtn') || e.target.id === 'quickMenuModal') { document.getElementById('quickMenuModal').classList.add('hidden'); return; }
  if (e.target.closest('#openQrFullBtn') || e.target.closest('#mobileQrBtn') || e.target.closest('#showcaseOpenQrBtn')) { openQrFullscreen(); return; }
  if (e.target.closest('#closeQrFullBtn') || e.target.id === 'qrFullscreenModal') { document.getElementById('qrFullscreenModal').classList.add('hidden'); return; }
  if (e.target.closest('#openVipBtn') || e.target.closest('#mobileVipBtn') || e.target.closest('#showcaseOpenVipBtn')) { openVipModal(); return; }
  if (e.target.closest('#closeVipBtn') || e.target.id === 'vipModal') { document.getElementById('vipModal').classList.add('hidden'); return; }
  if (e.target.closest('#openRegionBtn') || e.target.closest('#heroSwitchRegionBtn')) { openRegionGate(); return; }
  if (e.target.closest('#openAuthBtn')) { openAuthModal(); return; }
  if (e.target.closest('#closeAuthBtn') || e.target.id === 'authModal') { state.pendingCheckoutAfterAuth = false; document.getElementById('authModal').classList.add('hidden'); return; }
  if (e.target.closest('#openCartBtn') || e.target.closest('#mobileCartBtn')) { openCart(); return; }
  if (e.target.closest('#closeCartBtn') || e.target.id === 'cartOverlay') { closeCart(); return; }
  if (e.target.closest('#tabCurrentCartBtn')) { state.cartTab = 'current'; renderCartAndHistory(); if (window.lucide) window.lucide.createIcons(); return; }
  if (e.target.closest('#tabOrderHistoryBtn')) { state.cartTab = 'history'; renderCartAndHistory(); if (window.lucide) window.lucide.createIcons(); return; }
  if (e.target.closest('#autoLocateBtn')) { handleAutoLocate(); return; }
  if (e.target.closest('#mapLayerStreetBtn')) { switchMapLayer('street'); return; }
  if (e.target.closest('#mapLayerSatBtn')) { switchMapLayer('sat'); return; }
  if (e.target.closest('#placeDirectOrderBtn')) { placeDirectOrder(); return; }
  if (e.target.closest('#clearCartBtn')) { state.cart = []; state.redeemPoints = 0; renderAll(); showToast('تم إفراغ السلة'); return; }
  if (e.target.closest('#copyOrderBtn')) {
    if (!state.cart.length) { showToast('أضف صنفاً أولاً'); return; }
    const { total } = getCartStats();
    const txt = ['طلب ماما نورة:', ...state.cart.map((l) => `- ${l.qty}× ${l.name} (${l.unitPrice * l.qty} ر.س)`), `الإجمالي: ${total} ر.س`].join('\n');
    if (navigator.clipboard) navigator.clipboard.writeText(txt);
    showToast('تم نسخ ملخص الطلب'); return;
  }
  if (e.target.closest('#redeemPtsPlusBtn')) {
    if (!state.user || !window.MamaLoyalty) return;
    const sum = MamaLoyalty.getCustomerSummary(state.user.phone);
    const { total } = getCartStats();
    const maxPts = Math.floor(Math.min(sum.balance, Math.floor(total) * 100) / 100) * 100;
    state.redeemPoints = Math.min(maxPts, state.redeemPoints + 100);
    renderCartAndHistory(); if (window.lucide) window.lucide.createIcons(); return;
  }
  if (e.target.closest('#redeemPtsMinusBtn')) {
    state.redeemPoints = Math.max(0, state.redeemPoints - 100);
    renderCartAndHistory(); if (window.lucide) window.lucide.createIcons(); return;
  }
  if (e.target.closest('#redeemPtsAllBtn')) {
    if (!state.user || !window.MamaLoyalty) return;
    const sum = MamaLoyalty.getCustomerSummary(state.user.phone);
    const { total } = getCartStats();
    state.redeemPoints = Math.floor(Math.min(sum.balance, Math.floor(total) * 100) / 100) * 100;
    renderCartAndHistory(); if (window.lucide) window.lucide.createIcons(); return;
  }
  if (e.target.closest('#closeCustomizerBtn') || e.target.id === 'customizerModal') { document.getElementById('customizerModal').classList.add('hidden'); return; }
  if (e.target.closest('#custQtyPlus') && state.customizer) { state.customizer.qty += 1; renderCustomizerOptions(); return; }
  if (e.target.closest('#custQtyMinus') && state.customizer) { state.customizer.qty = Math.max(1, state.customizer.qty - 1); renderCustomizerOptions(); return; }
  if (e.target.closest('#confirmCustomAddBtn')) { commitCustomItemToCart(); return; }
  if (e.target.closest('#bannerOpenTrackerBtn')) { openTrackerModal(); return; }
  if (e.target.closest('#closeTrackerBtn') || e.target.id === 'trackerModal') { document.getElementById('trackerModal').classList.add('hidden'); return; }
  if (e.target.closest('#resetFiltersBtn')) { state.activeCategory = 'all'; state.searchQuery = ''; document.getElementById('menuSearchInput').value = ''; renderCategoryFilters(); renderMenu(); if (window.lucide) window.lucide.createIcons(); initRevealObserver(); return; }
  if (e.target.closest('#backToStep1Btn')) { document.getElementById('authStep2Form').classList.add('hidden'); document.getElementById('authStep1Form').classList.remove('hidden'); return; }
  if (e.target.closest('#logoutBtn')) { state.user = null; safeWrite(MN_STORAGE_KEYS.user, null); document.getElementById('authModal').classList.add('hidden'); showToast('تم تسجيل الخروج'); renderAll(); return; }

  if (e.target.closest('#removeAppliedOfferBtn')) { state.appliedOfferId = null; renderCartAndHistory(); showToast('تمت إزالة العرض'); return; }
  const ao = e.target.closest('[data-apply-offer]'); if (ao) { applyOfferAction(ao.getAttribute('data-apply-offer'), ao); return; }
  const fj = e.target.closest('[data-film-jump]'); if (fj) { jumpToFilmScene(Number(fj.getAttribute('data-film-jump'))); return; }
  const qmCat = e.target.closest('[data-qm-cat]'); if (qmCat) { state.quickMenuCategory = qmCat.getAttribute('data-qm-cat'); renderQuickMenu(); return; }
  const qAdd = e.target.closest('[data-quick-add]'); if (qAdd) { quickAddItem(qAdd.getAttribute('data-quick-add'), qAdd); return; }
  const regBtn = e.target.closest('[data-select-region]'); if (regBtn) { selectRegion(regBtn.getAttribute('data-select-region')); return; }
  const custBtn = e.target.closest('[data-customize]'); if (custBtn) { openCustomizer(custBtn.getAttribute('data-customize')); return; }
  const g1Btn = e.target.closest('[data-cust-g1]'); if (g1Btn && state.customizer) { state.customizer.g1 = g1Btn.getAttribute('data-cust-g1'); renderCustomizerOptions(); return; }
  const exBtn = e.target.closest('[data-cust-extra]');
  if (exBtn && state.customizer) {
    const id = exBtn.getAttribute('data-cust-extra'), idx = state.customizer.extras.indexOf(id);
    if (idx >= 0) state.customizer.extras.splice(idx, 1); else state.customizer.extras.push(id);
    renderCustomizerOptions(); return;
  }
  const cartAct = e.target.closest('[data-cart-action]'); if (cartAct) { updateCartLineQty(decodeURIComponent(cartAct.getAttribute('data-key')), cartAct.getAttribute('data-cart-action') === 'add' ? 1 : -1); return; }
  const fBtn = e.target.closest('[data-fulfill]'); if (fBtn) { state.fulfillment = fBtn.getAttribute('data-fulfill'); renderCartAndHistory(); if (window.lucide) window.lucide.createIcons(); return; }
  const pBtn = e.target.closest('[data-payment]'); if (pBtn) { state.paymentMethod = pBtn.getAttribute('data-payment'); renderCartAndHistory(); if (window.lucide) window.lucide.createIcons(); return; }
  const cBtn = e.target.closest('[data-cat]'); if (cBtn) { state.activeCategory = cBtn.getAttribute('data-cat'); renderCategoryFilters(); renderMenu(); if (window.lucide) window.lucide.createIcons(); initRevealObserver(); return; }
  const bBtn = e.target.closest('[data-branch]'); if (bBtn) { state.activeBranchId = bBtn.getAttribute('data-branch'); renderRegionsAndBranches(); if (window.lucide) window.lucide.createIcons(); return; }
  const oBtn = e.target.closest('[data-open-order]'); if (oBtn) { closeCart(); openTrackerModal(oBtn.getAttribute('data-open-order')); return; }
});

document.getElementById('menuSearchInput').addEventListener('input', (e) => { state.searchQuery = e.target.value; renderMenu(); if (window.lucide) window.lucide.createIcons(); initRevealObserver(); });
document.getElementById('quickMenuSearchInput').addEventListener('input', (e) => { state.quickMenuQuery = e.target.value; renderQuickMenu(); });
document.getElementById('cartBranchSelect').addEventListener('change', (e) => { state.activeBranchId = e.target.value; renderRegionsAndBranches(); if (window.lucide) window.lucide.createIcons(); });

document.getElementById('authStep1Form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const name = document.getElementById('authNameInput').value.trim();
  const phone = document.getElementById('authPhoneInput').value.replace(/\s+/g, '');
  const email = document.getElementById('authEmailInput').value.trim();
  const errEl = document.getElementById('authStep1Error');
  if (!/^05\d{8}$/.test(phone)) { errEl.textContent = 'أدخل رقم جوال سعودي صحيح يبدأ بـ 05 (10 أرقام)'; errEl.classList.remove('hidden'); return; }
  errEl.classList.add('hidden');
  await sendResendOtp(name, phone, email);
});

document.getElementById('authStep2Form').addEventListener('submit', (e) => {
  e.preventDefault();
  const entered = document.getElementById('otpInput').value.trim();
  if (!state.pendingAuth || !/^\d{4}$/.test(entered) || (state.pendingAuth.deliveredExternally && entered !== state.pendingAuth.code)) {
    document.getElementById('otpError').classList.remove('hidden'); return;
  }
  state.user = { name: state.pendingAuth.name, phone: state.pendingAuth.phone, email: state.pendingAuth.email };
  safeWrite(MN_STORAGE_KEYS.user, state.user);
  ensureWelcomePoints(state.user);
  state.pendingAuth = null;
  document.getElementById('authModal').classList.add('hidden');
  showToast(`حياك الله يا ${state.user.name} — تم تفعيل حسابك بـ +100 نقطة ترحيبية!`);
  renderAll();
  if (state.pendingCheckoutAfterAuth) { state.pendingCheckoutAfterAuth = false; openCart(); }
});

try { renderAll(); initHeroParallax(); initMotionFilmDirector(); } catch (e) { console.error(e); }
startAdaptiveSplash();
