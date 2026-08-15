import { Language } from '../types';

export interface TranslationDictionary {
  // Brand & Common
  brandName: string;
  brandSubtitle: string;
  currency: string;
  languageName: string;
  switchLanguage: string;
  all: string;
  close: string;
  cancel: string;
  save: string;
  delete: string;
  edit: string;
  search: string;
  searchPlaceholder: string;
  inStock: string;
  outOfStock: string;
  savePercent: string;
  saveAmount: string;
  verifiedBuyer: string;
  quickView: string;
  addToCart: string;
  addedToCart: string;
  orderViaWhatsApp: string;
  fastWhatsAppOrder: string;
  freeShippingQualified: string;
  freeShippingRemaining: string;

  // Header
  navHome: string;
  navProducts: string;
  navSweet: string;
  navBrighteningMask: string;
  navHairCream: string;
  navShampoo: string;
  navShowerGel: string;
  navBleaching: string;
  navScrub: string;
  navAkerFassi: string;
  navReviews: string;
  navAbout: string;
  navFaq: string;
  consultationButton: string;
  cart: string;
  adminPortal: string;
  naturalBadge: string;
  deliveryBadge: string;

  // Hero Section
  heroPill: string;
  heroTitle1: string;
  heroTitle2: string;
  heroSubtitle: string;
  heroAdvantage1: string;
  heroAdvantage2: string;
  heroAdvantage3: string;
  shopNow: string;
  heroWhatsAppCta: string;
  heroRatingText: string;
  heroTrustText: string;
  mostRequestedBadge: string;
  heroSaveToday: string;
  statIngredients: string;
  statIngredientsVal: string;
  statShipping: string;
  statShippingVal: string;
  statGuarantee: string;
  statGuaranteeVal: string;
  dermatologistTested: string;
  parabenFree: string;

  // Value Pillars
  pillar1Title: string;
  pillar1Desc: string;
  pillar2Title: string;
  pillar2Desc: string;
  pillar3Title: string;
  pillar3Desc: string;
  pillar4Title: string;
  pillar4Desc: string;

  // Products Section
  productsTitleBadge: string;
  productsTitle: string;
  productsSubtitle: string;
  showingProductsCount: string;
  inCategory: string;
  sortBy: string;
  sortFeatured: string;
  sortBestSeller: string;
  sortRating: string;
  sortPriceLow: string;
  sortPriceHigh: string;
  noProductsFound: string;
  noProductsDesc: string;
  viewAllProducts: string;

  // Product Modal
  productTaxIncluded: string;
  suitableFor: string;
  tabBenefits: string;
  tabIngredients: string;
  tabHowToUse: string;
  ingredientsLead: string;
  howToUseLead: string;
  howToUseDefault: string;
  quantityLabel: string;
  addToCartWithPrice: string;
  directWhatsAppOrder: string;
  authenticGuarantee: string;
  fastShippingGuarantee: string;
  reviewsCountLabel: string;

  // Cart Drawer
  cartTitle: string;
  cartEmptyTitle: string;
  cartEmptySubtitle: string;
  discoverProducts: string;
  couponLabel: string;
  couponPlaceholder: string;
  applyCoupon: string;
  subtotal: string;
  shipping: string;
  shippingFree: string;
  discount: string;
  total: string;
  proceedToCheckout: string;
  fastWhatsAppCheckout: string;
  itemQuantity: string;
  remove: string;

  // Checkout Modal
  checkoutTitle: string;
  checkoutSubtitle: string;
  orderSuccessTitle: string;
  orderSuccessSubtitle: string;
  orderNumber: string;
  customerDetails: string;
  fullName: string;
  fullNamePlaceholder: string;
  phone: string;
  phonePlaceholder: string;
  cityGov: string;
  detailedAddress: string;
  addressPlaceholder: string;
  orderNotes: string;
  notesPlaceholder: string;
  paymentMethod: string;
  payCod: string;
  payVodafoneCash: string;
  payInstapay: string;
  amountToTransfer: string;
  copyPaymentNumber: string;
  paymentNumberCopied: string;
  senderWalletLabel: string;
  senderWalletPlaceholder: string;
  transferBeforeWhatsappNotice: string;
  orderSummary: string;
  confirmAndSendOrder: string;
  fillRequiredFields: string;
  orderSuccessThankYou: string;
  orderWhatsAppNotif: string;
  openWhatsAppNow: string;
  continueShopping: string;

  // Reviews Section
  reviewsBadge: string;
  reviewsTitle: string;
  reviewsSubtitle: string;
  shareExperience: string;
  addReviewTitle: string;
  reviewName: string;
  reviewNamePlaceholder: string;
  reviewCity: string;
  reviewCityPlaceholder: string;
  reviewProduct: string;
  reviewRating: string;
  reviewComment: string;
  reviewCommentPlaceholder: string;
  submitReview: string;

  // About Section
  aboutBadge: string;
  aboutTitle: string;
  aboutDesc1: string;
  aboutDesc2: string;
  aboutVal1Title: string;
  aboutVal1Desc: string;
  aboutVal2Title: string;
  aboutVal2Desc: string;
  aboutVal3Title: string;
  aboutVal3Desc: string;
  aboutVal4Title: string;
  aboutVal4Desc: string;
  talkToSkincareSpecialist: string;
  aboutStoryTitle1: string;
  aboutStoryTitle2: string;
  sunBeautyPromise: string;
  sunBeautyPromiseDesc: string;
  value1Title: string;
  value1Desc: string;
  value2Title: string;
  value2Desc: string;
  value3Title: string;
  value3Desc: string;
  value4Title: string;
  value4Desc: string;

  // FAQs
  faqBadge: string;
  faqTitle: string;
  faqSubtitle: string;
  faqQ1: string;
  faqA1: string;
  faqQ2: string;
  faqA2: string;
  faqQ3: string;
  faqA3: string;
  faqQ4: string;
  faqA4: string;
  faqQ5: string;
  faqA5: string;
  faq1Q: string;
  faq1A: string;
  faq2Q: string;
  faq2A: string;
  faq3Q: string;
  faq3A: string;
  faq4Q: string;
  faq4A: string;
  faq5Q: string;
  faq5A: string;
  faqHelpTitle: string;
  faqHelpDesc: string;
  chatSpecialist: string;

  // Footer & Floating & Chat
  chatPlaceholder: string;
  chatWhatsAppTooltip: string;
  footerBrandDesc: string;
  footerContact: string;
  footerAllRights: string;

  // Admin Login
  loginTitle: string;
  loginSubtitle: string;
  loginError: string;
  loginUserLabel: string;
  loginPassLabel: string;
  loginQuickFill: string;
  loginSubmit: string;

  // Admin Panel Extra Keys
  adminStatTotalSales: string;
  adminStatSalesActive: string;
  adminStatTotalOrders: string;
  adminStatOrdersTotalRecorded: string;
  adminStatPendingOrders: string;
  adminStatPendingAction: string;
  adminStatInStock: string;
  adminStatStockReady: string;
  adminRecentOrders: string;
  adminViewAllOrders: string;
  adminNoOrdersYet: string;
  adminQuickActions: string;
  adminBtnAddProduct: string;
  adminColOrder: string;
  adminColProduct: string;
  adminColCategory: string;
  adminColPrice: string;
  adminColStock: string;
  adminColActions: string;
  adminReorderTip: string;
  adminNoOrdersFound: string;
  orderedProducts: string;
  adminStoreSettingsTitle: string;
  adminVodafoneCashNumber: string;
  adminInstapayHandle: string;
  adminSettingsSaved: string;
  adminSaveSettings: string;

