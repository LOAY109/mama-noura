const MN_REGIONS = [
  { id: 'riyadh', name: 'منطقة الرياض', shortName: 'الرياض', subtitle: '8 فروع في الرياض', center: [24.7136, 46.6753] },
  { id: 'eastern', name: 'المنطقة الشرقية', shortName: 'الشرقية', subtitle: 'فرعا الدمام والخبر', center: [26.3927, 50.0916] },
];

const MN_BRANCHES = [
  {
    id: 'riyadh-sulimaniyah', regionId: 'riyadh', name: 'فرع السليمانية (شارع الضباب)',
    address: 'شارع الضباب — السليمانية، الرياض',
    hours: 'يومياً: 5:30 صباحاً – 3:00 فجراً',
    phoneDisplay: '011 462 8144', phoneHref: '0114628144',
    rating: '4.4', reviewsCount: '18,400+',
    mapsUrl: 'https://maps.app.goo.gl/rRWGURWdHo21z1bA7?g_st=ic',
    services: ['استلام من الفرع', 'جلسات عائلية', 'توصيل سريع', 'الرقم الموحد 920012026'],
  },
  {
    id: 'riyadh-rahmaniyah', regionId: 'riyadh', name: 'فرع الرحمانية (طريق الملك عبدالله)',
    address: 'طريق الملك عبدالله — الرحمانية، الرياض',
    hours: 'يومياً: 5:30 صباحاً – 3:00 فجراً',
    phoneDisplay: '011 470 8881', phoneHref: '0114708881',
    rating: '4.3', reviewsCount: '32,100+',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=ماما+نورة+الرحمانية+الرياض',
    services: ['استلام من الفرع', 'توصيل سريع', 'فطور يومي'],
  },
  {
    id: 'riyadh-rawdah', regionId: 'riyadh', name: 'فرع الروضة',
    address: 'حي الروضة، الرياض',
    hours: 'يومياً: 5:30 صباحاً – 3:00 فجراً',
    phoneDisplay: '011 278 7555', phoneHref: '0112787555',
    rating: '4.3', reviewsCount: '11,200+',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=ماما+نورة+الروضة+الرياض',
    services: ['استلام من الفرع', 'توصيل سريع', 'عصائر طازجة'],
  },
  {
    id: 'riyadh-suwaidi', regionId: 'riyadh', name: 'فرع السويدي',
    address: 'شارع عائشة بنت أبي بكر — السويدي، الرياض',
    hours: 'يومياً: 5:30 صباحاً – 3:00 فجراً',
    phoneDisplay: '011 266 6623', phoneHref: '0112666623',
    rating: '4.2', reviewsCount: '14,500+',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=ماما+نورة+السويدي+الرياض',
    services: ['استلام من الفرع', 'توصيل سريع', 'شاورما ومشاوي'],
  },
  {
    id: 'riyadh-nada', regionId: 'riyadh', name: 'فرع الندى',
    address: 'طريق الثمامة — حي الندى، الرياض',
    hours: 'يومياً: 5:30 صباحاً – 3:00 فجراً',
    phoneDisplay: '011 475 5553', phoneHref: '0114755553',
    rating: '4.3', reviewsCount: '9,800+',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=ماما+نورة+الندى+الرياض',
    services: ['استلام من الفرع', 'توصيل سريع', 'مواقف متوفرة'],
  },
  {
    id: 'riyadh-yarmouk', regionId: 'riyadh', name: 'فرع اليرموك',
    address: 'حي اليرموك، الرياض',
    hours: 'يومياً: 5:30 صباحاً – 3:00 فجراً',
    phoneDisplay: '011 236 9333', phoneHref: '0112369333',
    rating: '4.3', reviewsCount: '10,400+',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=ماما+نورة+اليرموك+الرياض',
    services: ['استلام من الفرع', 'توصيل سريع', 'جلسات مريحة'],
  },
  {
    id: 'riyadh-naseem', regionId: 'riyadh', name: 'فرع النسيم',
    address: 'طريق خريص — النسيم الغربي، الرياض',
    hours: 'يومياً: 5:30 صباحاً – 3:00 فجراً',
    phoneDisplay: '011 499 9961', phoneHref: '0114999961',
    rating: '4.2', reviewsCount: '8,900+',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=ماما+نورة+النسيم+الرياض',
    services: ['استلام من الفرع', 'توصيل سريع', 'بروستد ومشاوي'],
  },
  {
    id: 'riyadh-arid', regionId: 'riyadh', name: 'فرع العارض',
    address: 'حي العارض — شمال الرياض',
    hours: 'يومياً: 11:00 صباحاً – 3:00 فجراً',
    phoneDisplay: '011 450 2739', phoneHref: '0114502739',
    rating: '4.4', reviewsCount: '3,200+',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=ماما+نورة+العارض+الرياض',
    services: ['فرع جديد', 'استلام من الفرع', 'توصيل سريع'],
  },
  {
    id: 'eastern-dammam', regionId: 'eastern', name: 'فرع الدمام',
    address: 'طريق الملك فهد — حي أحد، الدمام',
    hours: 'يومياً: 11:00 صباحاً – 2:00 فجراً',
    phoneDisplay: '013 830 0905', phoneHref: '0138300905',
    rating: '4.1', reviewsCount: '6,100+',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=ماما+نورة+الدمام',
    services: ['استلام من الفرع', 'توصيل سريع', 'الرقم الموحد 920012026'],
  },
  {
    id: 'eastern-khobar', regionId: 'eastern', name: 'فرع الخبر',
    address: 'الشارع السادس عشر — الخبر',
    hours: 'يومياً: 11:00 صباحاً – 2:00 فجراً',
    phoneDisplay: '013 830 3003', phoneHref: '0138303003',
    rating: '4.2', reviewsCount: '4,600+',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=ماما+نورة+الخبر',
    services: ['استلام من الفرع', 'توصيل سريع', 'عصائر طازجة'],
  },
];

