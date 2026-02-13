import { useState } from 'react';
import { Heir, HeirType, Religion, HEIR_CATEGORIES } from '../data/conditions';
import { Language, t, getHeirTypeName } from '../data/translations';

interface HeirsFormProps {
  heirs: Heir[];
  onChange: (heirs: Heir[]) => void;
  language: Language;
}

export function HeirsForm({ heirs, onChange, language }: HeirsFormProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('spouses');

  const addHeir = (type: HeirType) => {
    const newHeir: Heir = {
      id: Date.now().toString() + Math.random().toString(36),
      type,
      name: '',
      religion: Religion.MUSLIM,
    };
    onChange([...heirs, newHeir]);
  };

  const updateHeir = (id: string, field: keyof Heir, value: string | Religion) => {
    onChange(heirs.map(h => h.id === id ? { ...h, [field]: value } : h));
  };

  const removeHeir = (id: string) => {
    onChange(heirs.filter(h => h.id !== id));
  };

  const categories = [
    { id: 'spouses', label: t('spousesCategory', language), types: HEIR_CATEGORIES.spouses, icon: '💑' },
    { id: 'parents', label: t('parentsCategory', language), types: HEIR_CATEGORIES.parents, icon: '👨‍👩' },
    { id: 'grandparents', label: t('grandparentsCategory', language), types: HEIR_CATEGORIES.grandparents, icon: '👴👵' },
    { id: 'children', label: t('childrenCategory', language), types: HEIR_CATEGORIES.children, icon: '👶' },
    { id: 'grandchildren', label: t('grandchildrenCategory', language), types: HEIR_CATEGORIES.grandchildren, icon: '👦👧' },
    { id: 'siblings', label: t('siblingsCategory', language), types: HEIR_CATEGORIES.siblings, icon: '🧑‍🤝‍🧑' },
    { id: 'nephewsNieces', label: t('nephewsNiecesCategory', language), types: HEIR_CATEGORIES.nephewsNieces, icon: '👨‍👦' },
    { id: 'unclesAunts', label: t('unclesAuntsCategory', language), types: HEIR_CATEGORIES.unclesAunts, icon: '👨‍👩‍👦' },
    { id: 'distantRelatives', label: t('distantRelativesCategory', language), types: HEIR_CATEGORIES.distantRelatives, icon: '👥' },
  ];

  const currentCategory = categories.find(c => c.id === selectedCategory);

  return (
    <div className="p-6">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-gray-900 mb-2">
          {t('tabHeirs', language)}
        </h2>
        <p className="text-sm text-gray-600">
          {language === 'ar' ? 'أضف جميع الورثة الشرعيين للمتوفى' : 'Add all legal heirs of the deceased'}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* الفئات */}
        <div className="lg:col-span-1">
          <div className="bg-gray-50 rounded-lg p-4 space-y-2 sticky top-4">
            <h3 className="text-sm font-semibold text-gray-700 mb-3">
              {language === 'ar' ? 'فئات الورثة' : 'Heir Categories'}
            </h3>
            {categories.map(category => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`w-full text-right px-4 py-3 rounded-lg transition-all ${
                  selectedCategory === category.id
                    ? 'bg-emerald-100 text-emerald-800 border-2 border-emerald-500'
                    : 'bg-white hover:bg-gray-100 border-2 border-transparent'
                }`}
              >
                <span className="ml-2">{category.icon}</span>
                {category.label}
                <span className="mr-2 text-xs bg-emerald-600 text-white px-2 py-1 rounded-full">
                  {heirs.filter(h => category.types.includes(h.type)).length}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* قائمة الورثة */}
        <div className="lg:col-span-2 space-y-4">
          {/* أنواع الورثة في الفئة المختارة */}
          <div className="bg-gray-50 rounded-lg p-4">
            <h3 className="text-sm font-semibold text-gray-700 mb-3">
              {language === 'ar' ? 'اختر نوع الوريث لإضافته' : 'Select heir type to add'}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {currentCategory?.types.map(type => (
                <button
                  key={type}
                  onClick={() => addHeir(type)}
                  className="px-4 py-3 bg-white border-2 border-emerald-300 hover:border-emerald-500 hover:bg-emerald-50 rounded-lg text-right transition-all group"
                >
                  <svg className="w-5 h-5 inline ml-2 text-emerald-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm">{getHeirTypeName(type, language)}</span>
                </button>
              ))}
            </div>
          </div>

          {/* الورثة المضافون */}
          <div>
            <h3 className="text-sm font-semibold text-gray-700 mb-3">
              {language === 'ar' ? 'الورثة المضافون' : 'Added Heirs'}
              <span className="mr-2 text-emerald-600">({heirs.length})</span>
            </h3>

            {heirs.length === 0 && (
              <div className="text-center py-12 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
                <svg className="w-16 h-16 mx-auto mb-4 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
                </svg>
                <p className="text-gray-500">
                  {language === 'ar' ? 'لم يتم إضافة أي ورثة بعد' : 'No heirs added yet'}
                </p>
                <p className="text-sm text-gray-400 mt-2">
                  {language === 'ar' ? 'اختر نوع الوريث من الأعلى لإضافته' : 'Select heir type above to add'}
                </p>
              </div>
            )}

            <div className="space-y-3">
              {heirs.map((heir, index) => (
                <div
                  key={heir.id}
                  className={`p-4 border-2 rounded-lg transition-all ${
                    heir.religion === Religion.MUSLIM
                      ? 'bg-green-50 border-green-300'
                      : 'bg-red-50 border-red-300'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {/* رقم الوريث */}
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold ${
                      heir.religion === Religion.MUSLIM ? 'bg-green-600' : 'bg-red-600'
                    }`}>
                      {index + 1}
                    </div>

                    <div className="flex-1 space-y-3">
                      {/* نوع الوريث */}
                      <div className="font-medium text-gray-900">
                        {getHeirTypeName(heir.type, language)}
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {/* الاسم */}
                        <div>
                          <label className="block text-xs text-gray-600 mb-1">
                            {t('heirName', language)}
                          </label>
                          <input
                            type="text"
                            value={heir.name}
                            onChange={(e) => updateHeir(heir.id, 'name', e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                            placeholder={language === 'ar' ? 'أدخل الاسم' : 'Enter name'}
                          />
                        </div>

                        {/* الديانة */}
                        <div>
                          <label className="block text-xs text-gray-600 mb-1">
                            {t('religion', language)}
                          </label>
                          <div className="grid grid-cols-2 gap-2">
                            <button
                              type="button"
                              onClick={() => updateHeir(heir.id, 'religion', Religion.MUSLIM)}
                              className={`px-3 py-2 text-xs rounded-lg transition-all ${
                                heir.religion === Religion.MUSLIM
                                  ? 'bg-green-600 text-white'
                                  : 'bg-gray-200 hover:bg-gray-300'
                              }`}
                            >
                              {t('muslim', language)}
                            </button>
                            <button
                              type="button"
                              onClick={() => updateHeir(heir.id, 'religion', Religion.NON_MUSLIM)}
                              className={`px-3 py-2 text-xs rounded-lg transition-all ${
                                heir.religion === Religion.NON_MUSLIM
                                  ? 'bg-red-600 text-white'
                                  : 'bg-gray-200 hover:bg-gray-300'
                              }`}
                            >
                              {t('nonMuslim', language)}
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* زر الحذف */}
                    <button
                      onClick={() => removeHeir(heir.id)}
                      className="text-red-600 hover:bg-red-100 p-2 rounded-lg transition-colors"
                      title={t('remove', language)}
                    >
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                      </svg>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ملاحظة */}
      {heirs.some(h => h.religion === Religion.NON_MUSLIM) && (
        <div className="mt-6 p-4 bg-amber-50 border border-amber-200 rounded-lg">
          <div className="flex gap-3">
            <svg className="w-6 h-6 text-amber-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            <div className="text-sm text-amber-900">
              <p className="font-medium">
                {language === 'ar' ? 'تنبيه:' : 'Warning:'}
              </p>
              <p>
                {language === 'ar'
                  ? 'الورثة غير المسلمين لا يرثون في الشريعة الإسلامية. لن يتم تضمينهم في الحسابات.'
                  : 'Non-Muslim heirs do not inherit in Islamic law. They will not be included in calculations.'
                }
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
