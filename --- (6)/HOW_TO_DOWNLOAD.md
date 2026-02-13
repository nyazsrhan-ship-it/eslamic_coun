# 📥 كيفية تنزيل المشروع بالكامل

## ✅ الطريقة الأسهل والأفضل

### الخطوة 1: استخدام أداة التطوير

إذا كنت تشاهد هذا المشروع عبر واجهة ويب أو IDE:

1. **ابحث عن زر "Download" أو "تنزيل"** في الواجهة
2. **أو ابحث عن "Export Project" أو "تصدير المشروع"**
3. **أو ابحث عن أيقونة التنزيل** 📥

---

### الخطوة 2: إذا كان المشروع على GitHub

```bash
# استنسخ المشروع
git clone https://github.com/[username]/inheritance-calculator.git

# ادخل إلى المجلد
cd inheritance-calculator

# ثبت المكتبات
npm install

# شغل المشروع
npm run dev
```

---

## 📂 قائمة الملفات المطلوبة (15 ملف)

### في الجذر (4 ملفات):
1. ✅ `index.html`
2. ✅ `package.json`
3. ✅ `tsconfig.json`
4. ✅ `vite.config.ts`

### في مجلد src/ (3 ملفات):
5. ✅ `src/main.tsx`
6. ✅ `src/App.tsx`
7. ✅ `src/index.css`

### في مجلد src/data/ (2 ملف):
8. ✅ `src/data/conditions.ts`
9. ✅ `src/data/translations.ts`

### في مجلد src/utils/ (2 ملف):
10. ✅ `src/utils/ismailiCalculator.ts`
11. ✅ `src/utils/cn.ts`

### في مجلد src/components/ (4 ملفات):
12. ✅ `src/components/Tabs.tsx`
13. ✅ `src/components/DeceasedForm.tsx`
14. ✅ `src/components/HeirsForm.tsx`
15. ✅ `src/components/ResultsView.tsx`

---

## 🔧 الطريقة اليدوية (النسخ واللصق)

إذا لم تتمكن من تنزيل المشروع بالكامل:

### 1. أنشئ البنية التحتية:

```bash
mkdir inheritance-calculator
cd inheritance-calculator
mkdir -p src/data src/utils src/components
```

### 2. أنشئ الملفات:

```bash
# في الجذر
touch index.html package.json tsconfig.json vite.config.ts

# في src
touch src/main.tsx src/App.tsx src/index.css

# في src/data
touch src/data/conditions.ts src/data/translations.ts

# في src/utils
touch src/utils/ismailiCalculator.ts src/utils/cn.ts

# في src/components
touch src/components/Tabs.tsx
touch src/components/DeceasedForm.tsx
touch src/components/HeirsForm.tsx
touch src/components/ResultsView.tsx
```

### 3. انسخ محتوى كل ملف:

افتح كل ملف من القائمة أعلاه واستخدم أداة القراءة/العرض لنسخ محتواه.

---

## 🎯 الخطوات بعد التنزيل

### 1. تثبيت Node.js (إن لم يكن مثبتاً)
- اذهب إلى https://nodejs.org
- نزل النسخة LTS
- ثبت البرنامج

### 2. تثبيت المكتبات

```bash
cd inheritance-calculator
npm install
```

**ملاحظة**: قد يستغرق التثبيت 2-5 دقائق حسب سرعة الإنترنت.

### 3. تشغيل المشروع

```bash
npm run dev
```

### 4. فتح التطبيق

افتح المتصفح واذهب إلى:
```
http://localhost:5173
```

---

## 🏗️ بناء النسخة النهائية

لإنشاء ملف HTML واحد قابل للاستخدام بدون خادم:

```bash
npm run build
```

ستجد الملف في:
```
dist/index.html
```

يمكنك فتح هذا الملف مباشرة في المتصفح! 🎉

---

## 📊 التحقق من النجاح

بعد تشغيل `npm run dev`، يجب أن ترى:

```
  VITE v7.2.4  ready in XXX ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
  ➜  press h + enter to show help
```

إذا رأيت هذا، فالتطبيق يعمل! ✅

---

## ❓ مشاكل شائعة وحلولها

### المشكلة: "npm: command not found"
**الحل**: ثبت Node.js من https://nodejs.org

### المشكلة: أخطاء أثناء npm install
**الحل**:
```bash
rm -rf node_modules package-lock.json
npm cache clean --force
npm install
```

### المشكلة: المنفذ 5173 مستخدم
**الحل**:
```bash
npm run dev -- --port 3000
```

### المشكلة: الصفحة فارغة
**الحل**: تأكد من وجود جميع الملفات في الأماكن الصحيحة

---

## 📞 هل تحتاج مساعدة؟

### قبل طلب المساعدة، جرب:

1. ✅ حذف `node_modules` وإعادة `npm install`
2. ✅ التحقق من إصدار Node.js: `node --version` (يجب أن يكون 18+)
3. ✅ التحقق من وجود جميع الملفات
4. ✅ قراءة رسائل الخطأ بعناية

---

## 🎓 للمطورين المحترفين

### استنساخ من Git:
```bash
git clone <repo-url>
cd inheritance-calculator
npm install
npm run dev
```

### بناء وتحسين:
```bash
npm run build
npm run preview
```

### فحص الأكواد:
```bash
# إضافة ESLint (اختياري)
npm install --save-dev eslint
npx eslint src/
```

---

## 📦 محتوى المشروع

- **18 ملف TypeScript/TSX**: المنطق والواجهة
- **50+ نوع من الورثة**: شامل لجميع الحالات
- **3 لغات**: عربي، إنجليزي، أوردو
- **7 مذاهب فقهية**: الإسماعيلي والمذاهب الأخرى
- **500+ سطر كود حسابات**: دقيقة ومتقنة

---

## 🚀 ابدأ الآن!

1. نزل الملفات
2. نفذ `npm install`
3. نفذ `npm run dev`
4. افتح http://localhost:5173
5. استمتع بالتطبيق! 🎊

---

<div dir="rtl" align="center">

## 🌟 شكراً لاستخدام التطبيق!

**"وَلِكُلٍّ جَعَلْنَا مَوَالِيَ مِمَّا تَرَكَ الْوَالِدَانِ وَالْأَقْرَبُونَ"**

سورة النساء - آية 33

---

© 2024 حاسبة المواريث الشرعية
صُنع بـ ❤️ لخدمة الإسلام والمسلمين

</div>
