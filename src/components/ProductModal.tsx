import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import {
  X,
  Star,
  ShoppingBag,
  ShieldCheck,
  Truck,
  Droplet,
  Plus,
  Minus,
  Sparkles,
  Image as ImageIcon,
} from 'lucide-react';

export const ProductModal: React.FC = () => {
  const {
    language,
    t,
    selectedProductModal,
    setSelectedProductModal,
    addToCart,
    getProductName,
    getProductCategory,
    getProductDesc,
    getProductBenefits,
    getProductIngredients,
    getProductHowToUse,
    getProductVolume,
    getProductSkinType,
    getProductBadge,
    getStoreCurrency,
  } = useStore();

  const [quantity, setQuantity] = useState(1);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [activeTab, setActiveTab] = useState<'benefits' | 'ingredients' | 'howToUse'>('benefits');

  if (!selectedProductModal) return null;

  const product = selectedProductModal;
  const images = [product.image, ...(product.gallery || [])].filter(Boolean);
  const currentImage = images[activeImageIndex] || product.image;

  const discountPercent = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setSelectedProductModal(null);
  };

  const currency = getStoreCurrency();
  const badgeText = getProductBadge(product);
  const benefits = getProductBenefits(product);
  const ingredients = getProductIngredients(product);
  const skinTypes = getProductSkinType(product);

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 animate-fadeIn">
      <div
        className="relative bg-white rounded-3xl max-w-4xl w-full overflow-hidden shadow-2xl border border-[#E8E2D9] my-8 max-h-[90vh] flex flex-col text-start"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={() => setSelectedProductModal(null)}
          className={`absolute top-4 ${language === 'ar' ? 'left-4' : 'right-4'} z-20 w-9 h-9 rounded-full bg-white/90 hover:bg-[#F0F7EF] text-[#2C332B] hover:text-[#1E5128] flex items-center justify-center shadow-md transition-colors`}
          aria-label={t('close')}
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Scrollable Body */}
        <div className="overflow-y-auto flex-1 p-5 sm:p-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            
            {/* Left/Image Gallery Column */}
            <div className="md:col-span-6 space-y-4">
              <div className="relative aspect-square rounded-2xl overflow-hidden bg-[#FAF7F2] border border-[#EAE4DB] flex items-center justify-center">
                {currentImage ? (
                  <img
                    src={currentImage}
                    alt={getProductName(product)}
                    className="w-full h-full object-cover object-center transition-all duration-300"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center p-6 text-[#A89F91]">
                    <ImageIcon className="w-16 h-16 mb-2 opacity-60 stroke-1" />
                    <span className="text-xs font-semibold text-center">
                      {language === 'en' ? 'No product image uploaded yet' : 'لم يتم إضافة صورة لهذا المنتج بعد'}
                    </span>
                  </div>
                )}

                {/* Badges */}
                <div className={`absolute top-3 ${language === 'ar' ? 'right-3' : 'left-3'} flex flex-col gap-1.5 z-10`}>
                  {badgeText && (
                    <span className="bg-[#1E5128]/90 backdrop-blur-xs text-white text-xs font-bold px-3 py-1 rounded-full shadow-xs">
                      {badgeText}
                    </span>
                  )}
                  {discountPercent > 0 && (
                    <span className="bg-[#D32F2F] text-white text-xs font-black px-2.5 py-0.5 rounded-full shadow-xs">
                      {language === 'en' ? `${discountPercent}% OFF` : `خصم ${discountPercent}%`}
                    </span>
                  )}
                </div>
              </div>

              {/* Thumbnail Selector */}
              {images.length > 1 && (
                <div className="flex gap-2 overflow-x-auto pb-1">
                  {images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImageIndex(idx)}
                      className={`relative w-16 h-16 rounded-xl overflow-hidden border-2 transition-all flex-shrink-0 ${
                        activeImageIndex === idx
                          ? 'border-[#2E7D32] ring-2 ring-[#2E7D32]/30 scale-95'
                          : 'border-gray-200 opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img src={img} alt="Thumbnail" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}

              {/* Guarantees mini banner */}
              <div className="bg-[#F4F9F2] p-3.5 rounded-xl border border-[#DCECDC] space-y-2 text-xs text-[#2C332B]">
                <div className="flex items-center gap-2 font-semibold text-[#1E5128]">
                  <Truck className="w-4 h-4 text-[#2E7D32]" />
                  <span>{t('fastShippingGuarantee')}</span>
                </div>
              </div>
            </div>

            {/* Right/Info Details Column */}
            <div className="md:col-span-6 space-y-5 flex flex-col justify-between">
              <div>
                {/* Category & Volume */}
                <div className="flex items-center justify-between text-xs text-[#7A7063] font-semibold mb-2">
                  <span className="bg-[#E8F5E9] text-[#2E7D32] px-3 py-1 rounded-full font-bold">
                    {getProductCategory(product)}
                  </span>
                  {getProductVolume(product) && (
                    <span className="flex items-center gap-1">
                      <Droplet className="w-3.5 h-3.5 text-[#2E7D32]" />
                      {getProductVolume(product)}
                    </span>
                  )}
                </div>

                {/* Product Title */}
                <h2 className="text-xl sm:text-2xl font-black text-[#1A381C] leading-snug">
                  {getProductName(product)}
                </h2>

                {/* Ratings */}
                <div className="flex items-center gap-3 mt-2">
                  <div className="flex items-center text-[#F9A825]">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < Math.floor(product.rating)
                            ? 'fill-[#F9A825]'
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                    <span className={`font-black ${language === 'ar' ? 'mr-2' : 'ml-2'} text-[#2C332B] text-sm`}>
                      {product.rating}
                    </span>
                  </div>
                  <span className="text-xs text-[#8C8275]">
                    ({product.reviewsCount} {t('reviewsCountLabel')})
                  </span>
                </div>

                {/* Price Display */}
                <div className="mt-4 p-3 bg-[#FAF7F2] rounded-2xl border border-[#EAE4DB] flex items-center justify-between">
                  <div>
                    <span className="text-xs text-[#7A7063] block">{t('productTaxIncluded')}</span>
                    <div className="flex items-baseline gap-2">
                      <span className="text-2xl font-black text-[#1E5128]">
                        {product.price} {currency}
                      </span>
                      {product.originalPrice && product.originalPrice > product.price && (
                        <span className="text-sm text-[#9E9E9E] line-through">
                          {product.originalPrice} {currency}
                        </span>
                      )}
                    </div>
                  </div>

                  {discountPercent > 0 && (
                    <div className="bg-[#D32F2F] text-white px-3 py-1.5 rounded-xl text-xs font-black text-center">
                      <span className="block">{t('saveAmount')}</span>
                      <span>{product.originalPrice! - product.price} {currency}</span>
                    </div>
                  )}
                </div>

                {/* Description */}
                <p className="text-xs sm:text-sm text-[#5A6857] leading-relaxed mt-4">
                  {getProductDesc(product)}
                </p>

                {/* Skin Type Compatibility */}
                {skinTypes && skinTypes.length > 0 && (
                  <div className="mt-4 text-xs">
                    <span className="font-bold text-[#1E5128]">{t('suitableFor')} </span>
                    <span className="text-[#5A6857]">{skinTypes.join(' • ')}</span>
                  </div>
                )}

                {/* Interactive Details Tabs */}
                <div className="mt-5 border-t border-[#EAE4DB] pt-4">
                  <div className="flex border-b border-[#EAE4DB] gap-2 pb-2">
                    <button
                      onClick={() => setActiveTab('benefits')}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                        activeTab === 'benefits'
                          ? 'bg-[#2E7D32] text-white'
                          : 'text-[#5A6857] hover:bg-[#FAF7F2]'
                      }`}
                    >
                      {t('tabBenefits')}
                    </button>
                    <button
                      onClick={() => setActiveTab('ingredients')}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                        activeTab === 'ingredients'
                          ? 'bg-[#2E7D32] text-white'
                          : 'text-[#5A6857] hover:bg-[#FAF7F2]'
                      }`}
                    >
                      {t('tabIngredients')}
                    </button>
                    <button
                      onClick={() => setActiveTab('howToUse')}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                        activeTab === 'howToUse'
                          ? 'bg-[#2E7D32] text-white'
                          : 'text-[#5A6857] hover:bg-[#FAF7F2]'
                      }`}
                    >
                      {t('tabHowToUse')}
                    </button>
                  </div>

                  {/* Tab Contents */}
                  <div className="py-3 text-xs text-[#2C332B]">
                    {activeTab === 'benefits' && (
                      <ul className="space-y-2">
                        {benefits.map((b, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <Sparkles className="w-3.5 h-3.5 text-[#F9A825] flex-shrink-0 mt-0.5" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {activeTab === 'ingredients' && (
                      <div className="space-y-2">
                        <p className="text-[#6B7869] leading-relaxed">
                          {t('ingredientsLead')}
                        </p>
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {ingredients.map((ing, i) => (
                            <span
                              key={i}
                              className="bg-[#FAF7F2] border border-[#DDD5CA] px-2.5 py-1 rounded-lg text-[11px] font-semibold text-[#1E5128]"
                            >
                              {ing}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {activeTab === 'howToUse' && (
                      <div className="space-y-1.5">
                        <p className="text-[#6B7869]">{t('howToUseLead')}</p>
                        <p className="font-medium text-[#1E5128] leading-relaxed bg-[#FAF7F2] p-3 rounded-xl border border-[#EAE4DB]">
                          {getProductHowToUse(product) || t('howToUseDefault')}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Bottom Actions Form */}
              <div className="pt-4 border-t border-[#EAE4DB] space-y-3">
                {/* Quantity Controls */}
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#1E5128]">{t('quantityLabel')}</span>
                  <div className="flex items-center border border-[#DDD5CA] rounded-xl bg-[#FAF7F2] overflow-hidden">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="p-2 hover:bg-[#EAE4DB] text-[#2C332B] transition-colors"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="px-4 text-xs font-bold text-[#1E5128]">{quantity}</span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="p-2 hover:bg-[#EAE4DB] text-[#2C332B] transition-colors"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Add to Cart Button */}
                <div className="pt-2">
                  <button
                    onClick={handleAddToCart}
                    disabled={!product.inStock}
                    className={`w-full py-3.5 px-6 rounded-2xl font-bold text-sm sm:text-base flex items-center justify-center gap-2.5 transition-all ${
                      product.inStock
                        ? 'bg-[#2E7D32] hover:bg-[#1E5128] text-white shadow-md active:scale-98'
                        : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                    }`}
                  >
                    <ShoppingBag className="w-5 h-5" />
                    <span>
                      {t('addToCartWithPrice', { price: product.price * quantity, currency })}
                    </span>
                  </button>
                </div>
              </div>

            </div>

          </div>
        </div>
      </div>
    </div>
  );
};
