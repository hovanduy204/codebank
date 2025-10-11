# Multi-Language Setup Documentation

## 🌐 Overview
This project now supports Vietnamese (vi) and English (en) languages using react-i18next.

## 📁 File Structure
```
src/
├── components/
│   ├── I18nProvider.tsx          # i18n context provider
│   ├── LanguageSwitcher.tsx      # Language switcher component
│   ├── Projects.tsx              # ✅ Internationalized
│   ├── Hero.tsx                  # ✅ Internationalized
│   ├── Navigation.tsx            # ✅ Internationalized
│   ├── Partners.tsx              # ✅ Internationalized
│   ├── About.tsx                 # ✅ Internationalized
│   ├── Contact.tsx               # ✅ Internationalized
│   ├── Footer.tsx                # ✅ Internationalized
│   └── Vision.tsx                # ✅ Internationalized
├── locales/
│   ├── vi.json                   # Vietnamese translations
│   └── en.json                   # English translations
└── app/
    └── layout.tsx                # Root layout with I18nProvider
```

## 🔧 Configuration Files
- `i18n.js` - Main i18n configuration
- `src/locales/vi.json` - Vietnamese translations
- `src/locales/en.json` - English translations

## 🎯 Key Features
1. **Automatic Language Detection**: Loads saved language from localStorage
2. **Language Switcher**: Flag-based switcher in navigation
3. **Persistent Settings**: Language preference saved across sessions
4. **Responsive Design**: Works on both desktop and mobile
5. **Smooth Transitions**: Animated language switching

## 🚀 Usage

### For Users
- Click on the flag icons in the navigation bar to switch languages
- Language preference is automatically saved
- All content updates instantly when switching languages

### For Developers
```tsx
import { useTranslation } from 'react-i18next';

function MyComponent() {
  const { t } = useTranslation();
  
  return (
    <div>
      <h1>{t('mySection.title')}</h1>
      <p>{t('mySection.description')}</p>
    </div>
  );
}
```

## 📝 Translation Keys Structure

### Projects Component Keys
```json
{
  "projects": {
    "portfolio": "Portfolio",
    "title": "Dự án và sản phẩm",
    "subtitle": "tiêu biểu",
    "description": "Khám phá các dự án công nghệ...",
    "previousSlide": "Slide trước",
    "nextSlide": "Slide tiếp theo",
    "goToSlide": "Đi đến slide {{number}}",
    "viewAll": "Xem tất cả dự án",
    "showLess": "Ẩn bớt"
  }
}
```

## 🔄 How Language Switching Works
1. User clicks flag in LanguageSwitcher
2. Component calls `i18n.changeLanguage(langCode)`
3. Language preference saved to localStorage
4. All components using `useTranslation()` re-render with new language
5. I18nProvider ensures language persists across page reloads

## 🎨 Available Languages
- 🇻🇳 **Vietnamese (vi)** - Default language
- 🇺🇸 **English (en)** - Secondary language

## 📱 Testing
1. Run the development server: `npm run dev`
2. Open http://localhost:3001
3. Click on the flag icons in the navigation
4. Verify all text changes language
5. Refresh page to confirm language persistence

## ✅ Status
All major components are now internationalized and working properly with the multi-language system.