  // Footer
  footerAboutSubtitle: string;
  footerCategoriesTitle: string;
  footerContactTitle: string;
  footerAddress: string;
  footerPhone: string;
  footerEmail: string;
  footerGuarantees: string;
  footerAdminLink: string;
  footerAdminPortal: string;
  allRightsReserved: string;
  footerPureBeauty: string;
  footerFastShipping: string;
  footerCod: string;

  // Admin Login & Panel
  adminLoginTitle: string;
  adminLoginSubtitle: string;
  adminUsername: string;
  adminPassword: string;
  adminQuickFill: string;
  adminLoginButton: string;
  adminInvalidCreds: string;
  adminDashboardTitle: string;
  adminViewStore: string;
  adminLogout: string;
  adminTabOverview: string;
  adminTabProducts: string;
  adminTabOrders: string;
  adminTabSettings: string;
  adminStatRevenue: string;
  adminStatOrders: string;
  adminStatPending: string;
  adminStatStock: string;
  adminAddNewProduct: string;
  adminSearchProducts: string;
  adminOrdersFilterAll: string;
  adminOrdersFilterPending: string;
  adminOrdersFilterProcessing: string;
  adminOrdersFilterShipped: string;
  adminOrdersFilterDelivered: string;
  adminOrdersFilterCancelled: string;
  adminProductFormTitleNew: string;
  adminProductFormTitleEdit: string;
  adminResetDefaults: string;
  adminResetConfirm: string;
}

