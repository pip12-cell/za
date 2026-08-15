import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Logo } from './Logo';
import {
  ShieldCheck,
  ShoppingBag,
  Package,
  Settings,
  LogOut,
  Plus,
  Edit2,
  Trash2,
  CheckCircle,
  Clock,
  Truck,
  XCircle,
  MessageCircle,
  Phone,
  Search,
  Save,
  RotateCcw,
  Upload,
  TrendingUp,
  DollarSign,
  AlertTriangle,
  X,
  Languages,
  Image as ImageIcon,
  ArrowUp,
  ArrowDown,
  GripVertical,
  Copy,
  Infinity as InfinityIcon,
} from 'lucide-react';
import { Product } from '../types';

export const AdminPanel: React.FC = () => {
  const {
    language,
    t,
    getProductName,
    getProductCategory,
    getStoreCurrency,
    isAdminPanelOpen,
    setIsAdminPanelOpen,
    products,
    addProduct,
    deleteProduct,
    toggleStock,
    moveProduct,
    changeProductPosition,
    setEditingProduct,
    setIsProductFormOpen,
    orders,
    updateOrderStatus,
    deleteOrder,
    settings,
    updateSettings,
    logoutAdmin,
    resetToDefaults,
  } = useStore();

  const [activeTab, setActiveTab] = useState<'overview' | 'products' | 'orders' | 'settings'>('overview');
  const [productSearch, setProductSearch] = useState('');
  const [orderStatusFilter, setOrderStatusFilter] = useState<string>('all');

  // Drag & drop state for product reordering
  const [draggedProductId, setDraggedProductId] = useState<string | null>(null);
  const [dragOverProductId, setDragOverProductId] = useState<string | null>(null);

  // Local settings state for editing
  const [localSettings, setLocalSettings] = useState(settings);
  const [settingsSavedMessage, setSettingsSavedMessage] = useState(false);

  // In-App Action Confirmation Modals & Toast States
  const [productToDelete, setProductToDelete] = useState<Product | null>(null);
  const [orderToDelete, setOrderToDelete] = useState<string | null>(null);
  const [isResetConfirmOpen, setIsResetConfirmOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  if (!isAdminPanelOpen) return null;

  // Stats Calculations
  const totalRevenue = orders.reduce((sum, o) => (o.status !== 'cancelled' ? sum + o.total : sum), 0);
  const totalOrdersCount = orders.length;
  const pendingOrdersCount = orders.filter((o) => o.status === 'pending').length;
  const inStockProductsCount = products.filter((p) => p.inStock).length;
  const currency = getStoreCurrency();

  const filteredProducts = products.filter(
    (p) =>
      p.name.toLowerCase().includes(productSearch.toLowerCase()) ||
      (p.nameEn && p.nameEn.toLowerCase().includes(productSearch.toLowerCase())) ||
      p.category.toLowerCase().includes(productSearch.toLowerCase())
  );

  const filteredOrders = orders.filter((o) => {
    if (orderStatusFilter === 'all') return true;
    return o.status === orderStatusFilter;
  });

  const handleEditProduct = (product: Product) => {
    setEditingProduct(product);
    setIsProductFormOpen(true);
  };

  const handleAddNewProduct = () => {
    setEditingProduct(null);
    setIsProductFormOpen(true);
  };

  const handleDuplicateProduct = (product: Product) => {
    const duplicatedPayload: Omit<Product, 'id'> = {
      ...product,
      name: `${product.name} (نسخة)`,
      nameEn: product.nameEn ? `${product.nameEn} (Copy)` : undefined,
    };
    addProduct(duplicatedPayload);
    showToast(language === 'en' ? `Product "${product.name}" duplicated!` : `تم نسخ المنتج "${product.name}" بنجاح! ✨`);
  };

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings(localSettings);
    setSettingsSavedMessage(true);
    setTimeout(() => setSettingsSavedMessage(false), 3000);
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === 'string') {
          setLocalSettings((prev) => ({ ...prev, logoUrl: reader.result as string }));
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleHeroImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === 'string') {
          setLocalSettings((prev) => ({ ...prev, heroBannerImage: reader.result as string }));
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAboutImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === 'string') {
          setLocalSettings((prev) => ({ ...prev, aboutBannerImage: reader.result as string }));
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleWhatsAppCustomer = (phone: string, customerName: string, orderId: string) => {
    const cleanPhone = phone.replace(/[^0-9]/g, '');
    const msg =
      language === 'en'
        ? `Hello ${customerName} 🌸\nThis is Sun Beauty management regarding your order #${orderId}.\nWe would like to confirm your shipping & delivery details.`
        : `مرحباً أ/ ${customerName} 🌸\nمعكِ إدارة متجر Sun Beauty بخصوص طلبكِ رقم #${orderId}.\nنود التأكيد على تفاصيل الشحن والتوصيل.`;
    window.open(`https://wa.me/${cleanPhone}?text=${encodeURIComponent(msg)}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex justify-center p-2 sm:p-4 animate-fadeIn">
      <div
        className="w-full max-w-6xl bg-[#FAF7F2] rounded-3xl shadow-2xl border border-[#E8E2D9] my-auto max-h-[96vh] flex flex-col overflow-hidden text-start"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Navbar */}
        <div className="bg-[#1E5128] text-white p-4 sm:px-6 flex items-center justify-between flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="bg-white/95 p-1.5 rounded-xl">
              <Logo size="sm" showSubtitle={false} customLogoUrl={settings.logoUrl} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-bold text-sm sm:text-base">{t('adminDashboardTitle')}</h2>
                <span className="bg-[#F9A825] text-[#1E5128] text-[10px] font-black px-2 py-0.2 rounded-full">
                  Admin v3.0
                </span>
              </div>
              <p className="text-[11px] text-[#A3C99E]">
                {language === 'en' ? 'Logged in as Store Owner (ID: 1)' : 'تم تسجيل الدخول بصلاحية الإدارة الكاملة (المستخدم: 1)'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={logoutAdmin}
              className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold flex items-center gap-1.5 transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>{t('adminLogout')}</span>
            </button>

            <button
              onClick={() => setIsAdminPanelOpen(false)}
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="bg-white border-b border-[#EAE4DB] px-4 sm:px-6 flex gap-2 sm:gap-4 overflow-x-auto">
          <button
            onClick={() => setActiveTab('overview')}
            className={`py-3 px-3 text-xs sm:text-sm font-bold border-b-2 transition-all flex items-center gap-2 whitespace-nowrap ${
              activeTab === 'overview'
                ? 'border-[#2E7D32] text-[#2E7D32]'
                : 'border-transparent text-[#7A7063] hover:text-[#1E5128]'
            }`}
          >
            <TrendingUp className="w-4 h-4" />
            <span>{t('adminTabOverview')}</span>
          </button>

          <button
            onClick={() => setActiveTab('products')}
            className={`py-3 px-3 text-xs sm:text-sm font-bold border-b-2 transition-all flex items-center gap-2 whitespace-nowrap ${
              activeTab === 'products'
                ? 'border-[#2E7D32] text-[#2E7D32]'
                : 'border-transparent text-[#7A7063] hover:text-[#1E5128]'
            }`}
          >
            <Package className="w-4 h-4" />
            <span>{t('adminTabProducts')}</span>
            <span className="bg-[#FAF7F2] text-[#1E5128] px-2 py-0.2 rounded-full text-xs font-black">
              {products.length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab('orders')}
            className={`py-3 px-3 text-xs sm:text-sm font-bold border-b-2 transition-all flex items-center gap-2 whitespace-nowrap ${
              activeTab === 'orders'
                ? 'border-[#2E7D32] text-[#2E7D32]'
                : 'border-transparent text-[#7A7063] hover:text-[#1E5128]'
            }`}
          >
            <ShoppingBag className="w-4 h-4" />
            <span>{t('adminTabOrders')}</span>
            {pendingOrdersCount > 0 && (
              <span className="bg-[#D32F2F] text-white px-2 py-0.2 rounded-full text-xs font-black">
                {pendingOrdersCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('settings')}
            className={`py-3 px-3 text-xs sm:text-sm font-bold border-b-2 transition-all flex items-center gap-2 whitespace-nowrap ${
              activeTab === 'settings'
                ? 'border-[#2E7D32] text-[#2E7D32]'
                : 'border-transparent text-[#7A7063] hover:text-[#1E5128]'
            }`}
          >
            <Settings className="w-4 h-4" />
            <span>{t('adminTabSettings')}</span>
          </button>
        </div>

        {/* Tab Contents Area */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
          
          {/* TAB 1: OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-6 animate-fadeIn">
              {/* Stat Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-white p-4 sm:p-5 rounded-2xl border border-[#EAE4DB] shadow-xs space-y-2">
                  <div className="flex items-center justify-between text-[#7A7063] text-xs">
                    <span>{t('adminStatTotalSales')}</span>
                    <DollarSign className="w-4 h-4 text-[#2E7D32]" />
                  </div>
                  <div className="text-2xl font-black text-[#1E5128]">
                    {totalRevenue} <span className="text-xs font-bold">{currency}</span>
                  </div>
                  <p className="text-[11px] text-[#5A6857]">{t('adminStatSalesActive')}</p>
                </div>

                <div className="bg-white p-4 sm:p-5 rounded-2xl border border-[#EAE4DB] shadow-xs space-y-2">
                  <div className="flex items-center justify-between text-[#7A7063] text-xs">
                    <span>{t('adminStatTotalOrders')}</span>
                    <ShoppingBag className="w-4 h-4 text-[#2E7D32]" />
                  </div>
                  <div className="text-2xl font-black text-[#1E5128]">{totalOrdersCount}</div>
                  <p className="text-[11px] text-[#5A6857]">{t('adminStatOrdersTotalRecorded')}</p>
                </div>

                <div className="bg-white p-4 sm:p-5 rounded-2xl border border-[#EAE4DB] shadow-xs space-y-2">
                  <div className="flex items-center justify-between text-[#7A7063] text-xs">
                    <span>{t('adminStatPendingOrders')}</span>
                    <Clock className="w-4 h-4 text-[#F9A825]" />
                  </div>
                  <div className="text-2xl font-black text-[#F9A825]">{pendingOrdersCount}</div>
                  <p className="text-[11px] text-[#5A6857]">{t('adminStatPendingAction')}</p>
                </div>

                <div className="bg-white p-4 sm:p-5 rounded-2xl border border-[#EAE4DB] shadow-xs space-y-2">
                  <div className="flex items-center justify-between text-[#7A7063] text-xs">
                    <span>{t('adminStatInStock')}</span>
                    <Package className="w-4 h-4 text-[#2E7D32]" />
                  </div>
                  <div className="text-2xl font-black text-[#1E5128]">
                    {inStockProductsCount} / {products.length}
                  </div>
                  <p className="text-[11px] text-[#5A6857]">{t('adminStatStockReady')}</p>
                </div>
              </div>

              {/* Quick Actions & Recent Orders */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 bg-white p-5 rounded-2xl border border-[#EAE4DB] shadow-xs space-y-4">
                  <div className="flex items-center justify-between border-b border-[#EAE4DB] pb-3">
                    <h3 className="font-bold text-sm text-[#1E5128]">{t('adminRecentOrders')}</h3>
                    <button
                      onClick={() => setActiveTab('orders')}
                      className="text-xs font-bold text-[#2E7D32] hover:underline"
                    >
                      {t('adminViewAllOrders')}
                    </button>
                  </div>

                  {orders.length === 0 ? (
                    <p className="text-xs text-[#7A7063] py-6 text-center">{t('adminNoOrdersYet')}</p>
                  ) : (
                    <div className="space-y-2.5">
                      {orders.slice(0, 4).map((order) => (
                        <div
                          key={order.id}
                          className="flex items-center justify-between p-3 rounded-xl bg-[#FAF7F2] border border-[#EAE4DB] text-xs"
                        >
                          <div>
                            <div className="font-bold text-[#1E5128]">#{order.id} - {order.customerName}</div>
                            <div className="text-[11px] text-[#7A7063]">
                              {order.city} • {order.phone} • {order.items.length} {t('itemQuantity')}
                            </div>
                          </div>

                          <div className="text-left">
                            <div className="font-black text-[#2E7D32]">
                              {order.total} {currency}
                            </div>
                            <span className="text-[10px] px-2 py-0.5 rounded-full font-bold bg-[#E8F5E9] text-[#2E7D32]">
                              {order.status}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Quick Add Product Card */}
                <div className="bg-white p-5 rounded-2xl border border-[#EAE4DB] shadow-xs space-y-4 flex flex-col justify-between">
                  <div>
                    <h3 className="font-bold text-sm text-[#1E5128] mb-2">{t('adminQuickActions')}</h3>
                    <p className="text-xs text-[#5A6857] leading-relaxed mb-4">
                      {language === 'en'
                        ? 'Easily add new products, adjust inventory, or modify store settings.'
                        : 'يمكنكِ إضافة منتج جديد، أو تعديل أسعار وصور منتجاتكِ، أو تغيير إعدادات المتجر.'}
                    </p>
                  </div>

                  <div className="space-y-2">
                    <button
                      onClick={handleAddNewProduct}
                      className="w-full py-3 rounded-xl bg-[#2E7D32] hover:bg-[#1E5128] text-white text-xs font-bold flex items-center justify-center gap-2 shadow-xs transition-all active:scale-98"
                    >
                      <Plus className="w-4 h-4" />
                      <span>{t('adminBtnAddProduct')}</span>
                    </button>

                    <button
                      onClick={() => setActiveTab('settings')}
                      className="w-full py-2.5 rounded-xl bg-[#FAF7F2] hover:bg-[#EAE4DB] text-[#1E5128] text-xs font-bold flex items-center justify-center gap-2 transition-colors"
                    >
                      <Settings className="w-4 h-4" />
                      <span>{t('adminTabSettings')}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: PRODUCTS MANAGEMENT */}
          {activeTab === 'products' && (
            <div className="space-y-4 animate-fadeIn">
              {/* Reordering tip banner */}
              <div className="p-3.5 bg-[#E8F5E9] border border-[#A5D6A7] rounded-2xl text-xs text-[#1E5128] font-semibold flex items-center justify-between gap-2 shadow-xs">
                <span>{t('adminReorderTip')}</span>
              </div>

              {/* Product search and Add button bar */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-[#EAE4DB] shadow-xs">
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 w-full sm:w-auto">
                  <div className="relative w-full sm:w-72">
                    <input
                      type="text"
                      value={productSearch}
                      onChange={(e) => setProductSearch(e.target.value)}
                      placeholder={t('searchPlaceholder')}
                      className="w-full bg-[#FAF7F2] border border-[#DDD5CA] rounded-xl py-2 px-8 text-xs text-[#2C332B] focus:outline-hidden focus:ring-1 focus:ring-[#2E7D32]"
                    />
                    <Search className={`w-4 h-4 text-[#7A7063] absolute top-2.5 ${language === 'ar' ? 'right-2.5' : 'left-2.5'}`} />
                  </div>

                  <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#E8F5E9] text-[#1E5128] text-xs font-bold border border-[#A5D6A7]">
                    <InfinityIcon className="w-3.5 h-3.5 text-[#2E7D32]" />
                    <span>
                      {language === 'en'
                        ? `${products.length} Products (Unlimited)`
                        : `إجمالي: ${products.length} منتج (غير محدود)`}
                    </span>
                  </div>
                </div>

                <button
                  onClick={handleAddNewProduct}
                  className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-[#2E7D32] hover:bg-[#1E5128] text-white text-xs font-bold flex items-center justify-center gap-2 shadow-xs transition-all active:scale-95"
                >
                  <Plus className="w-4 h-4" />
                  <span>{t('adminBtnAddProduct')}</span>
                </button>
              </div>

              {/* Products Table */}
              <div className="bg-white rounded-2xl border border-[#EAE4DB] shadow-xs overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-start">
                    <thead className="bg-[#FAF7F2] text-[#1E5128] font-bold border-b border-[#EAE4DB]">
                      <tr>
                        <th className="p-3.5 text-center w-24">{t('adminColOrder')}</th>
                        <th className="p-3.5 text-start">{t('adminColProduct')}</th>
                        <th className="p-3.5 text-start">{t('adminColCategory')}</th>
                        <th className="p-3.5 text-start">{t('adminColPrice')}</th>
                        <th className="p-3.5 text-start">{t('adminColStock')}</th>
                        <th className="p-3.5 text-start">{t('adminColActions')}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#F2ECE3]">
                      {filteredProducts.map((p) => {
                        const globalIndex = products.findIndex((prod) => prod.id === p.id);
                        const isDragging = draggedProductId === p.id;
                        const isDragOver = dragOverProductId === p.id;

                        return (
                          <tr
                            key={p.id}
                            draggable={!productSearch}
                            onDragStart={(e) => {
                              setDraggedProductId(p.id);
                              e.dataTransfer.setData('text/plain', p.id);
                            }}
                            onDragOver={(e) => {
                              e.preventDefault();
                              if (dragOverProductId !== p.id) {
                                setDragOverProductId(p.id);
                              }
                            }}
                            onDragLeave={() => {
                              if (dragOverProductId === p.id) {
                                setDragOverProductId(null);
                              }
                            }}
                            onDrop={(e) => {
                              e.preventDefault();
                              if (draggedProductId && draggedProductId !== p.id) {
                                changeProductPosition(draggedProductId, globalIndex + 1);
                              }
                              setDraggedProductId(null);
                              setDragOverProductId(null);
                            }}
                            className={`transition-all ${
                              isDragging
                                ? 'opacity-40 bg-[#FAF7F2]'
                                : isDragOver
                                ? 'bg-[#E8F5E9] border-y-2 border-[#2E7D32]'
                                : 'hover:bg-[#FAF7F2]/60'
                            }`}
                          >
                            {/* Order / Position Column */}
                            <td className="p-3.5 text-center">
                              <div className="flex items-center justify-center gap-1.5">
                                <GripVertical
                                  className="w-4 h-4 text-[#A89F91] hover:text-[#1E5128] cursor-grab active:cursor-grabbing flex-shrink-0"
                                  title={language === 'en' ? 'Drag to reorder' : 'اسحبي لتغيير مكان المنتج'}
                                />
                                <div className="flex items-center gap-0.5 bg-[#FAF7F2] border border-[#DDD5CA] rounded-lg px-2 py-1">
                                  <span className="text-[10px] text-[#7A7063] font-bold">#</span>
                                  <input
                                    type="number"
                                    min={1}
                                    max={products.length}
                                    value={globalIndex + 1}
                                    onChange={(e) => {
                                      const newPos = parseInt(e.target.value, 10);
                                      if (!isNaN(newPos) && newPos >= 1 && newPos <= products.length) {
                                        changeProductPosition(p.id, newPos);
                                      }
                                    }}
                                    className="w-8 text-center text-xs font-black text-[#1E5128] bg-transparent focus:outline-hidden"
                                    title={language === 'en' ? 'Type position number' : 'اكتبي رقم ترتيب المنتج'}
                                  />
                                </div>
                              </div>
                            </td>

                            {/* Product Info */}
                            <td className="p-3.5">
                              <div className="flex items-center gap-3">
                                {p.image ? (
                                  <img
                                    src={p.image}
                                    alt={getProductName(p)}
                                    className="w-12 h-12 rounded-xl object-cover border border-[#DDD5CA] bg-white flex-shrink-0"
                                  />
                                ) : (
                                  <div className="w-12 h-12 rounded-xl border border-[#DDD5CA] bg-[#FAF7F2] flex items-center justify-center flex-shrink-0 text-[#A89F91]">
                                    <ImageIcon className="w-6 h-6 stroke-1 opacity-70" />
                                  </div>
                                )}
                                <div>
                                  <div className="font-bold text-[#1A381C] line-clamp-1">{getProductName(p)}</div>
                                  <div className="text-[11px] text-[#7A7063]">{p.volume || '—'}</div>
                                </div>
                              </div>
                            </td>

                            {/* Category */}
                            <td className="p-3.5">
                              <span className="bg-[#E8F5E9] text-[#2E7D32] px-2.5 py-1 rounded-md font-semibold text-[11px]">
                                {getProductCategory(p)}
                              </span>
                            </td>

                            {/* Price */}
                            <td className="p-3.5">
                              <div className="font-black text-[#1E5128]">
                                {p.price} {currency}
                              </div>
                              {p.originalPrice && (
                                <div className="text-[10px] text-gray-400 line-through">
                                  {p.originalPrice} {currency}
                                </div>
                              )}
                            </td>

                            {/* Stock */}
                            <td className="p-3.5">
                              <button
                                onClick={() => toggleStock(p.id)}
                                className={`px-3 py-1 rounded-full text-[11px] font-bold transition-colors ${
                                  p.inStock
                                    ? 'bg-[#E8F5E9] text-[#2E7D32] hover:bg-red-50 hover:text-red-600'
                                    : 'bg-red-50 text-red-600 hover:bg-[#E8F5E9] hover:text-[#2E7D32]'
                                }`}
                              >
                                {p.inStock ? t('inStock') : t('outOfStock')}
                              </button>
                            </td>

                            {/* Actions & Reordering buttons */}
                            <td className="p-3.5">
                              <div className="flex items-center gap-1.5">
                                {/* Up Button */}
                                <button
                                  onClick={() => moveProduct(p.id, 'up')}
                                  disabled={globalIndex === 0}
                                  className="p-2 rounded-lg bg-[#FAF7F2] hover:bg-[#E8F5E9] hover:text-[#2E7D32] text-[#5A6857] transition-colors border border-[#E0D8CB] disabled:opacity-30 disabled:cursor-not-allowed"
                                  title={language === 'en' ? 'Move Up' : 'تحريك لأعلى'}
                                >
                                  <ArrowUp className="w-3.5 h-3.5" />
                                </button>

                                {/* Down Button */}
                                <button
                                  onClick={() => moveProduct(p.id, 'down')}
                                  disabled={globalIndex === products.length - 1}
                                  className="p-2 rounded-lg bg-[#FAF7F2] hover:bg-[#E8F5E9] hover:text-[#2E7D32] text-[#5A6857] transition-colors border border-[#E0D8CB] disabled:opacity-30 disabled:cursor-not-allowed"
                                  title={language === 'en' ? 'Move Down' : 'تحريك لأسفل'}
                                >
                                  <ArrowDown className="w-3.5 h-3.5" />
                                </button>

                                <div className="w-px h-4 bg-[#E0D8CB] mx-0.5" />

                                {/* Edit Button */}
                                <button
                                  onClick={() => handleEditProduct(p)}
                                  className="p-2 rounded-lg bg-[#FAF7F2] hover:bg-[#EAE4DB] text-[#1E5128] transition-colors border border-[#E0D8CB]"
                                  title={t('edit')}
                                >
                                  <Edit2 className="w-3.5 h-3.5" />
                                </button>

                                {/* Duplicate / Clone Button */}
                                <button
                                  type="button"
                                  onClick={() => handleDuplicateProduct(p)}
                                  className="p-2 rounded-lg bg-[#FAF7F2] hover:bg-[#E8F5E9] text-[#2E7D32] transition-colors border border-[#E0D8CB]"
                                  title={language === 'en' ? 'Duplicate Product' : 'نسخ وتكرار المنتج'}
                                >
                                  <Copy className="w-3.5 h-3.5" />
                                </button>

                                {/* Delete Button */}
                                <button
                                  type="button"
                                  onClick={() => setProductToDelete(p)}
                                  className="p-2 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 transition-colors border border-red-200"
                                  title={t('remove')}
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: ORDERS MANAGEMENT */}
          {activeTab === 'orders' && (
            <div className="space-y-4 animate-fadeIn">
              {/* Order Status Filters */}
              <div className="flex items-center gap-2 overflow-x-auto pb-1">
                {['all', 'pending', 'confirmed', 'shipped', 'delivered', 'cancelled'].map((st) => (
                  <button
                    key={st}
                    onClick={() => setOrderStatusFilter(st)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-bold capitalize transition-all whitespace-nowrap ${
                      orderStatusFilter === st
                        ? 'bg-[#2E7D32] text-white shadow-xs'
                        : 'bg-white text-[#5A6857] border border-[#EAE4DB] hover:bg-[#FAF7F2]'
                    }`}
                  >
                    {st === 'all' ? (language === 'en' ? 'All Orders' : 'جميع الطلبات') : st}
                  </button>
                ))}
              </div>

              {/* Orders List */}
              {filteredOrders.length === 0 ? (
                <div className="bg-white rounded-2xl p-10 text-center border border-[#EAE4DB] text-[#7A7063] space-y-2">
                  <ShoppingBag className="w-10 h-10 mx-auto text-[#C8BDB2]" />
                  <p className="font-bold text-sm">{t('adminNoOrdersFound')}</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {filteredOrders.map((order) => (
                    <div
                      key={order.id}
                      className="bg-white p-4 sm:p-5 rounded-2xl border border-[#EAE4DB] shadow-xs space-y-3"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#EAE4DB] pb-3">
                        <div className="flex items-center gap-3">
                          <span className="font-mono font-bold text-xs bg-[#FAF7F2] border border-[#DDD5CA] px-2.5 py-1 rounded-lg text-[#1E5128]">
                            #{order.id}
                          </span>
                          <span className="font-bold text-xs sm:text-sm text-[#1A381C]">
                            {order.customerName}
                          </span>
                          <span className="text-xs text-[#7A7063]">({order.city})</span>
                        </div>

                        <div className="flex items-center gap-2">
                          {/* Order Status Selector */}
                          <select
                            value={order.status}
                            onChange={(e) => updateOrderStatus(order.id, e.target.value as any)}
                            className="bg-[#FAF7F2] border border-[#DDD5CA] rounded-xl py-1 px-2.5 text-xs font-bold text-[#1E5128] focus:outline-hidden"
                          >
                            <option value="pending">معلق (Pending) ⏳</option>
                            <option value="confirmed">مؤكد (Confirmed) ✅</option>
                            <option value="shipped">تم الشحن (Shipped) 🚚</option>
                            <option value="delivered">تم التسليم (Delivered) 📦</option>
                            <option value="cancelled">ملغي (Cancelled) ❌</option>
                          </select>

                          {/* WhatsApp Customer Button */}
                          <button
                            onClick={() => handleWhatsAppCustomer(order.phone, order.customerName, order.id)}
                            className="px-3 py-1.5 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs font-bold flex items-center gap-1 shadow-xs"
                            title="مراسلة العميل عبر واتساب"
                          >
                            <MessageCircle className="w-3.5 h-3.5 fill-white" />
                            <span className="hidden sm:inline">واتساب</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => setOrderToDelete(order.id)}
                            className="p-1.5 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50"
                            title={language === 'en' ? 'Delete Order' : 'حذف الطلب'}
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      {/* Items & Address details */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-[#5A6857]">
                        <div className="space-y-1">
                          <div className="font-bold text-[#1E5128]">{t('orderedProducts')}:</div>
                          <ul className="space-y-1 pr-2">
                            {order.items.map((it, idx) => (
                              <li key={idx} className="flex justify-between">
                                <span>• {it.productName} (x{it.quantity})</span>
                                <span className="font-bold text-[#1E5128]">{it.price * it.quantity} {currency}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="space-y-1 border-t md:border-t-0 md:border-r border-[#EAE4DB] md:pr-4 pt-2 md:pt-0">
                          <div>
                            <span className="font-bold text-[#1E5128]">{t('phone')}: </span>
                            <span dir="ltr">{order.phone}</span>
                          </div>
                          <div>
                            <span className="font-bold text-[#1E5128]">{t('detailedAddress')}: </span>
                            <span>{order.address}</span>
                          </div>
                          {order.notes && (
                            <div>
                              <span className="font-bold text-[#1E5128]">{t('orderNotes')}: </span>
                              <span>{order.notes}</span>
                            </div>
                          )}
                          <div className="pt-1 text-[#1E5128] font-bold flex justify-between">
                            <span>{t('total')} (شامل الشحن):</span>
                            <span className="text-sm font-black text-[#2E7D32]">{order.total} {currency}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 4: SETTINGS & BRAND CUSTOMIZATION */}
          {activeTab === 'settings' && (
            <form onSubmit={handleSaveSettings} className="bg-white p-5 sm:p-6 rounded-2xl border border-[#EAE4DB] shadow-xs space-y-6 animate-fadeIn">
              <div className="flex items-center justify-between border-b border-[#EAE4DB] pb-3">
                <div>
                  <h3 className="font-bold text-base text-[#1E5128]">{t('adminStoreSettingsTitle')}</h3>
                  <p className="text-xs text-[#7A7063]">
                    {language === 'en' ? 'Manage logo, phone numbers, currencies, and banner text' : 'تعديل شعار الشركة ورقم الواتساب وسعر الشحن'}
                  </p>
                </div>

                {settingsSavedMessage && (
                  <span className="bg-[#E8F5E9] text-[#2E7D32] px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 animate-fadeIn">
                    <CheckCircle className="w-3.5 h-3.5" />
                    {t('adminSettingsSaved')}
                  </span>
                )}
              </div>

              {/* Logo Customizer */}
              <div className="space-y-2">
                <label className="block text-xs font-bold text-[#1E5128]">
                  شعار الشركة (Logo URL أو رفع صورة مخصصة)
                </label>
                <div className="flex flex-col sm:flex-row items-center gap-4">
                  <div className="p-3 bg-[#FAF7F2] rounded-2xl border border-[#DDD5CA] flex items-center justify-center">
                    <Logo size="md" showSubtitle={true} customLogoUrl={localSettings.logoUrl} />
                  </div>

                  <div className="flex-1 space-y-2 w-full">
                    <input
                      type="text"
                      value={localSettings.logoUrl || ''}
                      onChange={(e) => setLocalSettings({ ...localSettings, logoUrl: e.target.value })}
                      placeholder="https://... أو اتركيها فارغة لاستخدام الشعار التفاعلي المصمم"
                      className="w-full bg-[#FAF7F2] border border-[#DDD5CA] rounded-xl py-2 px-3 text-xs text-[#2C332B] focus:outline-hidden focus:ring-1 focus:ring-[#2E7D32]"
                    />
                    
                    <label className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#E8F5E9] hover:bg-[#C8E6C9] text-[#2E7D32] text-xs font-bold cursor-pointer transition-colors border border-[#A5D6A7]">
                      <Upload className="w-3.5 h-3.5" />
                      <span>رفع صورة الشعار من جهازك</span>
                      <input type="file" accept="image/*" onChange={handleLogoUpload} className="hidden" />
                    </label>
                  </div>
                </div>
              </div>

              {/* Banners & Section Images Customizer */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[#EAE4DB]">
                {/* Hero Banner Image */}
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-[#1E5128]">
                    🖼️ صورة البانر الرئيسي (قسم الأكثر طلباً بالصفحة الرئيسية)
                  </label>
                  <div className="flex items-center gap-3">
                    <div className="w-16 h-16 rounded-xl border border-[#DDD5CA] bg-[#FAF7F2] overflow-hidden flex items-center justify-center flex-shrink-0">
                      {localSettings.heroBannerImage ? (
                        <img src={localSettings.heroBannerImage} alt="Hero Banner" className="w-full h-full object-cover" />
                      ) : (
                        <ImageIcon className="w-6 h-6 text-[#A89F91]" />
                      )}
                    </div>
                    <div className="flex-1 space-y-1.5">
                      <input
                        type="text"
                        value={localSettings.heroBannerImage || ''}
                        onChange={(e) => setLocalSettings({ ...localSettings, heroBannerImage: e.target.value })}
                        placeholder="https://... أو اتركيها فارغة للوضع التوضيحي"
                        className="w-full bg-[#FAF7F2] border border-[#DDD5CA] rounded-xl py-2 px-3 text-xs text-[#2C332B] focus:outline-hidden focus:ring-1 focus:ring-[#2E7D32]"
                      />
                      <label className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#E8F5E9] hover:bg-[#C8E6C9] text-[#2E7D32] text-[11px] font-bold cursor-pointer transition-colors border border-[#A5D6A7]">
                        <Upload className="w-3 h-3" />
                        <span>رفع صورة البانر الرئيسي</span>
                        <input type="file" accept="image/*" onChange={handleHeroImageUpload} className="hidden" />
                      </label>
                    </div>
                  </div>
                </div>

                {/* About Section Image */}
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-[#1E5128]">
                    ✨ صورة قسم عن المتجر (علم الجمال الطبيعي)
                  </label>
                  <div className="flex items-center gap-3">
                    <div className="w-16 h-16 rounded-xl border border-[#DDD5CA] bg-[#FAF7F2] overflow-hidden flex items-center justify-center flex-shrink-0">
                      {localSettings.aboutBannerImage ? (
                        <img src={localSettings.aboutBannerImage} alt="About Banner" className="w-full h-full object-cover" />
                      ) : (
                        <ImageIcon className="w-6 h-6 text-[#A89F91]" />
                      )}
                    </div>
                    <div className="flex-1 space-y-1.5">
                      <input
                        type="text"
                        value={localSettings.aboutBannerImage || ''}
                        onChange={(e) => setLocalSettings({ ...localSettings, aboutBannerImage: e.target.value })}
                        placeholder="https://... أو اتركيها فارغة للوضع التوضيحي"
                        className="w-full bg-[#FAF7F2] border border-[#DDD5CA] rounded-xl py-2 px-3 text-xs text-[#2C332B] focus:outline-hidden focus:ring-1 focus:ring-[#2E7D32]"
                      />
                      <label className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#E8F5E9] hover:bg-[#C8E6C9] text-[#2E7D32] text-[11px] font-bold cursor-pointer transition-colors border border-[#A5D6A7]">
                        <Upload className="w-3 h-3" />
                        <span>رفع صورة قسم عن المتجر</span>
                        <input type="file" accept="image/*" onChange={handleAboutImageUpload} className="hidden" />
                      </label>
                    </div>
                  </div>
                </div>
              </div>

              {/* Store Name & Currency */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#1E5128] mb-1">اسم المتجر</label>
                  <input
                    type="text"
                    value={localSettings.storeName}
                    onChange={(e) => setLocalSettings({ ...localSettings, storeName: e.target.value })}
                    className="w-full bg-[#FAF7F2] border border-[#DDD5CA] rounded-xl py-2 px-3 text-xs text-[#2C332B] focus:outline-hidden focus:ring-1 focus:ring-[#2E7D32]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#1E5128] mb-1">رمز العملة</label>
                  <input
                    type="text"
                    value={localSettings.currency}
                    onChange={(e) => setLocalSettings({ ...localSettings, currency: e.target.value })}
                    className="w-full bg-[#FAF7F2] border border-[#DDD5CA] rounded-xl py-2 px-3 text-xs text-[#2C332B] focus:outline-hidden focus:ring-1 focus:ring-[#2E7D32]"
                  />
                </div>
              </div>

              {/* WhatsApp Number */}
              <div>
                <label className="block text-xs font-bold text-[#1E5128] mb-1">
                  رقم الواتساب لاستقبال الطلبات والاستشارات (مع كود الدولة) *
                </label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    value={localSettings.whatsappNumber}
                    onChange={(e) => setLocalSettings({ ...localSettings, whatsappNumber: e.target.value })}
                    placeholder="+201012345678"
                    className="w-full bg-[#FAF7F2] border border-[#DDD5CA] rounded-xl py-2 px-3 text-xs text-[#2C332B] font-mono focus:outline-hidden focus:ring-1 focus:ring-[#2E7D32]"
                  />
                  <Phone className={`w-4 h-4 text-[#7A7063] absolute top-2.5 ${language === 'ar' ? 'left-3' : 'right-3'}`} />
                </div>
                <p className="text-[11px] text-[#7A7063] mt-1">
                  عند ضغط الزبون على زر "طلب عبر واتساب" يتم توجيهه مباشرة لهذا الرقم مصحوباً بتفاصيل السلة.
                </p>
              </div>

              {/* Payment Methods Accounts (Vodafone Cash & InstaPay) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 bg-[#FAF7F2] rounded-2xl border border-[#EAE4DB]">
                <div>
                  <label className="block text-xs font-bold text-[#1E5128] mb-1">
                    📱 {t('adminVodafoneCashNumber')}
                  </label>
                  <input
                    type="text"
                    value={localSettings.vodafoneCashNumber || ''}
                    onChange={(e) => setLocalSettings({ ...localSettings, vodafoneCashNumber: e.target.value })}
                    placeholder="01012345678"
                    className="w-full bg-white border border-[#DDD5CA] rounded-xl py-2 px-3 text-xs text-[#2C332B] font-mono focus:outline-hidden focus:ring-1 focus:ring-[#2E7D32]"
                  />
                  <p className="text-[11px] text-[#7A7063] mt-1">
                    رقم المحفظة التي يحول إليها الزبون مبلغ الطلب عند الدفع بـ فودافون كاش.
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#1E5128] mb-1">
                    ⚡ {t('adminInstapayHandle')}
                  </label>
                  <input
                    type="text"
                    value={localSettings.instapayHandle || ''}
                    onChange={(e) => setLocalSettings({ ...localSettings, instapayHandle: e.target.value })}
                    placeholder="01012345678@instapay"
                    className="w-full bg-white border border-[#DDD5CA] rounded-xl py-2 px-3 text-xs text-[#2C332B] font-mono focus:outline-hidden focus:ring-1 focus:ring-[#2E7D32]"
                  />
                  <p className="text-[11px] text-[#7A7063] mt-1">
                    عنوان IPA أو رقم الحساب المحول إليه عبر تطبيق إنستاباي.
                  </p>
                </div>
              </div>

              {/* Shipping settings */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#1E5128] mb-1">مصاريف الشحن الافتراضية ({localSettings.currency})</label>
                  <input
                    type="number"
                    min={0}
                    value={localSettings.shippingFee}
                    onChange={(e) => setLocalSettings({ ...localSettings, shippingFee: Number(e.target.value) })}
                    className="w-full bg-[#FAF7F2] border border-[#DDD5CA] rounded-xl py-2 px-3 text-xs text-[#2C332B] focus:outline-hidden focus:ring-1 focus:ring-[#2E7D32]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#1E5128] mb-1">الحد الأدنى للشحن المجاني ({localSettings.currency})</label>
                  <input
                    type="number"
                    min={0}
                    value={localSettings.freeShippingThreshold}
                    onChange={(e) => setLocalSettings({ ...localSettings, freeShippingThreshold: Number(e.target.value) })}
                    className="w-full bg-[#FAF7F2] border border-[#DDD5CA] rounded-xl py-2 px-3 text-xs text-[#2C332B] focus:outline-hidden focus:ring-1 focus:ring-[#2E7D32]"
                  />
                </div>
              </div>

              {/* Top Banner Message */}
              <div className="space-y-3 pt-2 border-t border-[#EAE4DB]">
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={localSettings.bannerActive}
                    onChange={(e) => setLocalSettings({ ...localSettings, bannerActive: e.target.checked })}
                    className="rounded-md text-[#2E7D32] focus:ring-[#2E7D32] w-4 h-4"
                  />
                  <span className="text-xs font-bold text-[#1E5128]">تفعيل شريط الإعلانات العلوي بالموقع</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#5A6857] mb-1">نص الإعلان (بالعربية)</label>
                    <input
                      type="text"
                      value={localSettings.bannerText}
                      onChange={(e) => setLocalSettings({ ...localSettings, bannerText: e.target.value })}
                      className="w-full bg-[#FAF7F2] border border-[#DDD5CA] rounded-xl py-2 px-3 text-xs text-[#2C332B] focus:outline-hidden focus:ring-1 focus:ring-[#2E7D32]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#5A6857] mb-1">نص الإعلان (بالإنجليزية)</label>
                    <input
                      type="text"
                      value={localSettings.bannerTextEn || ''}
                      onChange={(e) => setLocalSettings({ ...localSettings, bannerTextEn: e.target.value })}
                      className="w-full bg-[#FAF7F2] border border-[#DDD5CA] rounded-xl py-2 px-3 text-xs text-[#2C332B] focus:outline-hidden focus:ring-1 focus:ring-[#2E7D32]"
                    />
                  </div>
                </div>
              </div>

              {/* Save & Reset actions */}
              <div className="flex items-center justify-between pt-4 border-t border-[#EAE4DB]">
                <button
                  type="button"
                  onClick={() => setIsResetConfirmOpen(true)}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-red-600 hover:bg-red-50 flex items-center gap-1.5 transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{t('adminResetDefaults')}</span>
                </button>

                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-[#2E7D32] hover:bg-[#1E5128] text-white text-xs font-bold shadow-md flex items-center gap-1.5 transition-all active:scale-95"
                >
                  <Save className="w-4 h-4" />
                  <span>{t('adminSaveSettings')}</span>
                </button>
              </div>
            </form>
          )}

        </div>
      </div>

      {/* ========================================================================= */}
      {/* 1. PRODUCT DELETE CONFIRMATION MODAL */}
      {/* ========================================================================= */}
      {productToDelete && (
        <div className="fixed inset-0 z-60 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white rounded-3xl p-5 sm:p-6 max-w-md w-full border border-[#DDD5CA] shadow-2xl space-y-4">
            {/* Header */}
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-red-50 border border-red-200 flex items-center justify-center text-red-600 flex-shrink-0">
                <Trash2 className="w-6 h-6 stroke-[2]" />
              </div>
              <div>
                <h3 className="text-base font-black text-[#1A381C]">
                  {language === 'en' ? 'Delete Product?' : 'حذف المنتج نهائياً'}
                </h3>
                <p className="text-xs text-[#7A7063]">
                  {language === 'en' ? 'This action will immediately remove the product.' : 'ستتم إزالة المنتج فوراً من المتجر.'}
                </p>
              </div>
            </div>

            {/* Product Card Preview */}
            <div className="p-3.5 bg-[#FAF7F2] rounded-2xl border border-[#EAE4DB] flex items-center gap-3">
              {productToDelete.image ? (
                <img
                  src={productToDelete.image}
                  alt={getProductName(productToDelete)}
                  className="w-14 h-14 rounded-xl object-cover border border-[#DDD5CA] bg-white flex-shrink-0"
                />
              ) : (
                <div className="w-14 h-14 rounded-xl border border-[#DDD5CA] bg-white flex items-center justify-center flex-shrink-0 text-[#A89F91]">
                  <ImageIcon className="w-6 h-6 opacity-70" />
                </div>
              )}
              <div className="flex-1 min-w-0">
                <div className="font-black text-sm text-[#1A381C] truncate">
                  {getProductName(productToDelete)}
                </div>
                <div className="text-xs text-[#5A6857] flex items-center gap-2 mt-0.5">
                  <span className="font-bold text-[#1E5128]">{productToDelete.price} {currency}</span>
                  <span>•</span>
                  <span>{getProductCategory(productToDelete)}</span>
                </div>
              </div>
            </div>

            <p className="text-xs text-[#5A6857] leading-relaxed">
              {language === 'en'
                ? 'Are you sure you want to permanently delete this product? You can add it again later if needed.'
                : 'هل أنتِ متأكدة من حذف هذا المنتج؟ لن يظهر مجدداً في واجهة المتجر أو السلة للعملاء.'}
            </p>

            {/* Action Buttons */}
            <div className="flex items-center justify-end gap-2.5 pt-2 border-t border-[#F0EBE1]">
              <button
                type="button"
                onClick={() => setProductToDelete(null)}
                className="px-4 py-2.5 rounded-xl border border-[#DDD5CA] text-xs font-bold text-[#5A6857] hover:bg-[#FAF7F2] transition-colors"
              >
                {language === 'en' ? 'Cancel' : 'إلغاء'}
              </button>

              <button
                type="button"
                onClick={() => {
                  const nameDeleted = getProductName(productToDelete);
                  deleteProduct(productToDelete.id);
                  setProductToDelete(null);
                  showToast(language === 'en' ? `Product "${nameDeleted}" was deleted` : `تم حذف المنتج "${nameDeleted}" بنجاح 🗑️`);
                }}
                className="px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold shadow-md flex items-center gap-1.5 transition-all active:scale-95"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>{language === 'en' ? 'Yes, Delete Product' : 'نعم، احذف المنتج'}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 2. ORDER DELETE CONFIRMATION MODAL */}
      {/* ========================================================================= */}
      {orderToDelete && (
        <div className="fixed inset-0 z-60 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white rounded-3xl p-5 sm:p-6 max-w-md w-full border border-[#DDD5CA] shadow-2xl space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-red-50 border border-red-200 flex items-center justify-center text-red-600 flex-shrink-0">
                <Trash2 className="w-6 h-6 stroke-[2]" />
              </div>
              <div>
                <h3 className="text-base font-black text-[#1A381C]">
                  {language === 'en' ? 'Delete Order Record?' : 'حذف سجل الطلب نهائياً'}
                </h3>
                <p className="text-xs text-[#7A7063]">
                  {language === 'en' ? `Order ID: #${orderToDelete}` : `رقم الطلب: #${orderToDelete}`}
                </p>
              </div>
            </div>

            <p className="text-xs text-[#5A6857] leading-relaxed">
              {language === 'en'
                ? 'Are you sure you want to delete this customer order record from your administration history?'
                : 'هل أنتِ متأكدة من رغبتكِ في حذف سجل هذا الطلب من قائمة الطلبات في لوحة الإدارة؟'}
            </p>

            <div className="flex items-center justify-end gap-2.5 pt-2 border-t border-[#F0EBE1]">
              <button
                type="button"
                onClick={() => setOrderToDelete(null)}
                className="px-4 py-2.5 rounded-xl border border-[#DDD5CA] text-xs font-bold text-[#5A6857] hover:bg-[#FAF7F2] transition-colors"
              >
                {language === 'en' ? 'Cancel' : 'إلغاء'}
              </button>

              <button
                type="button"
                onClick={() => {
                  deleteOrder(orderToDelete);
                  setOrderToDelete(null);
                  showToast(language === 'en' ? 'Order record deleted' : 'تم حذف سجل الطلب بنجاح');
                }}
                className="px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold shadow-md flex items-center gap-1.5 transition-all active:scale-95"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>{language === 'en' ? 'Yes, Delete Order' : 'نعم، احذف الطلب'}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 3. RESET STORE DATA CONFIRMATION MODAL */}
      {/* ========================================================================= */}
      {isResetConfirmOpen && (
        <div className="fixed inset-0 z-60 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white rounded-3xl p-5 sm:p-6 max-w-md w-full border border-[#DDD5CA] shadow-2xl space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-600 flex-shrink-0">
                <AlertTriangle className="w-6 h-6 stroke-[2]" />
              </div>
              <div>
                <h3 className="text-base font-black text-[#1A381C]">
                  {language === 'en' ? 'Reset Store to Default?' : 'استعادة المنتجات والبيانات الأصلية'}
                </h3>
                <p className="text-xs text-[#7A7063]">
                  {language === 'en' ? 'Restores original products & settings' : 'إعادة ضبط كافة المنتجات والإعدادات'}
                </p>
              </div>
            </div>

            <p className="text-xs text-[#5A6857] leading-relaxed">
              {language === 'en'
                ? 'This will restore the original demo products, categories, and store settings. Are you sure you want to proceed?'
                : 'سيؤدي هذا الإجراء إلى استعادة قائمة المنتجات والإعدادات الافتراضية للمتجر. هل ترغبين بالاستمرار؟'}
            </p>

            <div className="flex items-center justify-end gap-2.5 pt-2 border-t border-[#F0EBE1]">
              <button
                type="button"
                onClick={() => setIsResetConfirmOpen(false)}
                className="px-4 py-2.5 rounded-xl border border-[#DDD5CA] text-xs font-bold text-[#5A6857] hover:bg-[#FAF7F2] transition-colors"
              >
                {language === 'en' ? 'Cancel' : 'إلغاء'}
              </button>

              <button
                type="button"
                onClick={() => {
                  resetToDefaults();
                  setLocalSettings(settings);
                  setIsResetConfirmOpen(false);
                  showToast(language === 'en' ? 'Store reset to defaults' : 'تمت استعادة البيانات الافتراضية بنجاح 🔄');
                }}
                className="px-5 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold shadow-md flex items-center gap-1.5 transition-all active:scale-95"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{language === 'en' ? 'Yes, Reset Defaults' : 'نعم، استعادة الأصل'}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 4. FLOATING ACTION TOAST */}
      {/* ========================================================================= */}
      {toastMessage && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-70 bg-[#1A381C] text-white px-5 py-3 rounded-2xl shadow-xl border border-[#2E7D32] flex items-center gap-2 text-xs font-bold animate-bounce">
          <CheckCircle className="w-4 h-4 text-[#A5D6A7]" />
          <span>{toastMessage}</span>
        </div>
      )}

    </div>
  );
};
