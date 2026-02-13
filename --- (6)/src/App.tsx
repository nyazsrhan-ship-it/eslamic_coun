import { useState, useEffect } from 'react';
import { DeceasedData, DeceasedGender, Religion, MadhhabType, Heir, CalculationResult } from './data/conditions';
import { Language } from './data/translations';
import { calculateInheritance } from './utils/ismailiCalculator';
import { Tabs } from './components/Tabs';
import { DeceasedForm } from './components/DeceasedForm';
import { HeirsForm } from './components/HeirsForm';
import { ResultsView } from './components/ResultsView';

const STORAGE_KEY = 'inheritance_calculator_data';

export function App() {
  const [language, setLanguage] = useState<Language>('ar');
  const [activeTab, setActiveTab] = useState('deceased');
  const [deceased, setDeceased] = useState<DeceasedData>({
    name: '',
    gender: DeceasedGender.MALE,
    religion: Religion.MUSLIM,
    madhhab: MadhhabType.ISMAILI,
    totalAmount: 0,
    totalArea: 0,
  });
  const [heirs, setHeirs] = useState<Heir[]>([]);
  const [result, setResult] = useState<CalculationResult | null>(null);

  // تحميل البيانات من LocalStorage
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const data = JSON.parse(saved);
        if (data.deceased) setDeceased(data.deceased);
        if (data.heirs) setHeirs(data.heirs);
        if (data.language) setLanguage(data.language);
      } catch (e) {
        console.error('Error loading saved data:', e);
      }
    }
  }, []);

  // حفظ البيانات في LocalStorage
  useEffect(() => {
    const data = { deceased, heirs, language };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }, [deceased, heirs, language]);

  const tabs = [
    {
      id: 'deceased',
      label: language === 'ar' ? 'بيانات المتوفى' : language === 'en' ? 'Deceased Info' : 'متوفی کی معلومات',
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
        </svg>
      ),
    },
    {
      id: 'heirs',
      label: language === 'ar' ? 'بيانات الورثة' : language === 'en' ? 'Heirs Info' : 'وارثوں کی معلومات',
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
        </svg>
      ),
    },
    {
      id: 'results',
      label: language === 'ar' ? 'النتائج' : language === 'en' ? 'Results' : 'نتائج',
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
          <path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm9.707 5.707a1 1 0 00-1.414-1.414L9 12.586l-1.293-1.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
        </svg>
      ),
    },
  ];

  const handleCalculate = () => {
    if (!deceased.name || deceased.totalAmount <= 0) {
      alert(language === 'ar' ? 'الرجاء إدخال جميع البيانات المطلوبة' : 'Please enter all required data');
      return;
    }

    if (heirs.length === 0) {
      alert(language === 'ar' ? 'الرجاء إضافة ورثة' : 'Please add heirs');
      return;
    }

    const calculationResult = calculateInheritance(deceased, heirs);
    setResult(calculationResult);
    setActiveTab('results');
  };

  const handleReset = () => {
    if (confirm(language === 'ar' ? 'هل تريد حذف جميع البيانات؟' : 'Do you want to delete all data?')) {
      setDeceased({
        name: '',
        gender: DeceasedGender.MALE,
        religion: Religion.MUSLIM,
        madhhab: MadhhabType.ISMAILI,
        totalAmount: 0,
        totalArea: 0,
      });
      setHeirs([]);
      setResult(null);
      setActiveTab('deceased');
      localStorage.removeItem(STORAGE_KEY);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50" dir="rtl">
      {/* Hero Header */}
      <header className="bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 text-white shadow-2xl print:hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          {/* الشعار والعنوان الرئيسي */}
          <div className="text-center mb-8">
            <div className="flex justify-center items-center mb-5">
              <div className="relative">
                <div className="absolute inset-0 bg-white/30 rounded-3xl blur-xl"></div>
                <div className="relative bg-white/20 backdrop-blur-md p-6 rounded-3xl shadow-2xl border border-white/40">
                  <svg className="w-20 h-20 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M4 4a2 2 0 00-2 2v1h16V6a2 2 0 00-2-2H4z" />
                    <path fillRule="evenodd" d="M18 9H2v5a2 2 0 002 2h12a2 2 0 002-2V9zM4 13a1 1 0 011-1h1a1 1 0 110 2H5a1 1 0 01-1-1zm5-1a1 1 0 100 2h1a1 1 0 100-2H9z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold mb-4 tracking-tight">
              {language === 'ar' ? 'حاسبة المواريث الشرعية' : language === 'en' ? 'Islamic Inheritance Calculator' : 'اسلامی میراث کیلکولیٹر'}
            </h1>
            
            <p className="text-xl md:text-2xl text-emerald-50 font-medium mb-6">
              {language === 'ar' 
                ? 'المذهب الإسماعيلي - حسابات دقيقة وشاملة' 
                : language === 'en' 
                ? 'Ismaili School - Accurate & Comprehensive Calculations' 
                : 'اسماعیلی مکتب - درست اور جامع حساب'}
            </p>

            <div className="flex justify-center gap-3 flex-wrap text-sm">
              <div className="bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full border border-white/30">
                <span className="font-semibold">✅ {language === 'ar' ? 'دقيق وموثوق' : language === 'en' ? 'Accurate & Reliable' : 'درست اور قابل اعتماد'}</span>
              </div>
              <div className="bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full border border-white/30">
                <span className="font-semibold">⚡ {language === 'ar' ? 'سهل الاستخدام' : language === 'en' ? 'Easy to Use' : 'استعمال میں آسان'}</span>
              </div>
              <div className="bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full border border-white/30">
                <span className="font-semibold">🌍 {language === 'ar' ? 'متعدد اللغات' : language === 'en' ? 'Multi-Language' : 'کثیر لسانی'}</span>
              </div>
            </div>
          </div>

          {/* المزايا */}
          <div className="grid md:grid-cols-3 gap-6 mb-8 max-w-5xl mx-auto">
            <div className="bg-white/15 backdrop-blur-md rounded-2xl p-6 text-center border border-white/30 hover:bg-white/25 transition-all hover:scale-105 shadow-xl">
              <div className="text-5xl mb-3">⚖️</div>
              <h3 className="text-lg font-bold mb-2">
                {language === 'ar' ? 'حسابات شرعية دقيقة' : language === 'en' ? 'Accurate Sharia Calculations' : 'درست شرعی حسابات'}
              </h3>
              <p className="text-sm text-emerald-100">
                {language === 'ar' 
                  ? 'وفقاً للمذهب الإسماعيلي والمذاهب الأخرى' 
                  : language === 'en' 
                  ? 'According to Ismaili & other schools' 
                  : 'اسماعیلی اور دیگر مکاتب کے مطابق'}
              </p>
            </div>

            <div className="bg-white/15 backdrop-blur-md rounded-2xl p-6 text-center border border-white/30 hover:bg-white/25 transition-all hover:scale-105 shadow-xl">
              <div className="text-5xl mb-3">👥</div>
              <h3 className="text-lg font-bold mb-2">
                {language === 'ar' ? 'جميع أنواع الورثة' : language === 'en' ? 'All Types of Heirs' : 'تمام قسم کے وارث'}
              </h3>
              <p className="text-sm text-emerald-100">
                {language === 'ar' 
                  ? 'أزواج، أبناء، آباء، إخوة، أجداد وغيرهم' 
                  : language === 'en' 
                  ? 'Spouses, children, parents, siblings & more' 
                  : 'شریک حیات، اولاد، والدین، بہن بھائی اور دیگر'}
              </p>
            </div>

            <div className="bg-white/15 backdrop-blur-md rounded-2xl p-6 text-center border border-white/30 hover:bg-white/25 transition-all hover:scale-105 shadow-xl">
              <div className="text-5xl mb-3">📊</div>
              <h3 className="text-lg font-bold mb-2">
                {language === 'ar' ? 'نتائج تفصيلية' : language === 'en' ? 'Detailed Results' : 'تفصیلی نتائج'}
              </h3>
              <p className="text-sm text-emerald-100">
                {language === 'ar' 
                  ? 'مبالغ مالية، مساحات، نسب مئوية وملاحظات' 
                  : language === 'en' 
                  ? 'Amounts, areas, percentages & notes' 
                  : 'رقوم، رقبے، فیصد اور نوٹس'}
              </p>
            </div>
          </div>

          {/* اختيار اللغة والإعدادات */}
          <div className="flex justify-center items-center gap-4 flex-wrap bg-white/15 backdrop-blur-md rounded-2xl p-5 border border-white/30 max-w-4xl mx-auto">
            <div className="flex items-center gap-3">
              <span className="text-sm font-semibold text-white/90">
                {language === 'ar' ? 'اللغة:' : language === 'en' ? 'Language:' : 'زبان:'}
              </span>
              <div className="flex gap-2">
                <button
                  onClick={() => setLanguage('ar')}
                  className={`px-5 py-2.5 rounded-xl font-bold transition-all shadow-lg ${
                    language === 'ar'
                      ? 'bg-white text-emerald-700 scale-105'
                      : 'bg-white/25 text-white hover:bg-white/35'
                  }`}
                >
                  🇸🇦 العربية
                </button>
                <button
                  onClick={() => setLanguage('en')}
                  className={`px-5 py-2.5 rounded-xl font-bold transition-all shadow-lg ${
                    language === 'en'
                      ? 'bg-white text-emerald-700 scale-105'
                      : 'bg-white/25 text-white hover:bg-white/35'
                  }`}
                >
                  🇬🇧 English
                </button>
                <button
                  onClick={() => setLanguage('ur')}
                  className={`px-5 py-2.5 rounded-xl font-bold transition-all shadow-lg ${
                    language === 'ur'
                      ? 'bg-white text-emerald-700 scale-105'
                      : 'bg-white/25 text-white hover:bg-white/35'
                  }`}
                >
                  🇵🇰 اردو
                </button>
              </div>
            </div>

            <div className="h-8 w-px bg-white/30"></div>

            <button
              onClick={handleReset}
              className="px-6 py-2.5 bg-red-500/90 hover:bg-red-600 text-white rounded-xl transition-all font-bold shadow-lg hover:scale-105"
            >
              <svg className="w-5 h-5 inline ml-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 005.999 7H9a1 1 0 010 2H4a1 1 0 01-1-1V3a1 1 0 011-1zm.008 9.057a1 1 0 011.276.61A5.002 5.002 0 0014.001 13H11a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0v-2.101a7.002 7.002 0 01-11.601-2.566 1 1 0 01.61-1.276z" clipRule="evenodd" />
              </svg>
              {language === 'ar' ? 'إعادة تعيين' : language === 'en' ? 'Reset All' : 'دوبارہ ترتیب'}
            </button>
          </div>
        </div>
      </header>

      {/* المحتوى الرئيسي */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          {/* التبويبات */}
          <Tabs tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab} />

          {/* محتوى التبويبات */}
          <div className="min-h-[500px]">
            {activeTab === 'deceased' && (
              <DeceasedForm data={deceased} onChange={setDeceased} language={language} />
            )}

            {activeTab === 'heirs' && (
              <HeirsForm heirs={heirs} onChange={setHeirs} language={language} />
            )}

            {activeTab === 'results' && result && (
              <ResultsView result={result} deceased={deceased} language={language} />
            )}

            {activeTab === 'results' && !result && (
              <div className="p-6 text-center text-gray-500">
                <svg className="w-16 h-16 mx-auto mb-4 opacity-50" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                </svg>
                <p className="text-lg">
                  {language === 'ar' ? 'لا توجد نتائج بعد. الرجاء إدخال البيانات والضغط على "احسب المواريث"' : 'No results yet. Please enter data and click Calculate'}
                </p>
              </div>
            )}
          </div>

          {/* أزرار التنقل */}
          <div className="bg-gray-50 px-6 py-4 border-t border-gray-200 flex justify-between print:hidden">
            <button
              onClick={() => {
                if (activeTab === 'heirs') setActiveTab('deceased');
                else if (activeTab === 'results') setActiveTab('heirs');
              }}
              disabled={activeTab === 'deceased'}
              className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium"
            >
              <svg className="w-5 h-5 inline ml-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              {language === 'ar' ? 'السابق' : language === 'en' ? 'Previous' : 'پچھلا'}
            </button>

            {activeTab !== 'results' && (
              <button
                onClick={() => {
                  if (activeTab === 'deceased') {
                    if (!deceased.name || deceased.totalAmount <= 0) {
                      alert(language === 'ar' ? 'الرجاء إدخال جميع البيانات المطلوبة' : 'Please enter all required data');
                      return;
                    }
                    setActiveTab('heirs');
                  } else if (activeTab === 'heirs') {
                    handleCalculate();
                  }
                }}
                className="px-6 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors font-medium"
              >
                {activeTab === 'heirs' ? (
                  <>
                    <svg className="w-5 h-5 inline mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M6 2a2 2 0 00-2 2v12a2 2 0 002 2h8a2 2 0 002-2V7.414A2 2 0 0015.414 6L12 2.586A2 2 0 0010.586 2H6zm5 6a1 1 0 10-2 0v3.586l-1.293-1.293a1 1 0 10-1.414 1.414l3 3a1 1 0 001.414 0l3-3a1 1 0 00-1.414-1.414L11 11.586V8z" clipRule="evenodd" />
                    </svg>
                    {language === 'ar' ? 'احسب المواريث' : language === 'en' ? 'Calculate' : 'حساب لگائیں'}
                  </>
                ) : (
                  <>
                    {language === 'ar' ? 'التالي' : language === 'en' ? 'Next' : 'اگلا'}
                    <svg className="w-5 h-5 inline mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                    </svg>
                  </>
                )}
              </button>
            )}
          </div>
        </div>

        {/* Footer */}
        <footer className="text-center mt-8 text-sm text-gray-500 print:hidden">
          <p>
            {language === 'ar' 
              ? 'الحسابات مبنية على الأحكام الشرعية للمذهب الإسماعيلي. يُنصح بمراجعة عالم شرعي للحالات المعقدة.'
              : language === 'en'
              ? 'Calculations are based on Ismaili Islamic law. Consult a scholar for complex cases.'
              : 'حسابات اسماعیلی اسلامی قانون پر مبنی ہیں۔ پیچیدہ معاملات کے لیے عالم سے رجوع کریں۔'
            }
          </p>
          <p className="mt-2">
            © 2024 {language === 'ar' ? 'حاسبة المواريث الشرعية' : language === 'en' ? 'Islamic Inheritance Calculator' : 'اسلامی میراث کیلکولیٹر'}
          </p>
        </footer>
      </main>
    </div>
  );
}
