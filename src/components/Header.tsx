import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Logo } from './Logo';
import {
  ShoppingBag,
  Search,
  MessageCircle,
  Menu,
  X,
  ShieldCheck,
  Sparkles,
  Phone,
  Truck,
  Languages,
  UserCheck,
  Lock,
} from 'lucide-react';
import { openWhatsAppCustomerCare } from '../utils/whatsapp';

export const Header: React.FC = () => {
  const {
    language,
    setLanguage,
    t,
    getStoreBanner,
    cartCount,
    setIsCartOpen,
    searchQuery,
    setSearchQuery,
    setSelectedCategory,
    isAdmin,
    setIsAdminPanelOpen,
    setIsAdminLoginOpen,
    settings,
  } = useStore();

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleNavClick = (categoryName?: string, sectionId?: string) => {
    if (categoryName) {
      setSelectedCategory(categoryName);
      const el = document.getElementById('products');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else if (sectionId) {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  const toggleLanguage = () => {
    setLanguage(language === 'ar' ? 'en' : 'ar');
  };

  const navItems = [
    { label: t('navHome'), onClick: () => window.scrollTo({ top: 0, behavior: 'smooth' }) },
    { label: t('navProducts'), onClick: () => handleNavClick('الكل') },
    { label: t('navSweet'), onClick: () => handleNavClick('سويت') },
    { label: t('navBrighteningMask'), onClick: () => handleNavClick('ماسك للتفتيح') },
    { label: t('navHairCream'), onClick: () => handleNavClick('كريمات للشعر') },
    { label: t('navShampoo'), onClick: () => handleNavClick('شامبو') },
    { label: t('navShowerGel'), onClick: () => handleNavClick('شاور جل') },
    { label: t('navBleaching'), onClick: () => handleNavClick('صبغة التشقير') },
    { label: t('navScrub'), onClick: () => handleNavClick('مقشر') },
    { label: t('navAkerFassi'), onClick: () => handleNavClick('كعب غزال') },
    { label: t('navReviews'), onClick: () => handleNavClick(undefined, 'reviews') },
    { label: t('navAbout'), onClick: () => handleNavClick(undefined, 'about') },
    { label: t('navFaq'), onClick: () => handleNavClick(undefined, 'faq') },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#E8E2D9] transition-all shadow-xs">
      {/* Top Notification Announcement Bar */}
      {settings.bannerActive && (
        <div className="bg-[#1E5128] text-white py-1.5 px-4 text-xs font-medium border-b border-[#2D5A30]">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            {/* Guarantee tag */}
            <div className="hidden sm:flex items-center gap-1.5 text-[#C8E6C9] text-[11px]">
              <ShieldCheck className="w-3.5 h-3.5 text-[#81C784]" />
              <span>{t('naturalBadge')}</span>
              <span className="text-[#81C784] mx-1">•</span>
              <Truck className="w-3.5 h-3.5 text-[#81C784]" />
              <span>{t('deliveryBadge')}</span>
            </div>

            {/* Middle text */}
            <div className="flex items-center gap-2 mx-auto sm:mx-0 text-[11px] sm:text-xs">
              <Sparkles className="w-3.5 h-3.5 text-[#F9A825]" />
              <span className="font-semibold">{getStoreBanner()}</span>
            </div>

            {/* Language Switcher & WhatsApp fast contact */}
            <div className="flex items-center gap-3">
              {/* Language Switcher in Top Bar */}
              <button
                onClick={toggleLanguage}
                className="flex items-center gap-1 text-[11px] text-[#C8E6C9] hover:text-white bg-white/10 hover:bg-white/20 px-2.5 py-0.5 rounded-full transition-all"
                title="Switch Language / تغيير اللغة"
              >
                <Languages className="w-3 h-3 text-[#F9A825]" />
                <span className="font-bold">{language === 'ar' ? 'English' : 'العربية'}</span>
              </button>

              <button
                onClick={() => openWhatsAppCustomerCare(settings, '', language)}
                className="hidden md:flex items-center gap-1 text-[11px] text-[#A3C99E] hover:text-white transition-colors"
              >
                <Phone className="w-3 h-3" />
                <span>{settings.whatsappNumber}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Header Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-3.5">
        <div className="flex items-center justify-between gap-3 sm:gap-6">
          
          {/* Right on Arabic, Left on English: Logo */}
          <div className="flex items-center gap-2 sm:gap-4 flex-shrink-0">
            <button
              onClick={() => {
                setSelectedCategory('الكل');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-left focus:outline-hidden"
            >
              <Logo size="md" showSubtitle={true} customLogoUrl={settings.logoUrl} />
            </button>
          </div>

          {/* Search Bar - Center */}
          <div className="hidden lg:flex flex-1 max-w-lg mx-auto">
            <div className="relative w-full">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t('searchPlaceholder')}
                className="w-full bg-[#FAF7F2] border border-[#DDD5CA] focus:border-[#2E7D32] focus:bg-white rounded-full py-2.5 px-10 text-xs sm:text-sm text-[#2C332B] placeholder-[#8C8275] focus:outline-hidden focus:ring-1 focus:ring-[#2E7D32] transition-all shadow-inner"
              />
              <Search className={`w-4 h-4 text-[#8C8275] absolute top-3 ${language === 'ar' ? 'right-3.5' : 'left-3.5'}`} />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className={`absolute top-2.5 text-xs text-gray-400 hover:text-gray-700 bg-gray-200 rounded-full w-5 h-5 flex items-center justify-center ${language === 'ar' ? 'left-3.5' : 'right-3.5'}`}
                >
                  ✕
                </button>
              )}
            </div>
          </div>

          {/* Left on Arabic, Right on English: Action Buttons */}
          <div className="flex items-center gap-2 sm:gap-3">
            
            {/* Language Switch Button (Desktop & Mobile) */}
            <button
              onClick={toggleLanguage}
              className="px-2.5 sm:px-3 py-1.5 rounded-full border border-[#DDD5CA] bg-[#FAF7F2] hover:bg-[#F0EDE6] text-xs font-bold text-[#1E5128] flex items-center gap-1.5 transition-all shadow-xs"
              title="Switch Language / تغيير اللغة"
            >
              <Languages className="w-3.5 h-3.5 text-[#2E7D32]" />
              <span className="text-[11px] sm:text-xs">
                {language === 'ar' ? 'English' : 'العربية'}
              </span>
            </button>

            {/* WhatsApp Consultation Button */}
            <button
              onClick={() => openWhatsAppCustomerCare(settings, '', language)}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#E8F5E9] hover:bg-[#C8E6C9] text-[#2E7D32] border border-[#C8E6C9] text-xs font-bold transition-all duration-200 active:scale-95 shadow-xs"
            >
              <MessageCircle className="w-4 h-4 text-[#25D366] fill-[#25D366]" />
              <span>{t('consultationButton')}</span>
            </button>

            {/* Admin Portal Button */}
            {isAdmin ? (
              <button
                onClick={() => setIsAdminPanelOpen(true)}
                className="inline-flex items-center gap-1 px-2.5 sm:px-3 py-2 rounded-full bg-[#1E5128] hover:bg-[#25632E] text-white text-xs font-bold transition-all shadow-xs"
                title={t('adminPortal')}
              >
                <UserCheck className="w-3.5 h-3.5 text-[#F9A825]" />
                <span className="hidden md:inline-block">{t('adminPortal')}</span>
              </button>
            ) : (
              <button
                onClick={() => setIsAdminLoginOpen(true)}
                className="hidden xl:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full text-[11px] text-[#7A7063] hover:text-[#1E5128] hover:bg-[#FAF7F2] border border-transparent hover:border-[#DDD5CA] transition-all"
                title={t('adminPortal')}
              >
                <Lock className="w-3 h-3" />
                <span>Admin</span>
              </button>
            )}

            {/* Cart Drawer Trigger */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2.5 sm:px-4 sm:py-2 rounded-full bg-[#2E7D32] hover:bg-[#1E5128] text-white flex items-center gap-2 shadow-md transition-all duration-200 active:scale-95"
              aria-label={t('cart')}
            >
              <ShoppingBag className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
              <span className="hidden sm:inline-block text-xs font-bold">{t('cart')}</span>
              <span className="bg-[#F9A825] text-[#1E5128] text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center shadow-xs">
                {cartCount}
              </span>
            </button>

            {/* Mobile Hamburger Menu */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl text-[#2C332B] hover:bg-[#FAF7F2] border border-[#E8E2D9] transition-colors"
              aria-label="القائمة"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Search Bar */}
        <div className="mt-3 lg:hidden">
          <div className="relative w-full">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t('searchPlaceholder')}
              className="w-full bg-[#FAF7F2] border border-[#DDD5CA] focus:border-[#2E7D32] focus:bg-white rounded-full py-2 px-9 text-xs text-[#2C332B] placeholder-[#8C8275] focus:outline-hidden"
            />
            <Search className={`w-4 h-4 text-[#8C8275] absolute top-2.5 ${language === 'ar' ? 'right-3' : 'left-3'}`} />
          </div>
        </div>
      </div>

      {/* Desktop Navigation Links Bar */}
      <nav className="hidden lg:block bg-[#FAF7F2] border-t border-[#EAE4DB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ul className="flex items-center justify-center gap-1 py-1.5 text-xs font-semibold text-[#4A5D48]">
            {navItems.map((item, idx) => (
              <li key={idx}>
                <button
                  onClick={item.onClick}
                  className="px-3.5 py-1.5 rounded-full hover:bg-white hover:text-[#1E5128] hover:shadow-xs transition-all"
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-[#EAE4DB] px-4 py-4 space-y-3 shadow-xl animate-fadeIn">
          <ul className="space-y-1">
            {navItems.map((item, idx) => (
              <li key={idx}>
                <button
                  onClick={item.onClick}
                  className="w-full text-start px-3 py-2 rounded-xl text-xs font-bold text-[#2C332B] hover:bg-[#FAF7F2] hover:text-[#1E5128] transition-colors"
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>

          <div className="pt-3 border-t border-[#EAE4DB] flex flex-col gap-2">
            <button
              onClick={() => {
                toggleLanguage();
                setIsMobileMenuOpen(false);
              }}
              className="w-full py-2.5 px-4 rounded-xl bg-[#FAF7F2] border border-[#DDD5CA] text-xs font-bold text-[#1E5128] flex items-center justify-center gap-2"
            >
              <Languages className="w-4 h-4 text-[#2E7D32]" />
              <span>Language: {language === 'ar' ? 'Switch to English' : 'التحويل للغة العربية'}</span>
            </button>

            <button
              onClick={() => {
                openWhatsAppCustomerCare(settings, '', language);
                setIsMobileMenuOpen(false);
              }}
              className="w-full py-2.5 px-4 rounded-xl bg-[#25D366] text-white text-xs font-bold flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              <span>{t('consultationButton')} ({settings.whatsappNumber})</span>
            </button>

            {!isAdmin && (
              <button
                onClick={() => {
                  setIsAdminLoginOpen(true);
                  setIsMobileMenuOpen(false);
                }}
                className="text-center text-[11px] text-[#7A7063] hover:underline pt-1"
              >
                🔒 {t('adminPortal')}
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
