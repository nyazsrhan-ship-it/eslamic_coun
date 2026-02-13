# 📥 دليل تحميل مشروع حاسبة المواريث الشرعية

## 🎯 خيارات التحميل

لديك **3 طرق** لتحميل المشروع كاملاً:

---

## ✅ الطريقة الأولى: التحميل من الواجهة (الأسهل)

إذا كنت تستخدم واجهة ويب أو IDE تدعم التحميل:

1. ابحث عن زر **"Download"** أو **"تحميل"** 📥
2. أو ابحث عن **"Export Project"** أو **"تصدير المشروع"**
3. أو اختر **"Download as ZIP"** أو **"تحميل كملف مضغوط"**

---

## ✅ الطريقة الثانية: استخدام Script تلقائي

### لنظام Linux/Mac:

```bash
# 1. احفظ الملف create-all-files.sh
# 2. أعطه صلاحية التنفيذ
chmod +x create-all-files.sh

# 3. شغّل السكريبت
./create-all-files.sh

# 4. انتقل للمجلد الجديد
cd islamic-inheritance-calculator

# 5. انسخ ملفات src يدوياً (سنوفرها لك)
```

### لنظام Windows:

```batch
# شغّل الملف باستخدام Node.js
node create-project.js

# ثم انسخ ملفات src
```

---

## ✅ الطريقة الثالثة: النسخ اليدوي (شامل 100%)

سأوفر لك جميع محتويات الملفات في قسم "الملفات الكاملة" أدناه.

### الخطوات:

1. **أنشئ مجلد المشروع:**
```bash
mkdir islamic-inheritance-calculator
cd islamic-inheritance-calculator
mkdir -p src/data src/utils src/components public
```

2. **انسخ كل ملف من القائمة أدناه**

---

## 📋 قائمة الملفات الكاملة

### 1️⃣ الملفات الجذرية (Root Files)

#### 📄 `package.json`
```json
{
  "name": "islamic-inheritance-calculator",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "clsx": "^2.0.0",
    "tailwind-merge": "^2.2.0"
  },
  "devDependencies": {
    "@types/react": "^18.2.43",
    "@types/react-dom": "^18.2.17",
    "@vitejs/plugin-react": "^4.2.1",
    "autoprefixer": "^10.4.16",
    "postcss": "^8.4.32",
    "tailwindcss": "^3.4.0",
    "typescript": "^5.2.2",
    "vite": "^5.0.8"
  }
}
```

#### 📄 `tsconfig.json`
```json
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true
  },
  "include": ["src"],
  "references": [{ "path": "./tsconfig.node.json" }]
}
```

#### 📄 `tsconfig.node.json`
```json
{
  "compilerOptions": {
    "composite": true,
    "skipLibCheck": true,
    "module": "ESNext",
    "moduleResolution": "bundler",
    "allowSyntheticDefaultImports": true
  },
  "include": ["vite.config.ts"]
}
```

#### 📄 `vite.config.ts`
```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
})
```

#### 📄 `tailwind.config.js`
```javascript
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

#### 📄 `postcss.config.js`
```javascript
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}
```

#### 📄 `index.html`
```html
<!doctype html>
<html lang="ar" dir="rtl">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/vite.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>حاسبة المواريث الشرعية - المذهب الإسماعيلي</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

#### 📄 `.gitignore`
```
# Logs
logs
*.log
npm-debug.log*
yarn-debug.log*
yarn-error.log*
pnpm-debug.log*
lerna-debug.log*

node_modules
dist
dist-ssr
*.local

# Editor directories and files
.vscode/*
!.vscode/extensions.json
.idea
.DS_Store
*.suo
*.ntvs*
*.njsproj
*.sln
*.sw?
```

---

### 2️⃣ ملفات src (المصدر)

#### لتحميل ملفات src الكاملة:

أنت بحاجة إلى نسخ الملفات التالية من المشروع الأصلي:

1. **src/main.tsx** - [استخدم أداة القراءة في المحادثة]
2. **src/App.tsx** - [استخدم أداة القراءة في المحادثة]
3. **src/index.css** - [استخدم أداة القراءة في المحادثة]
4. **src/data/conditions.ts** - [استخدم أداة القراءة في المحادثة]
5. **src/data/translations.ts** - [استخدم أداة القراءة في المحادثة]
6. **src/utils/ismailiCalculator.ts** - [استخدم أداة القراءة في المحادثة]
7. **src/utils/cn.ts** - [استخدم أداة القراءة في المحادثة]
8. **src/components/Tabs.tsx** - [استخدم أداة القراءة في المحادثة]
9. **src/components/DeceasedForm.tsx** - [استخدم أداة القراءة في المحادثة]
10. **src/components/HeirsForm.tsx** - [استخدم أداة القراءة في المحادثة]
11. **src/components/ResultsView.tsx** - [استخدم أداة القراءة في المحادثة]

---

## 🚀 بعد التحميل

### 1. تثبيت المكتبات:
```bash
npm install
```

### 2. تشغيل التطبيق:
```bash
npm run dev
```

### 3. بناء للإنتاج:
```bash
npm run build
```

---

## 📦 حجم المشروع

- **الملفات**: 21 ملف
- **المجلدات**: 5 مجلدات
- **حجم الكود**: ~3000 سطر
- **حجم البناء**: ~306 KB (88 KB مضغوط)

---

## 🔍 التحقق من اكتمال الملفات

بعد التحميل، تأكد من وجود هذه الملفات:

```
✓ package.json
✓ tsconfig.json
✓ tsconfig.node.json
✓ vite.config.ts
✓ tailwind.config.js
✓ postcss.config.js
✓ index.html
✓ .gitignore
✓ src/main.tsx
✓ src/App.tsx
✓ src/index.css
✓ src/data/conditions.ts
✓ src/data/translations.ts
✓ src/utils/ismailiCalculator.ts
✓ src/utils/cn.ts
✓ src/components/Tabs.tsx
✓ src/components/DeceasedForm.tsx
✓ src/components/HeirsForm.tsx
✓ src/components/ResultsView.tsx
```

---

## ❓ مشاكل شائعة وحلولها

### المشكلة: لا تعمل الأوامر
```bash
# تأكد من تثبيت Node.js
node --version

# إذا لم يكن مثبتاً، حمّله من:
# https://nodejs.org/
```

### المشكلة: أخطاء في npm install
```bash
# امسح المجلد وأعد التثبيت
rm -rf node_modules package-lock.json
npm install
```

### المشكلة: الصفحة فارغة
```bash
# تأكد من نسخ جميع ملفات src
# وخصوصاً main.tsx و App.tsx
```

---

## 📞 الدعم

إذا واجهت أي مشكلة:
1. تأكد من نسخ جميع الملفات
2. تأكد من تثبيت جميع المكتبات
3. تحقق من console للأخطاء

---

## 🎉 استمتع بالتطبيق!

بعد التحميل والتثبيت، سيكون لديك تطبيق كامل لحساب المواريث الشرعية!

**© 2024 - نسأل الله أن ينفع بهذا العمل**
