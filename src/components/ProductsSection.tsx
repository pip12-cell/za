import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { ProductCard } from './ProductCard';
import { CATEGORIES_LIST, CATEGORY_MAP } from '../i18n/translations';
import {
  Sparkles,
  PackageX,
  ArrowUpDown,
  Filter,
} from 'lucide-react';

export const ProductsSection: React.FC = () => {
  const {
    language,
    t,
    products,
    selectedCategory,
    setSelectedCategory,
    searchQuery,
    setSearchQuery,
    getProductName,
    getProductDesc,
    getProductCategory,
  } = useStore();

  const [sortBy, setSortBy] = useState<string>('featured');

  // Filter by category and search
  let filtered = products.filter((p) => {
    // Category match
    if (selectedCategory !== 'الكل' && selectedCategory !== 'All') {
      const pCat = p.category;
      if (pCat !== selectedCategory && p.categoryEn !== selectedCategory) {
        // Also check category map
        const mapped = CATEGORY_MAP[selectedCategory];
        if (!mapped || (pCat !== mapped.ar && pCat !== mapped.en && p.categoryEn !== mapped.en)) {
          return false;
        }
      }
    }

    // Search query match
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      const matchNameAr = p.name.toLowerCase().includes(q);
      const matchNameEn = p.nameEn ? p.nameEn.toLowerCase().includes(q) : false;
      const matchDescAr = p.description.toLowerCase().includes(q);
      const matchDescEn = p.descriptionEn ? p.descriptionEn.toLowerCase().includes(q) : false;
      const matchCat = p.category.toLowerCase().includes(q);
      const matchCatEn = p.categoryEn ? p.categoryEn.toLowerCase().includes(q) : false;
      const matchIng = p.ingredients?.some((i) => i.toLowerCase().includes(q));
      const matchIngEn = p.ingredientsEn?.some((i) => i.toLowerCase().includes(q));
      
      if (!matchNameAr && !matchNameEn && !matchDescAr && !matchDescEn && !matchCat && !matchCatEn && !matchIng && !matchIngEn) {
        return false;
      }
    }
    return true;
  });

  // Sorting
  if (sortBy === 'price-low') {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sortBy === 'price-high') {
    filtered.sort((a, b) => b.price - a.price);
  } else if (sortBy === 'rating') {
    filtered.sort((a, b) => b.rating - a.rating);
  } else if (sortBy === 'best-seller') {
    filtered.sort((a, b) => (b.isBestSeller ? 1 : 0) - (a.isBestSeller ? 1 : 0));
  }

  const currentCategoryLabel =
    language === 'en'
      ? (CATEGORY_MAP[selectedCategory]?.en || selectedCategory)
      : (CATEGORY_MAP[selectedCategory]?.ar || selectedCategory);

  return (
    <section id="products" className="py-14 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Section Title Header */}
      <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#E8F5E9] text-[#2E7D32] text-xs font-bold shadow-xs">
          <Sparkles className="w-3.5 h-3.5 text-[#F9A825]" />
          <span>{t('productsTitleBadge')}</span>
        </div>
        <h2 className="text-2xl sm:text-4xl font-black text-[#1A381C] tracking-tight">
          {t('productsTitle')}
        </h2>
        <p className="text-xs sm:text-sm text-[#5A6857] leading-relaxed">
          {t('productsSubtitle')}
        </p>
      </div>

      {/* Category Pills & Sorting Toolbar */}
      <div className="space-y-4 mb-8">
        {/* Category Pills Slider */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none justify-start sm:justify-center">
          {CATEGORIES_LIST.map((catItem) => {
            const isAll = catItem.key === 'الكل';
            const count = isAll
              ? products.length
              : products.filter(
                  (p) =>
                    p.category === catItem.ar ||
                    p.category === catItem.en ||
                    p.categoryEn === catItem.en
                ).length;

            const isSelected =
              selectedCategory === catItem.key ||
              selectedCategory === catItem.ar ||
              selectedCategory === catItem.en ||
              (isAll && (selectedCategory === 'الكل' || selectedCategory === 'All'));

            const label = language === 'en' ? catItem.en : catItem.ar;

            return (
              <button
                key={catItem.key}
                onClick={() => setSelectedCategory(catItem.key)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all whitespace-nowrap flex items-center gap-1.5 ${
                  isSelected
                    ? 'bg-[#2E7D32] text-white shadow-md scale-102'
                    : 'bg-white text-[#5A6857] border border-[#EAE4DB] hover:bg-[#F4F9F2] hover:text-[#1E5128]'
                }`}
              >
                <span>{label}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                    isSelected
                      ? 'bg-white/20 text-white'
                      : 'bg-[#F2ECE3] text-[#7A7063]'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Search & Sort Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-white p-3.5 rounded-2xl border border-[#EAE4DB] shadow-xs">
          <div className="text-xs font-bold text-[#1E5128] flex items-center gap-1.5 w-full sm:w-auto">
            <Filter className="w-4 h-4 text-[#2E7D32]" />
            <span>
              {t('showingProductsCount', { count: filtered.length })}
              {selectedCategory !== 'الكل' && selectedCategory !== 'All' && ` - ${currentCategoryLabel}`}
            </span>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
            {/* Sort selector */}
            <div className="flex items-center gap-1.5 text-xs text-[#5A6857]">
              <ArrowUpDown className="w-3.5 h-3.5 text-[#7A7063]" />
              <span className="hidden sm:inline">{t('sortBy')}</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-[#FAF7F2] border border-[#DDD5CA] rounded-xl py-1.5 px-3 text-xs text-[#2C332B] font-semibold focus:outline-hidden focus:ring-1 focus:ring-[#2E7D32]"
              >
                <option value="featured">{t('sortFeatured')}</option>
                <option value="best-seller">{t('sortBestSeller')}</option>
                <option value="rating">{t('sortRating')}</option>
                <option value="price-low">{t('sortPriceLow')}</option>
                <option value="price-high">{t('sortPriceHigh')}</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Products Grid */}
      {filtered.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-[#EAE4DB] shadow-xs space-y-4 max-w-md mx-auto my-6">
          <div className="w-16 h-16 rounded-full bg-[#FAF7F2] flex items-center justify-center mx-auto text-[#A69B8D]">
            <PackageX className="w-8 h-8" />
          </div>
          <div>
            <h3 className="font-bold text-base text-[#1E5128]">{t('noProductsFound')}</h3>
            <p className="text-xs text-[#7A7063] mt-1">
              {t('noProductsDesc')}
            </p>
          </div>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('الكل');
            }}
            className="px-5 py-2 rounded-full bg-[#2E7D32] hover:bg-[#1E5128] text-white text-xs font-bold transition-all shadow-xs"
          >
            {t('viewAllProducts')}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
};
