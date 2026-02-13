import { HeirType, MadhhabType } from './conditions';

export type Language = 'ar' | 'en' | 'ur';

interface Translations {
  [key: string]: {
    ar: string;
    en: string;
    ur: string;
  };
}

export const translations: Translations = {
  // عنوان التطبيق
  appTitle: {
    ar: 'حاسبة المواريث الشرعية',
    en: 'Islamic Inheritance Calculator',
    ur: 'میراث کا شرعی حساب',
  },
  subtitle: {
    ar: 'حساب دقيق للمواريث حسب المذهب الإسماعيلي والمذاهب الأخرى',
    en: 'Accurate inheritance calculation according to Ismaili and other schools',
    ur: 'اسماعیلی اور دیگر مکاتب کے مطابق میراث کی درست حساب کتاب',
  },
  
  // التبويبات
  tabDeceased: {
    ar: 'بيانات المتوفى',
    en: 'Deceased Information',
    ur: 'متوفی کی معلومات',
  },
  tabHeirs: {
    ar: 'بيانات الورثة',
    en: 'Heirs Information',
    ur: 'وارثوں کی معلومات',
  },
  tabResults: {
    ar: 'النتائج',
    en: 'Results',
    ur: 'نتائج',
  },
  
  // بيانات المتوفى
  deceasedName: {
    ar: 'اسم المتوفى/المتوفاة',
    en: 'Name of Deceased',
    ur: 'متوفی کا نام',
  },
  gender: {
    ar: 'الجنس',
    en: 'Gender',
    ur: 'جنس',
  },
  male: {
    ar: 'ذكر',
    en: 'Male',
    ur: 'مرد',
  },
  female: {
    ar: 'أنثى',
    en: 'Female',
    ur: 'عورت',
  },
  religion: {
    ar: 'الديانة',
    en: 'Religion',
    ur: 'مذہب',
  },
  muslim: {
    ar: 'مسلم',
    en: 'Muslim',
    ur: 'مسلمان',
  },
  nonMuslim: {
    ar: 'غير مسلم',
    en: 'Non-Muslim',
    ur: 'غیر مسلم',
  },
  madhhab: {
    ar: 'المذهب الفقهي',
    en: 'School of Thought',
    ur: 'فقہی مکتبہ',
  },
  totalAmount: {
    ar: 'المبلغ الإجمالي',
    en: 'Total Amount',
    ur: 'کل رقم',
  },
  totalArea: {
    ar: 'المساحة الإجمالية (م²)',
    en: 'Total Area (m²)',
    ur: 'کل رقبہ (مربع میٹر)',
  },
  
  // المذاهب
  ismaili: {
    ar: 'الإسماعيلي',
    en: 'Ismaili',
    ur: 'اسماعیلی',
  },
  sunniHanafi: {
    ar: 'السني الحنفي',
    en: 'Sunni Hanafi',
    ur: 'سنی حنفی',
  },
  sunniMaliki: {
    ar: 'السني المالكي',
    en: 'Sunni Maliki',
    ur: 'سنی مالکی',
  },
  sunniShafii: {
    ar: 'السني الشافعي',
    en: 'Sunni Shafi\'i',
    ur: 'سنی شافعی',
  },
  sunniHanbali: {
    ar: 'السني الحنبلي',
    en: 'Sunni Hanbali',
    ur: 'سنی حنبلی',
  },
  shiaIthnaAshari: {
    ar: 'الشيعي الإثني عشري',
    en: 'Shia Ithna Ashari',
    ur: 'شیعہ اثنا عشری',
  },
  shiaZaidi: {
    ar: 'الشيعي الزيدي',
    en: 'Shia Zaidi',
    ur: 'شیعہ زیدی',
  },
  
  // أنواع الورثة
  husband: {
    ar: 'الزوج',
    en: 'Husband',
    ur: 'شوہر',
  },
  wife: {
    ar: 'الزوجة',
    en: 'Wife',
    ur: 'بیوی',
  },
  father: {
    ar: 'الأب',
    en: 'Father',
    ur: 'والد',
  },
  mother: {
    ar: 'الأم',
    en: 'Mother',
    ur: 'والدہ',
  },
  son: {
    ar: 'الابن',
    en: 'Son',
    ur: 'بیٹا',
  },
  daughter: {
    ar: 'البنت',
    en: 'Daughter',
    ur: 'بیٹی',
  },
  
  // الأجداد والجدات
  grandfatherFatherSide: {
    ar: 'الجد لأب',
    en: 'Paternal Grandfather',
    ur: 'دادا',
  },
  grandfatherMotherSide: {
    ar: 'الجد لأم',
    en: 'Maternal Grandfather',
    ur: 'نانا',
  },
  grandmotherFatherSide: {
    ar: 'الجدة لأب',
    en: 'Paternal Grandmother',
    ur: 'دادی',
  },
  grandmotherMotherSide: {
    ar: 'الجدة لأم',
    en: 'Maternal Grandmother',
    ur: 'نانی',
  },
  greatGrandfatherFatherSide: {
    ar: 'جد الأب',
    en: 'Great Grandfather (Father\'s Side)',
    ur: 'پڑدادا',
  },
  greatGrandmotherFatherSide: {
    ar: 'جدة الأب',
    en: 'Great Grandmother (Father\'s Side)',
    ur: 'پڑدادی',
  },
  
  // أولاد الأبناء
  sonOfSon: {
    ar: 'ابن الابن',
    en: 'Son\'s Son',
    ur: 'پوتا',
  },
  daughterOfSon: {
    ar: 'بنت الابن',
    en: 'Son\'s Daughter',
    ur: 'پوتی',
  },
  sonOfSonOfSon: {
    ar: 'ابن ابن الابن',
    en: 'Son\'s Son\'s Son',
    ur: 'پڑپوتا',
  },
  daughterOfSonOfSon: {
    ar: 'بنت ابن الابن',
    en: 'Son\'s Son\'s Daughter',
    ur: 'پڑپوتی',
  },
  
  // أولاد البنات
  sonOfDaughter: {
    ar: 'ابن البنت',
    en: 'Daughter\'s Son',
    ur: 'نواسا',
  },
  daughterOfDaughter: {
    ar: 'بنت البنت',
    en: 'Daughter\'s Daughter',
    ur: 'نواسی',
  },
  
  // الإخوة والأخوات
  fullBrother: {
    ar: 'الأخ الشقيق',
    en: 'Full Brother',
    ur: 'سگا بھائی',
  },
  fullSister: {
    ar: 'الأخت الشقيقة',
    en: 'Full Sister',
    ur: 'سگی بہن',
  },
  paternalBrother: {
    ar: 'الأخ لأب',
    en: 'Paternal Brother',
    ur: 'علاتی بھائی',
  },
  paternalSister: {
    ar: 'الأخت لأب',
    en: 'Paternal Sister',
    ur: 'علاتی بہن',
  },
  maternalBrother: {
    ar: 'الأخ لأم',
    en: 'Maternal Brother',
    ur: 'اخیافی بھائی',
  },
  maternalSister: {
    ar: 'الأخت لأم',
    en: 'Maternal Sister',
    ur: 'اخیافی بہن',
  },
  
  // أبناء الإخوة
  sonOfFullBrother: {
    ar: 'ابن الأخ الشقيق',
    en: 'Full Brother\'s Son',
    ur: 'بھتیجا (سگا)',
  },
  daughterOfFullBrother: {
    ar: 'بنت الأخ الشقيق',
    en: 'Full Brother\'s Daughter',
    ur: 'بھتیجی (سگا)',
  },
  sonOfSonOfFullBrother: {
    ar: 'ابن ابن الأخ الشقيق',
    en: 'Full Brother\'s Son\'s Son',
    ur: 'بھتیجے کا بیٹا',
  },
  sonOfPaternalBrother: {
    ar: 'ابن الأخ لأب',
    en: 'Paternal Brother\'s Son',
    ur: 'بھتیجا (علاتی)',
  },
  daughterOfPaternalBrother: {
    ar: 'بنت الأخ لأب',
    en: 'Paternal Brother\'s Daughter',
    ur: 'بھتیجی (علاتی)',
  },
  
  // أبناء الأخوات
  sonOfFullSister: {
    ar: 'ابن الأخت الشقيقة',
    en: 'Full Sister\'s Son',
    ur: 'بھانجا (سگا)',
  },
  daughterOfFullSister: {
    ar: 'بنت الأخت الشقيقة',
    en: 'Full Sister\'s Daughter',
    ur: 'بھانجی (سگا)',
  },
  
  // الأعمام والعمات
  paternalUncleFull: {
    ar: 'العم الشقيق',
    en: 'Paternal Uncle (Full)',
    ur: 'چچا (سگا)',
  },
  paternalUnclePaternal: {
    ar: 'العم لأب',
    en: 'Paternal Uncle (Father\'s Side)',
    ur: 'چچا (علاتی)',
  },
  paternalAuntFull: {
    ar: 'العمة الشقيقة',
    en: 'Paternal Aunt (Full)',
    ur: 'پھوپھی (سگی)',
  },
  paternalAuntPaternal: {
    ar: 'العمة لأب',
    en: 'Paternal Aunt (Father\'s Side)',
    ur: 'پھوپھی (علاتی)',
  },
  paternalAuntMaternal: {
    ar: 'العمة لأم',
    en: 'Paternal Aunt (Mother\'s Side)',
    ur: 'پھوپھی (اخیافی)',
  },
  
  // أبناء الأعمام
  sonOfPaternalUncleFull: {
    ar: 'ابن العم الشقيق',
    en: 'Paternal Uncle\'s Son (Full)',
    ur: 'چچا زاد بھائی',
  },
  sonOfPaternalUnclePaternal: {
    ar: 'ابن العم لأب',
    en: 'Paternal Uncle\'s Son (Father\'s Side)',
    ur: 'چچا زاد بھائی (علاتی)',
  },
  daughterOfPaternalUncle: {
    ar: 'بنت العم',
    en: 'Paternal Uncle\'s Daughter',
    ur: 'چچا زاد بہن',
  },
  
  // الأخوال والخالات
  maternalUncle: {
    ar: 'الخال',
    en: 'Maternal Uncle',
    ur: 'ماموں',
  },
  maternalAunt: {
    ar: 'الخالة',
    en: 'Maternal Aunt',
    ur: 'خالہ',
  },
  sonOfMaternalUncle: {
    ar: 'ابن الخال',
    en: 'Maternal Uncle\'s Son',
    ur: 'ماموں زاد بھائی',
  },
  sonOfMaternalAunt: {
    ar: 'ابن الخالة',
    en: 'Maternal Aunt\'s Son',
    ur: 'خالہ زاد بھائی',
  },
  
  // أقارب بعيدون
  greatUnclePaternal: {
    ar: 'عم الأب',
    en: 'Great Uncle (Paternal)',
    ur: 'تایا',
  },
  greatUncleMaternal: {
    ar: 'خال الأب',
    en: 'Father\'s Maternal Uncle',
    ur: 'والد کا ماموں',
  },
  greatAuntPaternal: {
    ar: 'عمة الأب',
    en: 'Great Aunt (Paternal)',
    ur: 'والد کی پھوپھی',
  },
  greatAuntMaternal: {
    ar: 'خالة الأم',
    en: 'Mother\'s Maternal Aunt',
    ur: 'والدہ کی خالہ',
  },
  
  // أزرار وعناصر التحكم
  next: {
    ar: 'التالي',
    en: 'Next',
    ur: 'اگلا',
  },
  previous: {
    ar: 'السابق',
    en: 'Previous',
    ur: 'پچھلا',
  },
  calculate: {
    ar: 'احسب المواريث',
    en: 'Calculate Inheritance',
    ur: 'میراث کا حساب لگائیں',
  },
  print: {
    ar: 'طباعة',
    en: 'Print',
    ur: 'پرنٹ کریں',
  },
  reset: {
    ar: 'إعادة تعيين',
    en: 'Reset',
    ur: 'دوبارہ ترتیب دیں',
  },
  addHeir: {
    ar: 'إضافة وريث',
    en: 'Add Heir',
    ur: 'وارث شامل کریں',
  },
  remove: {
    ar: 'إزالة',
    en: 'Remove',
    ur: 'ہٹائیں',
  },
  
  // فئات الورثة
  spousesCategory: {
    ar: 'الزوجية',
    en: 'Spouses',
    ur: 'شادی شدہ',
  },
  parentsCategory: {
    ar: 'الوالدان',
    en: 'Parents',
    ur: 'والدین',
  },
  grandparentsCategory: {
    ar: 'الأجداد والجدات',
    en: 'Grandparents',
    ur: 'دادا دادی نانا نانی',
  },
  childrenCategory: {
    ar: 'الأبناء والبنات',
    en: 'Children',
    ur: 'اولاد',
  },
  grandchildrenCategory: {
    ar: 'الأحفاد',
    en: 'Grandchildren',
    ur: 'پوتے پوتیاں',
  },
  siblingsCategory: {
    ar: 'الإخوة والأخوات',
    en: 'Siblings',
    ur: 'بھائی بہن',
  },
  nephewsNiecesCategory: {
    ar: 'أبناء الإخوة والأخوات',
    en: 'Nephews & Nieces',
    ur: 'بھتیجے بھتیجیاں',
  },
  unclesAuntsCategory: {
    ar: 'الأعمام والعمات والأخوال والخالات',
    en: 'Uncles & Aunts',
    ur: 'چچا پھوپھی ماموں خالہ',
  },
  distantRelativesCategory: {
    ar: 'الأقارب البعيدون',
    en: 'Distant Relatives',
    ur: 'دور کے رشتہ دار',
  },
  
  // النتائج
  heirName: {
    ar: 'اسم الوريث',
    en: 'Heir Name',
    ur: 'وارث کا نام',
  },
  relationship: {
    ar: 'القرابة',
    en: 'Relationship',
    ur: 'رشتہ',
  },
  share: {
    ar: 'النصيب',
    en: 'Share',
    ur: 'حصہ',
  },
  percentage: {
    ar: 'النسبة المئوية',
    en: 'Percentage',
    ur: 'فیصد',
  },
  amount: {
    ar: 'المبلغ',
    en: 'Amount',
    ur: 'رقم',
  },
  area: {
    ar: 'المساحة',
    en: 'Area',
    ur: 'رقبہ',
  },
  notes: {
    ar: 'ملاحظات',
    en: 'Notes',
    ur: 'نوٹس',
  },
  
  // الملاحظات والتنبيهات
  noHeirs: {
    ar: 'لا يوجد ورثة',
    en: 'No heirs',
    ur: 'کوئی وارث نہیں',
  },
  pleaseAddHeirs: {
    ar: 'الرجاء إضافة ورثة للحساب',
    en: 'Please add heirs to calculate',
    ur: 'حساب کے لیے وارث شامل کریں',
  },
  totalDistributed: {
    ar: 'المجموع الموزع',
    en: 'Total Distributed',
    ur: 'کل تقسیم شدہ',
  },
  remainder: {
    ar: 'الباقي',
    en: 'Remainder',
    ur: 'باقی',
  },
  awlCase: {
    ar: 'حالة عول',
    en: 'Awl Case',
    ur: 'عول کی صورت',
  },
  raddCase: {
    ar: 'حالة رد',
    en: 'Radd Case',
    ur: 'رد کی صورت',
  },
  
  // ملاحظات شرعية
  fixedShare: {
    ar: 'نصيب مفروض',
    en: 'Fixed share',
    ur: 'مقررہ حصہ',
  },
  asaba: {
    ar: 'عصبة',
    en: 'Residuary',
    ur: 'عصبہ',
  },
  radd: {
    ar: 'رد',
    en: 'Return',
    ur: 'رد',
  },
  nonMuslimNoInheritance: {
    ar: 'لا يرث لأنه غير مسلم',
    en: 'Does not inherit (non-Muslim)',
    ur: 'وراثت نہیں ملتی (غیر مسلم)',
  },
  maleDoubleFemale: {
    ar: 'للذكر مثل حظ الأنثيين',
    en: 'Male receives double of female',
    ur: 'مرد کو عورت سے دگنا ملتا ہے',
  },
};

// دالة للحصول على الترجمة
export function t(key: string, lang: Language = 'ar'): string {
  return translations[key]?.[lang] || key;
}

// دالة للحصول على اسم نوع الوريث
export function getHeirTypeName(type: HeirType, lang: Language = 'ar'): string {
  return t(type, lang);
}

// دالة للحصول على اسم المذهب
export function getMadhhabName(madhhab: MadhhabType, lang: Language = 'ar'): string {
  return t(madhhab, lang);
}

// تنسيق الأرقام حسب اللغة
export function formatNumber(num: number, lang: Language = 'ar', decimals: number = 2): string {
  const formatted = num.toFixed(decimals);
  
  if (lang === 'ar') {
    // تحويل الأرقام الإنجليزية إلى أرقام عربية هندية
    return formatted.replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[parseInt(d)]);
  } else if (lang === 'ur') {
    // تحويل الأرقام الإنجليزية إلى أرقام أردية
    return formatted.replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[parseInt(d)]);
  }
  
  return formatted;
}
