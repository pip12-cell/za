import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import {
  X,
  CheckCircle2,
  MessageCircle,
  Truck,
  CreditCard,
  Phone,
  MapPin,
  User,
  FileText,
  ShieldCheck,
  Sparkles,
  Copy,
  Check,
  Image as ImageIcon,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { openWhatsAppOrder } from '../utils/whatsapp';
import { GOVERNORATES_LIST } from '../i18n/translations';

export const CheckoutModal: React.FC = () => {
  const {
    language,
    t,
    getProductName,
    getStoreCurrency,
    isCheckoutOpen,
    setIsCheckoutOpen,
    cart,
    cartSubtotal,
    shippingCost,
    discountAmount,
    couponCode,
    clearCart,
    createOrder,
    settings,
  } = useStore();

  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState(language === 'en' ? 'Cairo' : 'القاهرة');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'vodafone_cash' | 'instapay'>('instapay');
  const [paymentRef, setPaymentRef] = useState('');
  const [copiedNumber, setCopiedNumber] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [completedOrder, setCompletedOrder] = useState<any | null>(null);

  if (!isCheckoutOpen) return null;

  const currency = getStoreCurrency();
  const total = Math.max(0, cartSubtotal - discountAmount + shippingCost);

  const handleCopyPaymentNumber = (textToCopy: string) => {
    try {
      navigator.clipboard.writeText(textToCopy);
      setCopiedNumber(true);
      setTimeout(() => setCopiedNumber(false), 2200);
    } catch {
      // fallback
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !phone.trim() || !address.trim()) {
      alert(t('fillRequiredFields'));
      return;
    }

    setIsSubmitting(true);

    const orderItems = cart.map((i) => ({
      productId: i.product.id,
      productName: getProductName(i.product),
      price: i.product.price,
      quantity: i.quantity,
      image: i.product.image,
    }));

    const orderData = {
      customerName: customerName.trim(),
      phone: phone.trim(),
      city,
      address: address.trim(),
      notes: notes.trim(),
      items: orderItems,
      subtotal: cartSubtotal,
      shippingFee: shippingCost,
      discount: discountAmount,
      total,
      status: 'pending' as const,
      paymentMethod,
      paymentRef: paymentRef.trim() || undefined,
      couponCode: couponCode || undefined,
      language,
    };

    // Save order
    const savedOrder = createOrder(orderData);
    setCompletedOrder(savedOrder);

    // Trigger confetti
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
      });
    } catch {
      // ignore
    }

    // WhatsApp order redirect
    openWhatsAppOrder(orderData, settings, language);

    // Clear cart
    clearCart();
    setIsSubmitting(false);
  };

  const handleClose = () => {
    setCompletedOrder(null);
    setIsCheckoutOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 animate-fadeIn">
      <div
        className="relative bg-white rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl border border-[#E8E2D9] my-6 max-h-[92vh] flex flex-col text-start"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-[#EAE4DB] flex items-center justify-between bg-[#FAF7F2]">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-[#E8F5E9] flex items-center justify-center text-[#2E7D32]">
              <Truck className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-bold text-base text-[#1E5128]">
                {completedOrder ? t('orderSuccessTitle') : t('checkoutTitle')}
              </h2>
              <p className="text-xs text-[#7A7063]">
                {completedOrder
                  ? `${t('orderNumber')} ${completedOrder.id}`
                  : t('checkoutSubtitle')}
              </p>
            </div>
          </div>

          <button
            onClick={handleClose}
            className="w-8 h-8 rounded-full hover:bg-[#EAE4DB] text-[#7A7063] flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="overflow-y-auto flex-1 p-5 sm:p-7">
          {completedOrder ? (
            /* Order Success State */
            <div className="py-6 text-center space-y-6 max-w-lg mx-auto">
              <div className="w-20 h-20 bg-[#E8F5E9] text-[#2E7D32] rounded-full flex items-center justify-center mx-auto shadow-inner">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div className="space-y-2">
                <h3 className="text-2xl font-black text-[#1A381C]">{t('orderSuccessTitle')}</h3>
                <p className="text-xs sm:text-sm text-[#5A6857] leading-relaxed">
                  {t('orderSuccessThankYou')}
                </p>
              </div>

              {/* Order Info Card */}
              <div className="bg-[#FAF7F2] p-5 rounded-2xl border border-[#EAE4DB] text-start space-y-3 text-xs">
                <div className="flex justify-between border-b border-[#EAE4DB] pb-2">
                  <span className="text-[#7A7063]">{t('orderNumber')}</span>
                  <span className="font-mono font-bold text-[#1E5128]">#{completedOrder.id}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#7A7063]">{t('fullName')}</span>
                  <span className="font-bold text-[#2C332B]">{completedOrder.customerName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#7A7063]">{t('phone')}</span>
                  <span className="font-bold text-[#2C332B]">{completedOrder.phone}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#7A7063]">{t('cityGov')}</span>
                  <span className="font-bold text-[#2C332B]">{completedOrder.city}</span>
                </div>
                <div className="flex justify-between border-t border-[#EAE4DB] pt-2">
                  <span className="text-[#7A7063] font-bold">{t('total')}</span>
                  <span className="font-black text-sm text-[#2E7D32]">
                    {completedOrder.total} {currency}
                  </span>
                </div>
              </div>

              {/* WhatsApp Action */}
              <div className="space-y-2.5 pt-2">
                <button
                  onClick={() => openWhatsAppOrder(completedOrder, settings, language)}
                  className="w-full py-3.5 px-4 rounded-2xl bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold text-xs sm:text-sm shadow-md flex items-center justify-center gap-2 transition-all active:scale-98"
                >
                  <MessageCircle className="w-5 h-5 fill-white" />
                  <span>{t('openWhatsAppNow')}</span>
                </button>

                <button
                  onClick={handleClose}
                  className="w-full py-2.5 px-4 rounded-2xl bg-[#FAF7F2] hover:bg-[#EAE4DB] text-[#1E5128] font-bold text-xs transition-colors"
                >
                  {t('continueShopping')}
                </button>
              </div>
            </div>
          ) : (
            /* Checkout Form */
            <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-7">
              {/* Customer Inputs - 7 cols */}
              <div className="lg:col-span-7 space-y-4">
                <h3 className="font-bold text-sm text-[#1E5128] border-b border-[#EAE4DB] pb-2 flex items-center gap-2">
                  <User className="w-4 h-4 text-[#2E7D32]" />
                  <span>{t('customerDetails')}</span>
                </h3>

                <div>
                  <label className="block text-xs font-bold text-[#1E5128] mb-1">
                    {t('fullName')}
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder={t('fullNamePlaceholder')}
                      className="w-full bg-[#FAF7F2] border border-[#DDD5CA] rounded-xl py-2 px-3 text-xs text-[#2C332B] focus:outline-hidden focus:ring-1 focus:ring-[#2E7D32]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-[#1E5128] mb-1">
                      {t('phone')}
                    </label>
                    <div className="relative">
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder={t('phonePlaceholder')}
                        className="w-full bg-[#FAF7F2] border border-[#DDD5CA] rounded-xl py-2 px-3 text-xs text-[#2C332B] focus:outline-hidden focus:ring-1 focus:ring-[#2E7D32]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#1E5128] mb-1">
                      {t('cityGov')}
                    </label>
                    <select
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full bg-[#FAF7F2] border border-[#DDD5CA] rounded-xl py-2 px-3 text-xs text-[#2C332B] font-medium focus:outline-hidden focus:ring-1 focus:ring-[#2E7D32]"
                    >
                      {GOVERNORATES_LIST.map((gov) => (
                        <option key={gov.en} value={language === 'en' ? gov.en : gov.ar}>
                          {language === 'en' ? gov.en : gov.ar}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#1E5128] mb-1">
                    {t('detailedAddress')}
                  </label>
                  <input
                    type="text"
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder={t('addressPlaceholder')}
                    className="w-full bg-[#FAF7F2] border border-[#DDD5CA] rounded-xl py-2 px-3 text-xs text-[#2C332B] focus:outline-hidden focus:ring-1 focus:ring-[#2E7D32]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#1E5128] mb-1">
                    {t('orderNotes')}
                  </label>
                  <textarea
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={t('notesPlaceholder')}
                    className="w-full bg-[#FAF7F2] border border-[#DDD5CA] rounded-xl py-2 px-3 text-xs text-[#2C332B] focus:outline-hidden focus:ring-1 focus:ring-[#2E7D32]"
                  />
                </div>

                {/* Payment Methods */}
                <div className="pt-2 space-y-2.5">
                  <label className="block text-xs font-bold text-[#1E5128]">
                    {t('paymentMethod')}
                  </label>
                  <div className="space-y-2">
                    <label className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all ${paymentMethod === 'instapay' ? 'bg-[#E8F5E9] border-[#2E7D32] shadow-2xs' : 'bg-[#FAF7F2] border-[#EAE4DB]'}`}>
                      <input
                        type="radio"
                        name="payment"
                        checked={paymentMethod === 'instapay'}
                        onChange={() => setPaymentMethod('instapay')}
                        className="text-[#2E7D32] focus:ring-[#2E7D32]"
                      />
                      <div className="text-xs">
                        <span className="font-bold text-[#1E5128] block">{t('payInstapay')}</span>
                        <span className="text-[11px] text-[#7A7063]">
                          {language === 'en' ? 'Instant bank transfer via InstaPay app' : 'تحويل بنكي فوري عبر تطبيق إنستاباي'}
                        </span>
                      </div>
                    </label>

                    <label className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all ${paymentMethod === 'vodafone_cash' ? 'bg-[#E8F5E9] border-[#2E7D32] shadow-2xs' : 'bg-[#FAF7F2] border-[#EAE4DB]'}`}>
                      <input
                        type="radio"
                        name="payment"
                        checked={paymentMethod === 'vodafone_cash'}
                        onChange={() => setPaymentMethod('vodafone_cash')}
                        className="text-[#2E7D32] focus:ring-[#2E7D32]"
                      />
                      <div className="text-xs">
                        <span className="font-bold text-[#1E5128] block">{t('payVodafoneCash')}</span>
                        <span className="text-[11px] text-[#7A7063]">
                          {language === 'en' ? 'Direct mobile wallet transfer to our official business number' : 'تحويل مباشر إلى محفظتنا الإلكترونية المعتمدة'}
                        </span>
                      </div>
                    </label>
                  </div>

                  {/* Payment Transfer Instructions Box */}
                  <div className="p-3.5 bg-gradient-to-r from-[#E8F5E9] via-[#F4F9F4] to-[#FAF7F2] rounded-2xl border-2 border-[#2E7D32]/30 space-y-3 shadow-2xs">
                    <div className="flex items-center justify-between flex-wrap gap-2">
                      <span className="text-xs font-bold text-[#1E5128] flex items-center gap-1.5">
                        {paymentMethod === 'vodafone_cash' ? '📱 بيانات تحويل فودافون كاش' : '⚡ بيانات تحويل إنستاباي'}
                      </span>
                      <span className="text-xs font-black text-[#2E7D32] bg-white px-2.5 py-1 rounded-full border border-[#2E7D32]/30 shadow-2xs">
                        {t('amountToTransfer')} {total} {currency}
                      </span>
                    </div>

                    {/* Account/Number Copy Box */}
                    <div className="flex items-center justify-between p-2.5 bg-white rounded-xl border border-[#DDD5CA] shadow-2xs gap-2">
                      <div className="min-w-0 flex-1 dir-ltr text-start">
                        <span className="text-[10px] text-[#7A7063] block font-semibold dir-rtl">
                          {paymentMethod === 'vodafone_cash'
                            ? (language === 'en' ? 'Vodafone Cash Wallet Number:' : 'رقم محفظة فودافون كاش:')
                            : (language === 'en' ? 'InstaPay Handle / Number:' : 'عنوان / رقم حساب إنستاباي:')}
                        </span>
                        <span className="font-mono font-black text-sm text-[#1A381C] tracking-wide block truncate">
                          {paymentMethod === 'vodafone_cash'
                            ? (settings.vodafoneCashNumber || '01012345678')
                            : (settings.instapayHandle || '01012345678@instapay')}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleCopyPaymentNumber(
                          paymentMethod === 'vodafone_cash'
                            ? (settings.vodafoneCashNumber || '01012345678')
                            : (settings.instapayHandle || '01012345678@instapay')
                        )}
                        className="px-3 py-1.5 rounded-xl bg-[#1E5128] hover:bg-[#2E7D32] text-white text-xs font-bold transition-all flex items-center gap-1.5 flex-shrink-0 shadow-2xs cursor-pointer active:scale-95"
                      >
                        {copiedNumber ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-300" />
                            <span>{t('paymentNumberCopied')}</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>{t('copyPaymentNumber')}</span>
                          </>
                        )}
                      </button>
                    </div>

                    <p className="text-[11px] text-[#2C332B] font-medium leading-relaxed bg-amber-50/90 p-2.5 rounded-xl border border-amber-200 text-amber-900">
                      💡 {t('transferBeforeWhatsappNotice')}
                    </p>

                    {/* Sender Reference Field */}
                    <div>
                      <label className="block text-[11px] font-bold text-[#1E5128] mb-1">
                        {t('senderWalletLabel')}
                      </label>
                      <input
                        type="text"
                        value={paymentRef}
                        onChange={(e) => setPaymentRef(e.target.value)}
                        placeholder={t('senderWalletPlaceholder')}
                        className="w-full bg-white border border-[#DDD5CA] rounded-xl py-2 px-3 text-xs text-[#2C332B] focus:outline-hidden focus:ring-1 focus:ring-[#2E7D32]"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Order Summary - 5 cols */}
              <div className="lg:col-span-5 bg-[#FAF7F2] p-4 sm:p-5 rounded-2xl border border-[#EAE4DB] flex flex-col justify-between space-y-4">
                <div>
                  <h3 className="font-bold text-xs text-[#1E5128] border-b border-[#EAE4DB] pb-2">
                    {t('orderSummary')}
                  </h3>

                  {/* Items mini list */}
                  <div className="py-2 space-y-2 max-h-56 overflow-y-auto">
                    {cart.map((item) => (
                      <div key={item.product.id} className="flex items-center justify-between text-xs py-1.5 border-b border-[#EAE4DB]/60 last:border-0">
                        <div className="flex items-center gap-2.5 truncate pr-2">
                          {item.product.image ? (
                            <img
                              src={item.product.image}
                              alt={getProductName(item.product)}
                              className="w-10 h-10 rounded-lg object-cover border border-[#DDD5CA] bg-white flex-shrink-0"
                              referrerPolicy="no-referrer"
                            />
                          ) : (
                            <div className="w-10 h-10 rounded-lg border border-[#DDD5CA] bg-[#FAF7F2] flex items-center justify-center flex-shrink-0 text-[#A89F91]">
                              <ImageIcon className="w-5 h-5 stroke-1 opacity-70" />
                            </div>
                          )}
                          <div className="flex flex-col truncate">
                            <span className="truncate font-bold text-[#1A381C]">{getProductName(item.product)}</span>
                            <span className="text-[10px] text-[#2E7D32] font-semibold">x{item.quantity} ({item.product.price} {currency})</span>
                          </div>
                        </div>
                        <span className="font-bold text-[#1E5128] flex-shrink-0">
                          {item.product.price * item.quantity} {currency}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Calculations */}
                  <div className="space-y-1.5 text-xs border-t border-[#EAE4DB] pt-3 text-[#5A6857]">
                    <div className="flex justify-between">
                      <span>{t('subtotal')}</span>
                      <span>{cartSubtotal} {currency}</span>
                    </div>

                    {discountAmount > 0 && (
                      <div className="flex justify-between text-[#2E7D32] font-bold">
                        <span>{t('discount')} {couponCode ? `(${couponCode})` : ''}</span>
                        <span>-{discountAmount} {currency}</span>
                      </div>
                    )}

                    <div className="flex justify-between">
                      <span>{t('shipping')}</span>
                      <span className="font-bold text-[#1E5128]">
                        {shippingCost === 0 ? t('shippingFree') : `${shippingCost} ${currency}`}
                      </span>
                    </div>

                    <div className="flex justify-between text-sm font-black text-[#1E5128] border-t border-[#DDD5CA] pt-2">
                      <span>{t('total')}</span>
                      <span className="text-base text-[#2E7D32]">{total} {currency}</span>
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 px-4 rounded-2xl bg-[#2E7D32] hover:bg-[#1E5128] text-white font-bold text-xs sm:text-sm shadow-md flex items-center justify-center gap-2 transition-all active:scale-98"
                >
                  <MessageCircle className="w-4 h-4 fill-white" />
                  <span>{t('confirmAndSendOrder')}</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