export const translations: Record<Language, TranslationDictionary> = {
  ar: {
    // Brand & Common
    brandName: 'Sun Beauty',
    brandSubtitle: 'العناية بالبشرة والجمال الطبيعي',
    currency: 'ج.م',
    languageName: 'العربية',
    switchLanguage: 'English',
    all: 'الكل',
    close: 'إغلاق',
    cancel: 'إلغاء',
    save: 'حفظ',
    delete: 'حذف',
    edit: 'تعديل',
    search: 'بحث',
    searchPlaceholder: 'ابحثي عن سويت، كريم شعر، شامبو، شاور جل، صبغة تشقير، مقشر، كعب غزال...',
    inStock: 'متوفر بالمخزون',
    outOfStock: 'نفدت الكمية حالياً',
    savePercent: 'خصم',
    saveAmount: 'وفر',
    verifiedBuyer: 'مشترية مؤكدة',
    quickView: 'عرض التفاصيل السريعة',
    addToCart: 'أضف للسلة',
    addedToCart: 'تمت الإضافة للسلة!',
    orderViaWhatsApp: 'طلب واتساب',
    fastWhatsAppOrder: 'طلب سريع أو استشارة عبر واتساب',
    freeShippingQualified: '🎉 مبروك! حصلتِ على شحن مجاني',
    freeShippingRemaining: 'أضيفي {amount} {currency} للحصول على شحن مجاني',

    // Header
    navHome: 'الرئيسية',
    navProducts: 'كل المنتجات',
    navSweet: 'سويت',
    navBrighteningMask: 'ماسك للتفتيح',
    navHairCream: 'كريمات للشعر',
    navShampoo: 'شامبو',
    navShowerGel: 'شاور جل',
    navBleaching: 'صبغة التشقير',
    navScrub: 'مقشر',
    navAkerFassi: 'كعب غزال',
    navReviews: 'آراء العملاء',
    navAbout: 'عن Sun Beauty',
    navFaq: 'الأسئلة الشائعة',
    consultationButton: 'استشارة عبر واتساب',
    cart: 'السلة',
    adminPortal: 'لوحة الإدارة',
    naturalBadge: 'منتجات طبيعية 100%',
    deliveryBadge: 'شحن سريع لجميع المحافظات',

    // Hero Section
    heroPill: 'عناية متكاملة بجمالكِ وراحتكِ 100% | Sun Beauty',
    heroTitle1: 'جمالكِ الطبيعي المتألق',
    heroTitle2: 'عناية فائقة للشعر والجسم',
    heroSubtitle: 'اكتشفي تشكيلة Sun Beauty المتكاملة: سويت طبيعي لإزالة الشعر، كريمات وشامبو مغذي للشعر، شاور جل بروائح فرنسية، صبغة تشقير لطيفة وآمنة، مقشرات طبيعية لنعومة فائقة، وجل كعب الغزال لتوريد وترطيب القدمين.',
    heroAdvantage1: 'تركيبات آمنة ونقية',
    heroAdvantage2: 'ترطيب ونضارة فائقة',
    heroAdvantage3: 'شحن وتوصيل سريع',
    shopNow: 'تسوقي المنتجات الآن',
    heroWhatsAppCta: 'طلب سريع أو استشارة عبر واتساب',
    heroRatingText: '4.9 / 5 تقييم إيجابي',
    heroTrustText: 'أكثر من 12,000 عميلة تثق في Sun Beauty في مصر',
    mostRequestedBadge: 'المجموعة الأكثر طلباً',
    heroSaveToday: 'وفر حتى 25% اليوم ✨',
    statIngredients: 'المكونات',
    statIngredientsVal: 'طبيعية 100%',
    statShipping: 'الشحن',
    statShippingVal: '24-48 ساعة',
    statGuarantee: 'الضمان',
    statGuaranteeVal: 'استبدال مجاني',
    dermatologistTested: 'معتمد ومختبر طبياً',
    parabenFree: 'خالٍ من البارابين والعطور القاسية',

    // Value Pillars
    pillar1Title: 'مكونات نقية 100%',
    pillar1Desc: 'خلاصات نباتية مدروسة ومعتمدة',
    pillar2Title: 'توصيل سريع لكافة مصر',
    pillar2Desc: 'خلال 24-48 ساعة لباب منزلك',
    pillar3Title: 'دفع إلكتروني آمن',
    pillar3Desc: 'إنستاباي وفودافون كاش بكل سهولة',
    pillar4Title: 'استشارة مجانية',
    pillar4Desc: 'خبراء عناية متاحين عبر واتساب',

    // Products Section
    productsTitleBadge: 'مجموعتنا الحصرية للعناية المتكاملة',
    productsTitle: 'منتجات Sun Beauty الفاخرة',
    productsSubtitle: 'تركيبات طبيعية نقية ومدروسة لتغذية وترطيب بشرتكِ ومنحها الإشراقة الصحية التي تستحقها.',
    showingProductsCount: 'عرض {count} منتج',
    inCategory: 'في قسم "{category}"',
    sortBy: 'ترتيب حسب:',
    sortFeatured: 'المميز أولاً ✨',
    sortBestSeller: 'الأكثر مبيعاً 🔥',
    sortRating: 'الأعلى تقييماً ⭐',
    sortPriceLow: 'السعر: من الأقل للأعلى',
    sortPriceHigh: 'السعر: من الأعلى للأقل',
    noProductsFound: 'لم نجد منتجات مطابقة للبحث',
    noProductsDesc: 'جربي البحث بكلمات أخرى أو تصفح باقي الأقسام.',
    viewAllProducts: 'عرض جميع المنتجات',

    // Product Modal
    productTaxIncluded: 'السعر شامل الضريبة',
    suitableFor: 'مناسب لـ:',
    tabBenefits: 'الفوائد والمميزات',
    tabIngredients: 'المكونات الفعالة',
    tabHowToUse: 'طريقة الاستخدام',
    ingredientsLead: 'تركيبة نقية تم اختيار مكوناتها بأعلى معايير النقاء والعناية بالبشرة:',
    howToUseLead: 'إرشادات الاستخدام الصحيح:',
    howToUseDefault: 'توضع كمية مناسبة على بشرة نظيفة وجافة صباحاً أو مساءً مع التدليك بلطف.',
    quantityLabel: 'الكمية المطلوبة:',
    addToCartWithPrice: 'إضافة إلى السلة ({price} {currency})',
    directWhatsAppOrder: 'طلب مباشر عبر واتساب',
    authenticGuarantee: 'ضمان أصالة المنتج 100% وجودة عالية',
    fastShippingGuarantee: 'شحن سريع وتغليف آمن وفاخر لباب منزلك',
    reviewsCountLabel: 'تقييم حقيقي',

    // Cart Drawer
    cartTitle: 'سلة المشتريات',
    cartEmptyTitle: 'سلة المشتريات فارغة',
    cartEmptySubtitle: 'لم تقومي بإضافة أي منتجات إلى سلتك بعد. تصفحي تشكيلتنا المميزة الآن!',
    discoverProducts: 'اكتشفي منتجاتنا',
    couponLabel: 'كوبون الخصم',
    couponPlaceholder: 'أدخلي كود الخصم',
    applyCoupon: 'تطبيق الخصم',
    subtotal: 'المجموع الفرعي',
    shipping: 'تكلفة الشحن',
    shippingFree: 'مجاني 🚚',
    discount: 'الخصم',
    total: 'الإجمالي النهائي',
    proceedToCheckout: 'إتمام الشراء وبيانات التوصيل',
    fastWhatsAppCheckout: 'طلب سريع ومباشر عبر واتساب',
    itemQuantity: 'الكمية',
    remove: 'حذف',

    // Checkout Modal
    checkoutTitle: 'إتمام الطلب وبيانات الشحن',
    checkoutSubtitle: 'تأكيد فوري وتواصل مباشر عبر واتساب',
    orderSuccessTitle: 'تم تأكيد طلبك بنجاح 🎉',
    orderSuccessSubtitle: 'شكراً لاختيارك Sun Beauty! تم تسجيل طلبك وسيتواصل معك فريقنا.',
    orderNumber: 'رقم الطلب:',
    customerDetails: 'بيانات التوصيل والعميل',
    fullName: 'الاسم بالكامل *',
    fullNamePlaceholder: 'مثال: سارة محمد',
    phone: 'رقم الهاتف / الواتساب *',
    phonePlaceholder: 'مثال: 01012345678',
    cityGov: 'المحافظة / المدينة *',
    detailedAddress: 'العنوان بالتفصيل (الشارع، رقم العمارة، الشقة) *',
    addressPlaceholder: 'مثال: المعادي، شارع 9، عمارة 12، شقة 4',
    orderNotes: 'ملاحظات إضافية على الطلب (اختياري)',
    notesPlaceholder: 'أي تفاصيل تخص العنوان أو موعد التوصيل المناسب...',
    paymentMethod: 'طريقة الدفع (الدفع قبل التوجه للواتساب)',
    payCod: 'الدفع عند الاستلام',
    payVodafoneCash: '📱 محفظة فودافون كاش (Vodafone Cash)',
    payInstapay: '⚡ تطبيق إنستاباي (InstaPay)',
    amountToTransfer: 'المبلغ المطلوب تحويله الآن:',
    copyPaymentNumber: 'نسخ الرقم',
    paymentNumberCopied: 'تم النسخ بنجاح! ✓',
    senderWalletLabel: 'رقم المحفظة / اسم الحساب المحول منه (اختياري لتأكيد التحويل)',
    senderWalletPlaceholder: 'مثال: 01012345678 أو اسم المحول',
    transferBeforeWhatsappNotice: 'يرجى تحويل المبلغ المطلوب أولاً، ثم إكمال الطلب للتوجه للواتساب مباشرة مع إثبات الدفع.',
    orderSummary: 'ملخص الحساب والطلب',
    confirmAndSendOrder: 'تأكيد الطلب وإرساله عبر واتساب',
    fillRequiredFields: 'يرجى ملء جميع الحقول المطلوبة (الاسم، رقم الهاتف، العنوان)',
    orderSuccessThankYou: 'تم إرسال تفاصيل طلبك بنجاح. يمكنك فتح المحادثة لتأكيد الموعد مع خدمة العملاء.',
    orderWhatsAppNotif: 'فتح محادثة واتساب لتأكيد الطلب',
    openWhatsAppNow: 'إرسال تفاصيل الطلب عبر واتساب الآن',
    continueShopping: 'العودة للتسوق',

    // Reviews Section
    reviewsBadge: 'تجارب حقيقية وموثقة',
    reviewsTitle: 'ماذا تقول عميلاتنا عن Sun Beauty؟',
    reviewsSubtitle: 'نفخر بثقة آلاف السيدات في منتجاتنا الطبيعية ونتائجها الفعالة التي أحدثت فرقاً حقيقياً في صحة ونضارة بشرتهن.',
    shareExperience: 'شاركينا تجربتكِ',
    addReviewTitle: 'إضافة تقييمك لـ Sun Beauty',
    reviewName: 'الاسم',
    reviewNamePlaceholder: 'اسمكِ الكريم',
    reviewCity: 'المدينة / المحافظة',
    reviewCityPlaceholder: 'مثال: القاهرة',
    reviewProduct: 'المنتج المجرب',
    reviewRating: 'التقييم',
    reviewComment: 'رأيك وتجربتك بالتفصيل',
    reviewCommentPlaceholder: 'اكتبي تجربتك الصادقة مع المنتج...',
    submitReview: 'نشر التقييم',

    // About Section
    aboutBadge: 'عناية طبيعية نقية',
    aboutTitle: 'قصة Sun Beauty .. جمالكِ يبدأ من العناية النقية',
    aboutDesc1: 'في Sun Beauty، نؤمن بأن الجمال الحقيقي ينبع من الطبيعة وتناغمها مع أحدث ما توصلت إليه أبحاث العناية بالبشرة. نبتكر مستحضرات فاخرة بتركيبات آمنة تمنح بشرتكِ الإشراق والترطيب الفوري.',
    aboutDesc2: 'جميع منتجاتنا مصنعة بأعلى معايير الجودة، خالية من المكونات الضارة، ومصممة لتناسب مختلف أنواع البشرة مع تجربة شراء سهلة وخدمة عملاء متفانية واستشارات سريعة عبر واتساب.',
    aboutVal1Title: 'مستخلصات نباتية نقية',
    aboutVal1Desc: 'نختار أجود الخلاصات الطبيعية والزيوت العضوية الفعالة والمعتمدة عالمياً.',
    aboutVal2Title: 'خالٍ من المواد القاسية',
    aboutVal2Desc: 'تركيباتنا خالية تماماً من البارابين، السلفات القاسية، الكحول المجفف، والملونات.',
    aboutVal3Title: 'ترطيب ونضارة فائقة',
    aboutVal3Desc: 'تركيبات متوازنة لتحقيق أعلى نتائج نضارة وترطيب صحي ملحوظ.',
    aboutVal4Title: 'خدمة عملاء واستشارات متميزة',
    aboutVal4Desc: 'فريقنا متواجد دائماً عبر واتساب للإجابة عن استفساراتك واختيار الروتين الأنسب لكِ.',
    talkToSkincareSpecialist: 'تحدثي مع أخصائية البشرة عبر واتساب',
    aboutStoryTitle1: 'قصة Sun Beauty ..',
    aboutStoryTitle2: 'جمالك الطبيعي يبدأ من العناية النقية',
    sunBeautyPromise: 'وعد Sun Beauty لكِ',
    sunBeautyPromiseDesc: 'بشرة مشرقة، متوازنة، وصحية بدون تنازلات أو تعقيدات.',
    value1Title: 'مستخلصات نباتية نقية',
    value1Desc: 'نختار أجود الخلاصات الطبيعية والزيوت العضوية الفعالة والمعتمدة عالمياً.',
    value2Title: 'خالٍ من المواد القاسية',
    value2Desc: 'تركيباتنا خالية تماماً من البارابين، السلفات القاسية، الكحول المجفف، والملونات الصناعية.',
    value3Title: 'فعالية مدروسة علمياً',
    value3Desc: 'نجمع بين أسرار الطبيعة وأحدث الدراسات الجلدية لتحقيق أعلى نتائج نضارة وترطيب.',
    value4Title: 'خدمة عملاء واستشارات متميزة',
    value4Desc: 'فريقنا متواجد دائماً عبر واتساب للإجابة عن استفساراتك واختيار الروتين الأنسب لكِ.',

    // FAQs
    faqBadge: 'الأسئلة المتكررة',
    faqTitle: 'كل ما تودين معرفته عن الطلب والعناية',
    faqSubtitle: 'إليكِ إجابات عن أكثر الاستفسارات شيوعاً لتجربة تسوق سهلة ومريحة',
    faqQ1: 'كيف يمكنني طلب المنتجات من Sun Beauty؟',
    faqA1: 'يمكنك إضافة المنتجات إلى السلة والضغط على "إتمام الطلب عبر واتساب" أو ملء بيانات الشحن وتأكيد الطلب ليتم نقلك مباشرة إلى محادثة الواتساب مع تفاصيل طلبك لتأكيد التوصيل.',
    faqQ2: 'ما هي طرق الدفع المتاحة؟',
    faqA2: 'نوفر طرق دفع إلكترونية سريعة وآمنة تشمل التحويل المباشر عبر تطبيق إنستاباي (InstaPay) أو المحافظ الإلكترونية مثل فودافون كاش.',
    faqQ3: 'كم يستغرق شحن وتوصيل الطلب؟',
    faqA3: 'يستغرق التوصيل داخل البحيرة من 24 إلى 48 ساعة، ولباقي المحافظات من 3 إلى 4 أيام عمل كحد أقصى.',
    faqQ4: 'هل منتجات Sun Beauty مناسبة للبشرة الحساسة؟',
    faqA4: 'نعم، جميع تركيباتنا خالية من المواد الكيميائية القاسية والبارابين، ومصنوعة من مكونات طبيعية ونقية ومختبرة لضمان أمانها وفاعليتها.',
    faqQ5: 'هل يمكنني الحصول على استشارة مخصصة لاختيار المنتجات الأنسب لي؟',
    faqA5: 'بالتأكيد! يمكنك التواصل مباشرة مع خبيرات العناية لدينا عبر واتساب للحصول على استشارة مجانية وفورية ومساعدتك في اختيار المنتجات المثالية لبشرتك.',
    faq1Q: 'كيف يمكنني طلب المنتجات من Sun Beauty؟',
    faq1A: 'يمكنك إضافة المنتجات إلى السلة والضغط على "إتمام الطلب عبر واتساب" أو ملء بيانات الشحن وتأكيد الطلب ليتم نقلك مباشرة إلى محادثة الواتساب مع تفاصيل طلبك لتأكيد التوصيل.',
    faq2Q: 'ما هي طرق الدفع المتاحة؟',
    faq2A: 'نوفر طرق دفع إلكترونية سريعة وآمنة تشمل التحويل المباشر عبر تطبيق إنستاباي (InstaPay) أو المحافظ الإلكترونية مثل فودافون كاش.',
    faq3Q: 'كم يستغرق شحن وتوصيل الطلب؟',
    faq3A: 'يستغرق التوصيل داخل البحيرة من 24 إلى 48 ساعة، ولباقي المحافظات من 3 إلى 4 أيام عمل كحد أقصى.',
    faq4Q: 'هل منتجات Sun Beauty مناسبة للبشرة الحساسة؟',
    faq4A: 'نعم، جميع تركيباتنا خالية من المواد الكيميائية القاسية والبارابين، ومصنوعة من مكونات طبيعية ونقية ومختبرة لضمان أمانها وفاعليتها.',
    faq5Q: 'هل يمكنني الحصول على استشارة مخصصة لاختيار المنتجات الأنسب لي؟',
    faq5A: 'بالتأكيد! يمكنك التواصل مباشرة مع خبيرات العناية لدينا عبر واتساب للحصول على استشارة مجانية وفورية ومساعدتك في اختيار المنتجات المثالية لبشرتك.',
    faqHelpTitle: 'لديكِ استفسار آخر أو ترغبين في استشارة مخصصة؟',
    faqHelpDesc: 'أخصائيات Sun Beauty متواجدات عبر واتساب لمساعدتكِ خطوة بخطوة',
    chatSpecialist: 'تحدثي مع خبيرة العناية الآن',

    // Floating & Chat
    chatPlaceholder: 'اكتبي استفساركِ هنا...',
    chatWhatsAppTooltip: 'تحدثي معنا مباشرة عبر واتساب',

    // Footer
    footerBrandDesc: 'منتجات فاخرة للعناية بالبشرة مستوحاة من نقاء الطبيعة، مصممة لتمنحكِ إشراقة طبيعية وبشرة صحية كل يوم مع خدمة التوصيل السريع والدعم المباشر عبر واتساب.',
    footerContact: 'خدمة العملاء والتواصل',
    footerAllRights: 'جميع الحقوق محفوظة لـ Sun Beauty ©',
    footerAboutSubtitle: 'نقدم لكِ تركيبات طبيعية وفعالة مستوحاة من الطبيعة ومعززة بأحدث الدراسات العلمية لبشرة مشرقة، نضرة وصحية.',
    footerCategoriesTitle: 'أقسام المنتجات',
    footerContactTitle: 'خدمة العملاء والتواصل',
    footerAddress: 'القاهرة، مصر - متجر إلكتروني وتوصيل لجميع المحافظات',
    footerPhone: '+20 100 000 0000',
    footerEmail: 'contact@sunbeauty.com',
    footerGuarantees: 'توصيل سريع وآمن ودفع إلكتروني سهل لجميع محافظات مصر',
    footerAdminLink: '🔒 مدخل الإدارة للمتجر (Admin Login)',
    footerAdminPortal: '⚙️ الانتقال إلى لوحة تحكم المتجر (Admin)',
    allRightsReserved: 'جميع الحقوق محفوظة.',
    footerPureBeauty: 'جمال نقي',
    footerFastShipping: 'شحن سريع',
    footerCod: 'دفع إلكتروني آمن',

    // Admin Login Modal
    loginTitle: 'تسجيل دخول الإدارة',
    loginSubtitle: 'خاص بإدارة متجر Sun Beauty لتعديل المنتجات والطلبات',
    loginError: 'اسم المستخدم أو كلمة المرور غير صحيحة.',
    loginUserLabel: 'اسم المستخدم أو البريد الإلكتروني',
    loginPassLabel: 'كلمة المرور',
    loginQuickFill: '',
    loginSubmit: 'دخول لوحة التحكم',

    // Admin Panel
    adminStatTotalSales: 'إجمالي المبيعات',
    adminStatSalesActive: 'طلبات مكتملة ومؤكدة',
    adminStatTotalOrders: 'إجمالي الطلبات',
    adminStatOrdersTotalRecorded: 'مسجلة في المتجر',
    adminStatPendingOrders: 'طلبات قيد الانتظار',
    adminStatPendingAction: 'تحتاج للمتابعة والتأكيد',
    adminStatInStock: 'منتجات متوفرة بالمخزون',
    adminStatStockReady: 'جاهزة للشحن والتسليم',
    adminRecentOrders: 'أحدث الطلبات الواردة',
    adminViewAllOrders: 'عرض كافة الطلبات',
    adminNoOrdersYet: 'لا توجد أي طلبات مسجلة حتى الآن',
    adminQuickActions: 'إجراءات سريعة',
    adminBtnAddProduct: 'إضافة منتج جديد',
    adminColOrder: 'الترتيب',
    adminColProduct: 'المنتج',
    adminColCategory: 'القسم',
    adminColPrice: 'السعر',
    adminColStock: 'المخزون',
    adminColActions: 'الإجراءات والترتيب',
    adminReorderTip: '💡 يمكن تغيير مكان أي منتج بسحبه وإفلاته بالماوس، أو باستخدام أزرار الأسهم (أعلى/أسفل)، أو كتابة رقم الترتيب المطلوب مباشرة.',
    adminNoOrdersFound: 'لم يتم العثور على أي طلبات في هذا التصنيف',
    orderedProducts: 'المنتجات المطلوبة',
    adminStoreSettingsTitle: 'إعدادات المتجر العامة، الواتساب، وبيانات الدفع',
    adminVodafoneCashNumber: 'رقم محفظة فودافون كاش المتجر (لتحويل العملاء)',
    adminInstapayHandle: 'عنوان / رقم حساب إنستاباي المتجر (InstaPay IPA)',
    adminSettingsSaved: 'تم حفظ إعدادات المتجر بنجاح!',
    adminSaveSettings: 'حفظ التعديلات',
    adminLoginTitle: 'تسجيل دخول لوحة الإدارة',
    adminLoginSubtitle: 'خاص بإدارة متجر Sun Beauty لتعديل المنتجات والطلبات',
    adminUsername: 'اسم المستخدم أو البريد الإلكتروني',
    adminPassword: 'كلمة المرور',
    adminQuickFill: '',
    adminLoginButton: 'دخول لوحة التحكم',
    adminInvalidCreds: 'بيانات الدخول غير صحيحة.',
    adminDashboardTitle: 'لوحة تحكم إدارة المتجر',
    adminViewStore: 'عرض المتجر',
    adminLogout: 'تسجيل الخروج',
    adminTabOverview: 'نظرة عامة',
    adminTabProducts: 'إدارة المنتجات',
    adminTabOrders: 'إدارة الطلبات',
    adminTabSettings: 'إعدادات المتجر',
    adminStatRevenue: 'إجمالي المبيعات',
    adminStatOrders: 'عدد الطلبات',
    adminStatPending: 'طلبات قيد الانتظار',
    adminStatStock: 'منتجات متوفرة بالمخزون',
    adminAddNewProduct: 'إضافة منتج جديد',
    adminSearchProducts: 'بحث في المنتجات...',
    adminOrdersFilterAll: 'جميع الطلبات',
    adminOrdersFilterPending: 'قيد الانتظار',
    adminOrdersFilterProcessing: 'قيد التجهيز',
    adminOrdersFilterShipped: 'تم الشحن',
    adminOrdersFilterDelivered: 'تم التسليم',
    adminOrdersFilterCancelled: 'ملغي',
    adminProductFormTitleNew: 'إضافة منتج جديد لـ Sun Beauty',
    adminProductFormTitleEdit: 'تعديل بيانات المنتج',
    adminResetDefaults: 'استعادة البيانات الافتراضية للمتجر',
    adminResetConfirm: 'هل أنت متأكد من رغبتك في استعادة البيانات الأصلية للمتجر؟',
  },

  en: {
    // Brand & Common
    brandName: 'Sun Beauty',
    brandSubtitle: 'Pure Botanical Skincare & Beauty',
    currency: 'EGP',
    languageName: 'English',
    switchLanguage: 'العربية',
    all: 'All',
    close: 'Close',
    cancel: 'Cancel',
    save: 'Save',
    delete: 'Delete',
    edit: 'Edit',
    search: 'Search',
    searchPlaceholder: 'Search for sugar wax, hair cream, shampoo, shower gel, bleaching cream, scrub, foot cream...',
    inStock: 'In Stock',
    outOfStock: 'Out of Stock',
    savePercent: 'OFF',
    saveAmount: 'Save',
    verifiedBuyer: 'Verified Buyer',
    quickView: 'Quick View',
    addToCart: 'Add to Cart',
    addedToCart: 'Added to Cart!',
    orderViaWhatsApp: 'WhatsApp Order',
    fastWhatsAppOrder: 'Instant WhatsApp Order / Consultation',
    freeShippingQualified: '🎉 Congratulations! You unlocked Free Shipping',
    freeShippingRemaining: 'Add {amount} {currency} more for Free Shipping',

    // Header
    navHome: 'Home',
    navProducts: 'All Products',
    navSweet: 'Sugar Wax',
    navBrighteningMask: 'Brightening Mask',
    navHairCream: 'Hair Creams',
    navShampoo: 'Shampoo',
    navShowerGel: 'Shower Gel',
    navBleaching: 'Bleaching Cream',
    navScrub: 'Body & Face Scrub',
    navAkerFassi: 'Gazelle Heel',
    navReviews: 'Reviews',
    navAbout: 'About Sun Beauty',
    navFaq: 'FAQ',
    consultationButton: 'WhatsApp Consultation',
    cart: 'Cart',
    adminPortal: 'Admin Panel',
    naturalBadge: '100% Natural Botanicals',
    deliveryBadge: 'Express Delivery Across Egypt',

    // Hero Section
    heroPill: 'Comprehensive Hair & Body Care | Sun Beauty',
    heroTitle1: 'Radiant Natural Beauty',
    heroTitle2: 'Complete Hair & Body Rituals',
    heroSubtitle: 'Discover Sun Beauty’s complete care range: all-natural sugar wax, nourishing hair creams & sulfate-free shampoos, fresh shower gels, gentle bleaching creams, radiant scrubs, and rosy gazelle heel gels.',
    heroAdvantage1: 'Clean & Safe Formulations',
    heroAdvantage2: 'Deep Hydration & Radiant Glow',
    heroAdvantage3: 'Express Fast Shipping',
    shopNow: 'Shop Collection Now',
    heroWhatsAppCta: 'Instant WhatsApp Order / Free Advice',
    heroRatingText: '4.9 / 5 Customer Rating',
    heroTrustText: 'Over 12,000+ satisfied clients across Egypt trust Sun Beauty',
    mostRequestedBadge: 'Most Loved Collection',
    heroSaveToday: 'Save up to 25% Today ✨',
    statIngredients: 'Ingredients',
    statIngredientsVal: '100% Natural',
    statShipping: 'Shipping',
    statShippingVal: '24-48 Hours',
    statGuarantee: 'Guarantee',
    statGuaranteeVal: 'Free Exchange',
    dermatologistTested: 'Dermatologist Tested & Approved',
    parabenFree: 'Free of Parabens, Sulfates & Harsh Fragrance',

    // Value Pillars
    pillar1Title: '100% Pure Botanicals',
    pillar1Desc: 'Certified organic extracts and active oils',
    pillar2Title: 'Express Egypt Shipping',
    pillar2Desc: 'Delivered in 24-48 hours to your doorstep',
    pillar3Title: 'Secure Digital Payments',
    pillar3Desc: 'Easy InstaPay & Vodafone Cash',
    pillar4Title: 'Free Consultation',
    pillar4Desc: 'Skincare specialists ready on WhatsApp',

    // Products Section
    productsTitleBadge: 'Our Exclusive Holistic Care Collection',
    productsTitle: 'Sun Beauty Luxury Collection',
    productsSubtitle: 'Pure, botanical formulations designed to deeply nourish, hydrate, and give your skin its healthiest natural glow.',
    showingProductsCount: 'Showing {count} products',
    inCategory: 'in "{category}" category',
    sortBy: 'Sort by:',
    sortFeatured: 'Featured First ✨',
    sortBestSeller: 'Best Sellers 🔥',
    sortRating: 'Highest Rated ⭐',
    sortPriceLow: 'Price: Low to High',
    sortPriceHigh: 'Price: High to Low',
    noProductsFound: 'No matching products found',
    noProductsDesc: 'Try searching with different keywords or browse other categories.',
    viewAllProducts: 'View All Products',

    // Product Modal
    productTaxIncluded: 'Tax included in price',
    suitableFor: 'Suitable for:',
    tabBenefits: 'Key Benefits',
    tabIngredients: 'Active Ingredients',
    tabHowToUse: 'How to Use',
    ingredientsLead: 'Clean formulation carefully curated with the highest standards of botanical purity:',
    howToUseLead: 'Recommended Usage Guidelines:',
    howToUseDefault: 'Apply an appropriate amount onto clean, dry skin morning or evening with gentle upward motions.',
    quantityLabel: 'Quantity:',
    addToCartWithPrice: 'Add to Cart ({price} {currency})',
    directWhatsAppOrder: 'Direct Order via WhatsApp',
    authenticGuarantee: '100% Guaranteed Authentic & Premium Quality',
    fastShippingGuarantee: 'Fast, secure & premium doorstep packaging',
    reviewsCountLabel: 'verified reviews',

    // Cart Drawer
    cartTitle: 'Shopping Cart',
    cartEmptyTitle: 'Your Cart is Empty',
    cartEmptySubtitle: 'You haven’t added any beauty items yet. Explore our bestsellers now!',
    discoverProducts: 'Explore Products',
    couponLabel: 'Coupon Code',
    couponPlaceholder: 'Enter discount code',
    applyCoupon: 'Apply Discount',
    subtotal: 'Subtotal',
    shipping: 'Shipping Cost',
    shippingFree: 'Free 🚚',
    discount: 'Discount',
    total: 'Final Total',
    proceedToCheckout: 'Proceed to Checkout',
    fastWhatsAppCheckout: 'Fast Checkout via WhatsApp',
    itemQuantity: 'Qty',
    remove: 'Remove',

    // Checkout Modal
    checkoutTitle: 'Checkout & Delivery Details',
    checkoutSubtitle: 'Instant confirmation and direct WhatsApp support',
    orderSuccessTitle: 'Order Confirmed Successfully 🎉',
    orderSuccessSubtitle: 'Thank you for choosing Sun Beauty! Your order has been placed and our team will be in touch.',
    orderNumber: 'Order ID:',
    customerDetails: 'Customer & Shipping Info',
    fullName: 'Full Name *',
    fullNamePlaceholder: 'e.g. Sarah Mohamed',
    phone: 'Phone / WhatsApp Number *',
    phonePlaceholder: 'e.g. 01012345678',
    cityGov: 'City / Governorate *',
    detailedAddress: 'Detailed Address (Street, Building, Apartment) *',
    addressPlaceholder: 'e.g. Maadi, Street 9, Building 12, Apt 4',
    orderNotes: 'Order Notes (Optional)',
    notesPlaceholder: 'Any specific instructions regarding delivery time...',
    paymentMethod: 'Payment Method (Transfer Before WhatsApp)',
    payCod: 'Cash on Delivery (COD)',
    payVodafoneCash: '📱 Vodafone Cash Wallet',
    payInstapay: '⚡ InstaPay Transfer',
    amountToTransfer: 'Amount to Transfer Now:',
    copyPaymentNumber: 'Copy Number',
    paymentNumberCopied: 'Copied Successfully! ✓',
    senderWalletLabel: 'Sender Wallet / Account Ref (Optional for confirmation)',
    senderWalletPlaceholder: 'e.g. 01012345678 or Sender Name',
    transferBeforeWhatsappNotice: 'Please transfer the total amount first, then submit order to proceed to WhatsApp with payment proof.',
    orderSummary: 'Order & Billing Summary',
    confirmAndSendOrder: 'Confirm Order & Send via WhatsApp',
    fillRequiredFields: 'Please fill in all required fields (Name, Phone, Address)',
    orderSuccessThankYou: 'Your order details were submitted successfully. You can open WhatsApp to confirm the exact delivery schedule.',
    orderWhatsAppNotif: 'Open WhatsApp to finalize order',
    openWhatsAppNow: 'Send Order via WhatsApp Now',
    continueShopping: 'Continue Shopping',

    // Reviews Section
    reviewsBadge: 'Real & Verified Experiences',
    reviewsTitle: 'What Our Clients Say About Sun Beauty',
    reviewsSubtitle: 'We take pride in the trust of thousands of clients across Egypt whose skin has transformed with our botanical skincare routines.',
    shareExperience: 'Share Your Review',
    addReviewTitle: 'Add Your Review for Sun Beauty',
    reviewName: 'Name',
    reviewNamePlaceholder: 'Your Name',
    reviewCity: 'City / Governorate',
    reviewCityPlaceholder: 'e.g. Cairo',
    reviewProduct: 'Product Reviewed',
    reviewRating: 'Rating',
    reviewComment: 'Your Feedback in Detail',
    reviewCommentPlaceholder: 'Share your honest experience with the product...',
    submitReview: 'Publish Review',

    // About Section
    aboutBadge: 'Pure Botanical Care',
    aboutTitle: 'The Sun Beauty Story .. Pure Radiance Starts Here',
    aboutDesc1: 'At Sun Beauty, we believe true radiance stems from botanical harmony backed by dermatological innovation. We craft clean, luxurious skincare that unlocks your skin’s natural glow and lasting hydration.',
    aboutDesc2: 'All our products are crafted under strict quality standards, free from harsh ingredients, formulated for all skin types, and paired with seamless WhatsApp ordering and dedicated support.',
    aboutVal1Title: 'Pure Botanical Extracts',
    aboutVal1Desc: 'We source certified organic oils and active botanical extracts with proven efficacy.',
    aboutVal2Title: 'Zero Harsh Chemicals',
    aboutVal2Desc: 'Our formulas are 100% free from parabens, harsh sulfates, drying alcohols, and artificial dyes.',
    aboutVal3Title: 'Deep Moisture & Glow',
    aboutVal3Desc: 'We merge botanical secrets with modern dermatological science for optimal glow and hydration.',
    aboutVal4Title: 'Dedicated Skincare Support',
    aboutVal4Desc: 'Our skincare consultants are always on WhatsApp to help you pick the perfect routine.',
    talkToSkincareSpecialist: 'Chat with a Skincare Specialist on WhatsApp',
    aboutStoryTitle1: 'The Sun Beauty Story ..',
    aboutStoryTitle2: 'Natural Beauty Starts With Pure Care',
    sunBeautyPromise: 'Sun Beauty Promise',
    sunBeautyPromiseDesc: 'Glowing, balanced, healthy skin without compromise or complications.',
    value1Title: '100% Pure Botanical Extracts',
    value1Desc: 'We source certified organic oils and active botanical extracts with proven efficacy.',
    value2Title: 'Free From Harsh Chemicals',
    value2Desc: 'Our formulas are 100% free from parabens, harsh sulfates, drying alcohols, and artificial dyes.',
    value3Title: 'Scientifically Formulated',
    value3Desc: 'We merge botanical secrets with modern dermatological science for optimal glow and hydration.',
    value4Title: 'Dedicated Care & Consultation',
    value4Desc: 'Our skincare consultants are always on WhatsApp to help you pick the perfect routine.',

    // FAQs
    faqBadge: 'Frequently Asked Questions',
    faqTitle: 'Everything You Need to Know About Ordering & Skincare',
    faqSubtitle: 'Here are answers to the most common questions for a smooth experience',
    faqQ1: 'How do I place an order with Sun Beauty?',
    faqA1: 'You can easily add items to your cart and click "Instant WhatsApp Order" or fill your shipping info at checkout to be transferred directly to WhatsApp with your order summary.',
    faqQ2: 'What payment methods do you accept?',
    faqA2: 'We offer fast and secure electronic payments via InstaPay direct bank transfer and mobile wallets like Vodafone Cash.',
    faqQ3: 'How long does shipping take?',
    faqA3: 'Delivery within Beheira takes 24 to 48 hours. For all other governorates, it takes 3 to 4 business days maximum.',
    faqQ4: 'Are Sun Beauty products suitable for sensitive skin?',
    faqA4: 'Yes, all our formulas are hypoallergenic, paraben-free, and formulated with gentle botanical actives safe for sensitive skin types.',
    faqQ5: 'Can I get a personalized skincare consultation?',
    faqA5: 'Absolutely! Message our beauty specialists on WhatsApp anytime for a complimentary personalized routine recommendation tailored to your skin needs.',
    faq1Q: 'How do I place an order with Sun Beauty?',
    faq1A: 'You can easily add items to your cart and click "Instant WhatsApp Order" or fill your shipping info at checkout to be transferred directly to WhatsApp with your order summary.',
    faq2Q: 'What payment methods do you accept?',
    faq2A: 'We offer fast and secure electronic payments via InstaPay direct bank transfer and mobile wallets like Vodafone Cash.',
    faq3Q: 'How long does shipping take?',
    faq3A: 'Delivery within Beheira takes 24 to 48 hours. For all other governorates, it takes 3 to 4 business days maximum.',
    faq4Q: 'Are Sun Beauty products suitable for sensitive skin?',
    faq4A: 'Yes, all our formulas are hypoallergenic, paraben-free, and formulated with gentle botanical actives safe for sensitive skin types.',
    faq5Q: 'Can I get a personalized skincare consultation?',
    faq5A: 'Absolutely! Message our beauty specialists on WhatsApp anytime for a complimentary personalized routine recommendation tailored to your skin needs.',
    faqHelpTitle: 'Have another question or want personalized skincare advice?',
    faqHelpDesc: 'Our skincare advisors are available on WhatsApp to guide you anytime',
    chatSpecialist: 'Chat With Specialist Now',

    // Floating & Chat
    chatPlaceholder: 'Type your question here...',
    chatWhatsAppTooltip: 'Chat with us directly on WhatsApp',

    // Footer
    footerBrandDesc: 'Luxury clean skincare crafted from botanical purity, giving you glowing, healthy skin every day with express delivery and instant WhatsApp support.',
    footerContact: 'Customer Care & Contact',
    footerAllRights: 'All rights reserved to Sun Beauty ©',
    footerAboutSubtitle: 'We craft clean, effective skincare inspired by nature and backed by science for healthy, glowing, radiant skin.',
    footerCategoriesTitle: 'Product Categories',
    footerContactTitle: 'Customer Care & Contact',
    footerAddress: 'Cairo, Egypt - Online store with nationwide delivery',
    footerPhone: '+20 100 000 0000',
    footerEmail: 'contact@sunbeauty.com',
    footerGuarantees: 'Fast & secure shipping and easy digital payments across Egypt',
    footerAdminLink: '🔒 Store Admin Login',
    footerAdminPortal: '⚙️ Go to Store Admin Panel',
    allRightsReserved: 'All rights reserved.',
    footerPureBeauty: 'Pure Beauty',
    footerFastShipping: 'Fast Shipping',
    footerCod: 'Secure Digital Payment',

    // Admin Login Modal
    loginTitle: 'Admin Portal Login',
    loginSubtitle: 'Restricted to Sun Beauty administrators for managing products and orders',
    loginError: 'Invalid username or password.',
    loginUserLabel: 'Username or Email',
    loginPassLabel: 'Password',
    loginQuickFill: '',
    loginSubmit: 'Login to Dashboard',

    // Admin Panel
    adminStatTotalSales: 'Total Sales',
    adminStatSalesActive: 'Confirmed & Completed Orders',
    adminStatTotalOrders: 'Total Orders',
    adminStatOrdersTotalRecorded: 'Recorded in store',
    adminStatPendingOrders: 'Pending Orders',
    adminStatPendingAction: 'Requires follow-up',
    adminStatInStock: 'Products in Stock',
    adminStatStockReady: 'Ready for delivery',
    adminRecentOrders: 'Recent Customer Orders',
    adminViewAllOrders: 'View All Orders',
    adminNoOrdersYet: 'No orders recorded yet',
    adminQuickActions: 'Quick Actions',
    adminBtnAddProduct: 'Add New Product',
    adminColOrder: 'Order',
    adminColProduct: 'Product',
    adminColCategory: 'Category',
    adminColPrice: 'Price',
    adminColStock: 'Stock',
    adminColActions: 'Actions & Order',
    adminReorderTip: '💡 Reorder products freely by drag & drop, clicking up/down arrows, or typing a position number directly.',
    adminNoOrdersFound: 'No orders found matching this filter',
    orderedProducts: 'Ordered Products',
    adminStoreSettingsTitle: 'General Store, WhatsApp & Payment Settings',
    adminVodafoneCashNumber: 'Store Vodafone Cash Number (For customer transfers)',
    adminInstapayHandle: 'Store InstaPay Handle / Number (InstaPay IPA)',
    adminSettingsSaved: 'Store settings saved successfully!',
    adminSaveSettings: 'Save Changes',
    adminLoginTitle: 'Admin Portal Login',
    adminLoginSubtitle: 'Restricted to Sun Beauty administrators for managing products and orders',
    adminUsername: 'Username or Email',
    adminPassword: 'Password',
    adminQuickFill: '',
    adminLoginButton: 'Login to Dashboard',
    adminInvalidCreds: 'Invalid credentials.',
    adminDashboardTitle: 'Store Management Dashboard',
    adminViewStore: 'View Store',
    adminLogout: 'Logout',
    adminTabOverview: 'Overview',
    adminTabProducts: 'Products',
    adminTabOrders: 'Orders',
    adminTabSettings: 'Settings',
    adminStatRevenue: 'Total Revenue',
    adminStatOrders: 'Total Orders',
    adminStatPending: 'Pending Orders',
    adminStatStock: 'In-Stock Products',
    adminAddNewProduct: 'Add New Product',
    adminSearchProducts: 'Search products...',
    adminOrdersFilterAll: 'All Orders',
    adminOrdersFilterPending: 'Pending',
    adminOrdersFilterProcessing: 'Processing',
    adminOrdersFilterShipped: 'Shipped',
    adminOrdersFilterDelivered: 'Delivered',
    adminOrdersFilterCancelled: 'Cancelled',
    adminProductFormTitleNew: 'Add New Product to Sun Beauty',
    adminProductFormTitleEdit: 'Edit Product Details',
    adminResetDefaults: 'Reset to Default Store Data',
    adminResetConfirm: 'Are you sure you want to reset all store data to defaults?',
  },
};

