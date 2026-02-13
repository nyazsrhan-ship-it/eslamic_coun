import {
  DeceasedData,
  Heir,
  HeirResult,
  CalculationResult,
  HeirType,
  SHARES,
  Religion,
} from '../data/conditions';

/**
 * محرك حسابات المواريث حسب المذهب الإسماعيلي
 * 
 * الملاحظات:
 * - المذهب الإسماعيلي له خصوصيات في توزيع المواريث
 * - يعتمد على الفقه الفاطمي
 * - هناك اختلافات في بعض الفروض والأنصبة
 */

export class IsmailiInheritanceCalculator {
  private deceased: DeceasedData;
  private heirs: Heir[];
  private results: HeirResult[] = [];

  constructor(deceased: DeceasedData, heirs: Heir[]) {
    this.deceased = deceased;
    // تصفية الورثة غير المسلمين (لا يرثون في الإسلام)
    this.heirs = heirs.filter(h => h.religion === Religion.MUSLIM);
  }

  /**
   * الدالة الرئيسية للحساب
   */
  calculate(): CalculationResult {
    this.results = [];

    // إذا لم يكن هناك ورثة
    if (this.heirs.length === 0) {
      return {
        heirs: [],
        totalDistributed: 0,
        totalPercentage: 0,
        hasAwl: false,
        hasRadd: false,
      };
    }

    // الخطوة 1: حساب أصحاب الفروض (الأنصبة المحددة)
    this.calculateFixedShares();

    // الخطوة 2: حساب العصبات (الباقي)
    this.calculateAsaba();

    // الخطوة 3: معالجة حالات العول والرد
    const { hasAwl, hasRadd, awlDenominator } = this.handleAwlAndRadd();

    // الخطوة 4: حساب المبالغ والمساحات
    this.calculateAmountsAndAreas();

    // حساب الإجماليات
    const totalDistributed = this.results.reduce((sum, r) => sum + r.share, 0);
    const totalPercentage = this.results.reduce((sum, r) => sum + r.percentage, 0);

    return {
      heirs: this.results,
      totalDistributed,
      totalPercentage,
      hasAwl,
      hasRadd,
      awlDenominator,
      remainder: 1 - totalDistributed,
    };
  }

  /**
   * حساب أصحاب الفروض (الأنصبة المحددة)
   */
  private calculateFixedShares(): void {
    for (const heir of this.heirs) {
      const share = this.getFixedShare(heir);
      if (share > 0) {
        this.results.push({
          heir,
          share,
          percentage: share * 100,
          amount: 0,
          area: 0,
          notes: [this.getShareNote(heir, share)],
          shareType: 'fard',
        });
      }
    }
  }

