/* Mama Noura KSA — Executive Offers, Announcements & Smart Auto-Suggest Engine */
(function (global) {
  const KEYS = {
    offers: 'mn_ksa_offers_v1',
    announcements: 'mn_ksa_announcements_v1',
    settings: 'mn_ksa_offer_settings_v1',
  };

  const DEFAULT_OFFERS = [
    {
      id: 'off-shawarma-box',
      title: 'باقة سهرة ماما نورة',
      desc: '2 ساندوتش شاورما دجاج + بطاطس مقلية + عصير فراولة طازج بسعر عرض خاص',
      type: 'bundle',
      price: 24,
      oldPrice: 34,
      discountValue: 10,
      minOrder: 0,
      code: 'SAHRA24',
      img: 'assets/menu/shawarma-chicken-dish.webp',
      active: true,
      featured: true,
      usageCount: 342,
      badge: 'الأكثر استخداماً',
    },
    {
      id: 'off-grills-15',
      title: 'خصم 15% على المشاوي والطلبات فوق 60 ر.س',
      desc: 'وفّر 15% فوراً على فاتورتك عند الطلب بقيمة 60 ريال أو أكثر من جميع الفروع',
      type: 'percent',
      price: 0,
      oldPrice: 0,
      discountValue: 15,
      minOrder: 60,
      code: 'GRILL15',
      img: 'assets/menu/grills-mixed-dish.webp',
      active: true,
      featured: true,
      usageCount: 218,
      badge: 'أفضل توفير',
    },
    {
      id: 'off-broasted-duo',
      title: 'عرض بروستد ماما نورة الذهبي + عصير طازج',
      desc: 'وجبة بروستد ذهبي مقرمش مع بطاطس وثومية + عصير رمان أو فراولة طازج',
      type: 'bundle',
      price: 31,
      oldPrice: 36,
      discountValue: 5,
      minOrder: 0,
      code: 'BROAST31',
      img: 'assets/menu/broasted-golden.webp',
      active: true,
      featured: true,
      usageCount: 184,
      badge: 'عرض اليوم',
    },
    {
      id: 'off-save-10',
      title: 'خصم فوري 10 ريال على الطلبات فوق 80 ر.س',
      desc: 'خصم مباشر 10 ريال للطلبات العائلية في الرياض والمنطقة الشرقية',
      type: 'fixed',
      price: 0,
      oldPrice: 0,
      discountValue: 10,
      minOrder: 80,
      code: 'MN10',
      img: 'assets/menu/juice-strawberry.webp',
      active: true,
      featured: false,
      usageCount: 129,
      badge: 'خصم فوري',
    },
  ];

  const DEFAULT_ANNOUNCEMENTS = [
    {
      id: 'ann-1',
      text: 'عروض ماما نورة مفعّلة الآن — خصم 15% للطلبات فوق 60 ر.س + 100 نقطة ترحيبية عند التسجيل',
      theme: 'blue',
      active: true,
    },
  ];

  const DEFAULT_SETTINGS = { autoSuggestEnabled: true };

  function readJson(k, fb) {
    try {
      const r = localStorage.getItem(k);
      return r ? JSON.parse(r) : fb;
    } catch (e) {
      return fb;
    }
  }
  function writeJson(k, v) {
    try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {}
    try {
      const ch = new BroadcastChannel('mama_noura_ksa_orders');
      ch.postMessage({ type: 'OFFERS_UPDATED' });
      ch.close();
    } catch (e) {}
  }

  function getOffers() {
    const list = readJson(KEYS.offers, null);
    if (!Array.isArray(list) || list.length === 0) {
      writeJson(KEYS.offers, DEFAULT_OFFERS);
      return DEFAULT_OFFERS.map((o) => ({ ...o }));
    }
    return list;
  }

  function saveOffers(list) {
    writeJson(KEYS.offers, list);
  }

  function getActiveOffers() {
    return getOffers().filter((o) => o.active);
  }

  function getTopOffers(limit) {
    const active = getActiveOffers().slice().sort((a, b) => {
      if (Boolean(b.featured) !== Boolean(a.featured)) return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
      return (Number(b.usageCount) || 0) - (Number(a.usageCount) || 0);
    });
    return limit ? active.slice(0, limit) : active;
  }

  function calcOfferDiscount(offer, subtotal) {
    if (!offer || !offer.active) return 0;
    const sub = Number(subtotal) || 0;
    if (offer.minOrder && sub < offer.minOrder) return 0;
    if (offer.type === 'percent') return Math.round((sub * (Number(offer.discountValue) || 0)) / 100);
    if (offer.type === 'fixed') return Math.min(sub, Number(offer.discountValue) || 0);
    return 0;
  }

  function getBestAutoOffer(subtotal) {
    const settings = getSettings();
    if (!settings.autoSuggestEnabled) return null;
    const active = getActiveOffers();
    if (!active.length) return null;
    const sub = Number(subtotal) || 0;

    // If cart has items, find the highest-saving eligible discount offer first
    if (sub > 0) {
      let bestDisc = null, bestVal = 0;
      active.forEach((o) => {
        if (o.type === 'percent' || o.type === 'fixed') {
          const d = calcOfferDiscount(o, sub);
          if (d > bestVal) { bestVal = d; bestDisc = o; }
        }
      });
      if (bestDisc) return { offer: bestDisc, savingSar: bestVal, mode: 'discount' };
    }

    // Otherwise recommend the #1 top/most-used active offer
    const top = getTopOffers(1)[0];
    if (!top) return null;
    const saving = top.type === 'bundle'
      ? Math.max(0, (Number(top.oldPrice) || 0) - (Number(top.price) || 0))
      : Number(top.discountValue) || 0;
    return { offer: top, savingSar: saving, mode: top.type };
  }

  function incrementOfferUsage(offerId) {
    const list = getOffers();
    const target = list.find((o) => o.id === offerId);
    if (target) {
      target.usageCount = (Number(target.usageCount) || 0) + 1;
      saveOffers(list);
    }
  }

  function getAnnouncements() {
    const list = readJson(KEYS.announcements, null);
    if (!Array.isArray(list)) {
      writeJson(KEYS.announcements, DEFAULT_ANNOUNCEMENTS);
      return DEFAULT_ANNOUNCEMENTS.map((a) => ({ ...a }));
    }
    return list;
  }

  function saveAnnouncements(list) {
    writeJson(KEYS.announcements, list);
  }

  function getSettings() {
    const s = readJson(KEYS.settings, null);
    return s && typeof s === 'object' ? { ...DEFAULT_SETTINGS, ...s } : { ...DEFAULT_SETTINGS };
  }

  function saveSettings(s) {
    writeJson(KEYS.settings, { ...DEFAULT_SETTINGS, ...s });
  }

  global.MamaOffers = {
    KEYS,
    getOffers,
    saveOffers,
    getActiveOffers,
    getTopOffers,
    calcOfferDiscount,
    getBestAutoOffer,
    incrementOfferUsage,
    getAnnouncements,
    saveAnnouncements,
    getSettings,
    saveSettings,
  };
})(window);
