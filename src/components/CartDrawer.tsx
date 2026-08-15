import React, { useState, useMemo } from 'react';
import { useStore } from '../context/StoreContext';
import { CartItem, Product } from '../types';
import {
  X,
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  Truck,
  Tag,
  Image as ImageIcon,
} from 'lucide-react';

interface CartItemCardProps {
  item: CartItem;
  language: string;
  currency: string;
  getProductName: (product: Product) => string;
  getProductCategory: (product: Product) => string;
  setSelectedProductModal: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  t: (key: any) => string;
}

const CartItemCard: React.FC<CartItemCardProps> = ({
  item,
  language,
  currency,
  getProductName,
  getProductCategory,
  setSelectedProductModal,
  removeFromCart,
  updateCartQuantity,
  t,
}) => {
  // Collect all unique images for the product
  const images = useMemo(() => {
    const list = [item.product.image, ...(item.product.gallery || [])].filter(Boolean);
    return Array.from(new Set(list));
  }, [item.product]);

  const [activeImgIndex, setActiveImgIndex] = useState(0);

  const currentImage = images[activeImgIndex] || item.product.image;

  return (
    <div className="flex flex-col gap-2 p-3 bg-[#FAF7F2] rounded-2xl border border-[#EAE4DB] transition-all hover:border-[#2E7D32]/30 shadow-2xs">
      <div className="flex items-start gap-3">
        {/* Main Product Image Container */}
        <div className="flex flex-col items-center gap-1.5 flex-shrink-0">
          <div 
            className="relative group cursor-pointer overflow-hidden rounded-xl border border-[#DDD5CA] bg-[#FAF7F2] shadow-2xs w-20 h-20 sm:w-22 sm:h-22 flex items-center justify-center"
            onClick={() => setSelectedProductModal(item.product)}
            title={language === 'en' ? 'Click to view product details' : 'انقر لمعاينة تفاصيل المنتج'}
          >
            {currentImage ? (
              <img
                src={currentImage}
                alt={getProductName(item.product)}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
            ) : (
              <div className="flex flex-col items-center justify-center text-[#A89F91]">
                <ImageIcon className="w-6 h-6 stroke-1 opacity-70" />
              </div>
            )}
            {/* Gallery badge counter */}
            {images.length > 1 && (
              <span className="absolute bottom-1 right-1 bg-black/70 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-md backdrop-blur-xs">
                {activeImgIndex + 1}/{images.length}
              </span>
            )}
            <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-[10px] font-bold">
              🔍 {language === 'en' ? 'View' : 'معاينة'}
            </div>
          </div>

          {/* Mini Image Thumbnails if multiple images exist */}
          {images.length > 1 && (
            <div className="flex items-center gap-1 overflow-x-auto max-w-[88px] p-0.5 scrollbar-none">
              {images.map((imgUrl, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveImgIndex(idx);
                  }}
                  className={`w-5 h-5 rounded-md overflow-hidden border flex-shrink-0 transition-all ${
                    idx === activeImgIndex
                      ? 'border-[#2E7D32] ring-1 ring-[#2E7D32] scale-105'
                      : 'border-[#DDD5CA] opacity-60 hover:opacity-100'
                  }`}
                  title={`${language === 'en' ? 'Image' : 'صورة'} ${idx + 1}`}
                >
                  <img
                    src={imgUrl}
                    alt=""
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="flex-1 min-w-0 space-y-1">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-[10px] bg-[#E8F5E9] text-[#2E7D32] px-1.5 py-0.2 rounded-md font-semibold">
              {getProductCategory(item.product)}
            </span>
            {(language === 'en' ? item.product.volumeEn : item.product.volume) && (
              <span className="text-[10px] bg-white text-[#7A7063] border border-[#DDD5CA] px-1.5 py-0.2 rounded-md">
                {language === 'en' ? item.product.volumeEn : item.product.volume}
              </span>
            )}
            {images.length > 1 && (
              <span className="text-[10px] bg-amber-50 text-amber-700 border border-amber-200 px-1.5 py-0.2 rounded-md font-medium">
                📸 {images.length} {language === 'en' ? 'photos' : 'صور'}
              </span>
            )}
          </div>

          <h4 
            onClick={() => setSelectedProductModal(item.product)}
            className="font-bold text-xs sm:text-sm text-[#1A381C] hover:text-[#2E7D32] transition-colors cursor-pointer line-clamp-2"
            title={getProductName(item.product)}
          >
            {getProductName(item.product)}
          </h4>

          <div className="flex items-center gap-2 text-xs pt-0.5">
            <span className="font-black text-[#1E5128]">
              {item.product.price} {currency}
            </span>
            {item.quantity > 1 && (
              <span className="text-[10px] text-[#7A7063] font-medium">
                ({language === 'en' ? 'Total' : 'المجموع'}: {item.product.price * item.quantity} {currency})
              </span>
            )}
          </div>
        </div>

        {/* Controls & Delete */}
        <div className="flex flex-col items-end gap-3 flex-shrink-0">
          <button
            onClick={() => removeFromCart(item.product.id)}
            className="text-gray-400 hover:text-red-500 p-1 transition-colors rounded-lg hover:bg-red-50"
            title={t('remove')}
          >
            <Trash2 className="w-4 h-4" />
          </button>

          <div className="flex items-center border border-[#DDD5CA] rounded-xl bg-white overflow-hidden shadow-2xs">
            <button
              onClick={() => updateCartQuantity(item.product.id, item.quantity - 1)}
              className="p-1 sm:p-1.5 hover:bg-[#FAF7F2] text-gray-600 transition-colors"
              aria-label="Decrease quantity"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <span className="px-2 text-xs font-black text-[#1E5128] min-w-[20px] text-center">
              {item.quantity}
            </span>
            <button
              onClick={() => updateCartQuantity(item.product.id, item.quantity + 1)}
              className="p-1 sm:p-1.5 hover:bg-[#FAF7F2] text-gray-600 transition-colors"
              aria-label="Increase quantity"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export const CartDrawer: React.FC = () => {
  const {
    language,
    t,
    getProductName,
    getProductCategory,
    getStoreCurrency,
    isCartOpen,
    setIsCartOpen,
    cart,
    cartCount,
    cartSubtotal,
    shippingCost,
    isFreeShipping,
    amountNeededForFreeShipping,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    couponCode,
    discountAmount,
    applyCoupon,
    removeCoupon,
    setSelectedProductModal,
    setIsCheckoutOpen,
    settings,
  } = useStore();

  const [inputCoupon, setInputCoupon] = useState('');
  const [couponFeedback, setCouponFeedback] = useState<{
    text: string;
    isError: boolean;
  } | null>(null);

  if (!isCartOpen) return null;

  const currency = getStoreCurrency();
  const total = Math.max(0, cartSubtotal - discountAmount + shippingCost);
  const progressPercent = Math.min(
    100,
    Math.round((cartSubtotal / settings.freeShippingThreshold) * 100)
  );

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputCoupon.trim()) return;
    const res = applyCoupon(inputCoupon);
    setCouponFeedback({
      text: res.message,
      isError: !res.success,
    });
    if (res.success) {
      setInputCoupon('');
    }
  };

  const handleProceedToCheckout = () => {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  return (
    <div className={`fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-xs flex ${language === 'ar' ? 'justify-start' : 'justify-end'}`}>
      <div
        className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col justify-between border-[#E8E2D9] animate-fadeIn text-start"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-[#EAE4DB] flex items-center justify-between bg-[#FAF7F2]">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-[#E8F5E9] flex items-center justify-center text-[#2E7D32]">
              <ShoppingBag className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-bold text-sm sm:text-base text-[#1E5128]">{t('cartTitle')}</h2>
              <p className="text-[11px] text-[#7A7063]">
                {cartCount === 0
                  ? t('cartEmptyTitle')
                  : `${cartCount} ${t('itemQuantity')}`}
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsCartOpen(false)}
            className="w-8 h-8 rounded-full hover:bg-[#EAE4DB] text-[#7A7063] flex items-center justify-center transition-colors"
            aria-label={t('close')}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Shipping Progress Meter */}
        {cart.length > 0 && (
          <div className="px-4 py-3 bg-[#F0F7EF] border-b border-[#DCECDC] text-xs">
            <div className="flex items-center justify-between font-semibold text-[#1E5128] mb-1.5">
              <span className="flex items-center gap-1.5">
                <Truck className="w-4 h-4 text-[#2E7D32]" />
                {isFreeShipping ? (
                  <span className="text-[#2E7D32] font-bold">
                    {t('freeShippingQualified')}
                  </span>
                ) : (
                  <span>
                    {t('freeShippingRemaining', {
                      amount: amountNeededForFreeShipping,
                      currency,
                    })}
                  </span>
                )}
              </span>
              <span className="text-[11px] font-bold">{progressPercent}%</span>
            </div>
            {/* Progress bar line */}
            <div className="w-full bg-[#DCECDC] h-2 rounded-full overflow-hidden">
              <div
                className="bg-[#2E7D32] h-full rounded-full transition-all duration-500"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        )}

        {/* Cart Item List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4 text-[#7A7063]">
              <div className="w-16 h-16 rounded-full bg-[#FAF7F2] flex items-center justify-center text-[#B0A396]">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <div className="space-y-1">
                <h3 className="font-bold text-base text-[#1E5128]">{t('cartEmptyTitle')}</h3>
                <p className="text-xs max-w-xs">{t('cartEmptySubtitle')}</p>
              </div>
              <button
                onClick={() => setIsCartOpen(false)}
                className="px-6 py-2.5 rounded-full bg-[#2E7D32] text-white text-xs font-bold shadow-md hover:bg-[#1E5128] transition-all"
              >
                {t('discoverProducts')}
              </button>
            </div>
          ) : (
            cart.map((item) => (
              <CartItemCard
                key={item.product.id}
                item={item}
                language={language}
                currency={currency}
                getProductName={getProductName}
                getProductCategory={getProductCategory}
                setSelectedProductModal={setSelectedProductModal}
                removeFromCart={removeFromCart}
                updateCartQuantity={updateCartQuantity}
                t={t}
              />
            ))
          )}
        </div>

        {/* Footer & Calculations */}
        {cart.length > 0 && (
          <div className="p-4 sm:p-5 border-t border-[#EAE4DB] bg-[#FAF7F2] space-y-3.5">
            {/* Coupon form */}
            <form onSubmit={handleApplyCoupon} className="space-y-1.5">
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <input
                    type="text"
                    value={inputCoupon}
                    onChange={(e) => setInputCoupon(e.target.value)}
                    placeholder={t('couponPlaceholder')}
                    className="w-full bg-white border border-[#DDD5CA] rounded-xl py-1.5 px-7 text-xs text-[#2C332B] uppercase tracking-wider focus:outline-hidden focus:ring-1 focus:ring-[#2E7D32]"
                  />
                  <Tag className={`w-3.5 h-3.5 text-[#8C8275] absolute top-2.5 ${language === 'ar' ? 'right-2.5' : 'left-2.5'}`} />
                </div>
                <button
                  type="submit"
                  className="px-3 py-1.5 rounded-xl bg-white border border-[#DDD5CA] hover:bg-[#2E7D32] hover:text-white hover:border-[#2E7D32] text-xs font-bold text-[#1E5128] transition-colors"
                >
                  {t('applyCoupon')}
                </button>
              </div>
              {couponFeedback && (
                <p
                  className={`text-[11px] font-semibold ${
                    couponFeedback.isError ? 'text-red-600' : 'text-[#2E7D32]'
                  }`}
                >
                  {couponFeedback.text}
                </p>
              )}
            </form>

            {/* Calculations Breakdown */}
            <div className="space-y-1.5 text-xs text-[#5A6857] pt-2 border-t border-[#E8E2D9]">
              <div className="flex justify-between">
                <span>{t('subtotal')}</span>
                <span className="font-bold text-[#1E5128]">
                  {cartSubtotal} {currency}
                </span>
              </div>

              {discountAmount > 0 && (
                <div className="flex justify-between text-[#2E7D32] font-semibold">
                  <span>{t('discount')} {couponCode ? `(${couponCode})` : ''}</span>
                  <span>-{discountAmount} {currency}</span>
                </div>
              )}

              <div className="flex justify-between">
                <span>{t('shipping')}</span>
                <span className="font-bold text-[#1E5128]">
                  {shippingCost === 0 ? (
                    <span className="text-[#2E7D32] font-black">{t('shippingFree')}</span>
                  ) : (
                    `${shippingCost} ${currency}`
                  )}
                </span>
              </div>

              <div className="flex justify-between text-sm font-black text-[#1E5128] pt-2 border-t border-[#DDD5CA]">
                <span>{t('total')}</span>
                <span className="text-base font-black text-[#2E7D32]">
                  {total} {currency}
                </span>
              </div>
            </div>

            {/* Checkout Action */}
            <div className="pt-1">
              <button
                onClick={handleProceedToCheckout}
                className="w-full py-3.5 rounded-2xl bg-[#2E7D32] hover:bg-[#1E5128] text-white font-bold text-sm shadow-md transition-all active:scale-98 flex items-center justify-center gap-2"
              >
                <span>{t('proceedToCheckout')}</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