  /**
   * الحصول على النصيب المحدد لكل وريث
   */
  private getFixedShare(heir: Heir): number {
    const { type } = heir;

    // وجود أبناء أو أبناء أبناء
    const hasSons = this.hasHeir(HeirType.SON) || this.hasHeir(HeirType.SON_OF_SON);
    const hasDaughters = this.hasHeir(HeirType.DAUGHTER) || this.hasHeir(HeirType.DAUGHTER_OF_SON);

    switch (type) {
      // الزوج
      case HeirType.HUSBAND:
        return hasSons || hasDaughters ? SHARES.QUARTER : SHARES.HALF;

      // الزوجة/الزوجات
      case HeirType.WIFE: {
        const wifeCount = this.countHeirs(HeirType.WIFE);
        const baseShare = hasSons || hasDaughters ? SHARES.EIGHTH : SHARES.QUARTER;
        return baseShare / wifeCount;
      }

      // الأب
      case HeirType.FATHER:
        if (hasSons || hasDaughters) {
          return SHARES.SIXTH;
        }
        return 0; // سيأخذ بالعصوبة

      // الأم
      case HeirType.MOTHER: {
        // وجود إخوة (شرط الحجب للثلث إلى السدس)
        const hasSiblings = this.hasHeir(HeirType.FULL_BROTHER) ||
          this.hasHeir(HeirType.FULL_SISTER) ||
          this.hasHeir(HeirType.PATERNAL_BROTHER) ||
          this.hasHeir(HeirType.PATERNAL_SISTER);

        if (hasSons || hasDaughters) {
          return SHARES.SIXTH;
        }
        if (hasSiblings && this.countSiblings() >= 2) {
          return SHARES.SIXTH;
        }
        return SHARES.THIRD;
      }

      // الجد لأب (بمنزلة الأب عند عدمه)
      case HeirType.GRANDFATHER_FATHER_SIDE:
        if (!this.hasHeir(HeirType.FATHER)) {
          if (hasSons || hasDaughters) {
            return SHARES.SIXTH;
          }
          return 0; // سيأخذ بالعصوبة
        }
        return 0; // محجوب بالأب

      // الجدة
      case HeirType.GRANDMOTHER_FATHER_SIDE:
      case HeirType.GRANDMOTHER_MOTHER_SIDE: {
        // الجدة لها السدس إذا لم تكن الأم موجودة
        if (!this.hasHeir(HeirType.MOTHER)) {
          const grandmotherCount = this.countHeirs(HeirType.GRANDMOTHER_FATHER_SIDE) +
            this.countHeirs(HeirType.GRANDMOTHER_MOTHER_SIDE);
          return SHARES.SIXTH / grandmotherCount;
        }
        return 0; // محجوبة بالأم
      }

      // البنت/البنات
      case HeirType.DAUGHTER: {
        const daughterCount = this.countHeirs(HeirType.DAUGHTER);
        if (!hasSons) {
          if (daughterCount === 1) {
            return SHARES.HALF;
          } else {
            return SHARES.TWO_THIRDS / daughterCount;
          }
        }
        return 0; // ستأخذ بالعصوبة مع الابن (للذكر مثل حظ الأنثيين)
      }

      // بنت الابن
      case HeirType.DAUGHTER_OF_SON: {
        if (!hasSons && !this.hasHeir(HeirType.DAUGHTER)) {
          const daughterOfSonCount = this.countHeirs(HeirType.DAUGHTER_OF_SON);
          if (daughterOfSonCount === 1) {
            return SHARES.HALF;
          } else {
            return SHARES.TWO_THIRDS / daughterOfSonCount;
          }
        }
        return 0;
      }

      // الأخت الشقيقة
      case HeirType.FULL_SISTER: {
        if (!hasSons && !hasDaughters && !this.hasHeir(HeirType.FATHER)) {
          const sisterCount = this.countHeirs(HeirType.FULL_SISTER);
          const hasBrothers = this.hasHeir(HeirType.FULL_BROTHER);
          
          if (!hasBrothers) {
            if (sisterCount === 1) {
              return SHARES.HALF;
            } else {
              return SHARES.TWO_THIRDS / sisterCount;
            }
          }
        }
        return 0;
      }

      // الأخت لأب
      case HeirType.PATERNAL_SISTER: {
        if (!hasSons && !hasDaughters && !this.hasHeir(HeirType.FATHER) &&
            !this.hasHeir(HeirType.FULL_BROTHER) && !this.hasHeir(HeirType.FULL_SISTER)) {
          const sisterCount = this.countHeirs(HeirType.PATERNAL_SISTER);
          const hasBrothers = this.hasHeir(HeirType.PATERNAL_BROTHER);
          
          if (!hasBrothers) {
            if (sisterCount === 1) {
              return SHARES.HALF;
            } else {
              return SHARES.TWO_THIRDS / sisterCount;
            }
          }
        }
        return 0;
      }

      // الإخوة والأخوات لأم
      case HeirType.MATERNAL_BROTHER:
      case HeirType.MATERNAL_SISTER: {
        if (!hasSons && !hasDaughters && !this.hasHeir(HeirType.FATHER)) {
          const maternalSiblingCount = 
            this.countHeirs(HeirType.MATERNAL_BROTHER) +
            this.countHeirs(HeirType.MATERNAL_SISTER);
          
          if (maternalSiblingCount === 1) {
            return SHARES.SIXTH;
          } else {
            return SHARES.THIRD / maternalSiblingCount;
          }
        }
        return 0;
      }

      default:
        return 0;
    }
  }

  /**
   * حساب العصبات (من يأخذ الباقي)
   */
  private calculateAsaba(): void {
    const totalFixed = this.results.reduce((sum, r) => sum + r.share, 0);
    const remainder = 1 - totalFixed;

    if (remainder <= 0) return;

    // ترتيب العصبات حسب الأولوية
    const asabaHeirs = this.getAsabaHeirs();

    if (asabaHeirs.length === 0) return;

    // توزيع الباقي على العصبات
    this.distributeRemainder(asabaHeirs, remainder);
  }

