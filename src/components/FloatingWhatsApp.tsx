import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { MessageCircle, X, Send, Sparkles } from 'lucide-react';
import { openWhatsAppCustomerCare } from '../utils/whatsapp';

export const FloatingWhatsApp: React.FC = () => {
  const { language, t, settings } = useStore();
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    openWhatsAppCustomerCare(settings, message, language);
    setMessage('');
    setIsOpen(false);
  };

  const handleQuickQuestion = (q: string) => {
    openWhatsAppCustomerCare(settings, q, language);
    setIsOpen(false);
  };

  const quickQuestions =
    language === 'en'
      ? [
          'Hello, I would like to inquire about skincare products',
          'What is the best serum for hyperpigmentation and radiance?',
          'What is the delivery timeframe?',
        ]
      : [
          'مرحباً، أود الاستفسار عن منتجات العناية بالبشرة',
          'ما هو أفضل سيروم للتفتيح والنضارة؟',
          'كم يستغرق توصيل الطلب؟',
        ];

  return (
    <div className={`fixed bottom-6 ${language === 'ar' ? 'left-6' : 'right-6'} z-40`}>
      {/* Floating Popup Chat Box */}
      {isOpen && (
        <div
          className={`absolute bottom-16 ${language === 'ar' ? 'left-0' : 'right-0'} w-80 sm:w-96 bg-white rounded-3xl shadow-2xl border border-[#E8E2D9] overflow-hidden animate-fadeIn text-start`}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="bg-[#1E5128] text-white p-4 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="relative">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-white">
                  <MessageCircle className="w-5 h-5 text-[#25D366] fill-[#25D366]" />
                </div>
                <span className="w-3 h-3 rounded-full bg-[#25D366] border-2 border-white absolute bottom-0 right-0" />
              </div>
              <div>
                <h4 className="font-bold text-xs sm:text-sm">{t('consultationButton')}</h4>
                <p className="text-[11px] text-[#A3C99E]">Sun Beauty • Online</p>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="text-white/80 hover:text-white p-1"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body */}
          <div className="p-4 bg-[#FAF7F2] space-y-3">
            <div className="bg-white p-3 rounded-2xl border border-[#EAE4DB] text-xs text-[#2C332B] shadow-xs">
              <p className="leading-relaxed">
                {language === 'en'
                  ? 'Welcome to Sun Beauty! ✨ How can our skincare specialist assist you today?'
                  : 'أهلاً بكِ في Sun Beauty! ✨ كيف يمكن لأخصائية العناية بالبشرة مساعدتكِ اليوم؟'}
              </p>
            </div>

            {/* Quick Question Buttons */}
            <div className="space-y-1.5 pt-1">
              <span className="text-[10px] font-bold text-[#7A7063] block">
                {language === 'en' ? 'Quick questions:' : 'أسئلة شائعة وسريعة:'}
              </span>
              {quickQuestions.map((q, idx) => (
                <button
                  key={idx}
                  onClick={() => handleQuickQuestion(q)}
                  className="w-full text-start p-2 rounded-xl bg-white hover:bg-[#E8F5E9] border border-[#EAE4DB] hover:border-[#A5D6A7] text-[11px] font-medium text-[#1E5128] transition-colors"
                >
                  {q}
                </button>
              ))}
            </div>

            {/* Input Form */}
            <form onSubmit={handleSend} className="pt-2 flex gap-2">
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={t('chatPlaceholder')}
                className="flex-1 bg-white border border-[#DDD5CA] rounded-xl py-2 px-3 text-xs text-[#2C332B] focus:outline-hidden focus:ring-1 focus:ring-[#2E7D32]"
              />
              <button
                type="submit"
                className="p-2 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white flex items-center justify-center transition-colors"
              >
                <Send className={`w-4 h-4 ${language === 'ar' ? 'rotate-180' : ''}`} />
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Main WhatsApp Floating Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="group relative w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#20BA5A] text-white shadow-2xl flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95"
        aria-label="WhatsApp Chat"
      >
        <MessageCircle className="w-7 h-7 fill-white" />
        
        {/* Glowing pulse ring */}
        <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-25 pointer-events-none" />

        {/* Mini tooltip */}
        {!isOpen && (
          <span className={`hidden sm:inline-block absolute ${language === 'ar' ? 'right-16' : 'left-16'} bg-[#1E5128] text-white text-[11px] font-bold py-1 px-3 rounded-full shadow-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none`}>
            {t('chatWhatsAppTooltip')}
          </span>
        )}
      </button>
    </div>
  );
};