// Bilingual category dictionary mapping
export const CATEGORY_MAP: Record<string, { ar: string; en: string }> = {
  'الكل': { ar: 'الكل', en: 'All' },
  'All': { ar: 'الكل', en: 'All' },
  'سويت': { ar: 'سويت', en: 'Sweet (Sugar Wax)' },
  'Sweet (Sugar Wax)': { ar: 'سويت', en: 'Sweet (Sugar Wax)' },
  'Sweet': { ar: 'سويت', en: 'Sweet (Sugar Wax)' },
  'ماسك للتفتيح': { ar: 'ماسك للتفتيح', en: 'Brightening Mask' },
  'ماسك تفتيح': { ar: 'ماسك للتفتيح', en: 'Brightening Mask' },
  'ماسك': { ar: 'ماسك للتفتيح', en: 'Brightening Mask' },
  'Brightening Mask': { ar: 'ماسك للتفتيح', en: 'Brightening Mask' },
  'Face Mask': { ar: 'ماسك للتفتيح', en: 'Brightening Mask' },
  'كريمات للشعر': { ar: 'كريمات للشعر', en: 'Hair Creams' },
  'Hair Creams': { ar: 'كريمات للشعر', en: 'Hair Creams' },
  'شامبو': { ar: 'شامبو', en: 'Shampoo' },
  'Shampoo': { ar: 'شامبو', en: 'Shampoo' },
  'شاور جل': { ar: 'شاور جل', en: 'Shower Gel' },
  'Shower Gel': { ar: 'شاور جل', en: 'Shower Gel' },
  'صبغة التشقير': { ar: 'صبغة التشقير', en: 'Bleaching Cream' },
  'Bleaching Cream': { ar: 'صبغة التشقير', en: 'Bleaching Cream' },
  'مقشر': { ar: 'مقشر', en: 'Scrub & Exfoliators' },
  'صنفرة': { ar: 'مقشر', en: 'Scrub & Exfoliators' },
  'Scrub & Exfoliators': { ar: 'مقشر', en: 'Scrub & Exfoliators' },
  'Scrub': { ar: 'مقشر', en: 'Scrub & Exfoliators' },
  'كعب غزال': { ar: 'كعب غزال', en: 'Gazelle Heel Care' },
  'Gazelle Heel Care': { ar: 'كعب غزال', en: 'Gazelle Heel Care' },
  'Gazelle Heel': { ar: 'كعب غزال', en: 'Gazelle Heel Care' },
  'Aker Fassi & Foot Care': { ar: 'كعب غزال', en: 'Gazelle Heel Care' },
  'Aker Fassi': { ar: 'كعب غزال', en: 'Gazelle Heel Care' },
};