  /**
   * الحصول على قائمة العصبات حسب الترتيب
   */
  private getAsabaHeirs(): Heir[] {
    const asaba: Heir[] = [];

    // الأبناء (للذكر مثل حظ الأنثيين)
    const sons = this.heirs.filter(h => h.type === HeirType.SON);
    const daughters = this.heirs.filter(h => h.type === HeirType.DAUGHTER);
    
    if (sons.length > 0 || (sons.length > 0 && daughters.length > 0)) {
      asaba.push(...sons, ...daughters);
      return asaba;
    }

    // الأب (إذا لم يكن له نصيب محدد)
    if (this.hasHeir(HeirType.FATHER) && !this.hasHeir(HeirType.SON)) {
      const father = this.heirs.find(h => h.type === HeirType.FATHER);
      if (father) asaba.push(father);
      return asaba;
    }

    // الجد لأب
    if (this.hasHeir(HeirType.GRANDFATHER_FATHER_SIDE) && !this.hasHeir(HeirType.FATHER)) {
      const grandfather = this.heirs.find(h => h.type === HeirType.GRANDFATHER_FATHER_SIDE);
      if (grandfather) asaba.push(grandfather);
      return asaba;
    }

    // الإخوة الأشقاء
    const fullBrothers = this.heirs.filter(h => h.type === HeirType.FULL_BROTHER);
    const fullSisters = this.heirs.filter(h => h.type === HeirType.FULL_SISTER);
    
    if (fullBrothers.length > 0 && !this.hasHeir(HeirType.FATHER) && !this.hasHeir(HeirType.SON)) {
      asaba.push(...fullBrothers, ...fullSisters);
      return asaba;
    }

    // الإخوة لأب
    const paternalBrothers = this.heirs.filter(h => h.type === HeirType.PATERNAL_BROTHER);
    const paternalSisters = this.heirs.filter(h => h.type === HeirType.PATERNAL_SISTER);
    
    if (paternalBrothers.length > 0 && !this.hasHeir(HeirType.FULL_BROTHER)) {
      asaba.push(...paternalBrothers, ...paternalSisters);
      return asaba;
    }

    // أبناء الإخوة
    const nephews = this.heirs.filter(h => 
      h.type === HeirType.SON_OF_FULL_BROTHER ||
      h.type === HeirType.SON_OF_PATERNAL_BROTHER
    );
    
    if (nephews.length > 0) {
      asaba.push(...nephews);
      return asaba;
    }

    // الأعمام
    const uncles = this.heirs.filter(h => 
      h.type === HeirType.PATERNAL_UNCLE_FULL ||
      h.type === HeirType.PATERNAL_UNCLE_PATERNAL
    );
    
    if (uncles.length > 0) {
      asaba.push(...uncles);
      return asaba;
    }

    return asaba;
  }

  /**
   * توزيع الباقي على العصبات
   */
  private distributeRemainder(asabaHeirs: Heir[], remainder: number): void {
    // حساب الأنصبة (للذكر مثل حظ الأنثيين)
    let totalParts = 0;
    
    for (const heir of asabaHeirs) {
      const isMale = this.isMaleHeir(heir.type);
      totalParts += isMale ? 2 : 1;
    }

    for (const heir of asabaHeirs) {
      const isMale = this.isMaleHeir(heir.type);
      const parts = isMale ? 2 : 1;
      const share = (remainder * parts) / totalParts;

      // البحث عن الوريث في النتائج وتحديث نصيبه
      const existingIndex = this.results.findIndex(r => r.heir.id === heir.id);
      
      if (existingIndex >= 0) {
        this.results[existingIndex].share += share;
        this.results[existingIndex].percentage = this.results[existingIndex].share * 100;
        this.results[existingIndex].shareType = 'asaba';
        this.results[existingIndex].notes.push('عصبة - يأخذ الباقي');
      } else {
        this.results.push({
          heir,
          share,
          percentage: share * 100,
          amount: 0,
          area: 0,
          notes: ['عصبة - يأخذ الباقي'],
          shareType: 'asaba',
        });
      }
    }
  }

