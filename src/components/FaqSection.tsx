import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { ChevronDown, HelpCircle, MessageCircle, Sparkles } from 'lucide-react';
import { openWhatsAppCustomerCare } from '../utils/whatsapp';

export const FaqSection: React.FC = () => {
  const { language, t, settings } = useStore();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: t('faqQ1'),
      a: t('faqA1'),
    },
    {
      q: t('faqQ2'),
      a: t('faqA2'),
    },
    {
      q: t('faqQ3'),
      a: t('faqA3'),
    },
    {
      q: t('faqQ4'),
      a: t('faqA4'),
    },
    {
      q: t('faqQ5'),
      a: t('faqA5'),
    },
  ];

  return (
    <section id="faq" className="py-16 sm:py-20 bg-[#FAF7F2] border-b border-[#E8E2D9]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E8F5E9] text-[#2E7D32] text-xs font-bold">
            <HelpCircle className="w-3.5 h-3.5 text-[#F9A825]" />
            <span>{t('faqBadge')}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-[#1A381C]">
            {t('faqTitle')}
          </h2>
          <p className="text-xs sm:text-sm text-[#5A6857]">
            {t('faqSubtitle')}
          </p>
        </div>

        {/* Accordion list */}
        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-[#EAE4DB] overflow-hidden shadow-xs transition-all text-start"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full p-4 sm:p-5 flex items-center justify-between gap-3 text-start hover:bg-[#FAF7F2] transition-colors"
                >
                  <span className="font-bold text-xs sm:text-sm text-[#1E5128]">
                    {faq.q}
                  </span>
                  <div
                    className={`w-7 h-7 rounded-full bg-[#FAF7F2] flex items-center justify-center text-[#2E7D32] transition-transform duration-200 flex-shrink-0 ${
                      isOpen ? 'rotate-180 bg-[#E8F5E9]' : ''
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-4 sm:px-5 pb-5 text-xs text-[#5A6857] leading-relaxed border-t border-[#F2ECE3] pt-3 animate-fadeIn">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* WhatsApp Help CTA */}
        <div className="mt-8 p-5 bg-white rounded-2xl border border-[#EAE4DB] shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-start">
          <div>
            <h4 className="font-bold text-xs sm:text-sm text-[#1E5128]">{t('faqHelpTitle')}</h4>
            <p className="text-xs text-[#7A7063] mt-0.5">{t('faqHelpDesc')}</p>
          </div>
          <button
            onClick={() => openWhatsAppCustomerCare(settings, '', language)}
            className="px-5 py-2.5 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs font-bold flex items-center justify-center gap-2 shadow-xs transition-all active:scale-95 whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4 fill-white" />
            <span>{t('chatSpecialist')}</span>
          </button>
        </div>

      </div>
    </section>
  );
};
