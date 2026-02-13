import { CalculationResult, DeceasedData } from '../data/conditions';
import { Language, t, getHeirTypeName, formatNumber } from '../data/translations';

interface ResultsViewProps {
  result: CalculationResult;
  deceased: DeceasedData;
  language: Language;
}

export function ResultsView({ result, deceased, language }: ResultsViewProps) {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="p-6">
      <div className="mb-6 flex items-center justify-between print:mb-4">
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-2">
            {t('tabResults', language)}
          </h2>
          <p className="text-sm text-gray-600">
            {language === 'ar' ? `توزيع تركة المرحوم/المرحومة: ${deceased.name}` : `Distribution of estate for: ${deceased.name}`}
          </p>
        </div>
        <button
          onClick={handlePrint}
          className="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors print:hidden"
        >
          <svg className="w-5 h-5 inline ml-2" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M5 4v3H4a2 2 0 00-2 2v3a2 2 0 002 2h1v2a2 2 0 002 2h6a2 2 0 002-2v-2h1a2 2 0 002-2V9a2 2 0 00-2-2h-1V4a2 2 0 00-2-2H7a2 2 0 00-2 2zm8 0H7v3h6V4zm0 8H7v4h6v-4z" clipRule="evenodd" />
          </svg>
          {t('print', language)}
        </button>
      </div>

      {/* ملخص التركة */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6 print:mb-4">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-lg border border-blue-200">
          <div className="text-blue-600 text-sm font-medium mb-1">
            {t('totalAmount', language)}
          </div>
          <div className="text-2xl font-bold text-blue-900">
            {formatNumber(deceased.totalAmount, language)} 💰
          </div>
        </div>

        {deceased.totalArea > 0 && (
          <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-4 rounded-lg border border-purple-200">
            <div className="text-purple-600 text-sm font-medium mb-1">
              {t('totalArea', language)}
            </div>
            <div className="text-2xl font-bold text-purple-900">
              {formatNumber(deceased.totalArea, language)} {language === 'ar' ? 'م²' : 'm²'}
            </div>
          </div>
        )}

        <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 p-4 rounded-lg border border-emerald-200">
          <div className="text-emerald-600 text-sm font-medium mb-1">
            {language === 'ar' ? 'عدد الورثة' : 'Number of Heirs'}
          </div>
          <div className="text-2xl font-bold text-emerald-900">
            {result.heirs.length} {language === 'ar' ? 'وريث' : 'heir(s)'}
          </div>
        </div>
      </div>

      {/* تنبيهات */}
      {(result.hasAwl || result.hasRadd) && (
        <div className="mb-6 space-y-3 print:mb-4">
          {result.hasAwl && (
            <div className="bg-amber-50 border-r-4 border-amber-500 p-4 rounded-lg">
              <div className="flex gap-3">
                <svg className="w-6 h-6 text-amber-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
                <div>
                  <div className="font-bold text-amber-900 mb-1">{t('awlCase', language)}</div>
                  <div className="text-sm text-amber-800">
                    {language === 'ar'
                      ? `مجموع الفروض تجاوز التركة. تم تطبيق العول بمقام ${result.awlDenominator || ''}`
                      : `Sum of shares exceeded the estate. Awl applied with denominator ${result.awlDenominator || ''}`
                    }
                  </div>
                </div>
              </div>
            </div>
          )}

          {result.hasRadd && (
            <div className="bg-blue-50 border-r-4 border-blue-500 p-4 rounded-lg">
              <div className="flex gap-3">
                <svg className="w-6 h-6 text-blue-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                </svg>
                <div>
                  <div className="font-bold text-blue-900 mb-1">{t('raddCase', language)}</div>
                  <div className="text-sm text-blue-800">
                    {language === 'ar'
                      ? 'يوجد باقي من التركة. تم توزيعه على أصحاب الفروض (الرد)'
                      : 'There is remainder from the estate. Distributed to fixed-share heirs (Radd)'
                    }
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* جدول النتائج */}
      <div className="overflow-x-auto rounded-lg border border-gray-200 shadow-sm">
        <table className="w-full">
          <thead>
            <tr className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white">
              <th className="px-4 py-3 text-right text-sm font-semibold">#</th>
              <th className="px-4 py-3 text-right text-sm font-semibold">{t('heirName', language)}</th>
              <th className="px-4 py-3 text-right text-sm font-semibold">{t('relationship', language)}</th>
              <th className="px-4 py-3 text-right text-sm font-semibold">{t('share', language)}</th>
              <th className="px-4 py-3 text-right text-sm font-semibold">{t('percentage', language)}</th>
              <th className="px-4 py-3 text-right text-sm font-semibold">{t('amount', language)}</th>
              {deceased.totalArea > 0 && (
                <th className="px-4 py-3 text-right text-sm font-semibold">{t('area', language)}</th>
              )}
              <th className="px-4 py-3 text-right text-sm font-semibold print:hidden">{t('notes', language)}</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {result.heirs.map((heirResult, index) => (
              <tr key={heirResult.heir.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-4 py-3 text-sm font-medium text-gray-900">{index + 1}</td>
                <td className="px-4 py-3 text-sm font-medium text-gray-900">
                  {heirResult.heir.name || `${getHeirTypeName(heirResult.heir.type, language)} ${index + 1}`}
                </td>
                <td className="px-4 py-3 text-sm text-gray-700">
                  {getHeirTypeName(heirResult.heir.type, language)}
                </td>
                <td className="px-4 py-3 text-sm font-mono text-gray-900">
                  {formatNumber(heirResult.share, language, 6)}
                </td>
                <td className="px-4 py-3 text-sm">
                  <span className="inline-block px-2 py-1 bg-emerald-100 text-emerald-800 rounded font-semibold">
                    {formatNumber(heirResult.percentage, language, 3)}%
                  </span>
                </td>
                <td className="px-4 py-3 text-sm font-semibold text-gray-900">
                  {formatNumber(heirResult.amount, language)} 💰
                </td>
                {deceased.totalArea > 0 && (
                  <td className="px-4 py-3 text-sm text-gray-700">
                    {formatNumber(heirResult.area, language)} {language === 'ar' ? 'م²' : 'm²'}
                  </td>
                )}
                <td className="px-4 py-3 text-xs text-gray-600 print:hidden max-w-xs">
                  {heirResult.notes.map((note, i) => (
                    <div key={i} className="mb-1">• {note}</div>
                  ))}
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="bg-gray-50 font-bold">
              <td colSpan={4} className="px-4 py-3 text-right text-sm text-gray-900">
                {t('totalDistributed', language)}
              </td>
              <td className="px-4 py-3 text-sm">
                <span className="inline-block px-2 py-1 bg-emerald-600 text-white rounded font-semibold">
                  {formatNumber(result.totalPercentage, language, 3)}%
                </span>
              </td>
              <td className="px-4 py-3 text-sm text-gray-900">
                {formatNumber(result.heirs.reduce((sum, h) => sum + h.amount, 0), language)} 💰
              </td>
              {deceased.totalArea > 0 && (
                <td className="px-4 py-3 text-sm text-gray-900">
                  {formatNumber(result.heirs.reduce((sum, h) => sum + h.area, 0), language)} {language === 'ar' ? 'م²' : 'm²'}
                </td>
              )}
              <td className="print:hidden"></td>
            </tr>
          </tfoot>
        </table>
      </div>

      {/* ملخص الحالة */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4 print:mt-4">
        <div className="bg-gray-50 p-4 rounded-lg">
          <div className="text-sm text-gray-600 mb-2">{language === 'ar' ? 'إجمالي الموزع' : 'Total Distributed'}</div>
          <div className="text-2xl font-bold text-gray-900">
            {formatNumber(result.totalDistributed * 100, language, 3)}%
          </div>
        </div>

        {result.remainder && result.remainder > 0.001 && (
          <div className="bg-amber-50 p-4 rounded-lg border border-amber-200">
            <div className="text-sm text-amber-600 mb-2">{t('remainder', language)}</div>
            <div className="text-2xl font-bold text-amber-900">
              {formatNumber(result.remainder * 100, language, 3)}%
            </div>
            <div className="text-xs text-amber-700 mt-1">
              ({formatNumber(result.remainder * deceased.totalAmount, language)} 💰)
            </div>
          </div>
        )}
      </div>

      {/* ملاحظة شرعية */}
      <div className="mt-6 p-4 bg-emerald-50 border border-emerald-200 rounded-lg print:mt-4">
        <div className="flex gap-3">
          <svg className="w-6 h-6 text-emerald-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
          </svg>
          <div className="text-sm text-emerald-900">
            <p className="font-medium mb-2">
              {language === 'ar' ? 'ملاحظة شرعية هامة:' : 'Important Islamic Note:'}
            </p>
            <ul className="space-y-1 list-disc list-inside">
              <li>
                {language === 'ar'
                  ? 'هذه الحسابات مبنية على الأحكام الشرعية العامة للمذهب الإسماعيلي'
                  : 'These calculations are based on general Ismaili Islamic law'}
              </li>
              <li>
                {language === 'ar'
                  ? 'يُنصح بمراجعة عالم شرعي أو مختص في الفقه للحالات المعقدة'
                  : 'Consult a scholar for complex cases'}
              </li>
              <li>
                {language === 'ar'
                  ? 'يجب سداد جميع الديون والوصايا قبل توزيع التركة'
                  : 'All debts and bequests must be settled before distribution'}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
