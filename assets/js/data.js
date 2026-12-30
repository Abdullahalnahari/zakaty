/**
 * زكاتي (Zakaty) - قاعدة البيانات الموحدة للدول وأسعار الصرف الافتراضية
 * مصدر الحقيقة الوحيد (Single Source of Truth) لجميع صفحات التطبيق.
 */
window.ZAKATY_DATA = (function () {
    const DEFAULT_PRICES_USD = {
        goldPerGram: 95.0,
        silverPerGram: 1.05
    };

    const YEMEN_RATES = {
        sanaa: 530,
        aden: 1600
    };

    const COUNTRIES = [
        { code: 'YEM', name: 'اليمن', currency: 'YER', iso: 'YER', api: false, yemen: true, manualRate: 530 },
        { code: 'SAU', name: 'السعودية', currency: 'SAR', iso: 'SAR', api: true, manualRate: 3.75 },
        { code: 'ARE', name: 'الإمارات', currency: 'AED', iso: 'AED', api: true, manualRate: 3.67 },
        { code: 'KWT', name: 'الكويت', currency: 'KWD', iso: 'KWD', api: true, manualRate: 0.31 },
        { code: 'QAT', name: 'قطر', currency: 'QAR', iso: 'QAR', api: true, manualRate: 3.64 },
        { code: 'BHR', name: 'البحرين', currency: 'BHD', iso: 'BHD', api: true, manualRate: 0.38 },
        { code: 'OMN', name: 'عُمان', currency: 'OMR', iso: 'OMR', api: true, manualRate: 0.38 },
        { code: 'JOR', name: 'الأردن', currency: 'JOD', iso: 'JOD', api: true, manualRate: 0.71 },
        { code: 'LBN', name: 'لبنان', currency: 'LBP', iso: 'LBP', api: true, manualRate: 89500 },
        { code: 'SYR', name: 'سوريا', currency: 'SYP', iso: 'SYP', api: false, manualRate: 14750 },
        { code: 'IRQ', name: 'العراق', currency: 'IQD', iso: 'IQD', api: true, manualRate: 1310 },
        { code: 'EGY', name: 'مصر', currency: 'EGP', iso: 'EGP', api: true, manualRate: 48.5 },
        { code: 'SDN', name: 'السودان', currency: 'SDG', iso: 'SDG', api: false, manualRate: 600 },
        { code: 'LBY', name: 'ليبيا', currency: 'LYD', iso: 'LYD', api: true, manualRate: 4.85 },
        { code: 'TUN', name: 'تونس', currency: 'TND', iso: 'TND', api: true, manualRate: 3.1 },
        { code: 'DZA', name: 'الجزائر', currency: 'DZD', iso: 'DZD', api: true, manualRate: 134 },
        { code: 'MAR', name: 'المغرب', currency: 'MAD', iso: 'MAD', api: true, manualRate: 10.0 },
        { code: 'MRT', name: 'موريتانيا', currency: 'MRU', iso: 'MRU', api: false, manualRate: 39.7 },
        { code: 'TUR', name: 'تركيا', currency: 'TRY', iso: 'TRY', api: true, manualRate: 34.5 },
        { code: 'IRN', name: 'إيران', currency: 'IRR', iso: 'IRR', api: false, manualRate: 600000 },
        { code: 'PAK', name: 'باكستان', currency: 'PKR', iso: 'PKR', api: true, manualRate: 278 },
        { code: 'IDN', name: 'إندونيسيا', currency: 'IDR', iso: 'IDR', api: true, manualRate: 15800 },
        { code: 'MYS', name: 'ماليزيا', currency: 'MYR', iso: 'MYR', api: true, manualRate: 4.45 },
        { code: 'NGA', name: 'نيجيريا', currency: 'NGN', iso: 'NGN', api: true, manualRate: 1550 },
        { code: 'BGD', name: 'بنغلاديش', currency: 'BDT', iso: 'BDT', api: true, manualRate: 119.5 },
        { code: 'AFG', name: 'أفغانستان', currency: 'AFN', iso: 'AFN', api: true, manualRate: 70.0 }
    ];

    const NISAB = {
        goldGrams: 85,
        silverGrams: 595,
        rate: 0.025
    };

    return {
        DEFAULT_PRICES_USD,
        YEMEN_RATES,
        COUNTRIES,
        NISAB
    };
})();
