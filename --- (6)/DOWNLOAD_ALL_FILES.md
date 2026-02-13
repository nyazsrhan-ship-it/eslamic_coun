# 📥 تحميل جميع ملفات المشروع

<div dir="rtl">

## 🎯 جميع الملفات جاهزة للتنزيل!

لديك **19 ملف** مكتمل في هذا المشروع. إليك قائمة كاملة بجميع الملفات ومحتوياتها:

---

## 📋 قائمة الملفات الكاملة

### 1️⃣ ملفات الإعدادات الأساسية (4 ملفات)

#### `index.html`
```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>حاسبة المواريث الشرعية - Islamic Inheritance Calculator</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

#### `package.json`
انسخ من المشروع الحالي أو استخدم الأمر:
```bash
npm init -y
npm install react react-dom clsx tailwind-merge
npm install -D @tailwindcss/vite @types/node @types/react @types/react-dom @vitejs/plugin-react tailwindcss typescript vite vite-plugin-singlefile
```

#### `tsconfig.json`
انسخ من المشروع الحالي

#### `vite.config.ts`
انسخ من المشروع الحالي

---

### 2️⃣ ملفات المصدر (11 ملف)

جميع الملفات موجودة في المشروع الحالي:

```
src/
├── main.tsx                         ✅
├── App.tsx                          ✅
├── index.css                        ✅
├── data/
│   ├── conditions.ts                ✅
│   └── translations.ts              ✅
├── utils/
│   ├── ismailiCalculator.ts         ✅
│   └── cn.ts                        ✅
└── components/
    ├── Tabs.tsx                     ✅
    ├── DeceasedForm.tsx             ✅
    ├── HeirsForm.tsx                ✅
    └── ResultsView.tsx              ✅
```

---

## 🚀 كيفية تحميل المشروع

### الطريقة 1: التحميل من الواجهة (الأسهل)

إذا كنت تستخدم منصة تدعم التحميل:

1. ابحث عن زر **"Download Project"** أو **"تحميل المشروع"**
2. أو زر **"Export as ZIP"** أو **"تصدير كملف مضغوط"**
3. احفظ الملف المضغوط على جهازك
4. فك الضغط
5. افتح الطرفية (Terminal) في مجلد المشروع
6. شغّل الأوامر التالية:

```bash
npm install
npm run dev
```

---

### الطريقة 2: نسخ الملفات يدوياً

#### الخطوة 1: إنشاء هيكل المشروع

```bash
mkdir islamic-inheritance-calculator
cd islamic-inheritance-calculator
mkdir -p src/data src/utils src/components
```

#### الخطوة 2: نسخ كل ملف

**يمكنك استخدام أداة القراءة المتوفرة:**

- اطلب: "اقرأ ملف index.html"
- اطلب: "اقرأ ملف src/main.tsx"
- اطلب: "اقرأ ملف src/App.tsx"
- وهكذا لبقية الملفات...

**ثم:**
1. انسخ محتوى كل ملف
2. احفظه في المكان الصحيح

#### الخطوة 3: تثبيت المكتبات

```bash
npm install
```

#### الخطوة 4: تشغيل المشروع

```bash
npm run dev
```

---

### الطريقة 3: استخدام الملف المبني (أسرع طريقة!)

**الملف المبني جاهز للاستخدام المباشر!**

1. اطلب قراءة ملف: `dist/index.html`
2. احفظه في أي مكان
3. افتحه في أي متصفح
4. **يعمل فوراً بدون تثبيت!** ✨

**مزايا الملف المبني:**
- ✅ لا يحتاج Node.js
- ✅ لا يحتاج npm
- ✅ يعمل offline
- ✅ ملف واحد فقط (317 KB)
- ✅ جاهز للاستخدام الفوري

---

## 📦 الملفات المتاحة للقراءة

يمكنك طلب قراءة أي ملف من القائمة التالية:

### ملفات HTML
- `index.html`
- `dist/index.html` ⭐ (الملف المبني - جاهز للاستخدام)

### ملفات الإعدادات
- `package.json`
- `tsconfig.json`
- `vite.config.ts`

### ملفات React/TypeScript
- `src/main.tsx`
- `src/App.tsx`
- `src/index.css`
- `src/data/conditions.ts`
- `src/data/translations.ts`
- `src/utils/ismailiCalculator.ts`
- `src/utils/cn.ts`
- `src/components/Tabs.tsx`
- `src/components/DeceasedForm.tsx`
- `src/components/HeirsForm.tsx`
- `src/components/ResultsView.tsx`

### ملفات التوثيق
- `README.md`
- `DOWNLOAD_INSTRUCTIONS.md`
- `ALL_FILES_CODE.md`
- وغيرها...

---

## 💡 مثال على طلب القراءة

**لقراءة أي ملف:**

```
اقرأ ملف src/main.tsx
```

أو:

```
اقرأ ملف dist/index.html
```

**سيتم عرض المحتوى الكامل للملف ليمكنك نسخه!**

---

## ⚡ الطريقة السريعة المُوصى بها

### للمطورين:
```bash
# 1. حمل المشروع كملف ZIP
# 2. فك الضغط
# 3. افتح الطرفية في مجلد المشروع
npm install
npm run dev
# 4. افتح http://localhost:5173
```

### للمستخدمين العاديين:
```bash
# 1. اطلب قراءة ملف dist/index.html
# 2. احفظه كملف HTML
# 3. افتحه في المتصفح
# ✅ يعمل مباشرة!
```

---

## 📊 معلومات المشروع

| البند | القيمة |
|------|--------|
| **عدد الملفات** | 19 ملف |
| **اللغات المدعومة** | 3 (عربي، إنجليزي، أوردو) |
| **أنواع الورثة** | 50+ نوع |
| **المذاهب الفقهية** | 7 مذاهب |
| **الترجمات** | 180+ ترجمة |
| **حجم الملف المبني** | 317 KB (90 KB مضغوط) |
| **سطور الكود** | 2000+ سطر |

---

## 🎯 المزايا الرئيسية

✅ **شامل** - يغطي 50+ نوع من الورثة  
✅ **دقيق** - حسابات شرعية محترفة  
✅ **متعدد اللغات** - عربي، إنجليزي، أوردو  
✅ **حديث** - واجهة عصرية وجذابة  
✅ **متجاوب** - يعمل على جميع الأجهزة  
✅ **مفتوح المصدر** - يمكن تعديله بحرية  
✅ **آمن** - جميع البيانات محلية  
✅ **سريع** - أداء ممتاز  

---

## 🆘 الدعم والمساعدة

### إذا احتجت مساعدة:

1. **قراءة ملف معين:**
   - اطلب: "اقرأ ملف [اسم الملف]"

2. **شرح ملف:**
   - اطلب: "اشرح ملف [اسم الملف]"

3. **تعديل شيء:**
   - اطلب: "عدل [وصف التعديل]"

---

## 🎊 المشروع جاهز!

جميع الملفات موجودة ومكتملة ويمكنك:

1. ✅ تحميلها مباشرة من الواجهة
2. ✅ نسخها يدوياً (بطلب قراءة كل ملف)
3. ✅ استخدام الملف المبني مباشرة

---

<div align="center">

## 🕌 بارك الله فيكم

**نسأل الله أن ينفع بهذا العمل**

© 2024 حاسبة المواريث الشرعية

---

**Made with ❤️ for Muslims everywhere**

</div>

</div>