const MN_CATEGORIES = [
  { id: 'all', label: 'الكل (52)' },
  { id: 'shawarma', label: 'الشاورما' },
  { id: 'broasted', label: 'البروستد' },
  { id: 'grills', label: 'المشاوي' },
  { id: 'pies', label: 'الفطائر' },
  { id: 'falafel', label: 'الفلافل والبرجر' },
  { id: 'appetizers', label: 'المقبلات' },
  { id: 'juices', label: 'العصائر الطازجة' },
];

const MN_MENU_ITEMS = [
  // الشاورما (5)
  { id: 'shawarma-chicken-sw', name: 'ساندوتش شاورما الدجاج', en: 'Chicken Shawarma Sandwich', desc: 'شاورما دجاج متبلة على السيخ مع ثومية ماما نورة ومخلل', price: 8, cal: 369, category: 'shawarma', profile: 'sandwich', featured: true, badge: 'الأشهر بالمملكة', img: 'assets/menu/shawarma-chicken-sw.webp' },
  { id: 'shawarma-meat-sw', name: 'ساندوتش شاورما اللحم', en: 'Meat Shawarma Sandwich', desc: 'شرائح لحم طازج مشوي على السيخ مع طحينية وبقدونس', price: 9, cal: 287, category: 'shawarma', profile: 'sandwich', featured: false, img: 'assets/menu/shawarma-meat-sw.webp' },
  { id: 'shawarma-chicken-dish', name: 'صحن شاورما الدجاج', en: 'Chicken Shawarma Dish', desc: 'شاورما دجاج مع بطاطس مقلية وثومية ومخلل وخبز طازج', price: 30, cal: 1365, category: 'shawarma', profile: 'shawarma_dish', featured: true, badge: 'الأكثر طلباً', img: 'assets/menu/shawarma-chicken-dish.webp' },
  { id: 'shawarma-meat-dish', name: 'صحن شاورما اللحم', en: 'Meat Shawarma Dish', desc: 'صحن شاورما لحم طازج مع طحينية وسلطة وخبز', price: 35, cal: 892, category: 'shawarma', profile: 'shawarma_dish_meat', featured: false, img: 'assets/menu/shawarma-meat-dish.webp' },
  { id: 'shawarma-mix-dish', name: 'صحن شاورما مشكل', en: 'Mix Shawarma Dish', desc: 'تشكيلة شاورما دجاج ولحم مع ثومية وطحينية ومخلل', price: 50, cal: 1726, category: 'shawarma', profile: 'dish', featured: false, img: 'assets/menu/shawarma-mix-dish.webp' },

  // البروستد (2)
  { id: 'broasted-golden', name: 'بروستد ماما نورة الذهبي', en: 'Mama Noura Golden Broasted', desc: '4 قطع دجاج مقرمش ذهبي مع بطاطس وثومية وخبز (عادي أو حراق)', price: 28, cal: 1689, category: 'broasted', profile: 'broasted', featured: true, badge: 'ذهبي ومقرمش', img: 'assets/menu/broasted-golden.webp' },
  { id: 'broasted-wings', name: 'أجنحة الدجاج المقلية', en: 'Wings Chicken Broasted', desc: 'أجنحة دجاج مقرمشة مع بطاطس مقلية وصلصة الثوم', price: 22, cal: 1331, category: 'broasted', profile: 'broasted', featured: false, img: 'assets/menu/broasted-wings.webp' },

  // المشاوي (11)
  { id: 'grills-awsal-sw', name: 'ساندوتش أوصال', en: 'Awsal Sandwich', desc: 'قطع لحم مشوي على الفحم مع بقدونس وبصل وطحينية', price: 15, cal: 548, category: 'grills', profile: 'grill_sw', featured: false, img: 'assets/menu/grills-awsal-sw.webp' },
  { id: 'grills-chk-kabab-sw', name: 'ساندوتش كباب دجاج', en: 'Chicken Kabab Sandwich', desc: 'كباب دجاج مشوي على الفحم مع ثومية ومخلل', price: 15, cal: 488, category: 'grills', profile: 'grill_sw', featured: false, img: 'assets/menu/grills-chk-kabab-sw.webp' },
  { id: 'grills-meat-kabab-sw', name: 'ساندوتش كباب لحم', en: 'Meat Kabab Sandwich', desc: 'كباب لحم طازج مشوي على الفحم مع طحينية وبصل', price: 15, cal: 524, category: 'grills', profile: 'grill_sw', featured: false, img: 'assets/menu/grills-meat-kabab-sw.webp' },
  { id: 'grills-shish-sw', name: 'ساندوتش شيش طاووق', en: 'Shish Tawouk Sandwich', desc: 'شيش طاووق متبل مشوي على الفحم مع ثومية ومخلل', price: 16, cal: 702, category: 'grills', profile: 'grill_sw', featured: false, img: 'assets/menu/grills-shish-sw.webp' },
  { id: 'grills-awsal-dish', name: 'صحن أوصال', en: 'Awsal Dish', desc: 'أسياخ أوصال لحم مشوية على الفحم مع خضار مشوية وخبز', price: 45, cal: 903, category: 'grills', profile: 'grill_kilo', featured: false, img: 'assets/menu/grills-awsal-dish.webp' },
  { id: 'grills-chk-kabab-dish', name: 'صحن كباب دجاج', en: 'Chicken Kabab Dish', desc: 'أسياخ كباب دجاج مشوي على الفحم مع بطاطس وثومية', price: 45, cal: 941, category: 'grills', profile: 'grill_kilo', featured: false, img: 'assets/menu/grills-chk-kabab-dish.webp' },
  { id: 'grills-meat-kabab-dish', name: 'صحن كباب لحم', en: 'Meat Kabab Dish', desc: 'أسياخ كباب لحم مشوي على الفحم مع خضار مشوية وطحينية', price: 45, cal: 1150, category: 'grills', profile: 'grill_kilo', featured: false, img: 'assets/menu/grills-meat-kabab-dish.webp' },
  { id: 'grills-shish-dish', name: 'صحن شيش طاووق', en: 'Shish Tawouk Dish', desc: 'قطع صدور دجاج متبلة مشوية على الفحم مع ثومية وخبز', price: 32, cal: 556, category: 'grills', profile: 'shish_kilo', featured: false, img: 'assets/menu/grills-shish-dish.webp' },
  { id: 'grills-mixed-dish', name: 'صحن مشاوي مشكلة', en: 'Mixed Grill Plate', desc: 'تشكيلة أوصال وكباب لحم وكباب دجاج وشيش طاووق على الفحم', price: 46, cal: 759, category: 'grills', profile: 'mixed_kilo', featured: true, badge: 'ترشيح العائلات', img: 'assets/menu/grills-mixed-dish.webp' },
  { id: 'grills-wings-charcoal', name: 'أجنحة دجاج مشوية على الفحم', en: 'Grilled Chicken Wings', desc: 'أجنحة دجاج متبلة ومشوية على الفحم مع ثومية وخبز', price: 24, cal: 826, category: 'grills', profile: 'dish', featured: false, img: 'assets/menu/grills-wings-charcoal.webp' },
  { id: 'grills-half-chicken', name: 'نصف دجاجة مشوية على الفحم', en: 'Half Grilled Chicken', desc: 'دجاج متبل ومشوي على الفحم مع ثومية ومخلل وخبز', price: 25, cal: 767, category: 'grills', profile: 'half_full_chk', featured: false, img: 'assets/menu/grills-half-chicken.webp' },

  // الفطائر (10)
  { id: 'pie-cheese', name: 'فطيرة الجبن', en: 'Cheese Pie', desc: 'عجينة ماما نورة الطازجة بالجبن العكاوي والموزاريلا', price: 8, cal: 284, category: 'pies', profile: 'pie', featured: false, img: 'assets/menu/pie-cheese.webp' },
  { id: 'pie-cheese-honey', name: 'فطيرة الجبن بالعسل', en: 'Cheese Pie with Honey', desc: 'جبن ذائب مع رشة عسل طبيعي صافي', price: 8, cal: 388, category: 'pies', profile: 'pie', featured: false, img: 'assets/menu/pie-cheese-honey.webp' },
  { id: 'pie-cheese-olives', name: 'فطيرة الجبن بالزيتون', en: 'Cheese Pie with Olives', desc: 'جبن طازج مع شرائح الزيتون الأخضر والأسود', price: 8, cal: 391, category: 'pies', profile: 'pie', featured: false, img: 'assets/menu/pie-cheese-olives.webp' },
  { id: 'pie-cheese-thyme', name: 'فطيرة الجبن بالزعتر', en: 'Cheese Pie with Thyme', desc: 'مزيج الجبن الطازج والزعتر البلدي بالسمسم', price: 8, cal: 289, category: 'pies', profile: 'pie', featured: false, img: 'assets/menu/pie-cheese-thyme.webp' },
  { id: 'pie-labneh', name: 'فطيرة اللبنة', en: 'Labneh Pie', desc: 'لبنة كريمية طازجة مخبوزة بالفرن الحجري', price: 8, cal: 312, category: 'pies', profile: 'pie', featured: false, img: 'assets/menu/pie-labneh.webp' },
  { id: 'pie-labneh-honey', name: 'فطيرة اللبنة بالعسل', en: 'Labneh Pie with Honey', desc: 'لبنة طازجة مغطاة بالعسل الصافي', price: 8, cal: 319, category: 'pies', profile: 'pie', featured: false, img: 'assets/menu/pie-labneh-honey.webp' },
  { id: 'pie-liquid-cheese', name: 'فطيرة الجبن السائل', en: 'Liquid Cheese Pie', desc: 'فطيرة محشوة بالجبن السائل الكريمي الغني', price: 8, cal: 343, category: 'pies', profile: 'pie', featured: false, img: 'assets/menu/pie-liquid-cheese.webp' },
  { id: 'pie-meat', name: 'فطيرة اللحم', en: 'Meat Pie', desc: 'لحم مفروم متبل بالطماطم والبهارات الشامية', price: 8, cal: 294, category: 'pies', profile: 'pie', featured: false, img: 'assets/menu/pie-meat.webp' },
  { id: 'pie-spinach', name: 'فطيرة السبانخ', en: 'Spinach Pie', desc: 'سبانخ طازجة متبلة بالسماق والليمون وزيت الزيتون', price: 8, cal: 406, category: 'pies', profile: 'pie', featured: false, img: 'assets/menu/pie-spinach.webp' },
  { id: 'pie-thyme', name: 'فطيرة الزعتر', en: 'Thyme Pie', desc: 'زعتر بلدي فاخر بزيت الزيتون البكر', price: 7, cal: 398, category: 'pies', profile: 'pie', featured: false, img: 'assets/menu/pie-thyme.webp' },

  // الفلافل والبرجر (6)
  { id: 'falafel-sw', name: 'ساندوتش فلافل', en: 'Falafel Sandwich', desc: 'فلافل مقرمشة طازجة مع خضار ومخلل وطحينية', price: 8, cal: 856, category: 'falafel', profile: 'falafel_sw', featured: false, img: 'assets/menu/falafel-sw.webp' },
  { id: 'falafel-dish', name: 'صحن فلافل كبير', en: 'Falafel Large Dish', desc: 'صحن فلافل طازجة مع حمص ومخلل وخضار وخبز', price: 28, cal: 2181, category: 'falafel', profile: 'dish', featured: false, img: 'assets/menu/falafel-dish.webp' },
  { id: 'falafel-eggs-dish', name: 'صحن فلافل كبير مع البيض', en: 'Falafel Large Dish with Eggs', desc: 'صحن فلافل مع بيض مسلوق وحمص وخضار وخبز', price: 30, cal: 2267, category: 'falafel', profile: 'dish', featured: false, img: 'assets/menu/falafel-eggs-dish.webp' },
  { id: 'falafel-6pcs', name: '6 حبات فلافل كبير', en: 'Falafel 6 Pieces', desc: '6 حبات فلافل ساخنة ومقرمشة بالسمسم', price: 5, cal: 114, category: 'falafel', profile: 'side', featured: false, img: 'assets/menu/falafel-6pcs.webp' },
  { id: 'burger-chicken', name: 'برجر الدجاج مع الجبن', en: 'Chicken Burger with Cheese', desc: 'برجر دجاج مشوي مع جبن شيدر وخس وصلصة خاصة', price: 10, cal: 464, category: 'falafel', profile: 'sandwich', featured: false, img: 'assets/menu/burger-chicken.webp' },
  { id: 'burger-meat', name: 'برجر اللحم مع الجبن', en: 'Meat Burger with Cheese', desc: 'برجر لحم بقري طازج مع جبن شيدر وخضار', price: 12, cal: 478, category: 'falafel', profile: 'sandwich', featured: false, img: 'assets/menu/burger-meat.webp' },

  // المقبلات (8)
  { id: 'app-hummus', name: 'صحن حمص', en: 'Hummus Plate', desc: 'حمص بالطحينة وزيت الزيتون البكر', price: 13, cal: 756, category: 'appetizers', profile: 'side', featured: false, img: 'assets/menu/app-hummus.webp' },
  { id: 'app-tabbouleh', name: 'صحن تبولة', en: 'Tabbouleh Plate', desc: 'بقدونس طازج مع برغل وطماطم وليمون وزيت زيتون', price: 10, cal: 183, category: 'appetizers', profile: 'side', featured: false, img: 'assets/menu/app-tabbouleh.webp' },
  { id: 'app-mutabbal', name: 'صحن متبل', en: 'Mutabbal Plate', desc: 'باذنجان مشوي بالطحينة والليمون وزيت الزيتون', price: 13, cal: 309, category: 'appetizers', profile: 'side', featured: false, img: 'assets/menu/app-mutabbal.webp' },
  { id: 'app-babaghanouj', name: 'صحن بابا غنوج', en: 'Baba Ghanouj Plate', desc: 'باذنجان مشوي مع خضار مفرومة ودبس الرمان', price: 13, cal: 212, category: 'appetizers', profile: 'side', featured: false, img: 'assets/menu/app-babaghanouj.webp' },
  { id: 'app-green-salad', name: 'صحن سلطة خضراء', en: 'Green Salad Plate', desc: 'خضار موسمية طازجة مقطعة يومياً', price: 10, cal: 190, category: 'appetizers', profile: 'side', featured: false, img: 'assets/menu/app-green-salad.webp' },
  { id: 'app-grape-leaves', name: 'صحن ورق عنب', en: 'Grape Leaves Plate', desc: 'ورق عنب محشي بالرز والليمون وزيت الزيتون', price: 9, cal: 206, category: 'appetizers', profile: 'app_size', featured: false, img: 'assets/menu/app-grape-leaves.webp' },
  { id: 'app-mixed', name: 'صحن مقبلات مشكل', en: 'Mix Appetizer Plate', desc: 'حمص ومتبل وتبولة وورق عنب وبابا غنوج', price: 25, cal: 516, category: 'appetizers', profile: 'mix_app', featured: false, img: 'assets/menu/app-mixed.webp' },
  { id: 'app-fries', name: 'بطاطس مقلية طازجة', en: 'Fresh French Fries', desc: 'بطاطس مقرمشة ذهبية تُقلى عند الطلب', price: 10, cal: 464, category: 'appetizers', profile: 'fries_size', featured: false, img: 'assets/menu/app-fries.webp' },

  // العصائر الطازجة (10)
  { id: 'juice-strawberry', name: 'عصير الفراولة الطازج', en: 'Fresh Strawberry Juice', desc: 'فراولة طازجة 100% تُعصر عند الطلب', price: 8, cal: 174, category: 'juices', profile: 'juice', featured: false, img: 'assets/menu/juice-strawberry.webp' },
  { id: 'juice-guava', name: 'عصير الجوافة الطازج', en: 'Fresh Guava Juice', desc: 'جوافة طازجة غنية وباردة', price: 8, cal: 168, category: 'juices', profile: 'juice', featured: false, img: 'assets/menu/juice-guava.webp' },
  { id: 'juice-banana-milk', name: 'عصير الموز بالحليب', en: 'Fresh Banana Milk Juice', desc: 'موز طازج مخفوق مع الحليب البارد', price: 8, cal: 186, category: 'juices', profile: 'juice', featured: false, img: 'assets/menu/juice-banana-milk.webp' },
  { id: 'juice-melon', name: 'عصير الشمام الطازج', en: 'Fresh Melon Juice', desc: 'شمام طازج ومنعش', price: 8, cal: 110, category: 'juices', profile: 'juice', featured: false, img: 'assets/menu/juice-melon.webp' },
  { id: 'juice-pineapple', name: 'عصير الأناناس الطازج', en: 'Fresh Pineapple Juice', desc: 'أناناس طبيعي معصور طازجاً', price: 8, cal: 170, category: 'juices', profile: 'juice', featured: false, img: 'assets/menu/juice-pineapple.webp' },
  { id: 'juice-pomegranate', name: 'عصير الرمان الطازج', en: 'Fresh Pomegranate Juice', desc: 'رمان طبيعي 100% بدون إضافات', price: 8, cal: 161, category: 'juices', profile: 'juice', featured: false, img: 'assets/menu/juice-pomegranate.webp' },
  { id: 'juice-blueberry', name: 'عصير التوت الطازج', en: 'Fresh Blueberry Juice', desc: 'توت طازج بارد ومنعش', price: 8, cal: 188, category: 'juices', profile: 'juice', featured: false, img: 'assets/menu/juice-blueberry.webp' },
  { id: 'juice-apple', name: 'عصير التفاح الطازج', en: 'Fresh Apple Juice', desc: 'تفاح أخضر وأحمر طازج', price: 8, cal: 120, category: 'juices', profile: 'juice', featured: false, img: 'assets/menu/juice-apple.webp' },
  { id: 'juice-kiwi', name: 'عصير الكيوي الطازج', en: 'Fresh Kiwi Juice', desc: 'كيوي طبيعي طازج ومنعش', price: 8, cal: 147, category: 'juices', profile: 'juice', featured: false, img: 'assets/menu/juice-kiwi.webp' },
  { id: 'juice-lemon', name: 'عصير الليمون الطازج', en: 'Fresh Lemon Juice', desc: 'ليمون طازج بارد (يمكن إضافة النعناع)', price: 8, cal: 160, category: 'juices', profile: 'juice', featured: false, img: 'assets/menu/juice-lemon.webp' },
];

