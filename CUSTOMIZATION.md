# 🎨 دليل التخصيص والتعديل

هذا الدليل يساعدك على تخصيص الموقع حسب احتياجاتك.

---

## 🎯 التعديلات الأساسية

### 1. تغيير الألوان

**ملف**: `tailwind.config.js`

```javascript
theme: {
  extend: {
    colors: {
      luxury: {
        dark: '#0a0e27',      // اللون الأساسي
        darker: '#050810',    // اللون الأغمق
        gold: '#d4af37',      // اللون الذهبي
        silver: '#c0c0c0',    // اللون الفضي
        accent: '#6366f1',    // لون التأكيد
        light: '#f8f9fa',     // اللون الفاتح
      }
    }
  }
}
```

**مثال**: لتغيير اللون الذهبي إلى أزرق:
```javascript
gold: '#3b82f6',  // أزرق جديد
```

---

### 2. تغيير النصوص والمحتوى

#### تغيير عنوان الموقع
**ملف**: `src/components/Navigation.tsx`

```typescript
<h1 className="text-2xl font-bold gradient-text cursor-pointer">
  Luxury  {/* غيّر هذا */}
</h1>
```

#### تغيير Hero Section
**ملف**: `src/components/HeroSection.tsx`

```typescript
<h1 className="text-6xl md:text-7xl font-bold mb-6 leading-tight">
  <span className="gradient-text">نبني المستقبل</span>  {/* غيّر هنا */}
  <br />
  <span className="text-luxury-light">الرقمي اليوم</span>  {/* وهنا */}
</h1>
```

#### تغيير الخدمات
**ملف**: `src/components/ServicesSection.tsx`

```typescript
const services = [
  {
    icon: '🎨',
    title: 'تصميم الواجهات',  {/* غيّر العنوان */}
    description: 'تصاميم فريدة...',  {/* غيّر الوصف */}
  },
  // أضف المزيد أو عدّل الموجود
];
```

---

### 3. تغيير الخطوط

**ملف**: `src/index.css`

```css
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Poppins:wght@400;500;600;700;800&display=swap');
```

**خطوط بديلة من Google Fonts**:
- Roboto
- Playfair Display
- Montserrat
- Lato
- Open Sans

**مثال**: استخدام Roboto بدلاً من Poppins
```css
@import url('https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;600;700&display=swap');
```

---

## 🖼️ إضافة الصور والأيقونات

### 1. إضافة صور
```typescript
// في أي مكون
import heroImage from '../assets/my-image.png';

<img src={heroImage} alt="وصف الصورة" />
```

### 2. استخدام أيقونات Emoji
```typescript
// بسيط جداً - استخدم emoji مباشرة
<div className="text-5xl">🎨</div>
```

### 3. استخدام SVG
```typescript
// ضع ملف SVG في public/
<img src="/my-icon.svg" alt="الأيقونة" />
```

---

## 📱 تعديل التخطيط والحجم

### تغيير حجم الخط
**ملف**: `tailwind.config.js`

```javascript
theme: {
  fontSize: {
    'xs': '12px',
    'sm': '14px',
    'base': '16px',
    'lg': '18px',
    'xl': '20px',
    '2xl': '24px',
    '3xl': '30px',
    '4xl': '36px',
    '5xl': '48px',
    '6xl': '60px',
    '7xl': '72px',
  }
}
```

### تغيير المسافات
```javascript
theme: {
  spacing: {
    '0': '0',
    '1': '0.25rem',
    '2': '0.5rem',
    '3': '0.75rem',
    '4': '1rem',
    // ... إلخ
  }
}
```

---

## 🎬 تعديل الحركات والأنيميشنات

### تغيير سرعة الأنيميشن
**ملف**: `src/components/HeroSection.tsx`

```typescript
transition: {
  duration: 0.8,  // غيّر هذا (بالثواني)
}
```

### إضافة أنيميشن جديدة
```typescript
const customVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.6,
    } as any,
  },
};
```

---

## 🔗 إضافة روابط وأزرار

### تغيير روابط الأزرار
```typescript
<motion.button
  onClick={() => window.location.href = 'https://your-link.com'}
  className="px-10 py-4 bg-gradient-to-r from-luxury-gold to-luxury-accent..."
>
  اضغط هنا
</motion.button>
```

