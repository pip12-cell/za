import { Order, Product, StoreSettings, Language } from '../types';

export function formatWhatsAppOrderMessage(
  order: Omit<Order, 'id' | 'createdAt'>,
  settings: StoreSettings,
  lang: Language = 'ar'
): string {
  const isEn = lang === 'en';
  const currency = isEn ? (settings.currencyEn || 'EGP') : settings.currency;

  if (isEn) {
    const itemsList = order.items
      .map(
        (item, idx) =>
          `${idx + 1}. *${item.productName}*\n   - Quantity: ${item.quantity}\n   - Price: ${item.price} ${currency}`
      )
      .join('\n\n');

    const paymentName =
      order.paymentMethod === 'vodafone_cash'
        ? `Vodafone Cash (To: ${settings.vodafoneCashNumber || '01012345678'})`
        : order.paymentMethod === 'bank_transfer'
        ? 'Bank Transfer'
        : `InstaPay (To: ${settings.instapayHandle || '01012345678@instapay'})`;

    const paymentRefText = order.paymentRef
      ? `\n📲 *Payment Proof / Sender Ref:* ${order.paymentRef}`
      : '';

    const discountText =
      order.discount > 0
        ? `\n🎁 *Discount:* -${order.discount} ${currency}${
            order.couponCode ? ` (Code: ${order.couponCode})` : ''
          }`
        : '';

    const notesText = order.notes ? `\n📝 *Customer Notes:* ${order.notes}` : '';

    const message = `✨ *New Order from ${settings.storeName}* ✨
──────────────────────
👤 *Customer Information:*
• *Name:* ${order.customerName}
• *Phone:* ${order.phone}
• *City / Governorate:* ${order.city}
• *Detailed Address:* ${order.address}${notesText}

💳 *Payment Method:* ${paymentName}${paymentRefText}

🛍️ *Order Items:*
${itemsList}

──────────────────────
💵 *Billing Summary:*
• *Subtotal:* ${order.subtotal} ${currency}
• *Shipping Fee:* ${
      order.shippingFee === 0 ? 'FREE 🚚' : `${order.shippingFee} ${currency}`
    }${discountText}
🔥 *Total Amount:* ${order.total} ${currency}
──────────────────────
🙏 Payment transferred via ${paymentName}. Please confirm my order and dispatch details. Thank you! 🌿`;

    return encodeURIComponent(message);
  }

  // Arabic message format
  const itemsList = order.items
    .map(
      (item, idx) =>
        `${idx + 1}. *${item.productName}*\n   - الكمية: ${item.quantity}\n   - السعر: ${item.price} ${currency}`
    )
    .join('\n\n');

  const paymentName =
    order.paymentMethod === 'vodafone_cash'
      ? `فودافون كاش (على الرقم: ${settings.vodafoneCashNumber || '01012345678'})`
      : order.paymentMethod === 'bank_transfer'
      ? 'تحويل بنكي'
      : `إنستاباي (على العنوان: ${settings.instapayHandle || '01012345678@instapay'})`;

  const paymentRefText = order.paymentRef
    ? `\n📲 *إثبات الدفع / رقم المحفظة المحول منها:* ${order.paymentRef}`
    : '';

  const discountText =
    order.discount > 0
      ? `\n🎁 *الخصم:* -${order.discount} ${currency}${
          order.couponCode ? ` (كود: ${order.couponCode})` : ''
        }`
      : '';

  const notesText = order.notes ? `\n📝 *ملاحظات العميل:* ${order.notes}` : '';

  const message = `✨ *طلب جديد من متجر ${settings.storeName}* ✨
──────────────────────
👤 *بيانات العميل:*
• *الاسم:* ${order.customerName}
• *رقم الهاتف:* ${order.phone}
• *المحافظة / المدينة:* ${order.city}
• *العنوان بالتفصيل:* ${order.address}${notesText}

💳 *طريقة الدفع:* ${paymentName}${paymentRefText}

🛍️ *تفاصيل المنتجات:*
${itemsList}

──────────────────────
💵 *ملخص الحساب:*
• *المجموع الفرعي:* ${order.subtotal} ${currency}
• *تكلفة الشحن:* ${
    order.shippingFee === 0 ? 'مجاني 🚚' : `${order.shippingFee} ${currency}`
  }${discountText}
🔥 *الإجمالي النهائي:* ${order.total} ${currency}
──────────────────────
✅ تم تحويل المبلغ بنجاح عبر ${order.paymentMethod === 'vodafone_cash' ? 'فودافون كاش' : 'إنستاباي'}. يرجى تأكيد استلام التحويل وشحن الطلب. شكراً لكم! 🌿`;

  return encodeURIComponent(message);
}

export function openWhatsAppOrder(
  order: Omit<Order, 'id' | 'createdAt'>,
  settings: StoreSettings,
  lang: Language = 'ar'
) {
  const cleanPhone = (settings.whatsappNumber || '201000000000').replace(/[^0-9]/g, '');
  const encodedText = formatWhatsAppOrderMessage(order, settings, lang);
  const url = `https://wa.me/${cleanPhone}?text=${encodedText}`;
  window.open(url, '_blank');
}

export function openWhatsAppDirectProduct(
  product: Product,
  quantity: number = 1,
  settings: StoreSettings,
  lang: Language = 'ar'
) {
  const cleanPhone = (settings.whatsappNumber || '201000000000').replace(/[^0-9]/g, '');
  const isEn = lang === 'en';
  const currency = isEn ? (settings.currencyEn || 'EGP') : settings.currency;
  const productName = isEn && product.nameEn ? product.nameEn : product.name;
  const volume = isEn && product.volumeEn ? product.volumeEn : (product.volume || 'Standard');
  const totalPrice = product.price * quantity;

  let message = '';
  if (isEn) {
    message = `Hello ${settings.storeName} Team 🌿
I would like to order / inquire about this product:

✨ *${productName}*
• Quantity: ${quantity}
• Total Price: ~${totalPrice} ${currency}
• Size / Volume: ${volume}

Please confirm availability and how to complete the delivery. Thank you!`;
  } else {
    message = `مرحباً فريق ${settings.storeName} 🌿
أرغب في الاستفسار / طلب المنتج التالي:

✨ *${productName}*
• الكمية: ${quantity}
• السعر الإجمالي: ${totalPrice} ${currency}
• الحجم: ${volume}

يرجى إفادتي بالتوافر وطريقة إتمام الطلب والتوصيل. شكراً لكم!`;
  }

  const url = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
  window.open(url, '_blank');
}

export function openWhatsAppCustomerCare(
  settings: StoreSettings,
  defaultSubject: string = '',
  lang: Language = 'ar'
) {
  const cleanPhone = (settings.whatsappNumber || '201000000000').replace(/[^0-9]/g, '');
  const isEn = lang === 'en';
  
  let message = '';
  if (isEn) {
    message = `Hello ${settings.storeName} Team 🌸
${defaultSubject ? `Regarding: ${defaultSubject}\n` : ''}I would love to get a consultation and advice regarding the best skincare routine for my skin.`;
  } else {
    message = `مرحباً فريق ${settings.storeName} 🌸
${defaultSubject ? `بخصوص: ${defaultSubject}\n` : ''}أحتاج مساعدة واستشارة بخصوص منتجات العناية بالبشرة المناسبة لي.`;
  }

  const url = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
  window.open(url, '_blank');
}
