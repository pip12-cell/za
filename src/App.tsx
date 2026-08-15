import React from 'react';
import { StoreProvider, useStore } from './context/StoreContext';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProductsSection } from './components/ProductsSection';
import { ReviewsSection } from './components/ReviewsSection';
import { AboutSection } from './components/AboutSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { ProductModal } from './components/ProductModal';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { AdminLoginModal } from './components/AdminLoginModal';
import { AdminPanel } from './components/AdminPanel';
import { ProductFormModal } from './components/ProductFormModal';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { ShoppingBag, CheckCircle2 } from 'lucide-react';

function MainAppContent() {
  const { cartCount, setIsCartOpen, language, toastMessage } = useStore();

  return (
    <div
      className={`min-h-screen flex flex-col bg-[#FAF7F2] text-[#2C332B] ${
        language === 'ar' ? "font-['Cairo',sans-serif]" : "font-['Plus_Jakarta_Sans',sans-serif]"
      }`}
    >
      {/* Global Toast Notification */}
      {toastMessage && (
        <div className="fixed top-5 left-1/2 transform -translate-x-1/2 z-100 animate-fadeIn pointer-events-none max-w-md w-[90%] sm:w-auto">
          <div className="bg-[#1E5128] text-white px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-3 border border-[#4CAF50]/40 text-xs sm:text-sm font-bold backdrop-blur-xs">
            <CheckCircle2 className="w-5 h-5 text-[#81C784] flex-shrink-0" />
            <span>{toastMessage}</span>
          </div>
        </div>
      )}

      {/* Top Header */}
      <Header />

      {/* Main Hero Banner */}
      <main className="flex-1">
        <Hero />

        {/* Products Catalog */}
        <ProductsSection />

        {/* Customer Reviews Section */}
        <ReviewsSection />

        {/* About Sun Beauty & Guarantees */}
        <AboutSection />

        {/* FAQ Accordion Section */}
        <FaqSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Interactive Floating WhatsApp Customer Care */}
      <FloatingWhatsApp />

      {/* Floating Cart Button Mobile */}
      {cartCount > 0 && (
        <button
          onClick={() => setIsCartOpen(true)}
          className={`fixed bottom-6 ${language === 'ar' ? 'right-6' : 'left-6'} z-40 sm:hidden bg-[#2E7D32] text-white p-3.5 rounded-full shadow-2xl active:scale-95 transition-all flex items-center justify-center`}
          aria-label="Cart"
        >
          <ShoppingBag className="w-6 h-6" />
          <span className="absolute -top-1 -right-1 bg-[#F9A825] text-[#1E5128] text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center border-2 border-white">
            {cartCount}
          </span>
        </button>
      )}

      {/* Modals Container */}
      <ProductModal />
      <CartDrawer />
      <CheckoutModal />
      <AdminLoginModal />
      <AdminPanel />
      <ProductFormModal />
    </div>
  );
}

export function App() {
  return (
    <StoreProvider>
      <MainAppContent />
    </StoreProvider>
  );
}

export default App;