const MN_CUSTOM_PROFILES = {
  sandwich: {
    group1Title: 'نوع الخبز',
    group1: [{ id: 'arabic', label: 'خبز عربي (الأساسي)', extra: 0 }, { id: 'saj', label: 'خبز صاج', extra: 1 }, { id: 'samoli', label: 'صامولي', extra: 0 }],
    extrasTitle: 'إضافات وتعديلات',
    extras: [{ id: 'extra-toum', label: 'ثومية زيادة', extra: 2 }, { id: 'pomegranate', label: 'دبس رمان', extra: 1 }, { id: 'extra-cheese', label: 'شريحة جبن', extra: 2 }, { id: 'spicy', label: 'شطة حارة', extra: 0 }, { id: 'no-pickle', label: 'بدون مخلل', extra: 0 }],
  },
  grill_sw: {
    group1Title: 'تخصيص الساندوتش',
    group1: [{ id: 'std', label: 'عادي (الأساسي)', extra: 0 }, { id: 'hummus', label: 'مع حمص', extra: 1 }],
    extrasTitle: 'إضافات اختيارية',
    extras: [{ id: 'extra-toum', label: 'ثومية زيادة', extra: 2 }, { id: 'spicy', label: 'شطة حارة', extra: 0 }, { id: 'no-onion', label: 'بدون بصل', extra: 0 }],
  },
  falafel_sw: {
    group1Title: 'الإضافة الأساسية',
    group1: [{ id: 'std', label: 'عادي', extra: 0 }, { id: 'hummus', label: 'مع حمص', extra: 1 }, { id: 'egg', label: 'مع بيض', extra: 1 }, { id: 'both', label: 'بيض وحمص', extra: 2 }],
    extrasTitle: 'إضافات اختيارية',
    extras: [{ id: 'extra-tahini', label: 'طحينية زيادة', extra: 1 }, { id: 'spicy', label: 'شطة حارة', extra: 0 }, { id: 'no-pickle', label: 'بدون مخلل', extra: 0 }],
  },
  shawarma_dish: {
    group1Title: 'الحجم',
    group1: [{ id: 'small', label: 'عادي (30 ر.س)', extra: 0 }, { id: 'med', label: 'وسط (35 ر.س)', extra: 5 }, { id: 'large', label: 'كبير (45 ر.س)', extra: 15 }],
    extrasTitle: 'إضافات جانبية',
    extras: [{ id: 'toum-plate', label: 'صحن ثومية صغير', extra: 4 }, { id: 'extra-bread', label: 'خبز إضافي', extra: 2 }, { id: 'spicy', label: 'شطة حارة', extra: 0 }],
  },
  shawarma_dish_meat: {
    group1Title: 'الحجم',
    group1: [{ id: 'small', label: 'عادي (35 ر.س)', extra: 0 }, { id: 'med', label: 'وسط (45 ر.س)', extra: 10 }, { id: 'large', label: 'كبير (55 ر.س)', extra: 20 }],
    extrasTitle: 'إضافات جانبية',
    extras: [{ id: 'tahini-plate', label: 'صحن طحينية صغير', extra: 3 }, { id: 'extra-bread', label: 'خبز إضافي', extra: 2 }],
  },
  broasted: {
    group1Title: 'النكهة',
    group1: [{ id: 'regular', label: 'ذهبي عادي', extra: 0 }, { id: 'spicy', label: 'حراق (سبيسي)', extra: 0 }],
    extrasTitle: 'إضافات جانبية',
    extras: [{ id: 'toum-plate', label: 'ثومية إضافية', extra: 4 }, { id: 'ketchup', label: 'كاتشب زيادة', extra: 0 }],
  },
  grill_kilo: {
    group1Title: 'الكمية',
    group1: [{ id: 'dish', label: 'صحن فردي (45 ر.س)', extra: 0 }, { id: 'half', label: 'نصف كيلو (90 ر.س)', extra: 45 }, { id: 'kilo', label: 'كيلو عائلي (180 ر.س)', extra: 135 }],
    extrasTitle: 'إضافات جانبية',
    extras: [{ id: 'toum-plate', label: 'ثومية صغير', extra: 4 }, { id: 'tahini-plate', label: 'طحينية صغير', extra: 3 }, { id: 'spicy', label: 'فلفل مشوي', extra: 0 }],
  },
  shish_kilo: {
    group1Title: 'الكمية',
    group1: [{ id: 'dish', label: 'صحن فردي (32 ر.س)', extra: 0 }, { id: 'half', label: 'نصف كيلو (64 ر.س)', extra: 32 }, { id: 'kilo', label: 'كيلو عائلي (128 ر.س)', extra: 96 }],
    extrasTitle: 'إضافات جانبية',
    extras: [{ id: 'toum-plate', label: 'ثومية صغير', extra: 4 }, { id: 'extra-bread', label: 'خبز إضافي', extra: 2 }],
  },
  mixed_kilo: {
    group1Title: 'الكمية',
    group1: [{ id: 'dish', label: 'صحن مشكل (46 ر.س)', extra: 0 }, { id: 'half', label: 'نصف كيلو (92 ر.س)', extra: 46 }, { id: 'kilo', label: 'كيلو عائلي (184 ر.س)', extra: 138 }],
    extrasTitle: 'إضافات جانبية',
    extras: [{ id: 'toum-plate', label: 'ثومية صغير', extra: 4 }, { id: 'tahini-plate', label: 'طحينية صغير', extra: 3 }],
  },
  half_full_chk: {
    group1Title: 'الحجم',
    group1: [{ id: 'half', label: 'نصف دجاجة (25 ر.س)', extra: 0 }, { id: 'full', label: 'دجاجة كاملة (50 ر.س)', extra: 25 }],
    extrasTitle: 'إضافات جانبية',
    extras: [{ id: 'toum-plate', label: 'ثومية صغير', extra: 4 }, { id: 'spicy', label: 'شطة حارة', extra: 0 }],
  },
  pie: {
    group1Title: 'التحمير',
    group1: [{ id: 'std', label: 'تحمير معتدل', extra: 0 }, { id: 'crispy', label: 'تحمير مقرمش', extra: 0 }],
    extrasTitle: 'إضافات',
    extras: [{ id: 'extra-cheese', label: 'جبن إضافي', extra: 2 }, { id: 'cut-squares', label: 'تقطيع مربعات', extra: 0 }],
  },
  juice: {
    group1Title: 'الحجم',
    group1: [{ id: 'regular', label: 'عادي (8 ر.س)', extra: 0 }, { id: 'large', label: 'كبير (12 ر.س)', extra: 4 }],
    extrasTitle: 'تخصيص العصير',
    extras: [{ id: 'no-sugar', label: 'بدون سكر', extra: 0 }, { id: 'less-sugar', label: 'سكر خفيف', extra: 0 }, { id: 'no-ice', label: 'بدون ثلج', extra: 0 }],
  },
  fries_size: {
    group1Title: 'الحجم',
    group1: [{ id: 'small', label: 'صغير (10 ر.س)', extra: 0 }, { id: 'large', label: 'كبير (20 ر.س)', extra: 10 }],
    extrasTitle: 'صوصات',
    extras: [{ id: 'toum-s', label: 'ثومية', extra: 4 }, { id: 'ketchup', label: 'كاتشب', extra: 0 }],
  },
  app_size: {
    group1Title: 'الحجم',
    group1: [{ id: 'small', label: 'صغير (9 ر.س)', extra: 0 }, { id: 'large', label: 'كبير (18 ر.س)', extra: 9 }],
    extrasTitle: 'إضافات',
    extras: [{ id: 'lemon', label: 'ليمون زيادة', extra: 0 }],
  },
  mix_app: {
    group1Title: 'الحجم',
    group1: [{ id: 'small', label: 'صغير (25 ر.س)', extra: 0 }, { id: 'med', label: 'وسط (30 ر.س)', extra: 5 }, { id: 'large', label: 'كبير (37 ر.س)', extra: 12 }],
    extrasTitle: 'إضافات',
    extras: [{ id: 'extra-bread', label: 'خبز إضافي', extra: 2 }],
  },
  dish: {
    group1Title: 'التقديم',
    group1: [{ id: 'std', label: 'التقديم القياسي', extra: 0 }],
    extrasTitle: 'إضافات جانبية',
    extras: [{ id: 'toum-s', label: 'ثومية صغير', extra: 4 }, { id: 'extra-bread', label: 'خبز إضافي', extra: 2 }],
  },
  side: {
    group1Title: 'الحجم',
    group1: [{ id: 'std', label: 'قياسي', extra: 0 }],
    extrasTitle: 'إضافات',
    extras: [{ id: 'olive-oil', label: 'زيت زيتون زيادة', extra: 0 }],
  },
};

