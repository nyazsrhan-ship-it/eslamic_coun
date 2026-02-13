import { DeceasedData, DeceasedGender, Religion, MadhhabType } from '../data/conditions';
import { Language, t } from '../data/translations';

interface DeceasedFormProps {
  data: DeceasedData;
  onChange: (data: DeceasedData) => void;
  language: Language;
}

export function DeceasedForm({ data, onChange, language }: DeceasedFormProps) {
  const handleChange = (field: keyof DeceasedData, value: string | number | DeceasedGender | Religion | MadhhabType) => {
    onChange({ ...data, [field]: value });
  };

  return (
    <div className="p-6 space-y-6">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-gray-900 mb-2">
          {t('tabDeceased', language)}
        </h2>
        <p className="text-sm text-gray-600">
          {language === 'ar' ? 'أدخل بيانات المتوفى/المتوفاة الأساسية' : 'Enter basic information about the deceased'}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* اسم المتوفى */}
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t('deceasedName', language)}
            <span className="text-red-500 mr-1">*</span>
          </label>
          <input
            type="text"
            value={data.name}
            onChange={(e) => handleChange('name', e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
            placeholder={language === 'ar' ? 'أدخل الاسم الكامل' : 'Enter full name'}
          />
        </div>

        {/* الجنس */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t('gender', language)}
            <span className="text-red-500 mr-1">*</span>
          </label>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => handleChange('gender', DeceasedGender.MALE)}
              className={`px-4 py-3 rounded-lg border-2 transition-all ${
                data.gender === DeceasedGender.MALE
                  ? 'bg-emerald-50 border-emerald-500 text-emerald-700'
                  : 'border-gray-300 hover:border-gray-400'
              }`}
            >
              <svg className="w-6 h-6 mx-auto mb-1" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
              </svg>
              {t('male', language)}
            </button>
            <button
              type="button"
              onClick={() => handleChange('gender', DeceasedGender.FEMALE)}
              className={`px-4 py-3 rounded-lg border-2 transition-all ${
                data.gender === DeceasedGender.FEMALE
                  ? 'bg-pink-50 border-pink-500 text-pink-700'
                  : 'border-gray-300 hover:border-gray-400'
              }`}
            >
              <svg className="w-6 h-6 mx-auto mb-1" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
              </svg>
              {t('female', language)}
            </button>
          </div>
        </div>

        {/* الديانة */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t('religion', language)}
            <span className="text-red-500 mr-1">*</span>
          </label>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => handleChange('religion', Religion.MUSLIM)}
              className={`px-4 py-3 rounded-lg border-2 transition-all ${
                data.religion === Religion.MUSLIM
                  ? 'bg-green-50 border-green-500 text-green-700'
                  : 'border-gray-300 hover:border-gray-400'
              }`}
            >
              ☪️ {t('muslim', language)}
            </button>
            <button
              type="button"
              onClick={() => handleChange('religion', Religion.NON_MUSLIM)}
              className={`px-4 py-3 rounded-lg border-2 transition-all ${
                data.religion === Religion.NON_MUSLIM
                  ? 'bg-gray-50 border-gray-500 text-gray-700'
                  : 'border-gray-300 hover:border-gray-400'
              }`}
            >
              {t('nonMuslim', language)}
            </button>
          </div>
        </div>

        {/* المذهب الفقهي */}
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t('madhhab', language)}
            <span className="text-red-500 mr-1">*</span>
          </label>
          <select
            value={data.madhhab}
            onChange={(e) => handleChange('madhhab', e.target.value as MadhhabType)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
          >
            <option value={MadhhabType.ISMAILI}>{t('ismaili', language)}</option>
            <option value={MadhhabType.SUNNI_HANAFI}>{t('sunniHanafi', language)}</option>
            <option value={MadhhabType.SUNNI_MALIKI}>{t('sunniMaliki', language)}</option>
            <option value={MadhhabType.SUNNI_SHAFII}>{t('sunniShafii', language)}</option>
            <option value={MadhhabType.SUNNI_HANBALI}>{t('sunniHanbali', language)}</option>
            <option value={MadhhabType.SHIA_ITHNA_ASHARI}>{t('shiaIthnaAshari', language)}</option>
            <option value={MadhhabType.SHIA_ZAIDI}>{t('shiaZaidi', language)}</option>
          </select>
        </div>

        {/* المبلغ الإجمالي */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t('totalAmount', language)}
            <span className="text-red-500 mr-1">*</span>
          </label>
          <div className="relative">
            <input
              type="number"
              value={data.totalAmount || ''}
              onChange={(e) => handleChange('totalAmount', parseFloat(e.target.value) || 0)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
              placeholder="0"
              min="0"
              step="0.01"
            />
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">💰</span>
          </div>
        </div>

        {/* المساحة الإجمالية */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t('totalArea', language)}
          </label>
          <div className="relative">
            <input
              type="number"
              value={data.totalArea || ''}
              onChange={(e) => handleChange('totalArea', parseFloat(e.target.value) || 0)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
              placeholder="0"
              min="0"
              step="0.01"
            />
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">📐</span>
          </div>
        </div>
      </div>

      {/* ملاحظة */}
      <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
        <div className="flex gap-3">
          <svg className="w-6 h-6 text-blue-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
          </svg>
          <div className="text-sm text-blue-900">
            <p className="font-medium mb-1">
              {language === 'ar' ? 'ملاحظة هامة:' : 'Important note:'}
            </p>
            <p>
              {language === 'ar' 
                ? 'هذا التطبيق يحسب المواريث حسب المذهب الإسماعيلي والمذاهب الأخرى. اختر المذهب المناسب للحصول على نتائج دقيقة.'
                : 'This calculator computes inheritance according to Ismaili and other Islamic schools of thought. Select the appropriate school for accurate results.'
              }
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
