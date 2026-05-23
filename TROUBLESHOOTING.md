# 🔧 دليل استكشاف الأخطاء

هذا الدليل يساعدك على حل المشاكل الشائعة.

---

## 🚨 المشاكل الشائعة والحلول

### 1. خطأ: "pnpm: command not found"

**المشكلة**: pnpm غير مثبت

**الحل**:
```bash
# تثبيت pnpm
npm install -g pnpm

# تحقق من التثبيت
pnpm --version
```

---

### 2. خطأ: "node_modules not found"

**المشكلة**: المكتبات غير مثبتة

**الحل**:
```bash
# تثبيت المكتبات
pnpm install

# أو حذف وإعادة تثبيت
rm -rf node_modules
pnpm install
```

---

### 3. خطأ: "Port 5173 already in use"

**المشكلة**: المنفذ مشغول من عملية أخرى

**الحل**:
```bash
# استخدم منفذ مختلف
pnpm dev -- --port 3000

# أو أغلق العملية القديمة
# على Windows:
netstat -ano | findstr :5173
taskkill /PID <PID> /F

# على Mac/Linux:
lsof -i :5173
kill -9 <PID>
```

---

### 4. خطأ: "Build failed"

**المشكلة**: فشل البناء

**الحل**:
```bash
# نظّف المشروع
rm -rf dist node_modules pnpm-lock.yaml

# أعد التثبيت
pnpm install

# حاول البناء مرة أخرى
pnpm build

# تحقق من الأخطاء في الـ console
```

---

### 5. الموقع بطيء جداً

**المشكلة**: الأداء سيئة

**الحل**:
```bash
# تحقق من حجم الملفات
pnpm build

# استخدم Lighthouse في Chrome
# 1. افتح Chrome DevTools (F12)
# 2. اذهب إلى Lighthouse
# 3. انقر "Analyze page load"

# قلل حجم الصور
# استخدم TinyPNG أو ImageOptim
```

---

### 6. الأنيميشنات لا تعمل

**المشكلة**: الحركات لا تظهر

**الحل**:
```bash
# تحقق من متصفحك
# استخدم Chrome الحديث (v90+)

# امسح ذاكرة التخزين المؤقت
# Ctrl+Shift+Delete (Windows/Linux)
# Cmd+Shift+Delete (Mac)

# تحقق من console للأخطاء
# F12 → Console tab
```

---

### 7. الموقع لا يظهر بشكل صحيح على الجوال

**المشكلة**: التجاوب لا يعمل

**الحل**:
```bash
# تحقق من viewport meta tag في index.html
# يجب أن يكون موجود:
<meta name="viewport" content="width=device-width, initial-scale=1.0">

# اختبر على أجهزة مختلفة
# استخدم Chrome DevTools:
# F12 → Toggle device toolbar (Ctrl+Shift+M)
```

---

### 8. خطأ: "Module not found"

**المشكلة**: مكتبة مفقودة

**الحل**:
```bash
# تحقق من package.json
# تأكد من أن المكتبة مثبتة

# أعد تثبيت المكتبة
pnpm add framer-motion
pnpm add react-intersection-observer

# أو أعد تثبيت كل شيء
pnpm install
```

---

### 9. Git errors

**المشكلة**: مشاكل مع Git

**الحل**:
```bash
# تحقق من Git status
git status

# أضف جميع الملفات
git add .

# أنشئ commit
git commit -m "رسالة التغيير"

# ادفع إلى GitHub
git push origin main
```

---

### 10. Vercel/Netlify deployment fails

**المشكلة**: فشل النشر

**الحل**:
1. تحقق من Build Logs في لوحة التحكم
2. تأكد من أن `pnpm build` ينجح محلياً
3. تحقق من متغيرات البيئة
4. أعد محاولة النشر

---

## 🔍 أدوات استكشاف الأخطاء

### 1. Chrome DevTools
```
اضغط F12 لفتح:
- Console: للأخطاء والتحذيرات
- Network: لسرعة التحميل
- Performance: لتحليل الأداء
- Elements: لفحص الـ HTML
```

### 2. VS Code
```
- استخدم Prettier لتنسيق الكود
- استخدم ESLint للتحقق من الأخطاء
- استخدم Debugger للتصحيح
```

### 3. Terminal Commands
```bash
# تحقق من إصدار Node
node --version

# تحقق من إصدار pnpm
pnpm --version

# تحقق من إصدار npm
npm --version

# تحقق من Git
git --version
```

---

## 📊 قائمة التحقق من الأداء

- [ ] حجم الـ JavaScript < 150KB (gzipped)
- [ ] حجم الـ CSS < 20KB (gzipped)
- [ ] First Contentful Paint < 1s
- [ ] Largest Contentful Paint < 2.5s
- [ ] Cumulative Layout Shift < 0.1
- [ ] جميع الصور محسّنة
- [ ] لا توجد أخطاء في console

---

## 🆘 طلب المساعدة

إذا لم تجد الحل:

1. **ابحث عن الخطأ على Google**
   - انسخ رسالة الخطأ كاملة
   - أضف اسم التقنية (React, Vite, etc.)

2. **تحقق من المنتديات**
   - Stack Overflow
   - GitHub Issues
   - Reddit

3. **اطلب مساعدة من المجتمع**
   - Discord servers
   - Slack communities
   - Twitter

---

## 📝 معلومات مفيدة للتقرير

عند طلب مساعدة، قدّم:
- رسالة الخطأ الكاملة
- خطوات إعادة الإنتاج
- إصدارات البرامج:
  - Node.js version
  - pnpm version
  - نظام التشغيل
- لقطة شاشة من المشكلة

---

**حظاً موفقاً! 🍀**