export const CATEGORIES_LIST = [
  { key: 'الكل', ar: 'الكل', en: 'All' },
  { key: 'سويت', ar: 'سويت', en: 'Sweet (Sugar Wax)' },
  { key: 'ماسك للتفتيح', ar: 'ماسك للتفتيح', en: 'Brightening Mask' },
  { key: 'كريمات للشعر', ar: 'كريمات للشعر', en: 'Hair Creams' },
  { key: 'شامبو', ar: 'شامبو', en: 'Shampoo' },
  { key: 'شاور جل', ar: 'شاور جل', en: 'Shower Gel' },
  { key: 'صبغة التشقير', ar: 'صبغة التشقير', en: 'Bleaching Cream' },
  { key: 'مقشر', ar: 'مقشر', en: 'Scrub & Exfoliators' },
  { key: 'كعب غزال', ar: 'كعب غزال', en: 'Gazelle Heel Care' },
];

export const GOVERNORATES_LIST = [
  { ar: 'القاهرة', en: 'Cairo' },
  { ar: 'الجيزة', en: 'Giza' },
  { ar: 'الإسكندرية', en: 'Alexandria' },
  { ar: 'الدقهلية / المنصورة', en: 'Dakahlia / Mansoura' },
  { ar: 'القليوبية', en: 'Qalyubia' },
  { ar: 'الشرقية / الزقازيق', en: 'Sharqia / Zagazig' },
  { ar: 'الغربية / طنطا', en: 'Gharbia / Tanta' },
  { ar: 'المنوفية', en: 'Monufia' },
  { ar: 'البحيرة', en: 'Beheira' },
  { ar: 'كفر الشيخ', en: 'Kafr El Sheikh' },
  { ar: 'دمياط', en: 'Damietta' },
  { ar: 'بورسعيد', en: 'Port Said' },
  { ar: 'الإسماعيلية', en: 'Ismailia' },
  { ar: 'السويس', en: 'Suez' },
  { ar: 'بني سويف', en: 'Beni Suef' },
  { ar: 'الفيوم', en: 'Fayoum' },
  { ar: 'المنيا', en: 'Minya' },
  { ar: 'أسيوط', en: 'Asyut' },
  { ar: 'سوهاج', en: 'Sohag' },
  { ar: 'قنا', en: 'Qena' },
  { ar: 'الأقصر', en: 'Luxor' },
  { ar: 'أسوان', en: 'Aswan' },
  { ar: 'البحر الأحمر / الغردقة', en: 'Red Sea / Hurghada' },
  { ar: 'شرم الشيخ / جنوب سيناء', en: 'Sharm El Sheikh / South Sinai' },
  { ar: 'مرسى مطروح', en: 'Marsa Matruh' },
];
