# 📄 CV Maker | منشئ السيرة الذاتية

تطبيق ويب متكامل لإنشاء وتحرير السير الذاتية مع دعم الذكاء الاصطناعي.

A complete web application for creating and editing CVs with AI support.

## ✨ المميزات | Features

### أساسية | Core
- ✅ واجهة ثنائية اللغة (عربي/إنجليزي) | Bilingual interface (Arabic/English)
- ✅ 10 قوالب مختلفة تماماً | 10 completely different templates
- ✅ محرر متكامل لكل الأقسام | Full editor for all sections
- ✅ معاينة مباشرة | Live preview
- ✅ تصدير PDF | PDF export
- ✅ استيراد وتصدير JSON | Import/Export JSON
- ✅ حفظ تلقائي | Auto-save
- ✅ حماية بكلمة مرور | Password protection (1606)

### متقدمة | Advanced
- ✅ سيرات متعددة | Multiple CVs management
- ✅ تخصيص الألوان | Color customization
- ✅ رسائل تقديم | Cover Letters
- ✅ فحص ATS | ATS Checker
- ✅ سجل النسخ | Version History
- ✅ اقتراحات ذكية من Gemini | Smart Gemini suggestions
- ✅ تكامل Gemini AI للتحرير | Gemini AI integration

## 🚀 التشغيل المحلي | Local Development

```bash
# تثبيت الحزم | Install dependencies
npm install

# تشغيل | Run development server
npm run dev

# افتح | Open
http://localhost:3000
```

## 🌐 النشر على Vercel | Deploy to Vercel

### الطريقة 1: من GitHub
1. ارفع المشروع على GitHub
2. اذهب إلى [vercel.com](https://vercel.com)
3. اضغط "New Project"
4. اربط مستودع GitHub
5. اضغط "Deploy"

### الطريقة 2: Vercel CLI
```bash
npm i -g vercel
vercel
```

## 🔑 كلمة المرور | Password

كلمة المرور الافتراضية: **1606**

لتغييرها، عدّل ملف `/src/lib/CVContext.tsx`:
```typescript
const APP_PASSWORD = '1606'; // غيّر هنا
```

## 🤖 إعداد Gemini AI

1. احصل على API Key مجاني من [Google AI Studio](https://aistudio.google.com/app/apikey)
2. في التطبيق، اضغط ⚙️ في قسم Gemini
3. أدخل المفتاح واحفظ

## 📁 هيكل المشروع | Project Structure

```
cv-maker/
├── src/
│   ├── app/           # Next.js pages
│   ├── components/    # React components
│   │   ├── Editor/    # Editor components
│   │   └── Preview/   # Preview components
│   ├── templates/     # CV templates (10)
│   ├── lib/           # Utilities & context
│   └── types/         # TypeScript types
├── public/            # Static files
├── package.json
└── vercel.json        # Vercel config
```

## 🎨 القوالب | Templates

1. **Classic** - كلاسيكي رسمي
2. **Modern** - عصري بألوان زرقاء
3. **Minimal** - بسيط جداً
4. **Bold** - جريء بخطوط سميكة
5. **Creative** - إبداعي بتدرجات
6. **Corporate** - مؤسسي رسمي
7. **Tech** - تقني بستايل Terminal
8. **Elegant** - أنيق بخطوط serif
9. **Compact** - مضغوط لمعلومات أكثر
10. **Two-Column** - عمودين مع sidebar

## 📜 License

MIT License - استخدم بحرية!
