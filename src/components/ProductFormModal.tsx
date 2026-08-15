import React, { useState, useEffect } from 'react';
import { useStore } from '../context/StoreContext';
import { Product } from '../types';
import { CATEGORIES_LIST, CATEGORY_MAP } from '../i18n/translations';
import {
  X,
  Upload,
  Image as ImageIcon,
  Save,
  Sparkles,
  Languages,
  Trash2,
  AlertCircle,
  CheckCircle2,
  DollarSign,
  Tag,
  Layers,
  FileText,
  Infinity as InfinityIcon,
  Loader2,
} from 'lucide-react';

// Preset beauty photos for instant one-click selection
const PRESET_CATEGORY_IMAGES: Record<string, { label: string; url: string }[]> = {
  'سويت': [
    { label: 'سويت عسل طبيعي', url: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=700&auto=format&fit=crop&q=80' },
    { label: 'سويت بالفحم والورد', url: 'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=700&auto=format&fit=crop&q=80' },
  ],
  'ماسك للتفتيح': [
    { label: 'ماسك الطمي المغربي للتفتيح', url: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=700&auto=format&fit=crop&q=80' },
    { label: 'ماسك الحليب والنضارة', url: 'https://images.unsplash.com/photo-1556228722-d0b5b03473b1?w=700&auto=format&fit=crop&q=80' },
    { label: 'ماسك جل الورد الطبيعي', url: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=700&auto=format&fit=crop&q=80' },
  ],
  'كريمات للشعر': [
    { label: 'كريم زبدة الشيا والأرجان', url: 'https://images.unsplash.com/photo-1608248597359-002d2ec693e5?w=700&auto=format&fit=crop&q=80' },
    { label: 'ليف إن كريم طبيعي', url: 'https://images.unsplash.com/photo-1526947425960-945c6e72858f?w=700&auto=format&fit=crop&q=80' },
  ],
  'شامبو': [
    { label: 'شامبو الكيراتين والخلاصات', url: 'https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?w=700&auto=format&fit=crop&q=80' },
    { label: 'شامبو الترطيب العميق', url: 'https://images.unsplash.com/photo-1585751119414-ef2636f8aede?w=700&auto=format&fit=crop&q=80' },
  ],
  'شاور جل': [
    { label: 'شاور جل المسك الأبيض', url: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=700&auto=format&fit=crop&q=80' },
    { label: 'شاور جل الزهور واللافندر', url: 'https://images.unsplash.com/photo-1617897903246-719242758050?w=700&auto=format&fit=crop&q=80' },
  ],
  'صبغة التشقير': [
    { label: 'كريم تشقير وتفتيح آمن', url: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=700&auto=format&fit=crop&q=80' },
  ],
  'مقشر': [
    { label: 'مقشر المشمش والقهوة', url: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=700&auto=format&fit=crop&q=80' },
    { label: 'مقشر ملح البحر وزيت الأرجان', url: 'https://images.unsplash.com/photo-1556228722-d0b5b03473b1?w=700&auto=format&fit=crop&q=80' },
  ],
  'كعب غزال': [
    { label: 'جل كعب الغزال والتوريد', url: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=700&auto=format&fit=crop&q=80' },
    { label: 'كريم ترطيب القدمين', url: 'https://images.unsplash.com/photo-1519735777090-ec97162dc266?w=700&auto=format&fit=crop&q=80' },
  ],
};

const BADGE_PRESETS = [
  'الأكثر مبيعاً 🔥',
  'جديد ✨',
  'عرض خاص 🎁',
  'طبيعي 100% 🌿',
  'الأكثر طلباً 🍯',
  'توصيل سريع ⚡',
];

/**
 * Normalizes Eastern Arabic numerals (٠-٩) and strips currency characters
 */
function normalizeNumberString(input: string | number | undefined): string {
  if (input === undefined || input === null) return '';
  if (typeof input === 'number') return isNaN(input) ? '' : String(input);
  const arabicNumerals = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  let str = input.toString();
  for (let i = 0; i < 10; i++) {
    str = str.replace(new RegExp(arabicNumerals[i], 'g'), i.toString());
  }
  // Remove spaces, currency names, replace comma with dot
  str = str.replace(/,/g, '.').replace(/[^\d.]/g, '');
  return str;
}

/**
 * Compresses uploaded user images to lightweight WebP/JPEG using Canvas (< 80KB)
 * so thousands of products can be stored without exceeding browser limits.
 */
function compressAndResizeImage(file: File): Promise<string> {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const resultStr = (e.target?.result as string) || '';
      const img = new Image();
      img.onload = () => {
        const MAX_DIM = 750;
        let w = img.width;
        let h = img.height;

        if (w > h && w > MAX_DIM) {
          h = Math.round((h * MAX_DIM) / w);
          w = MAX_DIM;
        } else if (h > MAX_DIM) {
          w = Math.round((w * MAX_DIM) / h);
          h = MAX_DIM;
        }

        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0, w, h);
          const compressed = canvas.toDataURL('image/jpeg', 0.82);
          resolve(compressed);
        } else {
          resolve(resultStr);
        }
      };
      img.onerror = () => resolve(resultStr);
      img.src = resultStr;
    };
    reader.onerror = () => resolve('');
    reader.readAsDataURL(file);
  });
}

export const ProductFormModal: React.FC = () => {
  const {
    language,
    products,
    isProductFormOpen,
    setIsProductFormOpen,
    editingProduct,
    setEditingProduct,
    addProduct,
    updateProduct,
    deleteProduct,
    getStoreCurrency,
    showToast,
  } = useStore();

  const [formTab, setFormTab] = useState<'main' | 'details' | 'en'>('main');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [isProcessingImage, setIsProcessingImage] = useState(false);

  // Form Fields (Arabic)
  const [name, setName] = useState('');
  const [category, setCategory] = useState<string>('سويت');
  const [volume, setVolume] = useState('250 جم');
  const [price, setPrice] = useState<string>('85');
  const [originalPrice, setOriginalPrice] = useState<string>('120');
  const [image, setImage] = useState('');
  const [badge, setBadge] = useState('جديد ✨');
  const [inStock, setInStock] = useState(true);
  const [isFeatured, setIsFeatured] = useState(true);

  // Details
  const [shortDescription, setShortDescription] = useState('');
  const [description, setDescription] = useState('');
  const [benefitsText, setBenefitsText] = useState('');
  const [ingredientsText, setIngredientsText] = useState('');
  const [howToUse, setHowToUse] = useState('');
  const [skinTypesText, setSkinTypesText] = useState('جميع أنواع البشرة');

  // English Fields
  const [nameEn, setNameEn] = useState('');
  const [categoryEn, setCategoryEn] = useState<string>('Sweet (Sugar Wax)');
  const [volumeEn, setVolumeEn] = useState('250 g');
  const [badgeEn, setBadgeEn] = useState('New ✨');
  const [shortDescriptionEn, setShortDescriptionEn] = useState('');
  const [descriptionEn, setDescriptionEn] = useState('');
  const [benefitsTextEn, setBenefitsTextEn] = useState('');
  const [ingredientsTextEn, setIngredientsTextEn] = useState('');
  const [howToUseEn, setHowToUseEn] = useState('');
  const [skinTypesTextEn, setSkinTypesTextEn] = useState('All Skin Types');

  // Reset or Populate when opening
  useEffect(() => {
    if (!isProductFormOpen) return;
    setErrorMsg(null);
    setConfirmDelete(false);
    setIsProcessingImage(false);

    if (editingProduct) {
      setName(editingProduct.name || '');
      setCategory(editingProduct.category || 'سويت');
      setPrice(editingProduct.price !== undefined ? String(editingProduct.price) : '0');
      setOriginalPrice(editingProduct.originalPrice !== undefined ? String(editingProduct.originalPrice) : '');
      setImage(editingProduct.image || '');
      setVolume(editingProduct.volume || '250 جم');
      setBadge(editingProduct.badge || '');
      setInStock(editingProduct.inStock ?? true);
      setIsFeatured(editingProduct.isFeatured ?? true);

      setShortDescription(editingProduct.shortDescription || '');
      setDescription(editingProduct.description || '');
      setBenefitsText(editingProduct.benefits?.join('\n') || '');
      setIngredientsText(editingProduct.ingredients?.join('، ') || '');
      setHowToUse(editingProduct.howToUse || '');
      setSkinTypesText(editingProduct.skinType?.join('، ') || 'جميع أنواع البشرة');

      // English fields
      setNameEn(editingProduct.nameEn || '');
      setCategoryEn(editingProduct.categoryEn || CATEGORY_MAP[editingProduct.category]?.en || 'Sweet (Sugar Wax)');
      setVolumeEn(editingProduct.volumeEn || '250 g');
      setBadgeEn(editingProduct.badgeEn || '');
      setShortDescriptionEn(editingProduct.shortDescriptionEn || '');
      setDescriptionEn(editingProduct.descriptionEn || '');
      setBenefitsTextEn(editingProduct.benefitsEn?.join('\n') || '');
      setIngredientsTextEn(editingProduct.ingredientsEn?.join(', ') || '');
      setHowToUseEn(editingProduct.howToUseEn || '');
      setSkinTypesTextEn(editingProduct.skinTypeEn?.join(', ') || 'All Skin Types');
    } else {
      // Clean defaults for new product
      setName('');
      setCategory('سويت');
      setCategoryEn('Sweet (Sugar Wax)');
      setPrice('85');
      setOriginalPrice('120');
      setImage(PRESET_CATEGORY_IMAGES['سويت']?.[0]?.url || '');
      setVolume('250 جم');
      setVolumeEn('250 g');
      setBadge('جديد ✨');
      setBadgeEn('New ✨');
      setInStock(true);
      setIsFeatured(true);

      setShortDescription('تركيبة طبيعية مميزة تمنحكِ عناية ونعومة فائقة تدوم طويلاً.');
      setDescription('منتج طبيعي فاخر مصمم بأعلى معايير الجودة والنقاء للعناية بجمالكِ وراحتكِ.');
      setBenefitsText('نعومة فائقة تدوم طويلاً\nمكونات طبيعية آمنة للبشرة الحساسة\nنتائج سريعة وملموسة');
      setIngredientsText('خلاصات نباتية طبيعية، زيوت مغذية، فيتامين E');
      setHowToUse('يستخدم بلطف على بشرة نظيفة وجافة للحصول على أفضل النتائج.');
      setSkinTypesText('جميع أنواع البشرة');

      setNameEn('');
      setShortDescriptionEn('Pure natural formula providing long-lasting care and deep softness.');
      setDescriptionEn('Designed with the highest quality standards for skin and hair beauty.');
      setBenefitsTextEn('Long-lasting deep smoothness\nGentle natural botanicals\nFast & visible results');
      setIngredientsTextEn('Natural Botanical Extracts, Nourishing Oils, Vitamin E');
      setHowToUseEn('Apply gently on clean skin for best results.');
      setSkinTypesTextEn('All Skin Types');
    }
  }, [editingProduct, isProductFormOpen]);

  if (!isProductFormOpen) return null;

  // Handle local file upload with auto-compression
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      try {
        setIsProcessingImage(true);
        const compressedBase64 = await compressAndResizeImage(file);
        if (compressedBase64) {
          setImage(compressedBase64);
        }
      } catch (err) {
        console.warn('Image processing error:', err);
      } finally {
        setIsProcessingImage(false);
      }
    }
  };

  const handleCategoryChange = (val: string) => {
    const catItem = CATEGORIES_LIST.find((c) => c.ar === val || c.en === val);
    if (catItem) {
      setCategory(catItem.ar);
      setCategoryEn(catItem.en);
      // If user has not uploaded a custom image or has a preset, update to current category preset
      if (!image || Object.values(PRESET_CATEGORY_IMAGES).flat().some((p) => p.url === image)) {
        const presets = PRESET_CATEGORY_IMAGES[catItem.ar];
        if (presets && presets.length > 0) {
          setImage(presets[0].url);
        }
      }
    } else {
      setCategory(val);
    }
  };

  // Auto-generate English translations
  const handleAutoTranslateEnglish = () => {
    if (name && !nameEn) {
      setNameEn(name);
    }
    const catMapped = CATEGORY_MAP[category];
    if (catMapped) {
      setCategoryEn(catMapped.en);
    }
    if (volume && (!volumeEn || volumeEn === '250 g')) {
      setVolumeEn(volume.replace('جم', 'g').replace('مل', 'ml'));
    }
    if (badge && (!badgeEn || badgeEn === 'New ✨')) {
      if (badge.includes('مبيعاً')) setBadgeEn('Best Seller 🔥');
      else if (badge.includes('جديد')) setBadgeEn('New ✨');
      else if (badge.includes('عرض')) setBadgeEn('Special Offer 🎁');
      else if (badge.includes('طبيعي')) setBadgeEn('100% Natural 🌿');
      else setBadgeEn(badge);
    }
    if (!shortDescriptionEn) {
      setShortDescriptionEn('Pure natural formula providing long-lasting care and deep softness.');
    }
    if (!descriptionEn) {
      setDescriptionEn('Designed with the highest quality standards for skin and hair beauty.');
    }
    showToast(language === 'en' ? 'English details generated! ✨' : 'تمت تعبئة الترجمة الإنجليزية تلقائياً ✨');
  };

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setErrorMsg(null);

    // Validation
    const trimmedName = name.trim();
    if (!trimmedName) {
      setErrorMsg(language === 'en' ? 'Please enter the product name' : 'يرجى كتابة اسم المنتج للمتابعة');
      setFormTab('main');
      return;
    }

    // Smart number parsing (supports Arabic numerals and commas)
    const cleanPriceStr = normalizeNumberString(price);
    const numPrice = cleanPriceStr ? parseFloat(cleanPriceStr) : 0;
    if (isNaN(numPrice) || numPrice < 0) {
      setErrorMsg(language === 'en' ? 'Please enter a valid price' : 'يرجى إدخال سعر بيع صحيح للمنتج');
      setFormTab('main');
      return;
    }

    const cleanOrigStr = normalizeNumberString(originalPrice);
    const numOriginalPrice = cleanOrigStr ? parseFloat(cleanOrigStr) : undefined;

    // Default image if blank
    let finalImage = image.trim();
    if (!finalImage) {
      const presets = PRESET_CATEGORY_IMAGES[category];
      finalImage = presets?.[0]?.url || 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=700&auto=format&fit=crop&q=80';
    }

    const benefits = benefitsText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);
    const ingredients = ingredientsText
      .split(/[،,]/)
      .map((s) => s.trim())
      .filter(Boolean);
    const skinType = skinTypesText
      .split(/[،,]/)
      .map((s) => s.trim())
      .filter(Boolean);

    const benefitsEn = benefitsTextEn
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);
    const ingredientsEn = ingredientsTextEn
      .split(/[،,]/)
      .map((s) => s.trim())
      .filter(Boolean);
    const skinTypeEn = skinTypesTextEn
      .split(/[،,]/)
      .map((s) => s.trim())
      .filter(Boolean);

    const productPayload: Omit<Product, 'id'> = {
      name: trimmedName,
      nameEn: nameEn.trim() || trimmedName,
      category,
      categoryEn: categoryEn || CATEGORY_MAP[category]?.en || 'Sweet (Sugar Wax)',
      price: numPrice,
      originalPrice: numOriginalPrice && numOriginalPrice > numPrice ? numOriginalPrice : undefined,
      image: finalImage,
      volume: volume.trim() || '250 جم',
      volumeEn: volumeEn.trim() || volume.trim() || '250 g',
      shortDescription: shortDescription.trim() || 'تركيبة طبيعية مميزة تمنحكِ عناية ونعومة فائقة.',
      shortDescriptionEn: shortDescriptionEn.trim() || 'Pure natural formula providing long-lasting care and softness.',
      description: description.trim() || 'منتج طبيعي فاخر مصمم بأعلى معايير الجودة والنقاء للعناية بجمالكِ وراحتكِ.',
      descriptionEn: descriptionEn.trim() || 'Designed with the highest quality standards for skin and hair beauty.',
      benefits: benefits.length > 0 ? benefits : ['نعومة فائقة تدوم طويلاً', 'مكونات طبيعية آمنة للبشرة', 'نتائج سريعة وملموسة'],
      benefitsEn: benefitsEn.length > 0 ? benefitsEn : ['Long-lasting softness', 'Gentle natural formula', 'Visible results'],
      ingredients: ingredients.length > 0 ? ingredients : ['خلاصات نباتية طبيعية', 'زيوت مغذية', 'فيتامين E'],
      ingredientsEn: ingredientsEn.length > 0 ? ingredientsEn : ['Natural Botanical Extracts', 'Nourishing Oils', 'Vitamin E'],
      howToUse: howToUse.trim() || 'يستخدم بلطف على بشرة نظيفة وجافة للحصول على أفضل النتائج.',
      howToUseEn: howToUseEn.trim() || 'Apply gently on clean skin for best results.',
      skinType: skinType.length > 0 ? skinType : ['جميع أنواع البشرة'],
      skinTypeEn: skinTypeEn.length > 0 ? skinTypeEn : ['All Skin Types'],
      badge: badge.trim() || undefined,
      badgeEn: badgeEn.trim() || badge.trim() || undefined,
      inStock,
      isFeatured,
      rating: editingProduct?.rating || 5.0,
      reviewsCount: editingProduct?.reviewsCount || 1,
    };

    if (editingProduct) {
      updateProduct(editingProduct.id, productPayload);
      showToast(language === 'en' ? `Product "${trimmedName}" updated successfully! ✨` : `تم حفظ تعديلات المنتج "${trimmedName}" بنجاح! ✨`);
    } else {
      addProduct(productPayload);
      showToast(language === 'en' ? `Product "${trimmedName}" added to store! 🎉` : `تمت إضافة المنتج "${trimmedName}" بنجاح! 🎉`);
    }

    setIsProductFormOpen(false);
    setEditingProduct(null);
  };

  const currency = getStoreCurrency();
  const currentCategoryPresets = PRESET_CATEGORY_IMAGES[category] || [];

  // Calculate discount percent preview
  const cleanP = normalizeNumberString(price);
  const cleanOrig = normalizeNumberString(originalPrice);
  const numP = cleanP ? parseFloat(cleanP) : 0;
  const numOrig = cleanOrig ? parseFloat(cleanOrig) : 0;
  const discountPercentPreview = numOrig > numP && numP > 0 ? Math.round(((numOrig - numP) / numOrig) * 100) : 0;

  return (
    <div className="fixed inset-0 z-60 overflow-y-auto bg-black/65 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5 animate-fadeIn">
      <div
        className="relative bg-white rounded-3xl max-w-3xl w-full shadow-2xl border border-[#E8E2D9] my-4 max-h-[92vh] flex flex-col text-start overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-[#EAE4DB] flex items-center justify-between bg-[#FAF7F2]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#E8F5E9] text-[#2E7D32] border border-[#A5D6A7] flex items-center justify-center shadow-xs">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-black text-base text-[#1E5128]">
                  {editingProduct
                    ? (language === 'en' ? 'Edit Product Details' : 'تعديل بيانات المنتج')
                    : (language === 'en' ? 'Add New Product' : 'إضافة منتج جديد لمتجر Sun Beauty')}
                </h2>
                <span className="hidden sm:inline-flex items-center gap-1 text-[10px] font-bold bg-[#E8F5E9] text-[#2E7D32] px-2 py-0.5 rounded-full border border-[#A5D6A7]">
                  <InfinityIcon className="w-3 h-3" />
                  <span>{language === 'en' ? 'Unlimited Products' : 'إضافة غير محدودة'}</span>
                </span>
              </div>
              <p className="text-xs text-[#7A7063] mt-0.5">
                {language === 'en'
                  ? `Store currently has ${products.length} products (No limit).`
                  : `يحتوي متجرك حالياً على ${products.length} منتج - يمكنكِ إضافة أي عدد دون قيود.`}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              setIsProductFormOpen(false);
              setEditingProduct(null);
            }}
            className="w-8 h-8 rounded-full hover:bg-[#EAE4DB] text-[#7A7063] flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="px-4 sm:px-6 pt-3 bg-[#FAF7F2] border-b border-[#EAE4DB] flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setFormTab('main')}
            className={`px-4 py-2.5 rounded-t-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
              formTab === 'main'
                ? 'bg-white text-[#1E5128] border-t-2 border-[#2E7D32] shadow-xs'
                : 'text-[#5A6857] hover:text-[#1E5128] hover:bg-white/60'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>{language === 'en' ? '1. Basic Info & Pricing' : '١. البيانات الأساسية والسعر'}</span>
          </button>

          <button
            type="button"
            onClick={() => setFormTab('details')}
            className={`px-4 py-2.5 rounded-t-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
              formTab === 'details'
                ? 'bg-white text-[#1E5128] border-t-2 border-[#2E7D32] shadow-xs'
                : 'text-[#5A6857] hover:text-[#1E5128] hover:bg-white/60'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>{language === 'en' ? '2. Details & Benefits' : '٢. الوصف والمميزات'}</span>
          </button>

          <button
            type="button"
            onClick={() => setFormTab('en')}
            className={`px-4 py-2.5 rounded-t-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
              formTab === 'en'
                ? 'bg-white text-[#1E5128] border-t-2 border-[#2E7D32] shadow-xs'
                : 'text-[#5A6857] hover:text-[#1E5128] hover:bg-white/60'
            }`}
          >
            <Languages className="w-3.5 h-3.5" />
            <span>{language === 'en' ? '3. English Info (EN)' : '٣. الترجمة الإنجليزية (EN)'}</span>
          </button>
        </div>

        {/* Validation Error Banner */}
        {errorMsg && (
          <div className="mx-4 sm:mx-6 mt-4 p-3.5 bg-red-50 border border-red-200 text-red-700 rounded-2xl flex items-center gap-2.5 text-xs font-bold animate-shake">
            <AlertCircle className="w-4 h-4 flex-shrink-0 text-red-600" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="overflow-y-auto flex-1 p-4 sm:p-6 space-y-5">
          
          {/* ========================================================================= */}
          {/* TAB 1: MAIN INFO & PRICING */}
          {/* ========================================================================= */}
          {formTab === 'main' && (
            <div className="space-y-4 animate-fadeIn">
              {/* Product Name */}
              <div>
                <label className="block text-xs font-bold text-[#1E5128] mb-1.5">
                  {language === 'en' ? 'Product Name (Arabic) *' : 'اسم المنتج (بالعربية) *'}
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errorMsg) setErrorMsg(null);
                  }}
                  placeholder="مثال: شاور جل العناية الفائقة بالمسك الأبيض والورد"
                  className={`w-full bg-[#FAF7F2] border ${
                    !name.trim() && errorMsg ? 'border-red-400 ring-2 ring-red-100' : 'border-[#DDD5CA]'
                  } rounded-xl py-2.5 px-3.5 text-xs text-[#2C332B] font-semibold focus:outline-hidden focus:ring-2 focus:ring-[#2E7D32]`}
                  autoFocus
                />
              </div>

              {/* Category & Volume */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-bold text-[#1E5128] mb-1.5">
                    {language === 'en' ? 'Category *' : 'القسم / الفئة *'}
                  </label>
                  <select
                    value={category}
                    onChange={(e) => handleCategoryChange(e.target.value)}
                    className="w-full bg-[#FAF7F2] border border-[#DDD5CA] rounded-xl py-2.5 px-3.5 text-xs text-[#2C332B] font-bold focus:outline-hidden focus:ring-2 focus:ring-[#2E7D32]"
                  >
                    {CATEGORIES_LIST.filter((c) => c.key !== 'الكل').map((c) => (
                      <option key={c.key} value={c.ar}>
                        {c.ar} ({c.en})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#1E5128] mb-1.5">
                    {language === 'en' ? 'Volume / Size' : 'الحجم أو السعة'}
                  </label>
                  <input
                    type="text"
                    value={volume}
                    onChange={(e) => setVolume(e.target.value)}
                    placeholder="مثال: 250 جم، 300 مل، 500 مل"
                    className="w-full bg-[#FAF7F2] border border-[#DDD5CA] rounded-xl py-2.5 px-3.5 text-xs text-[#2C332B] focus:outline-hidden focus:ring-2 focus:ring-[#2E7D32]"
                  />
                </div>
              </div>

              {/* Price & Original Price */}
              <div className="p-4 bg-[#FAF7F2] rounded-2xl border border-[#EAE4DB] space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#1E5128] flex items-center gap-1.5">
                    <DollarSign className="w-4 h-4 text-[#2E7D32]" />
                    <span>{language === 'en' ? 'Pricing & Discounts' : 'الأسعار والخصومات'}</span>
                  </span>

                  {discountPercentPreview > 0 && (
                    <span className="bg-[#D32F2F] text-white text-[11px] font-black px-2.5 py-0.5 rounded-full shadow-xs">
                      {language === 'en' ? `Discount: ${discountPercentPreview}% OFF` : `سيظهر بخصم: ${discountPercentPreview}%`}
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-[11px] font-bold text-[#5A6857] mb-1">
                      {language === 'en' ? `Selling Price (${currency}) *` : `سعر البيع الحالي (${currency}) *`}
                    </label>
                    <input
                      type="text"
                      inputMode="decimal"
                      value={price}
                      onChange={(e) => {
                        setPrice(e.target.value);
                        if (errorMsg) setErrorMsg(null);
                      }}
                      placeholder="85"
                      className="w-full bg-white border border-[#DDD5CA] rounded-xl py-2 px-3 text-sm font-black text-[#1E5128] focus:outline-hidden focus:ring-2 focus:ring-[#2E7D32]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-[#5A6857] mb-1">
                      {language === 'en' ? `Original Price (${currency}) - Optional` : `السعر قبل الخصم (${currency}) - اختياري`}
                    </label>
                    <input
                      type="text"
                      inputMode="decimal"
                      value={originalPrice}
                      onChange={(e) => setOriginalPrice(e.target.value)}
                      placeholder="مثال: 120"
                      className="w-full bg-white border border-[#DDD5CA] rounded-xl py-2 px-3 text-sm text-[#7A7063] focus:outline-hidden focus:ring-2 focus:ring-[#2E7D32]"
                    />
                  </div>
                </div>
              </div>

              {/* Product Image Section */}
              <div className="p-4 bg-[#FAF7F2] rounded-2xl border border-[#EAE4DB] space-y-3">
                <div className="flex items-center justify-between">
                  <label className="block text-xs font-bold text-[#1E5128]">
                    {language === 'en' ? 'Product Image' : 'صورة المنتج'}
                  </label>
                  {isProcessingImage && (
                    <span className="text-[11px] text-[#2E7D32] font-bold flex items-center gap-1">
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>جاري معالجة وضغط الصورة...</span>
                    </span>
                  )}
                </div>

                <div className="flex flex-col sm:flex-row gap-3.5 items-start">
                  {/* Image Preview */}
                  <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden bg-white border border-[#DDD5CA] flex-shrink-0 flex items-center justify-center shadow-xs relative">
                    {image ? (
                      <img src={image} alt="Product Preview" className="w-full h-full object-cover" />
                    ) : (
                      <div className="flex flex-col items-center justify-center text-gray-400 p-2 text-center">
                        <ImageIcon className="w-7 h-7 opacity-60" />
                        <span className="text-[10px] mt-1">{language === 'en' ? 'No Image' : 'بدون صورة'}</span>
                      </div>
                    )}
                  </div>

                  {/* Image Controls */}
                  <div className="flex-1 w-full space-y-2.5">
                    <input
                      type="text"
                      value={image}
                      onChange={(e) => setImage(e.target.value)}
                      placeholder="الصقي رابط الصورة المباشر هنا (URL)..."
                      className="w-full bg-white border border-[#DDD5CA] rounded-xl py-2 px-3 text-xs text-[#2C332B] focus:outline-hidden focus:ring-2 focus:ring-[#2E7D32]"
                    />

                    <div className="flex flex-wrap items-center gap-2">
                      <label className="px-3.5 py-1.5 rounded-xl bg-[#E8F5E9] hover:bg-[#C8E6C9] text-[#2E7D32] text-xs font-bold cursor-pointer transition-colors flex items-center gap-1.5 border border-[#A5D6A7]">
                        <Upload className="w-3.5 h-3.5" />
                        <span>{language === 'en' ? 'Upload Image File' : 'رفع صورة من جهازك'}</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleFileUpload}
                          className="hidden"
                        />
                      </label>

                      {image && (
                        <button
                          type="button"
                          onClick={() => setImage('')}
                          className="px-3 py-1.5 rounded-xl bg-white border border-gray-200 text-gray-600 hover:text-red-600 text-xs font-semibold"
                        >
                          {language === 'en' ? 'Clear' : 'إزالة الصورة'}
                        </button>
                      )}
                    </div>

                    {/* Presets for current category */}
                    {currentCategoryPresets.length > 0 && (
                      <div className="pt-1.5">
                        <span className="text-[11px] font-bold text-[#5A6857] block mb-1.5">
                          {language === 'en' ? 'Or pick a ready category photo:' : 'أو اختاري صورة جاهزة مناسبة لهذا القسم:'}
                        </span>
                        <div className="flex flex-wrap gap-2">
                          {currentCategoryPresets.map((preset, idx) => (
                            <button
                              key={idx}
                              type="button"
                              onClick={() => setImage(preset.url)}
                              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-[11px] font-semibold border transition-all ${
                                image === preset.url
                                  ? 'bg-[#2E7D32] text-white border-[#2E7D32]'
                                  : 'bg-white text-[#5A6857] border-[#DDD5CA] hover:bg-gray-50'
                              }`}
                            >
                              <img src={preset.url} alt={preset.label} className="w-4 h-4 rounded-md object-cover" />
                              <span>{preset.label}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Badge & Stock & Featured */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-bold text-[#1E5128] mb-1.5 flex items-center gap-1">
                    <Tag className="w-3.5 h-3.5 text-[#2E7D32]" />
                    <span>{language === 'en' ? 'Badge (e.g. Best Seller)' : 'شارة ترويجية مميزة (Badge)'}</span>
                  </label>
                  <input
                    type="text"
                    value={badge}
                    onChange={(e) => setBadge(e.target.value)}
                    placeholder="مثال: الأكثر مبيعاً 🔥 أو جديد ✨"
                    className="w-full bg-[#FAF7F2] border border-[#DDD5CA] rounded-xl py-2 px-3 text-xs text-[#2C332B] focus:outline-hidden focus:ring-2 focus:ring-[#2E7D32]"
                  />
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {BADGE_PRESETS.map((b) => (
                      <button
                        key={b}
                        type="button"
                        onClick={() => setBadge(b)}
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-lg border transition-colors ${
                          badge === b ? 'bg-[#1E5128] text-white border-[#1E5128]' : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50'
                        }`}
                      >
                        {b}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2.5">
                  <label className="block text-xs font-bold text-[#1E5128]">
                    {language === 'en' ? 'Product Visibility' : 'حالة التوفر والظهور'}
                  </label>

                  <label className="flex items-center gap-2.5 p-2.5 rounded-xl bg-[#FAF7F2] border border-[#EAE4DB] cursor-pointer hover:bg-[#F3EFE9] transition-colors">
                    <input
                      type="checkbox"
                      checked={inStock}
                      onChange={(e) => setInStock(e.target.checked)}
                      className="rounded-md text-[#2E7D32] focus:ring-[#2E7D32] w-4 h-4"
                    />
                    <div className="text-xs">
                      <span className="font-bold text-[#1E5128] block">
                        {language === 'en' ? 'In Stock (Available for ordering)' : 'متوفر في المخزون (جاهز للطلب)'}
                      </span>
                    </div>
                  </label>

                  <label className="flex items-center gap-2.5 p-2.5 rounded-xl bg-[#FAF7F2] border border-[#EAE4DB] cursor-pointer hover:bg-[#F3EFE9] transition-colors">
                    <input
                      type="checkbox"
                      checked={isFeatured}
                      onChange={(e) => setIsFeatured(e.target.checked)}
                      className="rounded-md text-[#2E7D32] focus:ring-[#2E7D32] w-4 h-4"
                    />
                    <div className="text-xs">
                      <span className="font-bold text-[#1E5128] block">
                        {language === 'en' ? 'Featured Product (Shown on top)' : 'منتج مميز (يظهر في المقدمة)'}
                      </span>
                    </div>
                  </label>
                </div>
              </div>
            </div>
          )}

          {/* ========================================================================= */}
          {/* TAB 2: DETAILS & BENEFITS */}
          {/* ========================================================================= */}
          {formTab === 'details' && (
            <div className="space-y-4 animate-fadeIn">
              <div>
                <label className="block text-xs font-bold text-[#1E5128] mb-1">
                  {language === 'en' ? 'Short Description (Cards)' : 'الوصف المختصر (يظهر ببطاقة المنتج)'}
                </label>
                <input
                  type="text"
                  value={shortDescription}
                  onChange={(e) => setShortDescription(e.target.value)}
                  placeholder="وصف مختصر وسريع يوضح الفائدة الأساسية للمنتج"
                  className="w-full bg-[#FAF7F2] border border-[#DDD5CA] rounded-xl py-2 px-3 text-xs text-[#2C332B] focus:outline-hidden focus:ring-2 focus:ring-[#2E7D32]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#1E5128] mb-1">
                  {language === 'en' ? 'Full Detailed Description' : 'الوصف الكامل والتفصيلي'}
                </label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="شرح كامل عن فوائد المنتج وتركيبته وطبيعته ونتائجه..."
                  className="w-full bg-[#FAF7F2] border border-[#DDD5CA] rounded-xl py-2 px-3 text-xs text-[#2C332B] focus:outline-hidden focus:ring-2 focus:ring-[#2E7D32]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#1E5128] mb-1">
                  {language === 'en' ? 'Key Benefits (One line per bullet)' : 'أبرز الفوائد والنتائج (سطر لكل ميزة)'}
                </label>
                <textarea
                  rows={3}
                  value={benefitsText}
                  onChange={(e) => setBenefitsText(e.target.value)}
                  placeholder={'نعومة فائقة تدوم طويلاً\nمكونات طبيعية آمنة للبشرة الحساسة\nنتائج سريعة وملموسة'}
                  className="w-full bg-[#FAF7F2] border border-[#DDD5CA] rounded-xl py-2 px-3 text-xs text-[#2C332B] focus:outline-hidden focus:ring-2 focus:ring-[#2E7D32]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-bold text-[#1E5128] mb-1">
                    {language === 'en' ? 'Active Ingredients (Comma separated)' : 'المكونات الفعالة (مفصولة بفاصلة)'}
                  </label>
                  <input
                    type="text"
                    value={ingredientsText}
                    onChange={(e) => setIngredientsText(e.target.value)}
                    placeholder="عسل نحل طبيعي، زيت لوز حلو، فيتامين E"
                    className="w-full bg-[#FAF7F2] border border-[#DDD5CA] rounded-xl py-2 px-3 text-xs text-[#2C332B] focus:outline-hidden focus:ring-2 focus:ring-[#2E7D32]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#1E5128] mb-1">
                    {language === 'en' ? 'Suitable For' : 'مناسب لنوع البشرة / الشعر'}
                  </label>
                  <input
                    type="text"
                    value={skinTypesText}
                    onChange={(e) => setSkinTypesText(e.target.value)}
                    placeholder="جميع أنواع البشرة، البشرة الحساسة"
                    className="w-full bg-[#FAF7F2] border border-[#DDD5CA] rounded-xl py-2 px-3 text-xs text-[#2C332B] focus:outline-hidden focus:ring-2 focus:ring-[#2E7D32]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#1E5128] mb-1">
                  {language === 'en' ? 'How to Use' : 'طريقة الاستخدام المثالية'}
                </label>
                <input
                  type="text"
                  value={howToUse}
                  onChange={(e) => setHowToUse(e.target.value)}
                  placeholder="يوضع بلطف على بشرة نظيفة وجافة للحصول على أفضل النتائج."
                  className="w-full bg-[#FAF7F2] border border-[#DDD5CA] rounded-xl py-2 px-3 text-xs text-[#2C332B] focus:outline-hidden focus:ring-2 focus:ring-[#2E7D32]"
                />
              </div>
            </div>
          )}

          {/* ========================================================================= */}
          {/* TAB 3: ENGLISH TRANSLATION */}
          {/* ========================================================================= */}
          {formTab === 'en' && (
            <div className="space-y-4 animate-fadeIn">
              <div className="p-3.5 bg-[#E8F5E9] rounded-2xl border border-[#A5D6A7] flex items-center justify-between gap-3">
                <div className="text-xs text-[#1E5128]">
                  <span className="font-bold block">
                    {language === 'en' ? 'English Storefront Translation' : 'ترجمة واجهة المتجر بالإنجليزية'}
                  </span>
                  <span className="text-[11px] text-[#5A6857]">
                    {language === 'en' ? 'Auto-generate from Arabic or write custom English text.' : 'يمكنكِ الضغط على زر التوليد التلقائي لملء البيانات بضغطة واحدة.'}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleAutoTranslateEnglish}
                  className="px-3.5 py-2 rounded-xl bg-[#2E7D32] hover:bg-[#1E5128] text-white text-xs font-bold flex items-center gap-1.5 shadow-xs transition-transform active:scale-95 flex-shrink-0"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>توليد تلقائي ✨</span>
                </button>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#1E5128] mb-1">
                  Product Name (English)
                </label>
                <input
                  type="text"
                  value={nameEn}
                  onChange={(e) => setNameEn(e.target.value)}
                  placeholder="e.g. Natural Honey Sugar Wax"
                  className="w-full bg-[#FAF7F2] border border-[#DDD5CA] rounded-xl py-2 px-3 text-xs text-[#2C332B] focus:outline-hidden focus:ring-2 focus:ring-[#2E7D32]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-bold text-[#1E5128] mb-1">
                    Category (English)
                  </label>
                  <select
                    value={categoryEn}
                    onChange={(e) => setCategoryEn(e.target.value)}
                    className="w-full bg-[#FAF7F2] border border-[#DDD5CA] rounded-xl py-2 px-3 text-xs text-[#2C332B] font-bold focus:outline-hidden focus:ring-2 focus:ring-[#2E7D32]"
                  >
                    {CATEGORIES_LIST.filter((c) => c.key !== 'الكل').map((c) => (
                      <option key={c.key} value={c.en}>
                        {c.en}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#1E5128] mb-1">
                    Volume / Size (English)
                  </label>
                  <input
                    type="text"
                    value={volumeEn}
                    onChange={(e) => setVolumeEn(e.target.value)}
                    placeholder="e.g. 250 g, 300 ml"
                    className="w-full bg-[#FAF7F2] border border-[#DDD5CA] rounded-xl py-2 px-3 text-xs text-[#2C332B] focus:outline-hidden focus:ring-2 focus:ring-[#2E7D32]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#1E5128] mb-1">
                  Short Description (English)
                </label>
                <input
                  type="text"
                  value={shortDescriptionEn}
                  onChange={(e) => setShortDescriptionEn(e.target.value)}
                  placeholder="e.g. Pure natural formula delivering long-lasting smoothness"
                  className="w-full bg-[#FAF7F2] border border-[#DDD5CA] rounded-xl py-2 px-3 text-xs text-[#2C332B] focus:outline-hidden focus:ring-2 focus:ring-[#2E7D32]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#1E5128] mb-1">
                  Full Description (English)
                </label>
                <textarea
                  rows={2}
                  value={descriptionEn}
                  onChange={(e) => setDescriptionEn(e.target.value)}
                  placeholder="Detailed description in English..."
                  className="w-full bg-[#FAF7F2] border border-[#DDD5CA] rounded-xl py-2 px-3 text-xs text-[#2C332B] focus:outline-hidden focus:ring-2 focus:ring-[#2E7D32]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#1E5128] mb-1">
                  Key Benefits (English, one per line)
                </label>
                <textarea
                  rows={2}
                  value={benefitsTextEn}
                  onChange={(e) => setBenefitsTextEn(e.target.value)}
                  placeholder={'Long-lasting deep smoothness\nGentle natural botanicals\nFast & visible results'}
                  className="w-full bg-[#FAF7F2] border border-[#DDD5CA] rounded-xl py-2 px-3 text-xs text-[#2C332B] focus:outline-hidden focus:ring-2 focus:ring-[#2E7D32]"
                />
              </div>
            </div>
          )}

          {/* ========================================================================= */}
          {/* FOOTER ACTIONS */}
          {/* ========================================================================= */}
          <div className="pt-4 border-t border-[#EAE4DB] flex items-center justify-between gap-3">
            {/* Delete button (only when editing existing product) */}
            <div>
              {editingProduct && (
                !confirmDelete ? (
                  <button
                    type="button"
                    onClick={() => setConfirmDelete(true)}
                    className="px-3.5 py-2.5 rounded-xl border border-red-200 bg-red-50 hover:bg-red-100 text-red-600 text-xs font-bold flex items-center gap-1.5 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>{language === 'en' ? 'Delete Product' : 'حذف المنتج'}</span>
                  </button>
                ) : (
                  <div className="flex items-center gap-1.5 bg-red-50 p-1 rounded-xl border border-red-200">
                    <span className="text-[11px] font-bold text-red-700 px-2">
                      {language === 'en' ? 'Confirm?' : 'تأكيد الحذف؟'}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        deleteProduct(editingProduct.id);
                        showToast(language === 'en' ? `Product deleted` : `تم حذف المنتج بنجاح 🗑️`);
                        setIsProductFormOpen(false);
                        setEditingProduct(null);
                        setConfirmDelete(false);
                      }}
                      className="px-3 py-1.5 rounded-lg bg-red-600 hover:bg-red-700 text-white text-[11px] font-bold transition-all shadow-xs"
                    >
                      {language === 'en' ? 'Yes, Delete' : 'نعم، احذف'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmDelete(false)}
                      className="px-2.5 py-1.5 rounded-lg bg-white text-gray-700 hover:bg-gray-100 text-[11px] font-bold transition-all"
                    >
                      {language === 'en' ? 'Cancel' : 'إلغاء'}
                    </button>
                  </div>
                )
              )}
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setIsProductFormOpen(false);
                  setEditingProduct(null);
                  setConfirmDelete(false);
                }}
                className="px-4 py-2.5 rounded-xl border border-[#DDD5CA] text-xs font-bold text-[#5A6857] hover:bg-gray-100 transition-colors"
              >
                {language === 'en' ? 'Cancel' : 'إلغاء'}
              </button>

              <button
                type="submit"
                disabled={isProcessingImage}
                className="px-6 py-2.5 rounded-xl bg-[#2E7D32] hover:bg-[#1E5128] text-white text-xs font-black shadow-md flex items-center gap-2 transition-all active:scale-95 cursor-pointer disabled:opacity-50"
              >
                <Save className="w-4 h-4" />
                <span>
                  {editingProduct
                    ? (language === 'en' ? 'Save Changes' : 'حفظ التعديلات')
                    : (language === 'en' ? 'Add Product Now' : 'إضافة المنتج الآن')}
                </span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