  /**
   * معالجة حالات العول والرد
   */
  private handleAwlAndRadd(): { hasAwl: boolean; hasRadd: boolean; awlDenominator?: number } {
    const totalShares = this.results.reduce((sum, r) => sum + r.share, 0);

    // حالة العول (زيادة الفروض عن الواحد الصحيح)
    if (totalShares > 1) {
      const awlFactor = 1 / totalShares;
      
      for (const result of this.results) {
        result.share *= awlFactor;
        result.percentage = result.share * 100;
        result.notes.push('تم تطبيق العول لتعديل الأنصبة');
      }

      return { hasAwl: true, hasRadd: false, awlDenominator: Math.round(1 / awlFactor) };
    }

    // حالة الرد (بقاء جزء من التركة بدون توزيع)
    if (totalShares < 1) {
      const remainder = 1 - totalShares;
      
      // توزيع الباقي على أصحاب الفروض (عدا الزوجين في بعض المذاهب)
      const raddEligible = this.results.filter(r => 
        r.heir.type !== HeirType.HUSBAND && r.heir.type !== HeirType.WIFE
      );

      if (raddEligible.length > 0) {
        const totalEligibleShares = raddEligible.reduce((sum, r) => sum + r.share, 0);
        
        for (const result of raddEligible) {
          const raddShare = (result.share / totalEligibleShares) * remainder;
          result.share += raddShare;
          result.percentage = result.share * 100;
          result.shareType = 'radd';
          result.notes.push('تم تطبيق الرد - إضافة من الباقي');
        }

        return { hasAwl: false, hasRadd: true };
      }
    }

    return { hasAwl: false, hasRadd: false };
  }

  /**
   * حساب المبالغ والمساحات
   */
  private calculateAmountsAndAreas(): void {
    const { totalAmount, totalArea } = this.deceased;

    for (const result of this.results) {
      result.amount = result.share * totalAmount;
      result.area = result.share * totalArea;
    }
  }

  /**
   * ملاحظة النصيب
   */
  private getShareNote(_heir: Heir, share: number): string {
    const shareName = this.getShareName(share);
    return `نصيب ${shareName}`;
  }

  /**
   * اسم النصيب
   */
  private getShareName(share: number): string {
    if (share === SHARES.HALF) return 'النصف (1/2)';
    if (share === SHARES.QUARTER) return 'الربع (1/4)';
    if (share === SHARES.EIGHTH) return 'الثمن (1/8)';
    if (share === SHARES.THIRD) return 'الثلث (1/3)';
    if (share === SHARES.TWO_THIRDS) return 'الثلثان (2/3)';
    if (share === SHARES.SIXTH) return 'السدس (1/6)';
    if (share === SHARES.THREE_QUARTERS) return 'ثلاثة أرباع (3/4)';
    return `${(share * 100).toFixed(3)}%`;
  }

  /**
   * التحقق من وجود وريث
   */
  private hasHeir(type: HeirType): boolean {
    return this.heirs.some(h => h.type === type);
  }

  /**
   * عد الورثة من نوع معين
   */
  private countHeirs(type: HeirType): number {
    return this.heirs.filter(h => h.type === type).length;
  }

  /**
   * عد الإخوة والأخوات
   */
  private countSiblings(): number {
    return this.heirs.filter(h =>
      h.type === HeirType.FULL_BROTHER ||
      h.type === HeirType.FULL_SISTER ||
      h.type === HeirType.PATERNAL_BROTHER ||
      h.type === HeirType.PATERNAL_SISTER
    ).length;
  }

  /**
   * التحقق من كون الوريث ذكراً
   */
  private isMaleHeir(type: HeirType): boolean {
    const maleTypes = [
      HeirType.SON,
      HeirType.FATHER,
      HeirType.HUSBAND,
      HeirType.GRANDFATHER_FATHER_SIDE,
      HeirType.GRANDFATHER_MOTHER_SIDE,
      HeirType.SON_OF_SON,
      HeirType.FULL_BROTHER,
      HeirType.PATERNAL_BROTHER,
      HeirType.MATERNAL_BROTHER,
      HeirType.SON_OF_FULL_BROTHER,
      HeirType.SON_OF_PATERNAL_BROTHER,
      HeirType.PATERNAL_UNCLE_FULL,
      HeirType.PATERNAL_UNCLE_PATERNAL,
      HeirType.MATERNAL_UNCLE,
      HeirType.SON_OF_PATERNAL_UNCLE_FULL,
      HeirType.SON_OF_PATERNAL_UNCLE_PATERNAL,
    ];

    return maleTypes.includes(type);
  }
}

/**
 * دالة رئيسية لحساب المواريث حسب المذهب
 */
export function calculateInheritance(
  deceased: DeceasedData,
  heirs: Heir[]
): CalculationResult {
  // حالياً نستخدم المحرك الإسماعيلي كافتراضي
  // يمكن إضافة محركات أخرى للمذاهب المختلفة
  const calculator = new IsmailiInheritanceCalculator(deceased, heirs);
  return calculator.calculate();
}
