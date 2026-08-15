import React from 'react';
import { useStore } from '../context/StoreContext';
import { Logo } from './Logo';
import {
  MessageCircle,
  Phone,
  Mail,
  MapPin,
  Clock,
  ShieldCheck,
  Truck,
  Sparkles,
  Lock,
  Languages,
} from 'lucide-react';
import { openWhatsAppCustomerCare } from '../utils/whatsapp';

export const Footer: React.FC = () => {
  const {
    language,
    setLanguage,
    t,
    settings,
    isAdmin,
    setIsAdminPanelOpen,
    setIsAdminLoginOpen,
    setSelectedCategory,
  } = useStore();

  const handleCategoryClick = (cat: string) => {
    setSelectedCategory(cat);
    const el = document.getElementById('products');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSectionClick = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#143118] text-white pt-14 pb-8 border-t border-[#234D28]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pb-12 border-b border-[#254C2A] text-start">
          
          {/* Brand Column (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="bg-white/95 p-3 rounded-2xl inline-block shadow-sm">
              <Logo size="md" showSubtitle={true} customLogoUrl={settings.logoUrl} />
            </div>
            
            <p className="text-xs text-[#A8C7A5] leading-relaxed max-w-sm">
              {t('footerBrandDesc')}
            </p>

            {/* Guarantees */}
            <div className="flex items-center gap-4 text-xs text-[#C8E6C9] pt-2">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#81C784]" />
                <span>{t('naturalBadge')}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Truck className="w-4 h-4 text-[#81C784]" />
                <span>{t('deliveryBadge')}</span>
              </div>
            </div>

            {/* Language switch button in footer */}
            <div className="pt-2">
              <button
                onClick={() => setLanguage(language === 'ar' ? 'en' : 'ar')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-[#C8E6C9] text-xs font-bold transition-colors"
              >
                <Languages className="w-3.5 h-3.5 text-[#F9A825]" />
                <span>{language === 'ar' ? 'Switch to English' : 'التحويل للغة العربية'}</span>
              </button>
            </div>
          </div>

          {/* Quick Categories (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-bold text-xs text-[#F9A825] uppercase tracking-wider">
              {t('navProducts')}
            </h4>
            <ul className="space-y-1.5 text-xs text-[#C8E6C9]">
              <li>
                <button
                  onClick={() => handleCategoryClick('سويت')}
                  className="hover:text-white transition-colors"
                >
                  {t('navSweet')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleCategoryClick('ماسك للتفتيح')}
                  className="hover:text-white transition-colors"
                >
                  {t('navBrighteningMask')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleCategoryClick('كريمات للشعر')}
                  className="hover:text-white transition-colors"
                >
                  {t('navHairCream')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleCategoryClick('شامبو')}
                  className="hover:text-white transition-colors"
                >
                  {t('navShampoo')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleCategoryClick('شاور جل')}
                  className="hover:text-white transition-colors"
                >
                  {t('navShowerGel')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleCategoryClick('صبغة التشقير')}
                  className="hover:text-white transition-colors"
                >
                  {t('navBleaching')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleCategoryClick('مقشر')}
                  className="hover:text-white transition-colors"
                >
                  {t('navScrub')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleCategoryClick('كعب غزال')}
                  className="hover:text-white transition-colors"
                >
                  {t('navAkerFassi')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleCategoryClick('الكل')}
                  className="hover:text-[#F9A825] font-bold transition-colors pt-1 block"
                >
                  {t('viewAllProducts')} ←
                </button>
              </li>
            </ul>
          </div>

          {/* Navigation Links (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-bold text-xs text-[#F9A825] uppercase tracking-wider">
              {t('navHome')}
            </h4>
            <ul className="space-y-2 text-xs text-[#C8E6C9]">
              <li>
                <button
                  onClick={() => handleSectionClick('about')}
                  className="hover:text-white transition-colors"
                >
                  {t('navAbout')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleSectionClick('reviews')}
                  className="hover:text-white transition-colors"
                >
                  {t('navReviews')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleSectionClick('faq')}
                  className="hover:text-white transition-colors"
                >
                  {t('navFaq')}
                </button>
              </li>
              <li>
                {isAdmin ? (
                  <button
                    onClick={() => setIsAdminPanelOpen(true)}
                    className="text-[#F9A825] hover:underline font-bold"
                  >
                    {t('adminPortal')}
                  </button>
                ) : (
                  <button
                    onClick={() => setIsAdminLoginOpen(true)}
                    className="text-gray-400 hover:text-white flex items-center gap-1"
                  >
                    <Lock className="w-3 h-3" />
                    <span>Admin</span>
                  </button>
                )}
              </li>
            </ul>
          </div>

          {/* Direct WhatsApp & Contact (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-bold text-xs text-[#F9A825] uppercase tracking-wider">
              {t('footerContact')}
            </h4>
            
            <div className="space-y-2 text-xs text-[#C8E6C9]">
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#81C784] flex-shrink-0" />
                <span dir="ltr">{settings.whatsappNumber}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#81C784] flex-shrink-0" />
                <span>support@sunbeauty.com</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-[#81C784] flex-shrink-0" />
                <span>{language === 'en' ? '24/7 Fast WhatsApp Ordering' : 'خدمة عملاء 24/7 عبر واتساب'}</span>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={() => openWhatsAppCustomerCare(settings, '', language)}
                className="w-full py-2.5 px-4 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs font-bold flex items-center justify-center gap-2 shadow-xs transition-all active:scale-95"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>{t('chatSpecialist')}</span>
              </button>
            </div>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-[#8AAB86] gap-3">
          <p>© {new Date().getFullYear()} Sun Beauty. {t('footerAllRights')}</p>
          <div className="flex items-center gap-4 text-[11px]">
            <button
              onClick={() => {
                if (isAdmin) setIsAdminPanelOpen(true);
                else setIsAdminLoginOpen(true);
              }}
              className="text-[#A8C7A5] hover:text-white flex items-center gap-1"
            >
              <Lock className="w-3 h-3" />
              <span>{isAdmin ? t('adminPortal') : `${t('adminPortal')} (1 / 1)`}</span>
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
