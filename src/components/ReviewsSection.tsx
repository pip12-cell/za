import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Star, CheckCircle2, Plus, Sparkles, X } from 'lucide-react';

export const ReviewsSection: React.FC = () => {
  const { language, t, reviews, addReview, products, getProductName } = useStore();
  const [isAddReviewOpen, setIsAddReviewOpen] = useState(false);
  const [name, setName] = useState('');
  const [city, setCity] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [productName, setProductName] = useState(
    products[0] ? getProductName(products[0]) : (language === 'en' ? 'Vitamin C Serum' : 'سيروم فيتامين C')
  );

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !comment.trim()) return;

    addReview({
      name: name.trim(),
      city: city.trim() || (language === 'en' ? 'Cairo' : 'القاهرة'),
      rating,
      comment: comment.trim(),
      productName,
      verified: true,
    });

    setName('');
    setCity('');
    setComment('');
    setIsAddReviewOpen(false);
  };

  return (
    <section id="reviews" className="py-16 bg-[#FAF7F2] border-b border-[#E8E2D9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 text-start">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E8F5E9] text-[#2E7D32] text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5 text-[#F9A825]" />
              <span>{t('reviewsBadge')}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#1A381C]">
              {t('reviewsTitle')}
            </h2>
            <p className="text-xs sm:text-sm text-[#5A6857] max-w-xl">
              {t('reviewsSubtitle')}
            </p>
          </div>

          <button
            onClick={() => setIsAddReviewOpen(true)}
            className="mt-4 md:mt-0 self-start md:self-auto px-5 py-2.5 rounded-full bg-white hover:bg-[#F0F7EF] text-[#2E7D32] border border-[#C8E6C9] text-xs font-bold flex items-center gap-2 shadow-xs transition-all active:scale-95"
          >
            <Plus className="w-4 h-4" />
            <span>{t('shareExperience')}</span>
          </button>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {reviews.map((rev) => {
            const commentText = language === 'en' && rev.commentEn ? rev.commentEn : rev.comment;
            const cityName = language === 'en' && rev.cityEn ? rev.cityEn : rev.city;
            const pName = language === 'en' && rev.productNameEn ? rev.productNameEn : rev.productName;

            return (
              <div
                key={rev.id}
                className="bg-white p-5 rounded-2xl border border-[#EAE4DB] shadow-xs flex flex-col justify-between space-y-4 hover:shadow-md transition-shadow text-start"
              >
                <div className="space-y-3">
                  {/* Stars & Verified */}
                  <div className="flex items-center justify-between">
                    <div className="flex text-[#F9A825]">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-3.5 h-3.5 ${
                            i < rev.rating ? 'fill-[#F9A825]' : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                    {rev.verified && (
                      <span className="flex items-center gap-1 text-[11px] text-[#2E7D32] bg-[#E8F5E9] px-2 py-0.5 rounded-md font-semibold">
                        <CheckCircle2 className="w-3 h-3" />
                        {t('verifiedBuyer')}
                      </span>
                    )}
                  </div>

                  {/* Comment */}
                  <p className="text-xs text-[#2C332B] leading-relaxed line-clamp-4">
                    "{commentText}"
                  </p>
                </div>

                {/* Author & Product */}
                <div className="pt-3 border-t border-[#F2ECE3]">
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-xs text-[#1E5128]">{rev.name}</h4>
                    <span className="text-[10px] text-[#8C8275]">{cityName}</span>
                  </div>
                  {pName && (
                    <p className="text-[10px] text-[#7A7063] mt-0.5 truncate">
                      {pName}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Add Review Modal */}
      {isAddReviewOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div
            className="relative bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-[#E8E2D9] space-y-4 text-start animate-fadeIn"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#EAE4DB] pb-3">
              <h3 className="font-bold text-sm text-[#1E5128]">{t('addReviewTitle')}</h3>
              <button
                onClick={() => setIsAddReviewOpen(false)}
                className="w-7 h-7 rounded-full hover:bg-gray-100 flex items-center justify-center text-gray-500"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmitReview} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-[#1E5128] mb-1">{t('reviewName')}</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t('reviewNamePlaceholder')}
                  className="w-full bg-[#FAF7F2] border border-[#DDD5CA] rounded-xl py-2 px-3 text-xs focus:outline-hidden focus:ring-1 focus:ring-[#2E7D32]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#1E5128] mb-1">{t('reviewCity')}</label>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder={t('reviewCityPlaceholder')}
                  className="w-full bg-[#FAF7F2] border border-[#DDD5CA] rounded-xl py-2 px-3 text-xs focus:outline-hidden focus:ring-1 focus:ring-[#2E7D32]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#1E5128] mb-1">{t('reviewProduct')}</label>
                <select
                  value={productName}
                  onChange={(e) => setProductName(e.target.value)}
                  className="w-full bg-[#FAF7F2] border border-[#DDD5CA] rounded-xl py-2 px-3 text-xs focus:outline-hidden focus:ring-1 focus:ring-[#2E7D32]"
                >
                  {products.map((p) => (
                    <option key={p.id} value={getProductName(p)}>
                      {getProductName(p)}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#1E5128] mb-1">{t('reviewRating')}</label>
                <div className="flex gap-1 text-[#F9A825]">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      className="p-1 hover:scale-110 transition-transform"
                    >
                      <Star
                        className={`w-5 h-5 ${
                          star <= rating ? 'fill-[#F9A825]' : 'text-gray-300'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#1E5128] mb-1">{t('reviewComment')}</label>
                <textarea
                  required
                  rows={3}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder={t('reviewCommentPlaceholder')}
                  className="w-full bg-[#FAF7F2] border border-[#DDD5CA] rounded-xl py-2 px-3 text-xs focus:outline-hidden focus:ring-1 focus:ring-[#2E7D32]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-[#2E7D32] hover:bg-[#1E5128] text-white font-bold text-xs shadow-md transition-all active:scale-98"
              >
                {t('submitReview')}
              </button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};
