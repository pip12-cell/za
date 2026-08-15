import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Product, CartItem, Order, StoreSettings, Review, Language } from '../types';
import {
  INITIAL_PRODUCTS,
  INITIAL_SETTINGS,
  INITIAL_REVIEWS,
} from '../data/initialData';
import { translations, TranslationDictionary } from '../i18n/translations';
import {
  PERSISTENCE_KEYS,
  loadInitialProducts,
  loadInitialSettings,
  loadInitialOrders,
  loadInitialReviews,
  loadInitialCart,
  loadDeletedProductIds,
  saveDeletedProductIds,
  safeLocalStorageSet,
  safeLocalStorageGet,
  idbGet,
} from '../utils/storage';

interface StoreContextType {
  // Language & Localization
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: keyof TranslationDictionary, params?: Record<string, string | number>) => string;
  getProductName: (product: Product) => string;
  getProductCategory: (product: Product) => string;
  getProductShortDesc: (product: Product) => string;
  getProductDesc: (product: Product) => string;
  getProductBenefits: (product: Product) => string[];
  getProductIngredients: (product: Product) => string[];
  getProductHowToUse: (product: Product) => string;
  getProductVolume: (product: Product) => string;
  getProductSkinType: (product: Product) => string[];
  getProductBadge: (product: Product) => string | undefined;
  getStoreCurrency: () => string;
  getStoreTagline: () => string;
  getStoreBanner: () => string;
  getStoreStory: () => string;
  getStoreAddress: () => string;

  // Products
  products: Product[];
  addProduct: (product: Omit<Product, 'id'>) => void;
  updateProduct: (id: string, product: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  toggleStock: (id: string) => void;
  reorderProducts: (newProducts: Product[]) => void;
  moveProduct: (id: string, direction: 'up' | 'down' | 'top' | 'bottom') => void;
  changeProductPosition: (id: string, newPosition: number) => void;

  // Filter & Search
  selectedCategory: string;
  setSelectedCategory: (cat: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;

  // Cart
  cart: CartItem[];
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  cartCount: number;
  cartSubtotal: number;
  shippingCost: number;
  isFreeShipping: boolean;
  amountNeededForFreeShipping: number;

  // Coupon
  couponCode: string | null;
  discountAmount: number;
  applyCoupon: (code: string) => { success: boolean; message: string };
  removeCoupon: () => void;

  // Orders
  orders: Order[];
  createOrder: (orderData: Omit<Order, 'id' | 'createdAt'>) => Order;
  updateOrderStatus: (orderId: string, status: Order['status']) => void;
  deleteOrder: (orderId: string) => void;

  // Reviews
  reviews: Review[];
  addReview: (review: Omit<Review, 'id' | 'date'>) => void;

  // Settings
  settings: StoreSettings;
  updateSettings: (newSettings: StoreSettings) => void;
  resetToDefaults: () => void;

  // Admin Auth
  isAdmin: boolean;
  loginAdmin: (identifier: string, pass: string) => boolean;
  logoutAdmin: () => void;

  // UI Modals
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  isCheckoutOpen: boolean;
  setIsCheckoutOpen: (open: boolean) => void;
  selectedProductModal: Product | null;
  setSelectedProductModal: (product: Product | null) => void;
  isAdminLoginOpen: boolean;
  setIsAdminLoginOpen: (open: boolean) => void;
  isAdminPanelOpen: boolean;
  setIsAdminPanelOpen: (open: boolean) => void;
  isProductFormOpen: boolean;
  setIsProductFormOpen: (open: boolean) => void;
  editingProduct: Product | null;
  setEditingProduct: (product: Product | null) => void;

  // Toast Notification
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

const STORAGE_KEYS = {
  LANGUAGE: 'sunbeauty_language_v1',
  PRODUCTS: 'sunbeauty_products_v7',
  SETTINGS: 'sunbeauty_settings_v7',
  ORDERS: 'sunbeauty_orders_v6',
  REVIEWS: 'sunbeauty_reviews_v6',
  CART: 'sunbeauty_cart_v6',
  ADMIN: 'sunbeauty_admin_logged_in_v6',
};

export const StoreProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // 1. Language State
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = safeLocalStorageGet<string>(PERSISTENCE_KEYS.LANGUAGE, 'ar');
    if (saved === 'ar' || saved === 'en') return saved;
    return 'ar';
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    safeLocalStorageSet(PERSISTENCE_KEYS.LANGUAGE, lang);
  };

  // Sync HTML dir and lang on change
  useEffect(() => {
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
  }, [language]);

  // Helper Translation function
  const t = (key: keyof TranslationDictionary, params?: Record<string, string | number>): string => {
    const dict = translations[language] || translations.ar;
    let str = dict[key] || translations.ar[key] || String(key);
    if (params) {
      Object.entries(params).forEach(([pKey, pVal]) => {
        str = str.replace(new RegExp(`\\{${pKey}\\}`, 'g'), String(pVal));
      });
    }
    return str;
  };

  // Localized field getters
  const getProductName = (product: Product): string => {
    if (language === 'en' && product.nameEn) return product.nameEn;
    return product.name;
  };

  const getProductCategory = (product: Product): string => {
    if (language === 'en' && product.categoryEn) return product.categoryEn;
    return product.category;
  };

  const getProductShortDesc = (product: Product): string => {
    if (language === 'en' && product.shortDescriptionEn) return product.shortDescriptionEn;
    return product.shortDescription;
  };

  const getProductDesc = (product: Product): string => {
    if (language === 'en' && product.descriptionEn) return product.descriptionEn;
    return product.description;
  };

  const getProductBenefits = (product: Product): string[] => {
    if (language === 'en' && product.benefitsEn && product.benefitsEn.length > 0) {
      return product.benefitsEn;
    }
    return product.benefits;
  };

  const getProductIngredients = (product: Product): string[] => {
    if (language === 'en' && product.ingredientsEn && product.ingredientsEn.length > 0) {
      return product.ingredientsEn;
    }
    return product.ingredients;
  };

  const getProductHowToUse = (product: Product): string => {
    if (language === 'en' && product.howToUseEn) return product.howToUseEn;
    return product.howToUse;
  };

  const getProductVolume = (product: Product): string => {
    if (language === 'en' && product.volumeEn) return product.volumeEn;
    return product.volume;
  };

  const getProductSkinType = (product: Product): string[] => {
    if (language === 'en' && product.skinTypeEn && product.skinTypeEn.length > 0) {
      return product.skinTypeEn;
    }
    return product.skinType;
  };

  const getProductBadge = (product: Product): string | undefined => {
    if (language === 'en' && product.badgeEn) return product.badgeEn;
    return product.badge;
  };

  const getStoreCurrency = (): string => {
    if (language === 'en') return settings.currencyEn || 'EGP';
    return settings.currency;
  };

  const getStoreTagline = (): string => {
    if (language === 'en' && settings.taglineEn) return settings.taglineEn;
    return settings.tagline;
  };

  const getStoreBanner = (): string => {
    if (language === 'en' && settings.bannerTextEn) return settings.bannerTextEn;
    return settings.bannerText;
  };

  const getStoreStory = (): string => {
    if (language === 'en' && settings.aboutStoryEn) return settings.aboutStoryEn;
    return settings.aboutStory;
  };

  const getStoreAddress = (): string => {
    if (language === 'en' && settings.addressEn) return settings.addressEn;
    return settings.address;
  };

  // 2. Settings State
  const [settings, setSettings] = useState<StoreSettings>(() => loadInitialSettings());

  // 3. Deleted Product IDs State
  const [deletedProductIds, setDeletedProductIds] = useState<Set<string>>(() => loadDeletedProductIds());

  // 4. Products State
  const [products, setProducts] = useState<Product[]>(() => loadInitialProducts());

  // 5. Orders State
  const [orders, setOrders] = useState<Order[]>(() => loadInitialOrders());

  // 6. Reviews State
  const [reviews, setReviews] = useState<Review[]>(() => loadInitialReviews());

  // 7. Cart State
  const [cart, setCart] = useState<CartItem[]>(() => loadInitialCart());

  // 8. Filter & Search
  const [selectedCategory, setSelectedCategory] = useState<string>('الكل');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // 9. Coupon State
  const [couponCode, setCouponCode] = useState<string | null>(null);
  const [discountAmount, setDiscountAmount] = useState<number>(0);

  // 10. Admin Login State
  const [isAdmin, setIsAdmin] = useState<boolean>(() => {
    return safeLocalStorageGet<string>(PERSISTENCE_KEYS.ADMIN, 'false') === 'true';
  });

  // 11. UI Modals
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [selectedProductModal, setSelectedProductModal] = useState<Product | null>(null);
  const [isAdminLoginOpen, setIsAdminLoginOpen] = useState(false);
  const [isAdminPanelOpen, setIsAdminPanelOpen] = useState(false);
  const [isProductFormOpen, setIsProductFormOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // 12. Toast Notifications
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((current) => (current === msg ? null : current));
    }, 4000);
  };

  // Asynchronous backup check from IndexedDB on startup (if localStorage was cleared)
  useEffect(() => {
    idbGet<Product[]>(PERSISTENCE_KEYS.PRODUCTS).then((idbProducts) => {
      if (Array.isArray(idbProducts) && idbProducts.length > 0) {
        setProducts((current) => {
          // If in-memory/localStorage had fewer products than IndexedDB backup, restore!
          if (current.length < idbProducts.length) {
            safeLocalStorageSet(PERSISTENCE_KEYS.PRODUCTS, idbProducts);
            return idbProducts;
          }
          return current;
        });
      }
    }).catch(() => {});
  }, []);

  // Sync to LocalStorage safely on state changes
  useEffect(() => {
    safeLocalStorageSet(PERSISTENCE_KEYS.PRODUCTS, products);
  }, [products]);

  useEffect(() => {
    safeLocalStorageSet(PERSISTENCE_KEYS.SETTINGS, settings);
  }, [settings]);

  useEffect(() => {
    safeLocalStorageSet(PERSISTENCE_KEYS.ORDERS, orders);
  }, [orders]);

  useEffect(() => {
    safeLocalStorageSet(PERSISTENCE_KEYS.REVIEWS, reviews);
  }, [reviews]);

  useEffect(() => {
    safeLocalStorageSet(PERSISTENCE_KEYS.CART, cart);
  }, [cart]);

  useEffect(() => {
    safeLocalStorageSet(PERSISTENCE_KEYS.ADMIN, isAdmin ? 'true' : 'false');
  }, [isAdmin]);

  useEffect(() => {
    saveDeletedProductIds(deletedProductIds);
  }, [deletedProductIds]);

  // Product Operations
  const addProduct = (productData: Omit<Product, 'id'>) => {
    const newProduct: Product = {
      ...productData,
      id: `sb-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    };
    setProducts((prev) => {
      const updated = [newProduct, ...prev];
      safeLocalStorageSet(PERSISTENCE_KEYS.PRODUCTS, updated);
      return updated;
    });
  };

  const updateProduct = (id: string, updatedData: Partial<Product>) => {
    setProducts((prev) => {
      const updated = prev.map((p) => (p.id === id ? { ...p, ...updatedData } : p));
      safeLocalStorageSet(PERSISTENCE_KEYS.PRODUCTS, updated);
      return updated;
    });
  };

  const deleteProduct = (id: string) => {
    // Record as deleted so initial products never re-appear
    setDeletedProductIds((prev) => {
      const next = new Set<string>(prev);
      next.add(id);
      saveDeletedProductIds(next);
      return next;
    });
    setProducts((prev) => {
      const updated = prev.filter((p) => p.id !== id);
      safeLocalStorageSet(PERSISTENCE_KEYS.PRODUCTS, updated);
      return updated;
    });
    setCart((prev) => prev.filter((item) => item.product.id !== id));
  };

  const toggleStock = (id: string) => {
    setProducts((prev) => {
      const updated = prev.map((p) => (p.id === id ? { ...p, inStock: !p.inStock } : p));
      safeLocalStorageSet(PERSISTENCE_KEYS.PRODUCTS, updated);
      return updated;
    });
  };

  const reorderProducts = (newProducts: Product[]) => {
    setProducts(newProducts);
    safeLocalStorageSet(PERSISTENCE_KEYS.PRODUCTS, newProducts);
  };

  const moveProduct = (id: string, direction: 'up' | 'down' | 'top' | 'bottom') => {
    setProducts((prev) => {
      const index = prev.findIndex((p) => p.id === id);
      if (index === -1) return prev;
      const newArr = [...prev];
      const [item] = newArr.splice(index, 1);
      if (direction === 'up') {
        const targetIndex = Math.max(0, index - 1);
        newArr.splice(targetIndex, 0, item);
      } else if (direction === 'down') {
        const targetIndex = Math.min(newArr.length, index + 1);
        newArr.splice(targetIndex, 0, item);
      } else if (direction === 'top') {
        newArr.unshift(item);
      } else if (direction === 'bottom') {
        newArr.push(item);
      }
      safeLocalStorageSet(PERSISTENCE_KEYS.PRODUCTS, newArr);
      return newArr;
    });
  };

  const changeProductPosition = (id: string, newPosition: number) => {
    setProducts((prev) => {
      const currentIndex = prev.findIndex((p) => p.id === id);
      if (currentIndex === -1) return prev;
      const targetIndex = Math.max(0, Math.min(prev.length - 1, newPosition - 1));
      if (currentIndex === targetIndex) return prev;

      const newArr = [...prev];
      const [item] = newArr.splice(currentIndex, 1);
      newArr.splice(targetIndex, 0, item);
      safeLocalStorageSet(PERSISTENCE_KEYS.PRODUCTS, newArr);
      return newArr;
    });
  };

  // Cart Operations
  const addToCart = (product: Product, quantity = 1) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, quantity }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
    setCouponCode(null);
    setDiscountAmount(0);
  };

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const cartSubtotal = cart.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0
  );

  const isFreeShipping = cartSubtotal >= settings.freeShippingThreshold;
  const shippingCost = cart.length === 0 ? 0 : isFreeShipping ? 0 : settings.shippingCost;
  const amountNeededForFreeShipping = Math.max(
    0,
    settings.freeShippingThreshold - cartSubtotal
  );

  // Coupon Logic
  const applyCoupon = (code: string) => {
    const cleanCode = code.trim().toUpperCase();
    if (!cleanCode) {
      return { success: false, message: language === 'en' ? 'Please enter a coupon code' : 'يرجى إدخال كود الخصم' };
    }

    if (cleanCode === 'WELCOME' || cleanCode === 'SUNBEAUTY' || cleanCode === 'GLOW') {
      const discount = Math.round(cartSubtotal * 0.15);
      setCouponCode(cleanCode);
      setDiscountAmount(discount);
      return {
        success: true,
        message: language === 'en' ? `🎉 Coupon applied: 15% off (-${discount} ${getStoreCurrency()})` : `🎉 تم تطبيق الخصم بنجاح! تم خصم 15% (${discount} ${getStoreCurrency()})`,
      };
    }

    return {
      success: false,
      message: language === 'en' ? 'Invalid coupon code.' : 'كود الخصم غير صالح.',
    };
  };

  const removeCoupon = () => {
    setCouponCode(null);
    setDiscountAmount(0);
  };

  // Orders
  const createOrder = (orderData: Omit<Order, 'id' | 'createdAt'>): Order => {
    const newOrder: Order = {
      ...orderData,
      id: `SB-${Math.floor(100000 + Math.random() * 900000)}`,
      createdAt: new Date().toISOString(),
      language,
    };
    setOrders((prev) => [newOrder, ...prev]);
    return newOrder;
  };

  const updateOrderStatus = (orderId: string, status: Order['status']) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status } : o))
    );
  };

  const deleteOrder = (orderId: string) => {
    setOrders((prev) => prev.filter((o) => o.id !== orderId));
  };

  // Reviews
  const addReview = (reviewData: Omit<Review, 'id' | 'date'>) => {
    const newReview: Review = {
      ...reviewData,
      id: `rev-${Date.now()}`,
      date: language === 'en' ? 'Just now' : 'الآن',
      dateEn: 'Just now',
    };
    setReviews((prev) => [newReview, ...prev]);
  };

  // Settings
  const updateSettings = (newSettings: StoreSettings) => {
    setSettings(newSettings);
  };

  const resetToDefaults = () => {
    setProducts(INITIAL_PRODUCTS);
    setSettings(INITIAL_SETTINGS);
    setReviews(INITIAL_REVIEWS);
    setOrders([]);
    setDeletedProductIds(new Set());
    clearCart();
    safeLocalStorageSet(PERSISTENCE_KEYS.PRODUCTS, INITIAL_PRODUCTS);
    safeLocalStorageSet(PERSISTENCE_KEYS.SETTINGS, INITIAL_SETTINGS);
    safeLocalStorageSet(PERSISTENCE_KEYS.REVIEWS, INITIAL_REVIEWS);
    safeLocalStorageSet(PERSISTENCE_KEYS.ORDERS, []);
    safeLocalStorageSet(PERSISTENCE_KEYS.CART, []);
    safeLocalStorageSet(PERSISTENCE_KEYS.DELETED_IDS, []);
  };

  // Admin Auth
  const loginAdmin = (identifier: string, pass: string): boolean => {
    const cleanId = identifier.trim().toLowerCase();
    const cleanPass = pass.trim();
    if ((cleanId === 'admin' || cleanId === '3' || cleanId === '٣') && (cleanPass === '3' || cleanPass === '٣')) {
      setIsAdmin(true);
      return true;
    }
    return false;
  };

  const logoutAdmin = () => {
    setIsAdmin(false);
    setIsAdminPanelOpen(false);
  };

  return (
    <StoreContext.Provider
      value={{
        language,
        setLanguage,
        t,
        getProductName,
        getProductCategory,
        getProductShortDesc,
        getProductDesc,
        getProductBenefits,
        getProductIngredients,
        getProductHowToUse,
        getProductVolume,
        getProductSkinType,
        getProductBadge,
        getStoreCurrency,
        getStoreTagline,
        getStoreBanner,
        getStoreStory,
        getStoreAddress,

        products,
        addProduct,
        updateProduct,
        deleteProduct,
        toggleStock,
        reorderProducts,
        moveProduct,
        changeProductPosition,

        selectedCategory,
        setSelectedCategory,
        searchQuery,
        setSearchQuery,

        cart,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        cartCount,
        cartSubtotal,
        shippingCost,
        isFreeShipping,
        amountNeededForFreeShipping,

        couponCode,
        discountAmount,
        applyCoupon,
        removeCoupon,

        orders,
        createOrder,
        updateOrderStatus,
        deleteOrder,

        reviews,
        addReview,

        settings,
        updateSettings,
        resetToDefaults,

        isAdmin,
        loginAdmin,
        logoutAdmin,

        isCartOpen,
        setIsCartOpen,
        isCheckoutOpen,
        setIsCheckoutOpen,
        selectedProductModal,
        setSelectedProductModal,
        isAdminLoginOpen,
        setIsAdminLoginOpen,
        isAdminPanelOpen,
        setIsAdminPanelOpen,
        isProductFormOpen,
        setIsProductFormOpen,
        editingProduct,
        setEditingProduct,

        toastMessage,
        showToast,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
};
