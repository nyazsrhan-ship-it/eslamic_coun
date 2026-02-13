#!/usr/bin/env node

/**
 * مُنشئ مشروع حاسبة المواريث الشرعية
 * Islamic Inheritance Calculator Project Generator
 * 
 * لتشغيل هذا الملف:
 * node create-project.js
 */

const fs = require('fs');
const path = require('path');

console.log('🕌 بدء إنشاء مشروع حاسبة المواريث الشرعية...\n');

// إنشاء المجلدات
const folders = [
  'src',
  'src/data',
  'src/utils',
  'src/components',
  'public'
];

folders.forEach(folder => {
  if (!fs.existsSync(folder)) {
    fs.mkdirSync(folder, { recursive: true });
    console.log(`✅ تم إنشاء المجلد: ${folder}`);
  }
});

// الملفات ومحتوياتها
const files = {
  'package.json': `{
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
}`,

  'tsconfig.json': `{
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
}`,

  'tsconfig.node.json': `{
  "compilerOptions": {
    "composite": true,
    "skipLibCheck": true,
    "module": "ESNext",
    "moduleResolution": "bundler",
    "allowSyntheticDefaultImports": true
  },
  "include": ["vite.config.ts"]
}`,

  'vite.config.ts': `import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
})`,

  'postcss.config.js': `export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}`,

  'tailwind.config.js': `/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}`,

  'index.html': `<!doctype html>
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
</html>`,

  '.gitignore': `# Logs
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
*.sw?`,

  'README.md': `# 🕌 حاسبة المواريث الشرعية - المذهب الإسماعيلي

## 📖 نظرة عامة

تطبيق ويب شامل واحترافي لحساب المواريث الشرعية وفق المذهب الإسماعيلي، مع دعم أكثر من 50 نوعاً من الورثة و7 مذاهب فقهية.

## ✨ المزايا

- ⚖️ **حسابات دقيقة** وفق المذهب الإسماعيلي
- 👥 **50+ نوع من الورثة** - من الزوجين إلى أبعد الأقارب
- 🌍 **3 لغات** - العربية، الإنجليزية، الأوردو
- 📊 **نتائج تفصيلية** مع النسب والمبالغ والمساحات
- 💾 **حفظ تلقائي** في المتصفح
- 🖨️ **إمكانية الطباعة** بتنسيق احترافي
- 📱 **متجاوب** لجميع الأجهزة

## 🚀 التثبيت والتشغيل

### المتطلبات
- Node.js (النسخة 16 أو أحدث)
- npm أو yarn

### التثبيت

\`\`\`bash
# تثبيت المكتبات
npm install

# تشغيل التطبيق في وضع التطوير
npm run dev

# بناء التطبيق للإنتاج
npm run build

# معاينة البناء
npm run preview
\`\`\`

## 📁 هيكل المشروع

\`\`\`
├── src/
│   ├── data/
│   │   ├── conditions.ts      # الثوابت وأنواع الورثة
│   │   └── translations.ts    # الترجمات
│   ├── utils/
│   │   ├── ismailiCalculator.ts  # محرك الحسابات
│   │   └── cn.ts              # دوال مساعدة
│   ├── components/
│   │   ├── Tabs.tsx           # التبويبات
│   │   ├── DeceasedForm.tsx   # نموذج المتوفى
│   │   ├── HeirsForm.tsx      # نموذج الورثة
│   │   └── ResultsView.tsx    # عرض النتائج
│   ├── App.tsx                # التطبيق الرئيسي
│   ├── main.tsx               # نقطة الدخول
│   └── index.css              # الأنماط
└── index.html
\`\`\`

## 📚 أنواع الورثة المدعومة

### الفئات الرئيسية (9 فئات):
1. **الزوجية** - زوج، زوجة
2. **الوالدان** - أب، أم
3. **الأجداد والجدات** - 6 أنواع
4. **الأبناء والبنات** - أبناء، بنات
5. **الأحفاد** - 6 أنواع
6. **الإخوة والأخوات** - 6 أنواع
7. **أبناء الإخوة والأخوات** - 7 أنواع
8. **الأعمام والعمات** - 6 أنواع
9. **الأخوال والخالات** - 4 أنواع

**المجموع: 50+ نوع من الورثة**

## 🎯 كيفية الاستخدام

1. **إدخال بيانات المتوفى** - الاسم، الجنس، الديانة، المذهب، المبلغ، المساحة
2. **إضافة الورثة** - اختر نوع الوريث وأدخل الاسم والديانة
3. **حساب المواريث** - اضغط على زر "احسب المواريث"
4. **عرض النتائج** - شاهد التفاصيل الكاملة
5. **الطباعة** - اطبع أو احفظ النتائج

## 🔒 الخصوصية والأمان

- جميع البيانات محلية (لا ترسل لأي خادم)
- الحفظ في LocalStorage بالمتصفح فقط
- لا توجد معلومات شخصية تُجمع

## 📄 الترخيص

هذا المشروع مفتوح المصدر ومتاح للجميع.

## 🤝 المساهمة

نرحب بجميع المساهمات لتحسين التطبيق!

---

**© 2024 حاسبة المواريث الشرعية - نسأل الله أن ينفع بهذا العمل**
`
};

// كتابة الملفات
let createdCount = 0;
Object.entries(files).forEach(([filename, content]) => {
  fs.writeFileSync(filename, content, 'utf8');
  console.log(`✅ تم إنشاء الملف: ${filename}`);
  createdCount++;
});

console.log(`\n✅ تم إنشاء ${createdCount} ملف من ملفات الإعدادات\n`);

// الآن نحتاج إلى قراءة الملفات من المشروع الحالي ونسخها
console.log('📋 الخطوات التالية:\n');
console.log('1️⃣  قم بتشغيل: npm install');
console.log('2️⃣  انسخ ملفات src من المشروع الأصلي');
console.log('3️⃣  قم بتشغيل: npm run dev\n');

console.log('🎉 تم إنشاء هيكل المشروع بنجاح!\n');
console.log('📁 الملفات المتبقية التي يجب نسخها:');
console.log('   - src/main.tsx');
console.log('   - src/App.tsx');
console.log('   - src/index.css');
console.log('   - src/data/conditions.ts');
console.log('   - src/data/translations.ts');
console.log('   - src/utils/ismailiCalculator.ts');
console.log('   - src/utils/cn.ts');
console.log('   - src/components/Tabs.tsx');
console.log('   - src/components/DeceasedForm.tsx');
console.log('   - src/components/HeirsForm.tsx');
console.log('   - src/components/ResultsView.tsx');
