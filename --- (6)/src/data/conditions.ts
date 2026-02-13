// الثوابت والأنصبة الشرعية
export const SHARES = {
  HALF: 1 / 2,
  QUARTER: 1 / 4,
  EIGHTH: 1 / 8,
  THIRD: 1 / 3,
  TWO_THIRDS: 2 / 3,
  SIXTH: 1 / 6,
  THREE_QUARTERS: 3 / 4,
} as const;

// المذاهب الفقهية
export enum MadhhabType {
  ISMAILI = 'ismaili', // الإسماعيلي
  SUNNI_HANAFI = 'sunniHanafi', // السني الحنفي
  SUNNI_MALIKI = 'sunniMaliki', // السني المالكي
  SUNNI_SHAFII = 'sunniShafii', // السني الشافعي
  SUNNI_HANBALI = 'sunniHanbali', // السني الحنبلي
  SHIA_ITHNA_ASHARI = 'shiaIthnaAshari', // الشيعي الإثني عشري
  SHIA_ZAIDI = 'shiaZaidi', // الشيعي الزيدي
}

// أنواع الورثة - شامل لجميع الورثة
export enum HeirType {
  // الزوجية
  HUSBAND = 'husband', // الزوج
  WIFE = 'wife', // الزوجة
  
  // الأصول - الدرجة الأولى
  FATHER = 'father', // الأب
  MOTHER = 'mother', // الأم
  
  // الأصول - الدرجة الثانية (الأجداد)
  GRANDFATHER_FATHER_SIDE = 'grandfatherFatherSide', // الجد لأب
  GRANDFATHER_MOTHER_SIDE = 'grandfatherMotherSide', // الجد لأم
  GRANDMOTHER_FATHER_SIDE = 'grandmotherFatherSide', // الجدة لأب (أم الأب)
  GRANDMOTHER_MOTHER_SIDE = 'grandmotherMotherSide', // الجدة لأم (أم الأم)
  GREAT_GRANDFATHER_FATHER_SIDE = 'greatGrandfatherFatherSide', // جد الأب
  GREAT_GRANDMOTHER_FATHER_SIDE = 'greatGrandmotherFatherSide', // جدة الأب
  
  // الفروع - الدرجة الأولى
  SON = 'son', // الابن
  DAUGHTER = 'daughter', // البنت
  
  // الفروع - الدرجة الثانية (أولاد الأبناء)
  SON_OF_SON = 'sonOfSon', // ابن الابن
  DAUGHTER_OF_SON = 'daughterOfSon', // بنت الابن
  SON_OF_SON_OF_SON = 'sonOfSonOfSon', // ابن ابن الابن
  DAUGHTER_OF_SON_OF_SON = 'daughterOfSonOfSon', // بنت ابن الابن
  
  // الفروع - أولاد البنات
  SON_OF_DAUGHTER = 'sonOfDaughter', // ابن البنت
  DAUGHTER_OF_DAUGHTER = 'daughterOfDaughter', // بنت البنت
  
  // الحواشي - الإخوة الأشقاء
  FULL_BROTHER = 'fullBrother', // الأخ الشقيق
  FULL_SISTER = 'fullSister', // الأخت الشقيقة
  
  // الحواشي - الإخوة لأب
  PATERNAL_BROTHER = 'paternalBrother', // الأخ لأب
  PATERNAL_SISTER = 'paternalSister', // الأخت لأب
  
  // الحواشي - الإخوة لأم
  MATERNAL_BROTHER = 'maternalBrother', // الأخ لأم
  MATERNAL_SISTER = 'maternalSister', // الأخت لأم
  
  // أبناء الإخوة الأشقاء
  SON_OF_FULL_BROTHER = 'sonOfFullBrother', // ابن الأخ الشقيق
  DAUGHTER_OF_FULL_BROTHER = 'daughterOfFullBrother', // بنت الأخ الشقيق
  SON_OF_SON_OF_FULL_BROTHER = 'sonOfSonOfFullBrother', // ابن ابن الأخ الشقيق
  
  // أبناء الإخوة لأب
  SON_OF_PATERNAL_BROTHER = 'sonOfPaternalBrother', // ابن الأخ لأب
  DAUGHTER_OF_PATERNAL_BROTHER = 'daughterOfPaternalBrother', // بنت الأخ لأب
  
  // أبناء الأخوات
  SON_OF_FULL_SISTER = 'sonOfFullSister', // ابن الأخت الشقيقة
  DAUGHTER_OF_FULL_SISTER = 'daughterOfFullSister', // بنت الأخت الشقيقة
  
  // الأعمام والعمات (إخوة الأب)
  PATERNAL_UNCLE_FULL = 'paternalUncleFull', // العم الشقيق
  PATERNAL_UNCLE_PATERNAL = 'paternalUnclePaternal', // العم لأب
  PATERNAL_AUNT_FULL = 'paternalAuntFull', // العمة الشقيقة
  PATERNAL_AUNT_PATERNAL = 'paternalAuntPaternal', // العمة لأب
  PATERNAL_AUNT_MATERNAL = 'paternalAuntMaternal', // العمة لأم
  
  // أبناء الأعمام
  SON_OF_PATERNAL_UNCLE_FULL = 'sonOfPaternalUncleFull', // ابن العم الشقيق
  SON_OF_PATERNAL_UNCLE_PATERNAL = 'sonOfPaternalUnclePaternal', // ابن العم لأب
  DAUGHTER_OF_PATERNAL_UNCLE = 'daughterOfPaternalUncle', // بنت العم
  
