# Sun Beauty Store 🌸✨

متجر Sun Beauty لمنتجات العناية بالبشرة والشعر ومستحضرات التجميل الطبيعية.

---

## 🚀 طريقتان لتشغيل الموقع على GitHub Pages:

### الطريقة الأولى (المُوصى بها: Deploy from a branch مع GitHub Actions):
1. ارفع المشروع إلى مستودع GitHub عبر زر **Export to GitHub**.
2. في GitHub، اذهب إلى **Settings** > **Pages**.
3. في خيار **Source**، اختر **GitHub Actions** (سيعمل فوراً دون الحاجة لأي بناء يدوي).

---

### الطريقة الثانية (Deploy from a branch مباشرة):
إذا كنت ترغب في استخدام خيار **Deploy from a branch** التقليدي في GitHub Pages:

1. نظراً لأن مشاريع React + Vite تحتاج إلى تجميع (Build) لإنتاج ملفات الـ HTML والـ JS في مجلد `dist`، فإن GitHub يوفر طريقتين:
   - **الخيار الأسهل والأسرع**: في صفحة **Settings > Pages** اختيار **GitHub Actions**، حيث يقوم GitHub ببناء الكود ونشره تلقائياً من الـ Root.
   - **الخيار الثاني (فرع gh-pages)**:
     تشغيل الأمر التالي لرفع مجلد `dist` مباشرة إلى فرع `gh-pages`:
     ```bash
     npm run build
     npx gh-pages -d dist
     ```
     ثم من **Settings > Pages** اختيار فرع **gh-pages** والمسار **/(root)**.
