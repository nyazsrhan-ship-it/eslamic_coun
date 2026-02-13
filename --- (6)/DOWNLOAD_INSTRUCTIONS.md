# 📥 تعليمات تنزيل ملفات التطبيق

## 🎯 ملخص المشروع

**اسم المشروع**: حاسبة المواريث الشرعية - المذهب الإسماعيلي  
**النوع**: تطبيق ويب React + TypeScript + Tailwind CSS  
**الحجم المبني**: ~306 KB (HTML واحد)  
**اللغات المدعومة**: العربية، الإنجليزية، الأوردو

---

## 📋 قائمة الملفات الكاملة

### 1. الملفات الأساسية (4 ملفات)
- ✅ `index.html`
- ✅ `package.json`
- ✅ `tsconfig.json`
- ✅ `vite.config.ts`

### 2. ملفات المصدر - src/ (12 ملف)
- ✅ `src/main.tsx`
- ✅ `src/App.tsx`
- ✅ `src/index.css`
- ✅ `src/data/conditions.ts`
- ✅ `src/data/translations.ts`
- ✅ `src/utils/ismailiCalculator.ts`
- ✅ `src/utils/cn.ts`
- ✅ `src/components/Tabs.tsx`
- ✅ `src/components/DeceasedForm.tsx`
- ✅ `src/components/HeirsForm.tsx`
- ✅ `src/components/ResultsView.tsx`

### 3. ملفات التوثيق (2 ملف)
- ✅ `README.md`
- ✅ `DOWNLOAD_INSTRUCTIONS.md` (هذا الملف)

**المجموع**: 18 ملف

---

## 🚀 طريقة التنزيل والتشغيل

### الطريقة 1: استخدام Git

```bash
# استنساخ المشروع (إذا كان على GitHub)
git clone [رابط المشروع]
cd inheritance-calculator

# تثبيت المكتبات
npm install

# تشغيل المشروع
npm run dev
```

### الطريقة 2: النسخ اليدوي

1. **إنشاء مجلد المشروع**:
```bash
mkdir inheritance-calculator
cd inheritance-calculator
```

2. **إنشاء البنية التحتية**:
```bash
mkdir -p src/data src/utils src/components
```

3. **نسخ الملفات** (انظر القسم التالي)

4. **تثبيت المكتبات**:
```bash
npm install
```

5. **تشغيل التطبيق**:
```bash
npm run dev
```

---

## 📂 البنية الكاملة للمشروع

```
inheritance-calculator/
│
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── README.md
├── DOWNLOAD_INSTRUCTIONS.md
│
├── src/
│   ├── main.tsx
│   ├── App.tsx
│   ├── index.css
│   │
│   ├── data/
│   │   ├── conditions.ts
│   │   └── translations.ts
│   │
│   ├── utils/
│   │   ├── ismailiCalculator.ts
│   │   └── cn.ts
│   │
│   └── components/
│       ├── Tabs.tsx
│       ├── DeceasedForm.tsx
│       ├── HeirsForm.tsx
│       └── ResultsView.tsx
│
└── dist/ (يتم إنشاؤه بعد البناء)
    └── index.html
```

---

## 📝 محتوى الملفات

### ملف: `package.json`

```json
{
  "name": "react-vite-tailwind",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "clsx": "2.1.1",
    "react": "19.2.3",
    "react-dom": "19.2.3",
    "tailwind-merge": "3.4.0"
  },
  "devDependencies": {
    "@tailwindcss/vite": "4.1.17",
    "@types/node": "^22.0.0",
    "@types/react": "19.2.7",
    "@types/react-dom": "19.2.3",
    "@vitejs/plugin-react": "5.1.1",
    "tailwindcss": "4.1.17",
    "typescript": "5.9.3",
    "vite": "7.2.4",
    "vite-plugin-singlefile": "2.3.0"
  }
}
```

---

### ملف: `index.html`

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

---

### ملف: `tsconfig.json`

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "types": ["node"],

    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx",

    "baseUrl": ".",
    "paths": {
      "@/*": ["src/*"]
    },

    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true
  },
  "include": ["src", "vite.config.ts"]
}
```

---

### ملف: `vite.config.ts`

```typescript
import path from "path";
import { fileURLToPath } from "url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { viteSingleFile } from "vite-plugin-singlefile";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default defineConfig({
  plugins: [react(), tailwindcss(), viteSingleFile()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
});
```

---

## 💡 ملاحظات هامة

### المكتبات المطلوبة:
- **React 19** - أحدث إصدار
- **TypeScript 5.9** - للنوع الآمن
- **Vite 7** - أداة بناء سريعة
- **Tailwind CSS 4** - إطار عمل CSS
- **vite-plugin-singlefile** - لإنشاء ملف HTML واحد

### متطلبات النظام:
- **Node.js**: الإصدار 18 أو أحدث
- **npm**: الإصدار 9 أو أحدث
- **نظام التشغيل**: Windows / macOS / Linux

---

## 🔧 الأوامر المتاحة

```bash
# تطوير (مع Hot Reload)
npm run dev

