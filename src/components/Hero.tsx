import React from 'react';
import { useStore } from '../context/StoreContext';
import {
  Sparkles,
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
  Truck,
  Heart,
  Star,
  CheckCircle2,
  MessageCircle,
  Leaf,
  Droplets,
  Sun,
  Image as ImageIcon,
} from 'lucide-react';
import { openWhatsAppCustomerCare } from '../utils/whatsapp';

export const Hero: React.FC = () => {
  const { language, t, getStoreCurrency, settings, setSelectedCategory } = useStore();

  const handleShopNow = () => {
    setSelectedCategory('الكل');
    const el = document.getElementById('products');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const ArrowIcon = language === 'ar' ? ArrowLeft : ArrowRight;

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#F5EFE6] via-[#FAF7F2] to-white border-b border-[#E8E2D9] py-10 sm:py-16">
      {/* Decorative floral background elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#E8F5E9]/50 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#FFF9C4]/40 rounded-full blur-3xl pointer-events-none -ml-20 -mb-20" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Text Column */}
          <div className="lg:col-span-7 space-y-5 sm:space-y-6 text-start">
            
            {/* Pill Announcement */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E8F5E9] border border-[#C8E6C9] text-[#1E5128] text-xs font-bold shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-[#F9A825]" />
              <span>{t('heroPill')}</span>
            </div>

            {/* Main Headline */}
            <div className="space-y-2">
              <h1 className="text-3xl sm:text-5xl lg:text-[3.25rem] font-black text-[#1A381C] tracking-tight leading-[1.2]">
                {t('heroTitle1')}
                <br />
                <span className="text-[#2E7D32] relative inline-block mt-1">
                  {t('heroTitle2')}
                  {/* Subtle brush underline */}
                  <span className="absolute bottom-1 left-0 right-0 h-2 bg-[#F9A825]/20 -z-10 rounded-full" />
                </span>
              </h1>
            </div>

            {/* Subtitle Description */}
            <p className="text-sm sm:text-base text-[#5A6857] leading-relaxed max-w-2xl">
              {t('heroSubtitle')}
            </p>

            {/* Key Advantages Checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1 text-xs font-bold text-[#1E5128]">
              <div className="flex items-center gap-2 bg-white/80 border border-[#EAE4DB] px-3 py-2 rounded-xl">
                <Leaf className="w-4 h-4 text-[#2E7D32] flex-shrink-0" />
                <span>{t('heroAdvantage1')}</span>
              </div>
              <div className="flex items-center gap-2 bg-white/80 border border-[#EAE4DB] px-3 py-2 rounded-xl">
                <Droplets className="w-4 h-4 text-[#2E7D32] flex-shrink-0" />
                <span>{t('heroAdvantage2')}</span>
              </div>
              <div className="flex items-center gap-2 bg-white/80 border border-[#EAE4DB] px-3 py-2 rounded-xl">
                <Truck className="w-4 h-4 text-[#2E7D32] flex-shrink-0" />
                <span>{t('heroAdvantage3')}</span>
              </div>
            </div>

            {/* Call to Actions */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
              <button
                onClick={handleShopNow}
                className="px-8 py-3.5 rounded-full bg-[#2E7D32] hover:bg-[#1E5128] text-white font-bold text-sm sm:text-base shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-98 transition-all flex items-center justify-center gap-2.5 group"
              >
                <span>{t('shopNow')}</span>
                <ArrowIcon className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>

              <button
                onClick={() => openWhatsAppCustomerCare(settings, '', language)}
                className="px-6 py-3.5 rounded-full bg-white hover:bg-[#F0F7EF] text-[#2E7D32] border border-[#C8E6C9] font-bold text-xs sm:text-sm shadow-xs transition-all active:scale-98 flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4 text-[#25D366] fill-[#25D366]" />
                <span>{t('heroWhatsAppCta')}</span>
              </button>
            </div>

            {/* Social Proof & Rating */}
            <div className="pt-3 border-t border-[#E8E2D9]/70 flex flex-wrap items-center gap-4 text-xs text-[#6A7867]">
              <div className="flex items-center gap-1 text-[#F9A825]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-[#F9A825]" />
                ))}
                <span className="font-bold text-[#1E5128] ml-1">{t('heroRatingText')}</span>
              </div>
              <span className="hidden sm:inline text-gray-300">•</span>
              <span>{t('heroTrustText')}</span>
            </div>

          </div>

          {/* Visual Showcase Card Column */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Main Product Showcase Card */}
              <div className="relative rounded-3xl overflow-hidden bg-white p-3 shadow-2xl border border-[#EAE4DB]">
                <div className="relative rounded-2xl overflow-hidden aspect-[4/4.2] bg-[#FAF7F2] flex items-center justify-center">
                  {settings.heroBannerImage ? (
                    <>
                      <img
                        src={settings.heroBannerImage}
                        alt="Sun Beauty Luxury Care"
                        className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                      
                      {/* Floating badge inside image */}
                      <div className={`absolute top-4 ${language === 'ar' ? 'right-4' : 'left-4'} bg-white/95 backdrop-blur-xs px-3 py-1 rounded-full text-xs font-black text-[#1E5128] shadow-md border border-[#E0D8CB] flex items-center gap-1.5`}>
                        <Sun className="w-3.5 h-3.5 text-[#F9A825]" />
                        <span>Sun Beauty</span>
                      </div>

                      <div className={`absolute bottom-4 ${language === 'ar' ? 'right-4 left-4 text-right' : 'left-4 right-4 text-left'} text-white space-y-1`}>
                        <span className="bg-[#F9A825] text-[#1E5128] text-[10px] font-black px-2 py-0.5 rounded-full inline-block">
                          {t('mostRequestedBadge')}
                        </span>
                        <h3 className="font-black text-sm sm:text-base text-white">
                          {language === 'en' ? 'Natural Sugar Wax with Honey' : 'سويت لإزالة الشعر بالعسل الطبيعي'}
                        </h3>
                        <p className="text-[11px] text-gray-200">
                          {language === 'en' ? 'Long-lasting smoothness & root extraction lasting 4 weeks' : 'نعومة فائقة وإزالة من الجذور تدوم حتى 4 أسابيع'}
                        </p>
                      </div>
                    </>
                  ) : (
                    <div className="flex flex-col items-center justify-center p-6 text-center text-[#7A7063] space-y-2">
                      <div className="w-16 h-16 rounded-2xl bg-[#E8F5E9] border border-[#A5D6A7] flex items-center justify-center text-[#2E7D32]">
                        <ImageIcon className="w-8 h-8 stroke-1.5" />
                      </div>
                      <div className="space-y-1">
                        <span className="bg-[#F9A825] text-[#1E5128] text-[10px] font-black px-2.5 py-0.5 rounded-full inline-block">
                          {t('mostRequestedBadge')}
                        </span>
                        <h4 className="font-bold text-xs sm:text-sm text-[#1A381C]">
                          {language === 'en' ? 'Hero Banner Image (Most Requested)' : 'صورة البانر الرئيسي (الأكثر طلباً)'}
                        </h4>
                        <p className="text-[11px] text-[#5A6857]">
                          {language === 'en' ? 'Upload or change from Admin Panel' : 'يمكن للإدارة رفع صورة البانر من لوحة التحكم'}
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Bottom Quick Feature Strip */}
                <div className="mt-3 grid grid-cols-2 gap-2 p-2.5 rounded-xl bg-[#FAF7F2] border border-[#E8E2D9] text-center">
                  <div className="space-y-0.5">
                    <span className="block text-[10px] text-[#7A7063]">{t('statIngredients')}</span>
                    <span className="block text-xs font-black text-[#1E5128]">{t('statIngredientsVal')}</span>
                  </div>
                  <div className="space-y-0.5 border-s border-[#E0D8CB]">
                    <span className="block text-[10px] text-[#7A7063]">{t('statShipping')}</span>
                    <span className="block text-xs font-black text-[#1E5128]">{t('statShippingVal')}</span>
                  </div>
                </div>
              </div>



            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