const MN_PAYMENT_METHODS = [
  { id: 'mada', label: 'مدى' },
  { id: 'apple_pay', label: 'Apple Pay' },
  { id: 'samsung_pay', label: 'Samsung Pay' },
  { id: 'stc_pay', label: 'STC Pay' },
  { id: 'visa_mc', label: 'Visa / Master' },
  { id: 'cod', label: 'عند الاستلام' },
];

const MN_ORDER_STATUSES = [
  { id: 'new', label: 'تم استلام الطلب', short: 'جديد', color: 'text-amber-700 bg-amber-50 border-amber-300', step: 1 },
  { id: 'preparing', label: 'قيد التحضير والشواء', short: 'قيد التحضير', color: 'text-sky-700 bg-sky-50 border-sky-300', step: 2 },
  { id: 'ready', label: 'جاهز للاستلام / خرج للتوصيل', short: 'جاهز', color: 'text-indigo-700 bg-indigo-50 border-indigo-300', step: 3 },
  { id: 'completed', label: 'تم التسليم بالعافية', short: 'مكتمل', color: 'text-emerald-700 bg-emerald-50 border-emerald-300', step: 4 },
  { id: 'cancelled', label: 'تم إلغاء الطلب', short: 'ملغي', color: 'text-rose-700 bg-rose-50 border-rose-300', step: 0 },
];

const MN_STORAGE_KEYS = {
  user: 'mn_ksa_user_v1',
  orders: 'mn_ksa_orders_v1',
  region: 'mn_ksa_region_v1',
  resendWebhook: 'mn_ksa_resend_webhook_v1',
};
