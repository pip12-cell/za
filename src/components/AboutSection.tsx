import React from 'react';
import { useStore } from '../context/StoreContext';
import {
  Sparkles,
  MessageCircle,
  Image as ImageIcon,
} from 'lucide-react';
import { openWhatsAppCustomerCare } from '../utils/whatsapp';

export const AboutSection: React.FC = () => {
  const { language, t, settings } = useStore();

  return (
    <section id="about" className="py-16 sm:py-24 bg-white border-b border-[#E8E2D9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Visual image collage */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-[#F4F9F2] bg-[#FAF7F2] h-96 flex items-center justify-center">
                {settings.aboutBannerImage ? (
                  <>
                    <img
                      src={settings.aboutBannerImage}
                      alt="Sun Beauty Philosophy"
                      className="w-full h-full object-cover object-center"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <div className={`absolute bottom-5 ${language === 'ar' ? 'right-5 left-5 text-right' : 'left-5 right-5 text-left'} text-white space-y-1`}>
                      <span className="bg-[#F9A825] text-[#1E5128] text-xs font-black px-2.5 py-0.5 rounded-full inline-block">
                        Sun Beauty
                      </span>
                      <h3 className="font-bold text-base text-white">
                        {language === 'en' ? 'Nature & Science in Perfect Harmony' : 'علم الجمال الطبيعي بين يديكِ'}
                      </h3>
                    </div>
                  </>
                ) : (
                  <div className="flex flex-col items-center justify-center p-6 text-center text-[#7A7063] space-y-2">
                    <div className="w-16 h-16 rounded-2xl bg-[#E8F5E9] border border-[#A5D6A7] flex items-center justify-center text-[#2E7D32]">
                      <ImageIcon className="w-8 h-8 stroke-1.5" />
                    </div>
                    <div className="space-y-1">
                      <span className="bg-[#F9A825] text-[#1E5128] text-[10px] font-black px-2.5 py-0.5 rounded-full inline-block">
                        Sun Beauty
                      </span>
                      <h4 className="font-bold text-xs sm:text-sm text-[#1A381C]">
                        {language === 'en' ? 'About Section Image' : 'صورة قسم عن المتجر (علم الجمال)'}
                      </h4>
                      <p className="text-[11px] text-[#5A6857]">
                        {language === 'en' ? 'Upload or change from Admin Panel' : 'يمكن للإدارة رفع صورة القسم من لوحة التحكم'}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Floating aesthetic stat badge */}
              <div className={`absolute -top-5 ${language === 'ar' ? '-left-5' : '-right-5'} bg-[#FAF7F2] p-4 rounded-2xl shadow-xl border border-[#EAE4DB] max-w-[170px] text-center`}>
                <span className="text-2xl font-black text-[#2E7D32] block">100%</span>
                <span className="text-[11px] text-[#5A6857] font-semibold leading-tight block mt-0.5">
                  {language === 'en' ? 'Natural & Pure Formula' : 'تركيبات طبيعية وآمنة تماماً'}
                </span>
              </div>
            </div>
          </div>

          {/* Text Content */}
          <div className="lg:col-span-7 space-y-6 text-start">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#E8F5E9] text-[#2E7D32] text-xs font-bold shadow-xs">
                <Sparkles className="w-3.5 h-3.5 text-[#F9A825]" />
                <span>{t('aboutBadge')}</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-black text-[#1A381C] tracking-tight">
                {t('aboutTitle')}
              </h2>
            </div>

            <p className="text-xs sm:text-sm text-[#5A6857] leading-relaxed">
              {t('aboutDesc1')}
            </p>

            <p className="text-xs sm:text-sm text-[#5A6857] leading-relaxed">
              {t('aboutDesc2')}
            </p>

            {/* Action */}
            <div className="pt-4">
              <button
                onClick={() => openWhatsAppCustomerCare(settings, '', language)}
                className="px-6 py-3 rounded-full bg-[#2E7D32] hover:bg-[#1E5128] text-white text-xs font-bold shadow-md transition-all active:scale-95 flex items-center gap-2"
              >
                <MessageCircle className="w-4 h-4 text-[#25D366] fill-[#25D366]" />
                <span>{t('talkToSkincareSpecialist')}</span>
              </button>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