### إضافة روابط وسائل التواصل
**ملف**: `src/components/Footer.tsx`

```typescript
const socialLinks = [
  { icon: '𝕏', label: 'تويتر', url: 'https://twitter.com/your-handle' },
  { icon: 'f', label: 'فيسبوك', url: 'https://facebook.com/your-page' },
  // أضف المزيد
];
```

---

## 🎨 تخصيص الألوان المتقدم

### تغيير Gradient
```typescript
// في أي مكان
className="bg-gradient-to-r from-luxury-gold to-luxury-accent"

// أو اتجاهات أخرى:
// from-top: to-b
// from-left: to-r
// diagonal: to-br, to-tl, etc.
```

### تغيير Opacity
```typescript
className="bg-luxury-gold/50"  // 50% opacity
className="bg-luxury-gold/75"  // 75% opacity
className="bg-luxury-gold/25"  // 25% opacity
```

---

## 📝 تعديل المحتوى النصي

### تغيير الإحصائيات
**ملف**: `src/components/AboutSection.tsx`

```typescript
const stats = [
  { number: '1000+', label: 'مشروع ناجح' },  // غيّر هنا
  { number: '99%', label: 'رضا العملاء' },
  // ...
];
```

### تغيير الخدمات
```typescript
const services = [
  {
    icon: '🚀',  // غيّر الأيقونة
    title: 'خدمة جديدة',  // غيّر العنوان
    description: 'وصف الخدمة الجديدة',  // غيّر الوصف
  },
];
```

### تغيير آراء العملاء
**ملف**: `src/components/TestimonialsSection.tsx`

```typescript
const testimonials = [
  {
    name: 'اسم العميل',
    role: 'الوظيفة',
    content: 'الرأي والتعليق',
    rating: 5,
  },
];
```

---

## 🔧 تعديلات متقدمة

### إضافة صفحة جديدة
```typescript
// 1. إنشاء ملف جديد: src/components/NewSection.tsx
// 2. إضافة المكون في App.tsx:

import NewSection from './components/NewSection';

<section id="new">
  <NewSection />
</section>
```

### تغيير الخط الأساسي
**ملف**: `tailwind.config.js`

```javascript
fontFamily: {
  sans: ['Roboto', 'system-ui', 'sans-serif'],  // غيّر هنا
  display: ['Playfair Display', 'system-ui', 'sans-serif'],
}
```

### إضافة Dark Mode
```typescript
// في tailwind.config.js
darkMode: 'class',

// ثم استخدم:
<div className="dark:bg-black">
  محتوى يتغير في الوضع الليلي
</div>
```

---

## 🚀 نصائح للتخصيص الفعال

### 1. استخدم Tailwind CSS Classes
```typescript
// بدلاً من CSS مخصص، استخدم Tailwind:
className="text-center p-8 rounded-lg bg-gradient-to-r from-gold to-accent"
```

### 2. احفظ التغييرات واختبر محلياً
```bash
pnpm dev
# ثم افتح http://localhost:5173
```

### 3. استخدم Browser DevTools
- اضغط F12 لفتح Developer Tools
- عدّل الـ CSS مباشرة لرؤية التغييرات
- ثم انسخ التغييرات إلى الملفات

### 4. احفظ نسخة احتياطية
```bash
git commit -m "نسخة احتياطية قبل التعديلات"
```

---

## 📚 موارد مفيدة

- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Framer Motion Docs](https://www.framer.com/motion/)
- [React Docs](https://react.dev)
- [Google Fonts](https://fonts.google.com)
- [Emoji Picker](https://emoji-picker.com)

---

## ✅ قائمة التحقق

- [ ] غيّرت الألوان حسب الحاجة
- [ ] عدّلت النصوص والمحتوى
- [ ] أضفت صورك الخاصة
- [ ] عدّلت الروابط والأزرار
- [ ] اختبرت الموقع محلياً
- [ ] دفعت التغييرات إلى GitHub
- [ ] تحقق من النشر على Vercel/Netlify

---

**استمتع بتخصيص موقعك! 🎨✨**
