/* Mama Noura KSA — Cashier POS, Flexible QR Points Discount & Mada Terminal */
(function (global) {
  function getBranches() { return typeof MN_BRANCHES !== 'undefined' ? MN_BRANCHES : []; }
  function getRegions() { return typeof MN_REGIONS !== 'undefined' ? MN_REGIONS : []; }
  function getMenuItems() { return typeof MN_MENU_ITEMS !== 'undefined' ? MN_MENU_ITEMS : []; }
  function getCategories() { return typeof MN_CATEGORIES !== 'undefined' ? MN_CATEGORIES : []; }

  const posState = {
    branchId: '', category: 'all', search: '',
    cart: [], linkedCustomer: null, redeemPoints: 0,
    paymentMethod: 'مدى (صرافة)', camActive: false, qrScanner: null,
  };

  function ensureBranch() { const b = getBranches(); if (!posState.branchId && b.length) posState.branchId = b[0].id; }
  function getSubtotal() { return posState.cart.reduce((s, l) => s + l.unitPrice * l.qty, 0); }

  function computeTotals() {
    const subtotal = getSubtotal();
    let availPts = 0, maxRedeemPts = 0, redeemPts = 0, discountSar = 0;
    if (posState.linkedCustomer && global.MamaLoyalty) {
      const sum = MamaLoyalty.getCustomerSummary(posState.linkedCustomer.phone);
      availPts = sum.balance;
      maxRedeemPts = Math.floor(Math.min(availPts, Math.floor(subtotal) * 100) / 100) * 100;
      if (posState.redeemPoints > maxRedeemPts) posState.redeemPoints = maxRedeemPts;
      redeemPts = Math.max(0, Math.floor(posState.redeemPoints / 100) * 100);
      discountSar = Math.floor(redeemPts / 100);
    } else posState.redeemPoints = 0;
    const netTotal = Math.max(0, subtotal - discountSar);
    const earnPts = (posState.linkedCustomer && global.MamaLoyalty && netTotal > 0) ? MamaLoyalty.calculateOrderPoints(netTotal).total : 0;
    return { subtotal, availPts, maxRedeemPts, redeemPts, discountSar, netTotal, earnPts };
  }

  function addItem(itemId) {
    const item = getMenuItems().find((m) => m.id === itemId); if (!item) return;
    const key = item.id;
    const ex = posState.cart.find((l) => l.key === key);
    if (ex) ex.qty += 1;
    else posState.cart.push({ key, itemId: item.id, name: item.name, img: item.img, unitPrice: item.price, qty: 1, optionLabel: 'قياسي', extraLabels: [], note: '' });
    renderPosPanel();
  }

  function updateQty(key, d) {
    const idx = posState.cart.findIndex((l) => l.key === key); if (idx === -1) return;
    posState.cart[idx].qty += d;
    if (posState.cart[idx].qty <= 0) posState.cart.splice(idx, 1);
    renderPosPanel();
  }

  function stopPosCamera() {
    if (posState.qrScanner && posState.camActive) {
      posState.qrScanner.stop().catch(() => {}).finally(() => {
        posState.camActive = false;
        const w = document.getElementById('posCameraWrap'), lbl = document.getElementById('posCamBtnLabel');
        if (w) w.classList.add('hidden');
        if (lbl) lbl.textContent = 'تصوير QR';
      });
    }
  }

  function linkCustomer(rawCode) {
    const val = String(rawCode || '').trim(), fb = document.getElementById('posScanStatus');
    if (!val || !global.MamaLoyalty) return;
    let phone = null;
    const ver = MamaLoyalty.verifyMemberCode(val);
    if (ver) phone = ver.phone;
    else if (/^05\d{8}$/.test(val.replace(/\s+/g, ''))) phone = val.replace(/\s+/g, '');
    else {
      if (fb) { fb.textContent = 'رمز QR أو رقم غير صالح.'; fb.className = 'rounded-xl p-2 text-xs font-bold bg-rose-50 border border-rose-200 text-rose-700'; fb.classList.remove('hidden'); }
      return;
    }
    const orders = typeof global.getMnCashierOrders === 'function' ? global.getMnCashierOrders() : [];
    const found = orders.find((o) => o.customerPhone === phone);
    const sum = MamaLoyalty.getCustomerSummary(phone);
    const name = (found && found.customerName) || (sum.history[0] && sum.history[0].customerName) || 'عميل التطبيق';
    posState.linkedCustomer = { phone, name, memberCode: sum.memberCode };
    posState.redeemPoints = 0;
    renderPosPanel();
  }

  function showMadaModal(order, madaRef) {
    const modal = document.getElementById('madaTerminalModal'), body = document.getElementById('madaTerminalBody');
    if (!modal || !body) return;
    modal.classList.remove('hidden');
    body.innerHTML = `<div class="text-center space-y-4 py-4"><div class="w-16 h-16 mx-auto rounded-2xl bg-mnLight text-mnBlue flex items-center justify-center animate-pulse"><i data-lucide="credit-card" class="w-8 h-8"></i></div><div><p class="text-xs font-bold text-slate-500">جاري إرسال المبلغ للصرافة (${order.payment})</p><p class="text-4xl font-black text-mnBlue mt-2 tabular-nums">${order.total.toFixed(2)} <span class="text-base">ر.س</span></p></div></div>`;
    if (global.lucide) global.lucide.createIcons();
    setTimeout(() => {
      body.innerHTML = `<div class="text-center space-y-4 py-3"><div class="w-16 h-16 mx-auto rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center"><i data-lucide="check-circle-2" class="w-9 h-9"></i></div><div><h4 class="text-xl font-black text-emerald-700">تمت العملية بنجاح</h4><p class="text-xs text-slate-500">رقم الطلب: <strong class="text-slate-900">#${order.id}</strong> • مرجع: <strong dir="ltr" class="text-mnBlue">${madaRef}</strong></p></div><div class="rounded-2xl bg-slate-50 border border-slate-200 p-4 text-xs space-y-1.5 text-start"><div class="flex justify-between"><span>المدفوع بالصرافة:</span><strong class="text-slate-900">${order.total.toFixed(2)} ر.س</strong></div>${order.pointsDiscountSar > 0 ? `<div class="flex justify-between"><span>خصم النقاط:</span><strong class="text-emerald-700">-${order.pointsDiscountSar} ر.س (${order.pointsRedeemed} نقطة)</strong></div>` : ''}<div class="flex justify-between"><span>الحساب:</span><strong class="text-mnBlue">${order.customerPhone !== 'walkin' ? `مسجل للعميل (+${order.pointsAwardedAmount} نقطة)` : 'عميل مباشر بدون تطبيق'}</strong></div></div><button id="closeMadaDoneBtn" type="button" class="w-full py-3 rounded-xl bg-mnBlue text-white font-black text-sm cursor-pointer">إغلاق</button></div>`;
      if (global.lucide) global.lucide.createIcons();
      const btn = document.getElementById('closeMadaDoneBtn'); if (btn) btn.onclick = () => modal.classList.add('hidden');
    }, 750);
  }

  function submitPosOrder() {
    if (!posState.cart.length) return;
    ensureBranch();
    const { subtotal, redeemPts, discountSar, netTotal, earnPts } = computeTotals();
    const branch = getBranches().find((b) => b.id === posState.branchId) || getBranches()[0];
    const reg = getRegions().find((r) => r.id === branch.regionId) || getRegions()[0];
    const now = new Date(), isoDate = now.toISOString().slice(0, 10);
    const orderNum = `POS-${Math.floor(1000 + Math.random() * 9000)}`, madaRef = `MD-${Math.floor(100000 + Math.random() * 900000)}`;
    const hasApp = Boolean(posState.linkedCustomer), custPhone = hasApp ? posState.linkedCustomer.phone : 'walkin', custName = hasApp ? posState.linkedCustomer.name : 'عميل مباشر (كاشير)';

    if (hasApp && redeemPts > 0 && global.MamaLoyalty) {
      const rtx = MamaLoyalty.recordTransaction({ phone: custPhone, customerName: custName, delta: -redeemPts, type: 'redeem', orderId: orderNum, reason: `خصم QR كاشير #${orderNum} (-${discountSar} ر.س)` });
      if (!rtx.ok) { alert(rtx.error || 'تعذر خصم النقاط'); return; }
    }
    let awarded = 0;
    if (hasApp && earnPts > 0 && global.MamaLoyalty) {
      const etx = MamaLoyalty.recordTransaction({ phone: custPhone, customerName: custName, delta: earnPts, type: 'earn_pickup', orderId: orderNum, reason: `نقاط طلب كاشير #${orderNum} (${netTotal} ر.س)` });
      if (etx.ok) awarded = earnPts;
    }

    const newOrder = {
      id: orderNum, source: 'pos', madaRef, isoDate, year: now.getFullYear(), month: now.getMonth() + 1,
      createdAt: now.toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' }),
      regionId: reg.id, regionName: reg.name, branchId: branch.id, branchName: branch.name,
      customerName: custName, customerPhone: custPhone, customerEmail: '', memberCode: hasApp ? posState.linkedCustomer.memberCode : '',
      fulfillment: 'pickup', address: 'طلب مباشر بالكاشير', coords: null, payment: posState.paymentMethod, notes: `مرجع الصرافة: ${madaRef}`,
      items: posState.cart.map((l) => ({ ...l })), subtotal, pointsRedeemed: redeemPts, pointsDiscountSar: discountSar,
      expectedPoints: earnPts, pointsAwarded: awarded > 0, pointsAwardedAmount: awarded, total: netTotal, status: 'completed',
    };
    if (typeof global.appendMnCashierOrder === 'function') global.appendMnCashierOrder(newOrder);
    posState.cart = []; posState.linkedCustomer = null; posState.redeemPoints = 0; stopPosCamera();
    renderPosPanel(); showMadaModal(newOrder, madaRef);
  }

  function renderPosPanel() {
    const host = document.getElementById('posPanel'); if (!host) return;
    ensureBranch();
    const { subtotal, availPts, maxRedeemPts, redeemPts, discountSar, netTotal, earnPts } = computeTotals();
    const q = posState.search.trim().toLowerCase();
    const items = getMenuItems().filter((it) => (posState.category === 'all' || it.category === posState.category) && (!q || `${it.name} ${it.en}`.toLowerCase().includes(q)));

    host.innerHTML = `<div class="grid lg:grid-cols-12 gap-5 items-start">
      <div class="lg:col-span-7 bg-white rounded-3xl border border-slate-200 p-4 sm:p-5 space-y-4 shadow-sm">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div><h2 class="text-base sm:text-lg font-black text-slate-900">نقطة البيع — تسجيل طلب مباشر</h2><p class="text-xs text-slate-500">لكل عميل (بتطبيق ورمز QR أو بدون تطبيق).</p></div>
          <select id="posBranchSelect" class="px-3 py-2 rounded-xl bg-slate-50 border border-slate-300 text-xs font-bold text-slate-800 max-w-[220px]">${getBranches().map((b) => `<option value="${b.id}" ${b.id === posState.branchId ? 'selected' : ''}>${b.name}</option>`).join('')}</select>
        </div>
        <div class="flex flex-wrap gap-2">
          <input id="posSearchInput" type="search" value="${posState.search}" placeholder="بحث في منيو ماما نورة (52 صنف)..." class="flex-1 min-w-[180px] px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-300 text-xs text-slate-900" />
        </div>
        <div class="flex items-center gap-1.5 overflow-x-auto pb-1">${getCategories().map((c) => `<button type="button" data-pos-cat="${c.id}" class="px-3 py-1.5 rounded-xl text-xs font-extrabold whitespace-nowrap cursor-pointer ${posState.category === c.id ? 'bg-mnBlue text-white' : 'bg-slate-100 text-slate-600'}">${c.label}</button>`).join('')}</div>
        <div class="grid grid-cols-2 sm:grid-cols-3 gap-2.5 max-h-[520px] overflow-y-auto pe-1">${items.map((it) => `<button type="button" data-pos-add="${it.id}" class="p-2.5 rounded-2xl bg-slate-50 hover:bg-mnLight border border-slate-200 hover:border-mnBlue text-start transition-all cursor-pointer flex flex-col justify-between gap-2"><div class="flex items-center gap-2"><img src="${it.img}" alt="${it.name}" class="w-11 h-10 rounded-lg object-cover shrink-0 border border-slate-200" /><span class="text-xs font-extrabold text-slate-900 line-clamp-2">${it.name}</span></div><div class="flex items-center justify-between pt-1 border-t border-slate-200/70"><span class="text-sm font-black text-mnBlue">${it.price} ر.س</span><span class="w-6 h-6 rounded-lg bg-mnBlue text-white flex items-center justify-center font-black text-xs">+</span></div></button>`).join('')}</div>
      </div>

      <div class="lg:col-span-5 bg-white rounded-3xl border border-slate-200 p-4 sm:p-5 space-y-4 shadow-sm">
        <div class="flex items-center justify-between"><h3 class="text-base font-black text-slate-900">الفاتورة الحالية</h3>${posState.cart.length ? `<button id="posClearCartBtn" type="button" class="text-xs text-rose-600 font-bold cursor-pointer">مسح</button>` : ''}</div>
        <div class="rounded-2xl bg-slate-50 border ${posState.linkedCustomer ? 'border-emerald-400' : 'border-slate-200'} p-3.5 space-y-2.5">
          <div class="flex items-center justify-between gap-2"><span class="text-xs font-black text-slate-900">هل لدى العميل تطبيق؟ (اختياري)</span>${posState.linkedCustomer ? `<button id="posUnlinkCustBtn" type="button" class="text-[11px] font-bold text-rose-600 cursor-pointer">إزالة</button>` : `<button id="posCamBtn" type="button" class="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-mnBlue text-white text-[11px] font-black cursor-pointer"><i data-lucide="camera" class="w-3.5 h-3.5"></i><span id="posCamBtnLabel">تصوير QR</span></button>`}</div>
          <div id="posCameraWrap" class="hidden rounded-xl overflow-hidden border border-slate-300 bg-black p-1"><div id="posCameraReader" class="w-full min-h-[180px]"></div></div>
          ${posState.linkedCustomer ? `<div class="space-y-2"><div class="flex items-center justify-between text-xs"><div><p class="font-black text-emerald-700">${posState.linkedCustomer.name}</p><p dir="ltr" class="text-[11px] text-slate-500 text-end">${posState.linkedCustomer.memberCode}</p></div><div class="text-end"><span class="block text-sm font-black text-mnBlue tabular-nums">${availPts} نقطة</span><span class="text-[11px] text-slate-500">تساوي ${Math.floor(availPts / 100)} ر.س</span></div></div>${maxRedeemPts >= 100 ? `<div class="rounded-xl bg-emerald-50 border border-emerald-200 p-2.5 space-y-2"><div class="flex justify-between text-xs"><span class="font-extrabold text-emerald-800">كم يبي العميل يستخدم؟</span><span class="font-black text-slate-900">خصم ${discountSar} ر.س</span></div><div class="flex items-center gap-1.5"><button id="posPtsMinusBtn" type="button" class="w-8 h-8 rounded-lg bg-white border border-slate-300 font-black cursor-pointer">-</button><input id="posPtsInput" type="number" min="0" max="${maxRedeemPts}" step="100" value="${redeemPts}" class="flex-1 px-2 py-1.5 rounded-lg bg-white border border-slate-300 text-center text-xs font-black" /><button id="posPtsPlusBtn" type="button" class="w-8 h-8 rounded-lg bg-white border border-slate-300 font-black cursor-pointer">+</button><button id="posPtsUseAllBtn" type="button" class="px-2.5 py-1.5 rounded-lg bg-emerald-600 text-white text-[11px] font-black cursor-pointer">الكل (${Math.floor(maxRedeemPts/100)} ر.س)</button></div></div>` : `<p class="text-[11px] text-slate-500">الرصيد أقل من 100 نقطة — ستُضاف نقاط الفاتورة لرصيده.</p>`}</div>` : `<form id="posScanForm" class="flex gap-1.5"><input id="posScanInput" type="text" dir="ltr" placeholder="امسح QR أو اكتب الجوال..." class="flex-1 px-3 py-2 rounded-xl bg-white border border-slate-300 text-xs text-end" /><button type="submit" class="px-3 py-2 rounded-xl bg-slate-900 text-white text-xs font-black cursor-pointer">ربط</button></form>`}
          <div id="posScanStatus" class="hidden"></div>
        </div>
        <div class="space-y-2 max-h-48 overflow-y-auto">${posState.cart.length === 0 ? `<div class="py-8 text-center text-xs text-slate-400 rounded-2xl bg-slate-50 border border-slate-200">اختر الأصناف من القائمة</div>` : posState.cart.map((l) => `<div class="rounded-xl bg-slate-50 border border-slate-200 p-2.5 flex items-center justify-between gap-2 text-xs"><span class="font-extrabold text-slate-900 truncate">${l.name}</span><div class="flex items-center gap-2 shrink-0"><span class="font-black text-mnBlue">${l.unitPrice * l.qty} ر.س</span><div class="inline-flex items-center gap-1 bg-white border border-slate-200 rounded-lg p-0.5"><button type="button" data-pos-qty="1" data-pos-key="${encodeURIComponent(l.key)}" class="w-6 h-6 rounded bg-mnBlue text-white font-black cursor-pointer">+</button><span class="min-w-[18px] text-center font-black">${l.qty}</span><button type="button" data-pos-qty="-1" data-pos-key="${encodeURIComponent(l.key)}" class="w-6 h-6 rounded bg-slate-100 font-black cursor-pointer">-</button></div></div></div>`).join('')}</div>
        <div class="rounded-2xl bg-mnLight border border-sky-200 p-4 space-y-3">
          <div class="grid grid-cols-3 gap-1.5">${['مدى (صرافة)', 'Apple Pay', 'كاش'].map((pm) => `<button type="button" data-pos-pay="${pm}" class="py-2 rounded-xl text-[11px] font-extrabold border cursor-pointer ${posState.paymentMethod === pm ? 'bg-mnBlue text-white border-mnBlue' : 'bg-white border-slate-300 text-slate-600'}">${pm}</button>`).join('')}</div>
          <div class="space-y-1 text-xs pt-1 border-t border-sky-200">
            <div class="flex justify-between text-slate-600"><span>المجموع</span><span>${subtotal} ر.س</span></div>
            ${discountSar > 0 ? `<div class="flex justify-between text-emerald-700 font-black"><span>خصم النقاط (${redeemPts})</span><span>-${discountSar} ر.س</span></div>` : ''}
            ${posState.linkedCustomer && earnPts > 0 ? `<div class="flex justify-between text-mnBlue font-bold"><span>نقاط مكتسبة</span><span>+${earnPts} نقطة</span></div>` : ''}
            <div class="flex items-center justify-between pt-2 border-t border-sky-200"><span class="text-sm font-black text-slate-900">المطلوب للصرافة</span><span class="text-2xl font-black text-mnBlue tabular-nums">${netTotal.toFixed(2)} ر.س</span></div>
          </div>
          <button id="posSendMadaBtn" type="button" ${posState.cart.length === 0 ? 'disabled' : ''} class="w-full py-3.5 rounded-xl bg-mnBlue hover:bg-mnDark disabled:opacity-40 text-white font-black text-sm cursor-pointer flex items-center justify-center gap-2"><i data-lucide="credit-card" class="w-4 h-4"></i><span>إرسال ${netTotal.toFixed(2)} ر.س للصرافة وإتمام الطلب</span></button>
        </div>
      </div>
    </div>`;

    const br = document.getElementById('posBranchSelect'); if (br) br.onchange = (e) => { posState.branchId = e.target.value; };
    const sr = document.getElementById('posSearchInput'); if (sr) sr.oninput = (e) => { posState.search = e.target.value; renderPosPanel(); const n = document.getElementById('posSearchInput'); if (n) { n.focus(); n.setSelectionRange(n.value.length, n.value.length); } };
    const cl = document.getElementById('posClearCartBtn'); if (cl) cl.onclick = () => { posState.cart = []; renderPosPanel(); };
    const ul = document.getElementById('posUnlinkCustBtn'); if (ul) ul.onclick = () => { posState.linkedCustomer = null; posState.redeemPoints = 0; renderPosPanel(); };
    const sf = document.getElementById('posScanForm'); if (sf) sf.onsubmit = (e) => { e.preventDefault(); linkCustomer(document.getElementById('posScanInput').value); };
    const pm = document.getElementById('posPtsMinusBtn'); if (pm) pm.onclick = () => { posState.redeemPoints = Math.max(0, posState.redeemPoints - 100); renderPosPanel(); };
    const pp = document.getElementById('posPtsPlusBtn'); if (pp) pp.onclick = () => { posState.redeemPoints = Math.min(maxRedeemPts, posState.redeemPoints + 100); renderPosPanel(); };
    const pa = document.getElementById('posPtsUseAllBtn'); if (pa) pa.onclick = () => { posState.redeemPoints = maxRedeemPts; renderPosPanel(); };
    const pi = document.getElementById('posPtsInput'); if (pi) pi.onchange = (e) => { posState.redeemPoints = Math.max(0, Math.min(maxRedeemPts, Math.floor(Number(e.target.value || 0) / 100) * 100)); renderPosPanel(); };
    const cb = document.getElementById('posCamBtn');
    if (cb) cb.onclick = () => {
      if (posState.camActive) { stopPosCamera(); return; }
      if (!global.Html5Qrcode) return;
      document.getElementById('posCameraWrap').classList.remove('hidden');
      if (!posState.qrScanner) posState.qrScanner = new Html5Qrcode('posCameraReader');
      posState.qrScanner.start({ facingMode: 'environment' }, { fps: 10, qrbox: { width: 220, height: 140 } }, (txt) => { stopPosCamera(); linkCustomer(txt); }, () => {}).then(() => { posState.camActive = true; const lbl = document.getElementById('posCamBtnLabel'); if (lbl) lbl.textContent = 'إيقاف'; }).catch(() => { document.getElementById('posCameraWrap').classList.add('hidden'); });
    };
    const mb = document.getElementById('posSendMadaBtn'); if (mb) mb.onclick = submitPosOrder;
    if (global.lucide) global.lucide.createIcons();
  }

  document.addEventListener('click', (e) => {
    const a = e.target.closest('[data-pos-add]'); if (a) { addItem(a.getAttribute('data-pos-add')); return; }
    const q = e.target.closest('[data-pos-qty]'); if (q) { updateQty(decodeURIComponent(q.getAttribute('data-pos-key')), Number(q.getAttribute('data-pos-qty'))); return; }
    const c = e.target.closest('[data-pos-cat]'); if (c) { posState.category = c.getAttribute('data-pos-cat'); renderPosPanel(); return; }
    const p = e.target.closest('[data-pos-pay]'); if (p) { posState.paymentMethod = p.getAttribute('data-pos-pay'); renderPosPanel(); return; }
  });

  global.MamaPos = { renderPosPanel, stopPosCamera, showMadaModal };
})(window);
