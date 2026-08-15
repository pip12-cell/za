import React from 'react';
import { Product } from '../types';
import { useStore } from '../context/StoreContext';
import { ShoppingBag, Star, Eye, AlertCircle, Image as ImageIcon } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const {
    language,
    t,
    getProductName,
    getProductCategory,
    getProductShortDesc,
    getProductVolume,
    getProductBadge,
    getStoreCurrency,
    addToCart,
    setSelectedProductModal,
  } = useStore();

  const discountPercent = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const handleCardClick = () => {
    setSelectedProductModal(product);
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!product.inStock) return;
    addToCart(product, 1);
  };

  const badgeText = getProductBadge(product);
  const currency = getStoreCurrency();

  return (
    <div
      onClick={handleCardClick}
      className="group relative bg-white rounded-2xl border border-[#EAE4DB] overflow-hidden shadow-xs hover:shadow-xl hover:border-[#2E7D32]/40 transition-all duration-300 flex flex-col cursor-pointer text-start"
    >
      {/* Product Image Container */}
      <div className="relative aspect-square w-full overflow-hidden bg-[#FAF7F2] flex items-center justify-center">
        {product.image ? (
          <img
            src={product.image}
            alt={getProductName(product)}
            className="w-full h-full object-cover object-center group-hover:scale-106 transition-transform duration-500"
            loading="lazy"
          />
        ) : (
          <div className="flex flex-col items-center justify-center p-4 text-[#A89F91] group-hover:text-[#2E7D32] transition-colors">
            <ImageIcon className="w-10 h-10 mb-1 opacity-60 stroke-1" />
            <span className="text-[11px] font-medium text-center">
              {language === 'en' ? 'Product Image' : 'صورة المنتج'}
            </span>
          </div>
        )}

        {/* Top Badges */}
        <div className={`absolute top-2.5 ${language === 'ar' ? 'right-2.5' : 'left-2.5'} flex flex-col gap-1.5 z-10`}>
          {badgeText && (
            <span className="bg-[#1E5128]/95 backdrop-blur-xs text-white text-[11px] font-bold px-2.5 py-1 rounded-full shadow-xs">
              {badgeText}
            </span>
          )}
          {discountPercent > 0 && (
            <span className="bg-[#D32F2F] text-white text-[11px] font-black px-2 py-0.5 rounded-full shadow-xs">
              {language === 'en' ? `${discountPercent}% OFF` : `خصم ${discountPercent}%`}
            </span>
          )}
        </div>

        {/* Out of Stock Overlay */}
        {!product.inStock && (
          <div className="absolute inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center z-20">
            <span className="bg-white text-[#D32F2F] font-bold px-3 py-1.5 rounded-full text-xs shadow-md flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" />
              {t('outOfStock')}
            </span>
          </div>
        )}

        {/* Quick View Hover Indicator */}
        <div className="absolute inset-0 bg-[#1E5128]/15 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <span className="bg-white/95 text-[#1E5128] text-xs font-bold px-3.5 py-1.5 rounded-full shadow-md flex items-center gap-1.5 transform translate-y-2 group-hover:translate-y-0 transition-transform">
            <Eye className="w-4 h-4" />
            <span>{t('quickView')}</span>
          </span>
        </div>
      </div>

      {/* Product Details */}
      <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
        <div>
          {/* Category & Volume */}
          <div className="flex items-center justify-between text-[11px] text-[#7A7063] font-medium mb-1.5">
            <span className="bg-[#F0F7EF] text-[#2E7D32] px-2 py-0.5 rounded-md font-semibold">
              {getProductCategory(product)}
            </span>
            {getProductVolume(product) && <span>{getProductVolume(product)}</span>}
          </div>

          {/* Product Name */}
          <h3 className="font-bold text-sm text-[#1A381C] group-hover:text-[#2E7D32] transition-colors line-clamp-2 leading-snug">
            {getProductName(product)}
          </h3>

          {/* Short Description */}
          <p className="text-xs text-[#6B7869] mt-1.5 line-clamp-2 leading-relaxed">
            {getProductShortDesc(product)}
          </p>
        </div>

        {/* Rating & Reviews */}
        <div className="flex items-center justify-between pt-1 border-t border-[#F2ECE3]">
          <div className="flex items-center gap-1 text-xs">
            <div className="flex items-center text-[#F9A825]">
              <Star className="w-3.5 h-3.5 fill-[#F9A825]" />
              <span className={`font-bold ${language === 'ar' ? 'mr-1' : 'ml-1'} text-[#2C332B]`}>{product.rating}</span>
            </div>
            <span className="text-[#8C8275] text-[11px]">({product.reviewsCount})</span>
          </div>

          {/* Price Tag */}
          <div className="flex items-baseline gap-1.5">
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="text-xs text-[#9E9E9E] line-through">
                {product.originalPrice} {currency}
              </span>
            )}
            <span className="text-base font-black text-[#1E5128]">
              {product.price} <span className="text-xs font-bold">{currency}</span>
            </span>
          </div>
        </div>

        {/* Action Button */}
        <div className="pt-2">
          <button
            onClick={handleAddToCart}
            disabled={!product.inStock}
            className={`w-full py-2.5 px-4 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all ${
              product.inStock
                ? 'bg-[#2E7D32] hover:bg-[#1E5128] text-white shadow-xs active:scale-95'
                : 'bg-gray-200 text-gray-400 cursor-not-allowed'
            }`}
          >
            <ShoppingBag className="w-4 h-4" />
            <span>{t('addToCart')}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
