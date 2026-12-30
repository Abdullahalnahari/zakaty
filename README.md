# 🕌 زكاتي (Zakaty) — حاسبة الزكاة الشاملة

تطبيق ويب تقدمي (**PWA**) مفتوح المصدر وسهل الاستخدام لحساب الزكاة لجميع الدول العربية والإسلامية، مع **دعم خاص لأسعار الصرف في اليمن (صنعاء وعدن)**، وأسعار الذهب والفضة المباشرة، وتصميم ليلي ذهبي أنيق يدعم اللغة العربية (**RTL**) ويعمل دون الحاجة إلى خادم خلفي أو خطوات بناء (`Zero-Build Static App`).

[![GitHub Pages](https://img.shields.io/badge/Deploy-GitHub%20Pages-d4a843?style=flat-square&logo=github)](https://abdullahalnahari.github.io/zakaty/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)
[![PWA Ready](https://img.shields.io/badge/PWA-Ready-blue?style=flat-square)]()

---

## ✨ المميزات الرئيسية

- **حاسبة الزكاة الرئيسية (`index.html`)**: زكاة المال، الذهب، الفضة، الأسهم، والأنعام (الإبل، البقر، الغنم) مع حساب النصاب تلقائياً وسجل محلي للعمليات السابقة وتذكير سنوي.
- **دعم 26 دولة عربية وإسلامية**: قاعدة بيانات موحدة (`assets/js/data.js`) مع أسعار صرف احتياطية لكل دولة وتبديل خاص بين **صرف صنعاء وعدن** لليمن.
- **حاسبات وأدوات متخصصة (`pages/`)**:
  - `zakat_fitr.html` — حاسبة زكاة الفطر.
  - `zakat_advanced.html` — زكاة الزروع والثمار والركاز.
  - `zakat_business.html` — زكاة الشركات وعروض التجارة والمتاجر.
  - `zakat_debts.html` — حاسبة زكاة الديون (التي لك والتي عليك).
  - `zakat_distribution.html` — مصارف الزكاة الثمانية والتقويم الهجري.
  - `zakat_infographic.html` — توليد إنفوجرافيك الزكاة ومشاركته وعرض متعدد العملات.
  - `zakat_faq_debt.html` — الأسئلة الشائعة في أحكام الزكاة وحاسبة الديون.
  - `currency_converter.html` — محول العملات الشامل مع صرف صنعاء وعدن.
  - `gold_table.html` — جدول أسعار الذهب بالعيارات (24، 22، 21، 18) والجنيهات.
- **تطبيق ويب تقدمي (PWA) حقيقي**: مزوّد بملف `manifest.json` وأيقونات عالية الدقة و`sw.js` للعمل دون إنترنت والتثبيت على الهواتف وأجهزة الحاسوب.

---

## 📁 هيكل المشروع

```text
zakaty/
├── .github/
│   └── workflows/
│       └── deploy.yml          # النشر التلقائي إلى GitHub Pages
├── assets/
│   ├── css/
│   │   └── main.css            # نظام التصميم الموحد (Dark & Gold RTL)
│   ├── js/
│   │   ├── data.js             # قاعدة البيانات الموحدة للدول وأسعار اليمن
│   │   └── api.js              # وحدة جلب الأسعار المباشرة والتخزين المؤقت
│   └── icons/
│       ├── icon.svg            # أيقونة التطبيق الشعاعية
│       ├── icon-192.png        # أيقونة PWA بحجم 192×192
│       └── icon-512.png        # أيقونة PWA بحجم 512×512
├── pages/                      # جميع الحاسبات والصفحات الفرعية (9 صفحات)
├── legacy/
│   └── internationalZakah.html # النسخة السابقة المؤرشفة للرجوع إليها فقط
├── index.html                  # الصفحة الرئيسية
├── manifest.json               # إعدادات تثبيت PWA
├── sw.js                       # Service Worker للعمل دون إنترنت
├── CONTRIBUTING.md             # دليل المساهمة
├── LICENSE                     # رخصة MIT
├── .gitignore
└── .nojekyll
```

---

## 🔧 أبرز التحسينات الهندسية المضافة

1. **فصل البيانات والتنسيقات ووحدة الـ API** في `assets/` لتقليل التكرار وتسهيل الصيانة.
2. **توحيد جميع الدول (26 دولة)** مع أسعار صرف احتياطية آمنة لمنع السقوط الخاطئ لقيمة `1 USD = 1`.
3. **ترقية مصدر أسعار الصرف** إلى `open.er-api.com` (يدعم أكثر من 160 عملة منها SAR, AED, KWD, EGP, IQD, PKR) مع إبقاء `frankfurter.app` كمصدر احتياطي.
4. **تحويل PWA إلى تثبيت فعلي** عبر `manifest.json` وأيقونات حقيقية و`sw.js` بدلاً من `data:` و`Blob` غير المدعومين للتثبيت.
5. **إصلاح الأخطاء البرمجية**:
   - إصلاح خطأ تجاوز حد 32-بت في `setTimeout` داخل تذكير الزكاة السنوي (كان يتسبب بإطلاق الإشعار فوراً!).
   - منع إدخال `0` كسعر صرف يدوي.
   - إضافة بديل آمن لنسخ النتائج عند عدم توفر صلاحيات الحافظة (`Clipboard API`).
   - ربط صفحة `zakat_debts.html` التي كانت غير مرتبطة من الصفحة الرئيسية، وأرشفة `internationalZakah.html` داخل `legacy/`.

---

## 🚀 التشغيل المحلي

لا يحتاج المشروع لأي أدوات بناء (`npm` أو غيرها). يمكنك تشغيله بأي خادم محلي بسيط:

```bash
# باستخدام Python 3
python3 -m http.server 8080
```

ثم افتح المتصفح على: `http://localhost:8080`

---

## 📤 الرفع إلى مستودع GitHub وتفعيل GitHub Pages

```bash
git init
git add .
git commit -m "chore: organize zakaty project, add shared assets, real PWA, and GitHub Pages"
git branch -M main
git remote add origin https://github.com/Abdullahalnahari/zakaty.git
git push -u origin main
```

بعد الرفع:
1. افتح إعدادات المستودع **Settings → Pages**.
2. تحت **Build and deployment → Source** اختر **GitHub Actions**.
3. سيتكفل ملف `.github/workflows/deploy.yml` بالنشر تلقائياً إلى:
   `https://abdullahalnahari.github.io/zakaty/`

---

## ⚠️ تنبيه

أسعار الذهب والفضة والصرف المعروضة في التطبيق هي أسعار إرشادية تقريبية، ويُفضَّل التحقق من السعر الفعلي المحلي عند إخراج الزكاة أو استشارة أهل العلم في الحالات الفقهية الخاصة.

## 📄 الرخصة

هذا المشروع مرخص بموجب رخصة [MIT](LICENSE) — © 2026 Abdullahalnahari.