  // الأخوال والخالات (إخوة الأم)
  MATERNAL_UNCLE = 'maternalUncle', // الخال
  MATERNAL_AUNT = 'maternalAunt', // الخالة
  SON_OF_MATERNAL_UNCLE = 'sonOfMaternalUncle', // ابن الخال
  SON_OF_MATERNAL_AUNT = 'sonOfMaternalAunt', // ابن الخالة
  
  // أعمام الأب وأعمام الأم
  GREAT_UNCLE_PATERNAL = 'greatUnclePaternal', // عم الأب
  GREAT_UNCLE_MATERNAL = 'greatUncleMaternal', // خال الأب
  GREAT_AUNT_PATERNAL = 'greatAuntPaternal', // عمة الأب
  GREAT_AUNT_MATERNAL = 'greatAuntMaternal', // خالة الأم
}

// جنس المتوفى
export enum DeceasedGender {
  MALE = 'male',
  FEMALE = 'female',
}

// الديانة
export enum Religion {
  MUSLIM = 'muslim',
  NON_MUSLIM = 'nonMuslim',
}

// بيانات المتوفى
export interface DeceasedData {
  name: string;
  gender: DeceasedGender;
  religion: Religion;
  madhhab: MadhhabType; // المذهب
  totalAmount: number;
  totalArea: number;
}

// بيانات الوريث
export interface Heir {
  id: string;
  type: HeirType;
  name: string;
  religion: Religion;
  count?: number;
  gender?: 'male' | 'female';
}

// نتيجة الوريث
export interface HeirResult {
  heir: Heir;
  share: number; // النصيب (كسر من 1)
  percentage: number; // النسبة المئوية
  amount: number; // المبلغ المالي
  area: number; // المساحة
  notes: string[]; // ملاحظات شرعية
  shareType?: 'fard' | 'asaba' | 'radd'; // نوع النصيب: فرض، عصبة، رد
}

// نتيجة الحساب
export interface CalculationResult {
  heirs: HeirResult[];
  totalDistributed: number;
  totalPercentage: number;
  hasAwl: boolean; // هل يوجد عول
  hasRadd: boolean; // هل يوجد رد
  awlDenominator?: number; // مقام العول
  remainder?: number; // الباقي
}

// تجميع الورثة حسب الفئات
export const HEIR_CATEGORIES = {
  spouses: [HeirType.HUSBAND, HeirType.WIFE] as HeirType[],
  
  parents: [HeirType.FATHER, HeirType.MOTHER] as HeirType[],
  
  grandparents: [
    HeirType.GRANDFATHER_FATHER_SIDE,
    HeirType.GRANDFATHER_MOTHER_SIDE,
    HeirType.GRANDMOTHER_FATHER_SIDE,
    HeirType.GRANDMOTHER_MOTHER_SIDE,
    HeirType.GREAT_GRANDFATHER_FATHER_SIDE,
    HeirType.GREAT_GRANDMOTHER_FATHER_SIDE,
  ] as HeirType[],
  
  children: [HeirType.SON, HeirType.DAUGHTER] as HeirType[],
  
  grandchildren: [
    HeirType.SON_OF_SON,
    HeirType.DAUGHTER_OF_SON,
    HeirType.SON_OF_SON_OF_SON,
    HeirType.DAUGHTER_OF_SON_OF_SON,
    HeirType.SON_OF_DAUGHTER,
    HeirType.DAUGHTER_OF_DAUGHTER,
  ] as HeirType[],
  
  siblings: [
    HeirType.FULL_BROTHER,
    HeirType.FULL_SISTER,
    HeirType.PATERNAL_BROTHER,
    HeirType.PATERNAL_SISTER,
    HeirType.MATERNAL_BROTHER,
    HeirType.MATERNAL_SISTER,
  ] as HeirType[],
  
  nephewsNieces: [
    HeirType.SON_OF_FULL_BROTHER,
    HeirType.DAUGHTER_OF_FULL_BROTHER,
    HeirType.SON_OF_SON_OF_FULL_BROTHER,
    HeirType.SON_OF_PATERNAL_BROTHER,
    HeirType.DAUGHTER_OF_PATERNAL_BROTHER,
    HeirType.SON_OF_FULL_SISTER,
    HeirType.DAUGHTER_OF_FULL_SISTER,
  ] as HeirType[],
  
  unclesAunts: [
    HeirType.PATERNAL_UNCLE_FULL,
    HeirType.PATERNAL_UNCLE_PATERNAL,
    HeirType.PATERNAL_AUNT_FULL,
    HeirType.PATERNAL_AUNT_PATERNAL,
    HeirType.PATERNAL_AUNT_MATERNAL,
    HeirType.MATERNAL_UNCLE,
    HeirType.MATERNAL_AUNT,
    HeirType.SON_OF_PATERNAL_UNCLE_FULL,
    HeirType.SON_OF_PATERNAL_UNCLE_PATERNAL,
    HeirType.DAUGHTER_OF_PATERNAL_UNCLE,
    HeirType.SON_OF_MATERNAL_UNCLE,
    HeirType.SON_OF_MATERNAL_AUNT,
  ] as HeirType[],
  
  distantRelatives: [
    HeirType.GREAT_UNCLE_PATERNAL,
    HeirType.GREAT_UNCLE_MATERNAL,
    HeirType.GREAT_AUNT_PATERNAL,
    HeirType.GREAT_AUNT_MATERNAL,
  ] as HeirType[],
};