# بناء للإنتاج
npm run build

# معاينة النسخة المبنية
npm run preview
```

---

## 📊 حجم الملفات

| الملف | الحجم التقريبي |
|------|----------------|
| conditions.ts | ~10 KB |
| translations.ts | ~15 KB |
| ismailiCalculator.ts | ~20 KB |
| App.tsx | ~18 KB |
| HeirsForm.tsx | ~12 KB |
| ResultsView.tsx | ~10 KB |
| DeceasedForm.tsx | ~8 KB |
| **المجموع (المصدر)** | **~100 KB** |
| **المجموع (مبني)** | **~306 KB** |

---

## 🌐 الوصول إلى الملفات

### طريقة 1: تنزيل من المستودع
إذا كان المشروع على GitHub:
1. اذهب إلى صفحة المشروع
2. اضغط على "Code" > "Download ZIP"
3. استخرج الملفات
4. افتح Terminal في المجلد
5. نفذ `npm install`

### طريقة 2: نسخ الملفات يدوياً
1. أنشئ الملفات كما هو موضح في البنية
2. انسخ المحتوى من الملفات الموجودة
3. احفظ كل ملف في المكان الصحيح
4. نفذ `npm install`

---

## ✅ التحقق من التثبيت الصحيح

بعد تنزيل وتثبيت المشروع، تحقق من:

```bash
# 1. التحقق من وجود الملفات
ls -la src/

# 2. التحقق من تثبيت المكتبات
npm list

# 3. محاولة البناء
npm run build

# 4. التحقق من النسخة المبنية
ls -lh dist/index.html
```

يجب أن ترى:
- ✅ جميع الملفات موجودة
- ✅ المكتبات مثبتة بدون أخطاء
- ✅ البناء ينجح
- ✅ ملف `dist/index.html` بحجم ~306 KB

---

## 🆘 حل المشاكل

### المشكلة: أخطاء في npm install
**الحل**:
```bash
rm -rf node_modules package-lock.json
npm install
```

### المشكلة: أخطاء في TypeScript
**الحل**:
```bash
npm install --save-dev @types/node @types/react @types/react-dom
```

### المشكلة: الخطوط العربية لا تظهر
**الحل**: تأكد من الاتصال بالإنترنت (الخطوط تُحمل من Google Fonts)

---

## 📞 للدعم

إذا واجهت أي مشكلة:
1. تأكد من تثبيت جميع المكتبات
2. تحقق من إصدارات Node.js و npm
3. راجع ملف README.md للمزيد من المعلومات
4. تأكد من نسخ جميع الملفات بشكل صحيح

---

## 🎉 الخطوات النهائية

بعد التثبيت الناجح:

1. **تشغيل التطبيق**:
```bash
npm run dev
```

2. **فتح المتصفح**:
```
http://localhost:5173
```

3. **البناء للإنتاج**:
```bash
npm run build
```

4. **فتح النسخة المبنية**:
```bash
# فتح dist/index.html في المتصفح
```

---

## 📚 مصادر إضافية

- [توثيق React](https://react.dev/)
- [توثيق Vite](https://vitejs.dev/)
- [توثيق Tailwind CSS](https://tailwindcss.com/)
- [توثيق TypeScript](https://www.typescriptlang.org/)

---

## 🏆 نصائح للنجاح

1. ✅ استخدم محرر نصوص مثل VS Code
2. ✅ ثبت إضافات TypeScript و Tailwind CSS
3. ✅ تأكد من الاتصال بالإنترنت عند التثبيت
4. ✅ استخدم Terminal حديث (PowerShell / Bash / Zsh)
5. ✅ اقرأ ملف README.md للتفاصيل الشرعية

---

<div dir="rtl" align="center">

## 🕌 بالتوفيق!

**"إِنَّ اللَّهَ يَأْمُرُكُمْ أَن تُؤَدُّوا الْأَمَانَاتِ إِلَىٰ أَهْلِهَا"**

النساء - آية 58

---

صُنع بـ ❤️ لخدمة المسلمين

© 2024 حاسبة المواريث الشرعية

</div>
